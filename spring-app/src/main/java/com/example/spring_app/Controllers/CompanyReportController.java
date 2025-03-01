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

import org.apache.el.stream.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Year;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/companyreports")
@CrossOrigin(origins = "http://localhost:3000/AdminHomePage")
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
    public ResponseEntity<?> findCompanyBySlug(@PathVariable Long id) {
        List<CompanyReport> companyReports = companyReportRepository.findByAdminId(id);
        if (companyReports == null) {
            return ResponseEntity.status(404).body("Company not found");
        }
        return ResponseEntity.ok(companyReports);
    }

    @GetMapping("/reports/{id}")
    public ResponseEntity<?> findReportById(@PathVariable Long id) {
        java.util.Optional report = reportRepository.findById(id);
        if (report == null) {
            return ResponseEntity.status(404).body("Company not found");
        }
        return ResponseEntity.ok(report);
    }

    @PostMapping("{adminId}/newReport")
    public ResponseEntity<?> createNewReport(@RequestBody Long companyId, @PathVariable Long adminId){
        java.util.Optional company = companyRepository.findById(companyId);
        if (companyReportRepository.findByCompanyIdAndYear(companyId, (Integer) Year.now().getValue()) == null){
            Report report = new Report();
            reportRepository.save(report);
            CompanyReport cr = new CompanyReport((Company) company.orElse(new Company()), Year.now().getValue());
            CompanyReport savedCr = companyReportRepository.save(cr);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCr);
        }
        else{
            CompanyReport cr = companyReportRepository.findByCompanyIdAndYear(companyId, (Integer) Year.now().getValue());
            return ResponseEntity.status(HttpStatus.CREATED).body(cr);
        }
    }
    */

    @PostMapping("/newReport")
    public ResponseEntity<?> createNewReport(@RequestBody Map<String,Long> request){
        Long companyId = request.get("cid");
        System.out.println(companyId);
        Long adminId = request.get("user");
        System.out.println(adminId);
        java.util.Optional company = companyRepository.findById(companyId);
        java.util.Optional admin = adminRepository.findById(adminId);
        System.out.println(admin);
        if (companyReportRepository.findByCompanyIdAndYear(companyId, (Integer) Year.now().getValue()) == null){
            System.out.println("here");
            Report report = new Report();
            CompanyReport cr = new CompanyReport((Company) company.orElse(new Company()), Year.now().getValue(), (Admin) admin.orElse(new Admin()), report);
            cr.setId(new CompanyReportKey(companyId, report.getId(), adminId));
            CompanyReport savedCr = companyReportRepository.save(cr);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCr);
        }
        else{
            CompanyReport cr = companyReportRepository.findByCompanyIdAndYear(companyId, (Integer) Year.now().getValue());
            return ResponseEntity.status(HttpStatus.CREATED).body(cr);
        }
    }
    
}
