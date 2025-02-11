package com.example.spring_app.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;

import jakarta.transaction.Transactional;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/client")
@CrossOrigin(origins = "http://localhost:3000")

public class ClientController {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @PostMapping("/register")
    public ResponseEntity<?> registerClient(@RequestBody Map<String, Object> requestBody) {
        System.out.println("➡️ Request received: " + requestBody);

        String email = (String) requestBody.get("email");
        String username = (String) requestBody.get("username");
        String phoneNumber = (String) requestBody.get("phoneNumber");

        if (clientRepository.findByEmail(email) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "error", "Email is already in use",
                    "email", email
            ));
        }

        @SuppressWarnings("unchecked")
        Map<String, Object> companyData = (Map<String, Object>) requestBody.get("company");

        if (companyData == null || companyData.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Company details are required"));
        }

        String companyName = (String) companyData.get("name");
        String companyAddress = (String) companyData.get("address");
        String companyIndustry = (String) companyData.get("industry");
        String companyEmail = (String) companyData.get("companyEmail");
        String website = (String) companyData.get("weg");

        System.out.println("➡️ Client Email: " + email);
        System.out.println("➡️ Company Email: " + companyEmail);
        System.out.println("➡️ Company Name: " + companyName);

        if (companyEmail == null || companyEmail.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Company email is required"));
        }

        if (companyName == null || companyName.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Company name is required"));
        }

        if (companyEmail == null || companyEmail.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Company email is required"));
        }

        Company company = companyRepository.findByName(companyName);
        if (company == null) {
            company = new Company();
            company.setName(companyName);
            company.setCompanyEmail(companyEmail);
            company.setSlug(companyName.toLowerCase().replaceAll(" ", "-"));
            company.setAddress(companyAddress);
            company.setWebsite(website);
            company.setIndustry(companyIndustry);
            companyRepository.save(company);
        }

        String setupToken = UUID.randomUUID().toString();

        Client client = new Client();
        client.setEmail(email);
        client.setUsername(username);
        client.setPhoneNumber(phoneNumber);
        client.setCompany(company);
        client.setPasswordSetupToken(setupToken);


        clientRepository.save(client);
        System.out.println("➡️ Client Email: " + email);

        System.out.println("Saving new client: " + client.getEmail());

        return ResponseEntity.ok(Map.of(
                "message", "Client registered successfully",
                "client", client));
    }

}