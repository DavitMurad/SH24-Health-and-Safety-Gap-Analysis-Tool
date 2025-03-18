package com.example.spring_app.Controllers;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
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
import com.example.spring_app.Controllers.CompanyController;
import com.example.spring_app.Email.EmailService;

import jakarta.annotation.PostConstruct;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

// @RestController
// @RequestMapping("/api/point")
// @CrossOrigin(origins = "http://localhost:3000")
// public class PointController {

//     @Autowired
//     PointCategoryReportRepository pcrRepository;

//     @Autowired
//     PointRepository pointRepository;

//     @Autowired
//     CategoryRepository catRepository;

//     @Autowired
//     AdminRepository adminRepository;

//     @Autowired 
//     CompanyRepository companyRepository;

//     @Autowired 
//     ReportRepository reportRepository;

//     @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointId}")
//     int findScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable Long pointId, @PathVariable int result){
//        PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
//         PointCategoryReport pcr = (PointCategoryReport) pcrRepository.findById(key).get();
//         return pcr.getResult();
//     }

//     @GetMapping("{categoryId}/questions")
//     List<Point> getCategoryQuestions(@PathVariable Long categoryId){
//         List<Point> questionList = pointRepository.findByCategoryId(categoryId);
//         return questionList;
//     }

//     @GetMapping("/{adminId}/{companyId}/{reportId}/{catSlug}/scores")
//     List<Integer> getScoresForCategory(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable String catSlug) {
//         Category cat = catRepository.findBySlug(catSlug);
//         List<PointCategoryReport> points = pcrRepository.findByAdminIdAndCategoryIdAndCompanyIdAndReportId(adminId, cat.getId(), companyId, reportId);
//         List<Integer> results = new ArrayList<>();
//         for (PointCategoryReport p:points){
//             results.add(p.getResult());
//         }
//         return results;
//     }

//     @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointTitle}/score")

//     Integer  getSpecificScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable String pointTitle) {
//         Point point = pointRepository.findByTitle(pointTitle);
//         Long pointId = point.getId();
//         PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
//         Optional pcr =  pcrRepository.findById(key);
//         if (pcr == null){
//             return -1;
//         }
//         else{
//             return ((PointCategoryReport) pcr.orElse(new PointCategoryReport())).getResult();
//         }
//     }

//     @PostMapping("/{adminId}/{id}/{result}")
//     public void updateScore(@PathVariable Long adminId, @PathVariable PointCategoryReportKey id, @PathVariable int result){
//        pcrRepository.updateResult(id, result);
//     }

//     @PostMapping("/{adminId}/{companyId}/{reportId}/{catId}/{pointId}/{result}")
//     public void updateScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable Long pointId, @PathVariable int result){
//        PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
//         pcrRepository.updateResult(key, result);
//     }

