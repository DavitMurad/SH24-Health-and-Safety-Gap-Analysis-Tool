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
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.spring_app.Controllers.UnifiedEvaluationController.EvidenceResponse;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.EvidenceBy.EvidenceBy;
import com.example.spring_app.Entities.EvidenceBy.EvidenceByRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;


@RestController
@RequestMapping("/api/evidence")
public class EvaluationController {

    private final EvidenceByRepository evidenceByRepository;
    private final ClientRepository clientRepository;
    private final CategoryRepository categoryRepository;
    private final PointRepository pointRepository;
    private final CompanyRepository companyRepository;
    private ReportRepository reportRepository;
    private static final String UPLOAD_DIR = "uploads/";

    @Autowired
    public EvaluationController(EvidenceByRepository evidenceByRepository, ClientRepository clientRepository,
                                 CategoryRepository categoryRepository, PointRepository pointRepository, CompanyRepository companyRepository, ReportRepository reportRepository) {
        this.evidenceByRepository = evidenceByRepository;
        this.clientRepository = clientRepository;
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
        this.companyRepository = companyRepository;
        this.reportRepository = reportRepository;
    }
    // @PostMapping("/submit")
    // public ResponseEntity<?> submitEvidence(
    // @RequestParam(required = false) Long clientId, // <-- Marked as optional for
    // debugging
    // @RequestParam Long categoryId,
    // @RequestParam Long pointId,
    // @RequestParam Long companyId,
    // @RequestParam(required = false) String adminComment,
    // @RequestParam(value = "file", required = false) MultipartFile file) {

    // System.out.println("🧐 Received Evidence Submission:");
    // System.out.println("✅ Received Client ID: " + clientId);
    // System.out.println("✅ Received Company ID: " + companyId);
    // System.out.println("✅ Received Category ID: " + categoryId);
    // System.out.println("✅ Received Point ID: " + pointId);
    // System.out.println("✅ Admin Comment: " + adminComment);
    // System.out.println("✅ File: " + (file != null ? file.getOriginalFilename() :
    // "No file uploaded"));

    // // if (clientId == null) {
    // // System.out.println("❌ Client ID is missing from request!");
    // // return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Client ID is
    // required!");
    // // }

    // try {
    // // Client client = clientRepository.findById(clientId)
    // // .orElseThrow(() -> new IllegalArgumentException("Invalid Client ID
    // provided: " + clientId));

    // Company company = companyRepository.findById(companyId)
    // .orElseThrow(() -> new IllegalArgumentException("Invalid Company ID provided:
    // " + companyId));

    // Category category = categoryRepository.findById(categoryId)
    // .orElseThrow(() -> new IllegalArgumentException("Invalid Category ID
    // provided: " + categoryId));

    // Point point = pointRepository.findById(pointId)
    // .orElseThrow(() -> new IllegalArgumentException("Invalid Point ID provided: "
    // + pointId));

    // String filePath = null;
    // if (file != null && !file.isEmpty()) {
    // Path uploadPath = Paths.get(UPLOAD_DIR);
    // if (!Files.exists(uploadPath)) {
    // Files.createDirectories(uploadPath);
    // }

    // String filename = UUID.randomUUID().toString() + "_" +
    // file.getOriginalFilename();
    // Path fileLocation = uploadPath.resolve(filename);
    // Files.copy(file.getInputStream(), fileLocation,
    // StandardCopyOption.REPLACE_EXISTING);

    // filePath = UPLOAD_DIR + filename;
    // }

    // EvidenceBy evidence = new EvidenceBy(category, company, point, adminComment,
    // filePath);
    // evidenceByRepository.save(evidence);

    // System.out.println("✅ Evidence saved successfully!");
    // return ResponseEntity.status(HttpStatus.CREATED).body("Evidence submitted
    // successfully!");

    // } catch (Exception e) {
    // System.out.println("❌ Error saving evidence: " + e.getMessage());
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error
    // saving evidence: " + e.getMessage());
    // }
    // }

