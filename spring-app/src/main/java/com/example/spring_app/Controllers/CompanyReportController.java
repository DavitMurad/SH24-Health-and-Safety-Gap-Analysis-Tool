package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportKey;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Year;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/companyreports")
@CrossOrigin(origins = "http://localhost:3000")
public class CompanyReportController {

    @Autowired
    private CompanyReportRepository companyReportRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private ClientRepository clientRepository;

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
    // public ResponseEntity<?> createNewReport(@RequestBody Long companyId,
    // @PathVariable Long adminId) {
    // Optional<Company> company = companyRepository.findById(companyId);
    // if (company.isEmpty()) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
    // }

    // Optional<Admin> admin = adminRepository.findById(adminId);
    // if (admin.isEmpty()) {
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
    // }

    // CompanyReport existingReport =
    // companyReportRepository.findByCompanyIdAndYear(companyId,
    // Year.now().getValue());
    // if (existingReport != null) {
    // return ResponseEntity.status(HttpStatus.OK).body(existingReport);
    // }

    // Report report = new Report();
    // reportRepository.save(report);

    // CompanyReport newReport = new CompanyReport(company.get(),
    // Year.now().getValue(), admin.get(), report);
    // companyReportRepository.save(newReport);

    // return ResponseEntity.status(HttpStatus.CREATED).body(newReport);
    // }
    @PostMapping("/newReport")
    public ResponseEntity<?> createNewReport(@RequestBody Map<String, Object> request) {
        Long companyId = ((Number) request.get("cid")).longValue();
        Long adminId = ((Number) request.get("user")).longValue();

        // Optional parameter for year, default to current year if not provided
        int targetYear = request.containsKey("year") ? ((Number) request.get("year")).intValue()
                : Year.now().getValue();

        // ✅ Fetch and validate company
        Optional<Company> companyOpt = companyRepository.findById(companyId);
        if (companyOpt.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
        Company company = companyOpt.get();

        // ✅ Fetch and validate admin
        Optional<Admin> adminOpt = adminRepository.findById(adminId);
        if (adminOpt.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        Admin admin = adminOpt.get();

        // ✅ Check if a report already exists for the target year
        CompanyReport existingReportForYear = companyReportRepository.findByCompanyIdAndYear(companyId, targetYear);
        if (existingReportForYear != null) {
            System.out.println("🔄 Report already exists for year " + targetYear);
            return ResponseEntity.status(HttpStatus.OK).body(existingReportForYear);
        }

        // ✅ Get the latest report (if any)
        CompanyReport latestReport = companyReportRepository.findByCompanyId(companyId)
                .stream()
                .max(Comparator.comparingInt(CompanyReport::getYear))
                .orElse(null);

        // ✅ Check if we need to reset hasSummary based on year difference
        if (latestReport != null) {
            int lastYear = latestReport.getYear();

            // If creating a report for a new year (and there's a gap), reset hasSummary
            if (targetYear > lastYear && targetYear - lastYear >= 1) {
                System.out.println("⚠️ Creating report for new year: " + targetYear +
                        " (last report year: " + lastYear + ")");

                // Only reset hasSummary if it's not already false
                if (company.getHasSummary()) {
                    company.setHasSummary(false);
                    companyRepository.save(company);
                    System.out.println("⚠️ Reset hasSummary to false for company: " + company.getId());
                }
            }
        }

        // ✅ Create a new report for the target year
        Report report = new Report();
        reportRepository.save(report);

        // ✅ Create and properly set the composite key
        CompanyReportKey reportKey = new CompanyReportKey(company.getId(), report.getId(), admin.getId());

        // ✅ Create and save the new CompanyReport with composite key
        CompanyReport newReport = new CompanyReport(company, targetYear, admin, report);
        newReport.setId(reportKey); // 🔹 Set the composite key explicitly
        companyReportRepository.save(newReport);

        System.out.println("✅ Created new report for year: " + targetYear);
        return ResponseEntity.status(HttpStatus.CREATED).body(newReport);
    }

    @GetMapping("/company/{companyId}/reportId")
    public ResponseEntity<?> getReportIdByCompany(@PathVariable Long companyId,
            @RequestHeader("Authorization") String token) {
        System.out.println("🔍 Received Token in Backend: " + token);

        Long reportId = companyReportRepository.findReportIdByCompanyId(companyId).orElse(null);

        // if (reportId == null) {
        // return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No report found for
        // this company.");
        // }

        return ResponseEntity.ok(Map.of("reportId", reportId));
    }

    @GetMapping("/company/{companyId}/reports")
    public ResponseEntity<List<Map<String, Object>>> getPastReports(@PathVariable Long companyId) {
        System.out.println("📡 Fetching past reports for company: " + companyId);

        // Retrieve all reports for the given company
        List<CompanyReport> reports = companyReportRepository.findByCompanyId(companyId);

        if (reports.isEmpty()) {
            System.out.println("❌ No reports found for company: " + companyId);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.emptyList());
        }

        // Convert reports to a JSON-friendly format
        List<Map<String, Object>> reportSummaries = reports.stream()
                .map(report -> {
                    Map<String, Object> reportMap = new HashMap<>();
                    reportMap.put("year", report.getYear());
                    reportMap.put("companyId", report.getCompany().getId());
                    reportMap.put("reportId", report.getReport() != null ? report.getReport().getId() : null);
                    reportMap.put("title", report.getReport() != null ? report.getReport().getTitle()
                            : "Untitled Report");
                    return reportMap;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(reportSummaries);
    }

    @GetMapping("/company/{companyId}/latest-report")
    public ResponseEntity<Map<String, Object>> getLatestReport(@PathVariable Long companyId) {
        System.out.println("📡 Fetching latest report for company: " + companyId);

        Optional<CompanyReport> latestReport = companyReportRepository.findByCompanyId(companyId)
                .stream()
                .max(Comparator.comparingInt(CompanyReport::getYear));

        if (latestReport.isEmpty()) {
            System.out.println("❌ No reports found for company: " + companyId);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "No reports found"));
        }

        Map<String, Object> response = Map.of(
                "reportId", latestReport.get().getReport().getId(),
                "year", latestReport.get().getYear());

        return ResponseEntity.ok(response);
    }
}