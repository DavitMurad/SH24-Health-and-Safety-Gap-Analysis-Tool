package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

import org.apache.el.stream.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Year;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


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

    @PostMapping("/newReport/{companyId}")
    public void createNewReport(@RequestBody Long companyId){
        java.util.Optional company = companyRepository.findById(companyId);
        Report report = new Report();
        //reportRepository.save(report);
        //@SuppressWarnings("unchecked")
        CompanyReport cr = new CompanyReport((Company) company.orElse(new Company()), Year.now().getValue());
        companyReportRepository.save(cr);
    }
    
}