//     @PostMapping("/{adminId}/{companyId}/{reportId}/{catSlug}")
//     public void updateScores(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable String catSlug, @RequestBody Map<String, Map<String,String>> ratingSelections) throws Throwable{
//         Map<String,Integer> scoreConversion = new HashMap<>();
//         scoreConversion.put("exceptional",5);
//         scoreConversion.put("good",4);
//         scoreConversion.put("basic",3);
//         scoreConversion.put("needs-improvement",2);
//         scoreConversion.put("unsatisfactory",1);
//         Map<String,String> slugsMap = new HashMap<>();
//         slugsMap.put("H&S Policy", "policy");
//         slugsMap.put("H&S Management", "management");
//         slugsMap.put("H&S Documented System", "documentedsystem");
//         slugsMap.put("H&S Meetings", "meetings");
//         slugsMap.put("H&S Performance Measurement", "performancemeasurement");
//         slugsMap.put("H&S Committee & Representatives", "committeerepresentatives");
//         slugsMap.put("H&S Incident Investigation Process", "investigationprocess");
//         slugsMap.put("H&S Incident Reporting Process", "incidentreporting");
//         slugsMap.put("H&S Training Plan", "trainingplan");
//         slugsMap.put("Risk Management Process", "riskmanagementprocess");
//         slugsMap.put("H&S Audit & Inspection Process", "auditinspectionprocess");
//         slugsMap.put("H&S Improvement Planning", "improvementprocess");
//         for (Map.Entry<String,Map<String,String>> category: ratingSelections.entrySet()){
//             Map<String,String> results = category.getValue();
//             Category cat = catRepository.findBySlug(catSlug);
//             Long catId = cat.getId();
//             System.out.println(category.getKey());
//             Category c2 = catRepository.findBySlug(slugsMap.get(category.getKey()));
//             List<Point> points = cat.getQuestions();
//             if (catId == c2.getId()){
//             int counter = 0;
//             for (Map.Entry<String,String> result: results.entrySet()){
//                 Integer resultInt = scoreConversion.get(result.getValue());
//                 Point point = points.get(counter);
//                 System.out.println(point.getTitle());
//                 System.out.println(resultInt);
//                 PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, point.getId(), adminId);
//                 System.out.println("created key");
//                 if (pcrRepository.findById(key) == null){
//                     Company company = (Company) companyRepository.findById(companyId).orElseThrow(() -> new RuntimeException("Company not found"));
//                     Report report = (Report) reportRepository.findById(reportId).orElseThrow(() -> new RuntimeException("Report not found"));
//                     Admin admin = (Admin) adminRepository.findById(adminId).orElseThrow(() -> new RuntimeException("Admin not found"));
//                     System.out.println("here");
//                     PointCategoryReport pcr = new PointCategoryReport(company,report, cat, admin, point);
//                     System.out.println("created");
//                     pcr.setId(key);
//                     pcr.setAdmin(admin);
//                     pcr.setCategory(cat);
//                     pcr.setCompany(company);
//                     pcr.setReport(report);
//                     pcrRepository.save(pcr);
//                     System.out.println("Saved");
//                     pcrRepository.updateResult(key, resultInt);
//                     pcrRepository.save(pcr);
//                 }
//                 else{
//                 System.out.println("else");
//                 Optional obj = pcrRepository.findById(key);
//                 pcrRepository.updateResult(key, resultInt);
//                 pcrRepository.save((PointCategoryReport) obj.orElse(new PointCategoryReport()));
//             }
//             }
//         }
//         }

//     }

// }

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.*;

