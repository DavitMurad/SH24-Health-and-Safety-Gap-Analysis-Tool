package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;

import org.apache.el.stream.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "http://localhost:3000/AdminHomePage")
public class CompanyController {

    @Autowired
    private CompanyRepository companyRepository;

    @GetMapping
    public ResponseEntity<List<Company>> getAllCompanies() {
        return ResponseEntity.ok(companyRepository.findAll());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<?> findCompanyBySlug(@PathVariable String slug) {
        Company company = companyRepository.findBySlug(slug);
        if (company == null) {
            return ResponseEntity.status(404).body("Company not found");
        }
        return ResponseEntity.ok(company);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<?> findCompanyById(@PathVariable Long id) {
        java.util.Optional company = companyRepository.findById(id);
        if (company == null) {
            return ResponseEntity.status(404).body("Company not found");
        }
        return ResponseEntity.ok(company);
    }
}