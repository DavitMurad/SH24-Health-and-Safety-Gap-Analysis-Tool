package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.fasterxml.jackson.annotation.JsonInclude;

import org.apache.el.stream.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.ArrayList;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "http://localhost:3000/AdminHomePage")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CompanyController {

    @Autowired
    private CompanyRepository companyRepository;
    
    @Autowired
    private ClientRepository clientRepository;

    @GetMapping
    public ResponseEntity<List<Company>> getAllCompanies() {
        return ResponseEntity.ok(companyRepository.findAll());
    }
    
    // New endpoint to get companies with their approval status
    @GetMapping("/with-status")
    public ResponseEntity<List<Map<String, Object>>> getCompaniesWithStatus() {
        List<Company> allCompanies = companyRepository.findAll();
        List<Map<String, Object>> companiesWithStatus = new ArrayList<>();
        
        for (Company company : allCompanies) {
            // Find any approved clients for this company
            boolean hasApprovedClient = clientRepository.findByCompanyId(company.getId())
                .stream()
                .anyMatch(client -> client.isApproved() && client.isVerified());
            
            Map<String, Object> companyWithStatus = new HashMap<>();
            companyWithStatus.put("id", company.getId());
            companyWithStatus.put("name", company.getName());
            companyWithStatus.put("addedDate", company.getAddedDate() != null ? 
                                company.getAddedDate().toString() : "");
            companyWithStatus.put("hasSummary", company.getHasSummary());
            companyWithStatus.put("approved", hasApprovedClient);
            
            companiesWithStatus.add(companyWithStatus);
        }
        
        return ResponseEntity.ok(companiesWithStatus);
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