@RestController
@RequestMapping("/api/point")
@CrossOrigin(origins = "http://localhost:3000")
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

    // ✅ Fetch score for a specific PointCategoryReport
    // @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointId}")
    // public ResponseEntity<?> findScore(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable Long catId,
    // @PathVariable Long pointId) {

    // PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId,
    // reportId, pointId, adminId);
    // Optional<PointCategoryReport> pcr = pcrRepository.findById(key);

    // if (pcr.isPresent()) {
    // return ResponseEntity.ok(pcr.get().getResult());
    // } else {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Score not found");
    // }
    // }

    // // ✅ Fetch all questions (points) for a given category
    // @GetMapping("{categoryId}/questions")
    // public ResponseEntity<List<Point>> getCategoryQuestions(@PathVariable Long
    // categoryId) {
    // return ResponseEntity.ok(pointRepository.findByCategoryId(categoryId));
    // }

    // // ✅ Fetch all scores for a category
    // @GetMapping("/{adminId}/{companyId}/{reportId}/{catSlug}/scores")
    // public ResponseEntity<List<Integer>> getScoresForCategory(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable String catSlug) {

    // Category cat = catRepository.findBySlug(catSlug);
    // if (cat == null) {
    // return
    // ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
    // }

    // List<PointCategoryReport> points =
    // pcrRepository.findByAdminIdAndCategoryIdAndCompanyIdAndReportId(adminId,
    // cat.getId(), companyId, reportId);
    // List<Integer> results = new ArrayList<>();

    // for (PointCategoryReport p : points) {
    // results.add(p.getResult());
    // }

    // return ResponseEntity.ok(results);
    // }

    // // ✅ Fetch specific score for a question
    // @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointTitle}/score")
    // public ResponseEntity<Integer> getSpecificScore(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable Long catId,
    // @PathVariable String pointTitle) {

    // Point point = pointRepository.findByTitle(pointTitle);
    // if (point == null) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body(-1);
    // }

    // PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId,
    // reportId, point.getId(), adminId);
    // Optional<PointCategoryReport> pcr = pcrRepository.findById(key);

    // if (pcr.isPresent()) {
    // return ResponseEntity.ok(pcr.get().getResult());
    // } else {
    // return ResponseEntity.ok(-1);
    // }
    // }

    // // ✅ Update a specific score
    // @PostMapping("/{adminId}/{companyId}/{reportId}/{catId}/{pointId}/{result}")
    // public ResponseEntity<?> updateScore(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable Long catId,
    // @PathVariable Long pointId,
    // @PathVariable int result) {

    // PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId,
    // reportId, pointId, adminId);
    // Optional<PointCategoryReport> pcrOptional = pcrRepository.findById(key);

    // if (pcrOptional.isPresent()) {
    // PointCategoryReport pcr = pcrOptional.get();
    // pcr.setResult(result);
    // pcrRepository.save(pcr);
    // return ResponseEntity.ok("Score updated successfully");
    // } else {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Score entry not
    // found");
    // }
    // }

    // // ✅ Batch update scores
    // @PostMapping("/{adminId}/{companyId}/{reportId}/{catSlug}")
    // public ResponseEntity<?> updateScores(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable String catSlug,
    // @RequestBody Map<String, Map<String, String>> ratingSelections) {

    // Map<String, Integer> scoreConversion = new HashMap<>();
    // scoreConversion.put("exceptional", 5);
    // scoreConversion.put("good", 4);
    // scoreConversion.put("basic", 3);
    // scoreConversion.put("needs-improvement", 2);
    // scoreConversion.put("unsatisfactory", 1);

    // Category cat = catRepository.findBySlug(catSlug);
    // if (cat == null) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Category not
    // found");
    // }

    // List<Point> points = cat.getQuestions();
    // int counter = 0;

    // for (Map.Entry<String, Map<String, String>> categoryEntry :
    // ratingSelections.entrySet()) {
    // Map<String, String> results = categoryEntry.getValue();

    // for (Map.Entry<String, String> resultEntry : results.entrySet()) {
    // Integer resultInt = scoreConversion.get(resultEntry.getValue());
    // if (resultInt == null) {
    // continue;
    // }

    // if (counter >= points.size()) {
    // break;
    // }

    // Point point = points.get(counter);
    // counter++;

    // PointCategoryReportKey key = new PointCategoryReportKey(companyId,
    // cat.getId(), reportId, point.getId(), adminId);
    // Optional<PointCategoryReport> existingPcr = pcrRepository.findById(key);

    // if (existingPcr.isPresent()) {
    // PointCategoryReport pcr = existingPcr.get();
    // pcr.setResult(resultInt);
    // pcrRepository.save(pcr);
    // } else {
    // Optional<Company> companyOpt = companyRepository.findById(companyId);
    // Optional<Report> reportOpt = reportRepository.findById(reportId);
    // Optional<Admin> adminOpt = adminRepository.findById(adminId);

    // if (companyOpt.isEmpty() || reportOpt.isEmpty() || adminOpt.isEmpty()) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid company,
    // report, or admin");
    // }

    // PointCategoryReport newPcr = new PointCategoryReport(companyOpt.get(),
    // reportOpt.get(), cat, adminOpt.get(), point, resultInt);
    // newPcr.setResult(resultInt);
    // pcrRepository.save(newPcr);
    // }
    // }
    // }

    // return ResponseEntity.ok("Scores updated successfully");
    // }

    // @PostMapping("/{adminId}/{companyId}/{reportId}/{categoryId}/{pointId}/{score}")
    // public ResponseEntity<?> storeAdminScore(
    // @PathVariable Long adminId,
    // @PathVariable Long companyId,
    // @PathVariable Long reportId,
    // @PathVariable Long categoryId,
    // @PathVariable Long pointId,
    // @PathVariable int score) {

    // Optional<Admin> admin = adminRepository.findById(adminId);
    // Optional<Company> company = companyRepository.findById(companyId);
    // Optional<Report> report = reportRepository.findById(reportId);
    // Optional<Category> category = catRepository.findById(categoryId);
    // Optional<Point> point = pointRepository.findById(pointId);

    // if (admin.isEmpty() || company.isEmpty() || report.isEmpty() ||
    // category.isEmpty() || point.isEmpty()) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs
    // provided");
    // }

    // PointCategoryReportKey key = new PointCategoryReportKey(companyId, reportId,
    // categoryId, adminId, pointId);
    // Optional<PointCategoryReport> existingScore = pcrRepository.findById(key);

    // if (existingScore.isPresent()) {
    // PointCategoryReport pcr = existingScore.get();
    // pcr.setResult(score);
    // pcrRepository.save(pcr);
    // return ResponseEntity.ok("Score updated successfully");
    // } else {
    // PointCategoryReport newScore = new PointCategoryReport(company.get(),
    // report.get(), category.get(),
    // admin.get(), point.get());
    // newScore.setResult(score);
    // pcrRepository.save(newScore);
    // return ResponseEntity.status(HttpStatus.CREATED).body("New score saved
    // successfully");
    // }
    // }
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
    
        // ✅ Set `hasSummary` to true
        if (!company.getHasSummary()) {
            System.out.println("🔹 Updating hasSummary to true for Company ID: " + companyId);
            company.setHasSummary(true);
            companyRepository.save(company);
        }
    
        // ✅ Find client associated with this company and send email notification
        try {
            Optional<Client> clientOpt = clientRepository.findByCompanyId(companyId);
            
            if (clientOpt.isPresent()) {
                Client client = clientOpt.get();
                emailService.sendSubmissionNotificationEmail(
                    client.getEmail(),
                    client.getUsername(),  // Ensure Client has `getUsername()`
                    company.getName()
                );
                System.out.println("📧 Email notification sent to client: " + client.getEmail());
            } else {
                System.out.println("⚠️ No client found for company ID: " + companyId);
            }
        } catch (Exception e) {
            System.out.println("❌ Failed to send email notification: " + e.getMessage());
            // Do not return an error; continue with success response
        }
    
        System.out.println("✅ Scores processed successfully.");
        return ResponseEntity.status(HttpStatus.CREATED).body("Scores submitted successfully and hasSummary updated.");
    }
    
    
    

    @GetMapping("/{adminId}/{companyId}/{reportId}/{categoryId}/scores")
    public ResponseEntity<Map<Long, Integer>> getScores(
            @PathVariable Long adminId,
            @PathVariable Long companyId,
            @PathVariable Long reportId,
            @PathVariable Long categoryId) {
    
        System.out.println("🔹 Fetching scores for Admin ID: " + adminId + ", Company ID: " + companyId + ", Report ID: " + reportId + ", Category ID: " + categoryId);
    
        List<PointCategoryReport> scores = pcrRepository.findByAdminIdAndCategoryIdAndCompanyIdAndReportId(
                adminId, categoryId, companyId, reportId);
    
        Map<Long, Integer> scoreMap = new HashMap<>();
        for (PointCategoryReport pcr : scores) {
            scoreMap.put(pcr.getPoint().getId(), pcr.getScore()); 
        }
    
        System.out.printf("Returning Scores:", scoreMap);
        return ResponseEntity.ok(scoreMap);
    }
    






    // @GetMapping("/{companyId}/scores")
    // public ResponseEntity<?> getCompanyScores(@PathVariable Long companyId) {
    //     System.out.println("🔹 Fetching scores for Company ID: " + companyId);

    //     // Validate company exists
    //     Optional<Company> company = companyRepository.findById(companyId);
    //     if (company.isEmpty()) {
    //         System.out.println("❌ Company not found.");
    //         return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
    //     }

    //     // Fetch all scores for the given company
    //     List<PointCategoryReport> scores = pcrRepository.findByCompanyId(companyId);
    //     if (scores.isEmpty()) {
    //         System.out.println("❌ No scores found for this company.");
    //         return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No scores found");
    //     }
    //     Map<String, List<Map<String, Object>>> groupedScores = new HashMap<>();

    //     for (PointCategoryReport pcr : scores) {
    //         String categoryName = pcr.getCategory().getCategoryName();
    //         Map<String, Object> pointScore = new HashMap<>();
    //         pointScore.put("point", pcr.getPoint().getTitle());
    //         pointScore.put("score", pcr.getScore());

    //         groupedScores.computeIfAbsent(categoryName, k -> new ArrayList<>()).add(pointScore);
    //     }

    //     System.out.println("✅ Scores retrieved successfully.");
    //     return ResponseEntity.ok(groupedScores);
    // }

}
