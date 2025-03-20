package com.example.spring_app.Controllers;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Collections;
import java.util.List;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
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
            CategoryRepository categoryRepository, PointRepository pointRepository, CompanyRepository companyRepository,
            ReportRepository reportRepository) {
        this.evidenceByRepository = evidenceByRepository;
        this.clientRepository = clientRepository;
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
        this.companyRepository = companyRepository;
        this.reportRepository = reportRepository;
    }

    @GetMapping("/point/{companyId}/{pointId}/{reportId}")
    public ResponseEntity<?> getEvidence(
            @PathVariable Long companyId,
            @PathVariable Long pointId,
            @PathVariable Long reportId) {

        List<EvidenceBy> evidenceList = evidenceByRepository.findByCompanyIdAndPointIdAndReportId(companyId, pointId,
                reportId);

        if (evidenceList.isEmpty()) {
            return ResponseEntity.ok(Collections.emptyList());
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
            
                evidence.setEvidenceFileUrl(filename);
            
                System.out.println("File saved to: " + fileLocation.toString());
                System.out.println("Stored in DB as: " + filename);
            } else {
                System.out.println("ℹ️ No file was uploaded");
            }

            EvidenceBy savedEvidence = evidenceByRepository.save(evidence);
            System.out.println("Evidence saved with ID: " + savedEvidence.getId());

            System.out.println("Evidence file URL saved: " + savedEvidence.getEvidenceFileUrl());

            return ResponseEntity.status(HttpStatus.CREATED).body("Evidence submitted successfully!");

        } catch (Exception e) {
            System.err.println("Error submitting evidence: " + e.getMessage());
            e.printStackTrace(); 
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/download/{fileName:.+}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName) {
        try {
            Path filePath = Paths.get(UPLOAD_DIR).resolve(fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());
    
            if (!resource.exists() || !resource.isReadable()) {
                System.err.println("❌ File not found: " + filePath);
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }
    
            System.out.println("📥 Downloading file: " + filePath);
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                    .body(resource);
        } catch (Exception e) {
            System.err.println("❌ Error downloading file: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
}
