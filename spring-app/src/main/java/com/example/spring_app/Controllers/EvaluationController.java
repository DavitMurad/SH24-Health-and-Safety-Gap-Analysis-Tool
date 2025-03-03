package com.example.spring_app.Controllers;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.EvidenceBy.EvidenceBy;
import com.example.spring_app.Entities.EvidenceBy.EvidenceByRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;

@RestController
@RequestMapping("/api/evidence")
public class EvaluationController {

    private final EvidenceByRepository evidenceByRepository;
    private final ClientRepository clientRepository;
    private final CategoryRepository categoryRepository;
    private final PointRepository pointRepository;

    @Autowired
    public EvaluationController(EvidenceByRepository evidenceByRepository, ClientRepository clientRepository,
                                CategoryRepository categoryRepository, PointRepository pointRepository) {
        this.evidenceByRepository = evidenceByRepository;
        this.clientRepository = clientRepository;
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
    }

    // 🔹 Submit Evidence (Client uploads file)
    @PostMapping("/submit")
    public ResponseEntity<?> submitEvidence(
            @RequestParam Long clientId,
            @RequestParam Long categoryId,
            @RequestParam Long pointId,
            @RequestParam(required = false) String adminComment,
            @RequestParam(value = "file", required = false) MultipartFile file) {

        try {
            Optional<Client> client = clientRepository.findById(clientId);
            Optional<Category> category = categoryRepository.findById(categoryId);
            Optional<Point> point = pointRepository.findById(pointId);

            if (client.isEmpty() || category.isEmpty() || point.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs provided");
            }

            String filePath = null;
            if (file != null && !file.isEmpty()) {
                // Create uploads directory if it doesn't exist
                String uploadDir = "uploads";
                Path uploadPath = Paths.get(uploadDir);
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                // Generate a unique filename
                String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
                Path fileLocation = uploadPath.resolve(filename);

                // Save the file
                Files.copy(file.getInputStream(), fileLocation, StandardCopyOption.REPLACE_EXISTING);

                // Save the relative path
                filePath = uploadDir + "/" + filename;
            }

            EvidenceBy evidence = new EvidenceBy(client.get(), category.get(), point.get(), adminComment, filePath);
            evidenceByRepository.save(evidence);

            return ResponseEntity.status(HttpStatus.CREATED).body("Evidence submitted successfully!");

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving evidence: " + e.getMessage());
        }
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<EvidenceBy>> getEvidenceByClient(@PathVariable Long clientId) {
        return ResponseEntity.ok(evidenceByRepository.findByClientId(clientId));
    }

    @GetMapping("/point/{pointId}")
    public ResponseEntity<EvidenceBy> getLatestEvidenceByPoint(@PathVariable Long pointId) {
        Optional<EvidenceBy> latestEvidence = evidenceByRepository.findTopByEvaluationPointIdOrderBySubmittedAtDesc(pointId);
        
        return latestEvidence.map(ResponseEntity::ok)
                             .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(null));
    }

//     @GetMapping("/point/{pointId}")
// public ResponseEntity<List<EvidenceBy>> getAllEvidenceByPoint(@PathVariable Long pointId) {
//     List<EvidenceBy> evidenceList = evidenceByRepository.findByEvaluationPointId(pointId);
    
//     if (evidenceList.isEmpty()) {
//         return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
//     }

//     return ResponseEntity.ok(evidenceList);
// }








}
