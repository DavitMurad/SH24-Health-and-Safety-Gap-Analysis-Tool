package com.example.spring_app.Controllers;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;

import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Email.EmailService;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/api/point")
@CrossOrigin(origins = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io")
public class PointController {

    @Autowired
    private PointCategoryReportRepository pcrRepository;

    @Autowired
    private PointRepository pointRepository;

    @Autowired
    private CategoryRepository catRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping("/{adminId}/{companyId}/{reportId}/{categoryId}/submit")
    public ResponseEntity<?> submitScores(
            @PathVariable Long adminId,
            @PathVariable Long companyId,
            @PathVariable Long reportId,
            @PathVariable Long categoryId,
            @RequestBody Map<Long, Integer> scores) {

        System.out.println("🔹 Processing Scores Submission");
        System.out.println("🔹 Scores Received: " + scores);

        Optional<Admin> adminOpt = adminRepository.findById(adminId);
        Optional<Company> companyOpt = companyRepository.findById(companyId);
        Optional<Report> reportOpt = reportRepository.findById(reportId);
        Optional<Category> categoryOpt = catRepository.findById(categoryId);

        if (adminOpt.isEmpty() || companyOpt.isEmpty() || reportOpt.isEmpty() || categoryOpt.isEmpty()) {
            System.out.println("Invalid IDs provided.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs provided");
        }

        Admin admin = adminOpt.get();
        Company company = companyOpt.get();
        Report report = reportOpt.get();
        Category category = categoryOpt.get();

        for (Map.Entry<Long, Integer> entry : scores.entrySet()) {
            Long pointId = entry.getKey();
            int score = entry.getValue();

            Optional<Point> pointOpt = pointRepository.findById(pointId);
            if (pointOpt.isEmpty()) {
                System.out.println("Skipping invalid point ID: " + pointId);
                continue;
            }

            Point point = pointOpt.get();
            PointCategoryReportKey key = new PointCategoryReportKey(companyId, reportId, categoryId, adminId, pointId);
            Optional<PointCategoryReport> existingScore = pcrRepository.findById(key);

            if (existingScore.isPresent()) {
                System.out.println("Updating existing score for Point ID: " + pointId);
                PointCategoryReport pcr = existingScore.get();
                pcr.setScore(score);
                pcrRepository.save(pcr);
            } else {
                System.out.println("No existing score found. Inserting new record...");
                PointCategoryReport newScore = new PointCategoryReport(company, report, category, admin, point, score);
                pcrRepository.save(newScore);
            }
        }

        if (!company.getHasSummary()) {
            System.out.println("🔹 Updating hasSummary to true for Company ID: " + companyId);
            company.setHasSummary(true);
            companyRepository.save(company);
        }

        try {
            Optional<Client> clientOpt = clientRepository.findByCompanyId(companyId);

            if (clientOpt.isPresent()) {
                Client client = clientOpt.get();
                emailService.sendSubmissionNotificationEmail(
                        client.getEmail(),
                        client.getUsername(), 
                        company.getName());
                System.out.println("📧 Email notification sent to client: " + client.getEmail());
            } else {
                System.out.println("⚠️ No client found for company ID: " + companyId);
            }
        } catch (Exception e) {
            System.out.println("Failed to send email notification: " + e.getMessage());
        }

        System.out.println("Scores processed successfully.");
        return ResponseEntity.status(HttpStatus.CREATED).body("Scores submitted successfully and hasSummary updated.");
    }

    @GetMapping("/{adminId}/{companyId}/{reportId}/{categoryId}/scores")
    public ResponseEntity<Map<Long, Integer>> getScores(
            @PathVariable Long adminId,
            @PathVariable Long companyId,
            @PathVariable Long reportId,
            @PathVariable Long categoryId) {

        System.out.println("🔹 Fetching scores for Admin ID: " + adminId + ", Company ID: " + companyId
                + ", Report ID: " + reportId + ", Category ID: " + categoryId);

        List<PointCategoryReport> scores = pcrRepository.findByAdminIdAndCategoryIdAndCompanyIdAndReportId(
                adminId, categoryId, companyId, reportId);

        Map<Long, Integer> scoreMap = new HashMap<>();
        for (PointCategoryReport pcr : scores) {
            scoreMap.put(pcr.getPoint().getId(), pcr.getScore());
        }

        System.out.printf("Returning Scores:", scoreMap);
        return ResponseEntity.ok(scoreMap);
    }

    @GetMapping("/{pointId}")
    public ResponseEntity<?> getPointById(@PathVariable Long pointId) {
        
        Optional<Point> point = pointRepository.findById(pointId);
        // if (point.isEmpty()) {
        //     return ResponseEntity.status(HttpStatus.NOT_FOUND)
        //         .body(Map.of("error", "Point not found"));
        // }
        
        return ResponseEntity.ok(point.get());
    }
}
