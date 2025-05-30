package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.CategoryReport.CategoryReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io")
public class ReportController {

    @Autowired
    private CompanyReportRepository companyReportRepository;

    @Autowired
    private CategoryReportRepository categoryReportRepository;

    @GetMapping("/company/{slug}")
    public ResponseEntity<?> getCompanyReport(@PathVariable String slug) {
        CompanyReport report = companyReportRepository.findBySlug(slug);
        if (report == null) {
            return ResponseEntity.status(404).body("Company report not found");
        }
        return ResponseEntity.ok(report);
    }

    @GetMapping("/category/{slug}")
    public ResponseEntity<?> getCategoryReport(@PathVariable String slug) {
        CategoryReport report = categoryReportRepository.findBySlug(slug);
        if (report == null) {
            return ResponseEntity.status(404).body("Category report not found");
        }
        return ResponseEntity.ok(report);
    }
}