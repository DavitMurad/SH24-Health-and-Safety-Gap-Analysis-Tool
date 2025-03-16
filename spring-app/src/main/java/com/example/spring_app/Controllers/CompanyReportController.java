package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportKey;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Year;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/companyreports")
@CrossOrigin(origins = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io")
public class CompanyReportController {

    @Autowired
    private CompanyReportRepository companyReportRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private AdminRepository adminRepository;

    @GetMapping
    public ResponseEntity<List<CompanyReport>> getAllCompanies() {
        return ResponseEntity.ok(companyReportRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findCompanyByAdminId(@PathVariable Long id) {
        List<CompanyReport> companyReports = companyReportRepository.findByAdminId(id);
        if (companyReports == null || companyReports.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
        }
        return ResponseEntity.ok(companyReports);
    }

    @GetMapping("/reports/{id}")
    public ResponseEntity<?> findReportById(@PathVariable Long id) {
        Optional<Report> report = reportRepository.findById(id);
        if (report.isPresent()) {
            return ResponseEntity.ok(report.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Report not found");
        }
    }
    

    // @PostMapping("/{adminId}/newReport")
    // public ResponseEntity<?> createNewReport(@RequestBody Long companyId, @PathVariable Long adminId) {
    //     Optional<Company> company = companyRepository.findById(companyId);
    //     if (company.isEmpty()) {
    //         return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
    //     }

    //     Optional<Admin> admin = adminRepository.findById(adminId);
    //     if (admin.isEmpty()) {
    //         return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
    //     }

    //     CompanyReport existingReport = companyReportRepository.findByCompanyIdAndYear(companyId, Year.now().getValue());
    //     if (existingReport != null) {
    //         return ResponseEntity.status(HttpStatus.OK).body(existingReport);
    //     }

    //     Report report = new Report();
    //     reportRepository.save(report);

    //     CompanyReport newReport = new CompanyReport(company.get(), Year.now().getValue(), admin.get(), report);
    //     companyReportRepository.save(newReport);

    //     return ResponseEntity.status(HttpStatus.CREATED).body(newReport);
    // }
    @PostMapping("/newReport")
    public ResponseEntity<?> createNewReport(@RequestBody Map<String, Long> request) {
        Long companyId = request.get("cid");
        Long adminId = request.get("user");

        // ✅ Ensure required fields are present
        if (companyId == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Missing required field: 'cid'");
        }
        if (adminId == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Missing required field: 'user' (Admin ID)");
        }

        // ✅ Fetch and validate the company
        Optional<Company> companyOpt = companyRepository.findById(companyId);
        if (companyOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
        }
        Company company = companyOpt.get();

        // ✅ Fetch and validate the admin
        Optional<Admin> adminOpt = adminRepository.findById(adminId);
        if (adminOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        }
        Admin admin = adminOpt.get();

        // ✅ Check if a report already exists for the current year
        int currentYear = Year.now().getValue();
        CompanyReport existingReport = companyReportRepository.findByCompanyIdAndYear(companyId, currentYear);
        if (existingReport != null) {
            return ResponseEntity.status(HttpStatus.OK).body(existingReport);
        }

        // ✅ Create a new Report and save it
        Report report = new Report();
        reportRepository.save(report);

        // ✅ Create and set up the composite key
        CompanyReportKey reportKey = new CompanyReportKey();
        reportKey.setCompanyId(company.getId());
        reportKey.setReportId(report.getId());
        reportKey.setAdminId(admin.getId());

        // ✅ Create and save the new CompanyReport
        CompanyReport newReport = new CompanyReport(company, currentYear, admin, report);
        newReport.setId(reportKey);
        companyReportRepository.save(newReport);

        return ResponseEntity.status(HttpStatus.CREATED).body(newReport);
    }

    @GetMapping("/company/{companyId}/reportId")
    public ResponseEntity<?> getReportIdByCompany(@PathVariable Long companyId, @RequestHeader("Authorization") String token) {
        System.out.println("🔍 Received Token in Backend: " + token);

        Long reportId = companyReportRepository.findReportIdByCompanyId(companyId);

        if (reportId == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No report found for this company.");
        }

        return ResponseEntity.ok(Map.of("reportId", reportId));
    }
}