    // @GetMapping("/point/{companyId}/{pointId}")
    // public ResponseEntity<?> getLatestEvidenceByCompanyAndPoint(@PathVariable
    // Long companyId, @PathVariable Long pointId) {
    // System.out.println("🔹 Fetching evidence for Company ID: " + companyId + ",
    // Point ID: " + pointId);

    // List<EvidenceBy> evidenceList =
    // evidenceByRepository.findByCompanyIdAndPointId(companyId, pointId);

    // if (evidenceList.isEmpty()) {
    // System.out.println("⚠️ No evidence found for Company ID: " + companyId + "
    // and Point ID: " + pointId);
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No evidence
    // found.");
    // }

    // return ResponseEntity.ok(evidenceList);
    // }

    // ✅ Fetch evidence for a specific company, point, and report
    @GetMapping("/point/{companyId}/{pointId}/{reportId}")
    public ResponseEntity<?> getEvidence(
            @PathVariable Long companyId,
            @PathVariable Long pointId,
            @PathVariable Long reportId) {

        List<EvidenceBy> evidenceList = evidenceByRepository.findByCompanyIdAndPointIdAndReportId(companyId, pointId,
                reportId);

                if (evidenceList.isEmpty()) {
                    return ResponseEntity.ok(Collections.emptyList()); // ✅ Return an empty array instead of an error
                }

        return ResponseEntity.ok(evidenceList);
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitEvidence(
            @RequestParam("companyId") Long companyId,
            @RequestParam("categoryId") Long categoryId,
            @RequestParam("pointId") Long pointId,
            @RequestParam("reportId") Long reportId,
            @RequestParam("adminComment") String adminComment,
            @RequestParam(value = "file", required = false) MultipartFile file) {
    
        try {
            // Fetch entities using their IDs
            Company company = companyRepository.findById(companyId)
                    .orElseThrow(() -> new IllegalArgumentException("Company not found with ID: " + companyId));
    
            Category category = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new IllegalArgumentException("Category not found with ID: " + categoryId));
    
            Point point = pointRepository.findById(pointId)
                    .orElseThrow(() -> new IllegalArgumentException("Point not found with ID: " + pointId));
    
            Report report = (Report) reportRepository.findById(reportId)
                    .orElseThrow(() -> new IllegalArgumentException("Report not found with ID: " + reportId));
    
            EvidenceBy evidence = new EvidenceBy();
            evidence.setCompany(company);
            evidence.setCategory(category);
            evidence.setPoint(point);
            evidence.setReport(report);
            evidence.setAdminComment(adminComment);
    
            if (file != null && !file.isEmpty()) {
                Path uploadPath = Paths.get(UPLOAD_DIR);
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }
    
                String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
                Path fileLocation = uploadPath.resolve(filename);
                Files.copy(file.getInputStream(), fileLocation, StandardCopyOption.REPLACE_EXISTING);
    
                String filePath = UPLOAD_DIR + filename;
                
                // Set the file URL on the evidence object
                evidence.setEvidenceFileUrl(filePath);
                
                // Log file information for debugging
                System.out.println("✅ File saved to: " + filePath);
                System.out.println("✅ Original filename: " + file.getOriginalFilename());
                System.out.println("✅ Generated filename: " + filename);
            } else {
                System.out.println("ℹ️ No file was uploaded");
            }
    
            // Save and log the evidence object
            EvidenceBy savedEvidence = evidenceByRepository.save(evidence);
            System.out.println("✅ Evidence saved with ID: " + savedEvidence.getId());
            
            // Log what was actually saved to the database
            System.out.println("✅ Evidence file URL saved: " + savedEvidence.getEvidenceFileUrl());
    
            return ResponseEntity.status(HttpStatus.CREATED).body("✅ Evidence submitted successfully!");
    
        } catch (Exception e) {
            System.err.println("❌ Error submitting evidence: " + e.getMessage());
            e.printStackTrace();  // Add this to see the full stack trace in logs
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
    
    
    

    @GetMapping("/download/{fileName:.+}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName) {
        try {
            Path filePath = Paths.get(UPLOAD_DIR).resolve(fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (!resource.exists()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}

