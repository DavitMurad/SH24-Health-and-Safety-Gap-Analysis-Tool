package com.example.spring_app.Controllers;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementAction;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementActionRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

@RestController
@RequestMapping("/api/improvement")
public class ImprovementActionController {

    private final ImprovementActionRepository improvementActionRepository;
    private final ClientRepository clientRepository;
    private final CategoryRepository categoryRepository;
    private final PointRepository pointRepository;
    private final CompanyRepository companyRepository;
    private final ReportRepository reportRepository;

    @Autowired
    public ImprovementActionController(
        ReportRepository reportRepository,
        ImprovementActionRepository improvementActionRepository,
        ClientRepository clientRepository,
        CategoryRepository categoryRepository,
        PointRepository pointRepository,
        CompanyRepository companyRepository) {

        this.improvementActionRepository = improvementActionRepository;
        this.clientRepository = clientRepository;
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
        this.companyRepository = companyRepository;
        this.reportRepository = reportRepository;
        
    }
    // @PostMapping("/submit")
    // public ResponseEntity<?> submitImprovementAction(
    //     @RequestParam(required = false) Long clientId,  // ✅ Keep clientId optional
    //     @RequestParam Long categoryId,
    //     @RequestParam Long companyId,
    //     @RequestParam Long pointId,
    //     @RequestParam String actionDescription) {
    
    //     System.out.println("📡 Receiving Improvement Action Submission:");
    //     System.out.println("   ✅ Client ID: " + clientId);
    //     System.out.println("   ✅ Category ID: " + categoryId);
    //     System.out.println("   ✅ Company ID: " + companyId);
    //     System.out.println("   ✅ Point ID: " + pointId);
    //     System.out.println("   ✅ Action Description: " + actionDescription);
    
    //     try {
    //         Optional<Client> client = (clientId != null) ? clientRepository.findById(clientId) : Optional.empty();
    //         Optional<Category> category = categoryRepository.findById(categoryId);
    //         Optional<Point> point = pointRepository.findById(pointId);
    //         Optional<Company> company = companyRepository.findById(companyId);
    
    //         if (company.isEmpty() || category.isEmpty() || point.isEmpty()) {
    //             System.out.println("❌ ERROR: Invalid IDs Provided!");
    //             return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs provided");
    //         }
    
    //         // 🔹 Create and save the improvement action
    //         ImprovementAction action = new ImprovementAction(company.get(), category.get(), point.get(), actionDescription);
    //         client.ifPresent(action::setClient);  // ✅ Only set client if available
    //         improvementActionRepository.save(action);
    
    //         System.out.println("✅ Improvement Action Saved Successfully!");
    //         return ResponseEntity.status(HttpStatus.CREATED).body("Improvement action saved successfully!");
    
    //     } catch (Exception e) {
    //         System.out.println("❌ ERROR Saving Improvement Action: " + e.getMessage());
    //         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving improvement action: " + e.getMessage());
    //     }
    // }

    @PostMapping("/submit")
public ResponseEntity<?> submitImprovementAction(
    @RequestParam Long categoryId,
    @RequestParam Long companyId,
    @RequestParam Long pointId,
    @RequestParam Long reportId,  // ✅ Added Report ID
    @RequestParam String actionDescription) {

    System.out.println("📡 Receiving Improvement Action Submission:");
    System.out.println("   ✅ Company ID: " + companyId);
    System.out.println("   ✅ Category ID: " + categoryId);
    System.out.println("   ✅ Point ID: " + pointId);
    System.out.println("   ✅ Report ID: " + reportId);
    System.out.println("   ✅ Action Description: " + actionDescription);

    try {
        Optional<Category> category = categoryRepository.findById(categoryId);
        Optional<Point> point = pointRepository.findById(pointId);
        Optional<Company> company = companyRepository.findById(companyId);
        Optional<Report> report = reportRepository.findById(reportId);  // ✅ Validate Report ID

        if (company.isEmpty() || category.isEmpty() || point.isEmpty() || report.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs provided");
        }

        // 🔹 Create and save the improvement action
        ImprovementAction action = new ImprovementAction(
            company.get(), category.get(), point.get(), report.get(), actionDescription);
        
        improvementActionRepository.save(action);

        System.out.println("✅ Improvement Action Saved Successfully!");
        return ResponseEntity.status(HttpStatus.CREATED).body("Improvement action saved successfully!");

    } catch (Exception e) {
        System.out.println("❌ ERROR Saving Improvement Action: " + e.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving improvement action: " + e.getMessage());
    }
}


    // @GetMapping("/point/{companyId}/{pointId}")
    // public ResponseEntity<List<ImprovementAction>> getImprovementActionsByPoint(
    //         @PathVariable Long companyId, 
    //         @PathVariable Long pointId) {
    
    //     List<ImprovementAction> actions = improvementActionRepository.findByCompanyIdAndPointId(companyId, pointId);
        
    //     // if (actions.isEmpty()) {
    //     //     return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
    //     // }
    
    //     return ResponseEntity.ok(actions);
    // }

    @GetMapping("/point/{companyId}/{pointId}/{reportId}")
public ResponseEntity<List<ImprovementAction>> getImprovementActionsByPoint(
        @PathVariable Long companyId, 
        @PathVariable Long pointId,
        @PathVariable Long reportId) {

    List<ImprovementAction> actions = improvementActionRepository
        .findByCompanyIdAndPointIdAndReportId(companyId, pointId, reportId);

    return ResponseEntity.ok(actions);
}

    
}