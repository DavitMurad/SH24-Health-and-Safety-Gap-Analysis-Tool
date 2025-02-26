package com.example.spring_app.Controllers;

import java.util.List;
import java.util.Map;
import java.util.Optional;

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

    @Autowired
    private EvidenceByRepository evidenceByRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private PointRepository pointRepository;

    // Submit EvidenceBy
    @PostMapping("/submit")
    public ResponseEntity<?> submitEvidence(
        @RequestParam Long clientId,
        @RequestParam Long categoryId,
        @RequestParam Long pointId,
        @RequestParam String adminComment,
        @RequestParam(required = false) MultipartFile file) {
        
        Optional<Client> client = clientRepository.findById(clientId);
        Optional<Category> category = categoryRepository.findById(categoryId);
        Optional<Point> point = pointRepository.findById(pointId);

        if (client.isEmpty() || category.isEmpty() || point.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid client, category, or point ID.");
        }

        String fileUrl = null;

        if (file != null && !file.isEmpty()) {
            // Handle file upload logic (store file and generate URL)
            fileUrl = "uploads/" + file.getOriginalFilename(); // Simplified
        }

        EvidenceBy evidence = new EvidenceBy(client.get(), category.get(), point.get(), adminComment, fileUrl);
        evidenceByRepository.save(evidence);

        return ResponseEntity.ok(evidence);
    }

    // Retrieve EvidenceBy
    @GetMapping("/{clientId}/{categoryId}/{pointId}")
    public ResponseEntity<List<EvidenceBy>> getEvidence(
        @PathVariable Long clientId,
        @PathVariable Long categoryId,
        @PathVariable Long pointId) {

        List<EvidenceBy> evidenceList = evidenceByRepository.findByClientIdAndCategoryIdAndEvaluationPointId(clientId, categoryId, pointId);
        
        return ResponseEntity.ok(evidenceList);
    }
}
