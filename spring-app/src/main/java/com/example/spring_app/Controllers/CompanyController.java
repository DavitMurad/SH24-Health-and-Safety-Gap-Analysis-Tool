package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.fasterxml.jackson.annotation.JsonInclude;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.HashMap;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/AdminHomepage")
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

    // Add this new method to your CompanyController.java

    @GetMapping("/with-status-v2") 
    public ResponseEntity<List<Map<String, Object>>> getCompaniesWithStatusV2() {
        List<Company> allCompanies = companyRepository.findAll();
        List<Map<String, Object>> companiesWithStatus = new ArrayList<>();
        
        for (Company company : allCompanies) {
            // A simpler approach - directly query for approved clients by company
            // Use a separate repository method that doesn't have the Optional issue
            boolean hasApprovedClient = false;
            try {
                List<Client> approvedClients = clientRepository.findByApprovedTrueAndVerifiedTrue();
                hasApprovedClient = approvedClients.stream()
                    .anyMatch(client -> client.getCompany() != null && 
                            client.getCompany().getId().equals(company.getId()));
            } catch (Exception e) {
                // Log the error but continue processing
                System.out.println("Error checking for approved clients: " + e.getMessage());
            }
            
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
}