package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.fasterxml.jackson.annotation.JsonInclude;

import org.apache.el.stream.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/AdminHomepage")
@JsonInclude(JsonInclude.Include.NON_NULL)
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
    public ResponseEntity<?> findCompaniesById(@PathVariable Long id) {
        Company company = companyRepository.findByCompanyId(id);
        if (company == null) {
            return ResponseEntity.status(404).body("Company not found");
        }
        return ResponseEntity.ok(company);
    }
}