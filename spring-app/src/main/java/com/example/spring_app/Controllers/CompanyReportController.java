package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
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

    @GetMapping("/updatestatus") //this can be used to update the status of the Report
    public String getMethodName(@RequestParam String param) {
        return new String();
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
    
}
