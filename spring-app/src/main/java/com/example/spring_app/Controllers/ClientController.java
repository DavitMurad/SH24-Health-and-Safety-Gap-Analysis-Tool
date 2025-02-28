package com.example.spring_app.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Email.EmailService;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;

import jakarta.mail.MessagingException;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/client")
@CrossOrigin(origins = "http://localhost:3000")
public class ClientController {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping("/register")
    public ResponseEntity<?> registerClient(@RequestBody Map<String, Object> requestBody) {
        System.out.println("➡️ Request received: " + requestBody);

        String email = (String) requestBody.get("email");
        String username = (String) requestBody.get("username");
        String phoneNumber = (String) requestBody.get("phoneNumber");

        if (clientRepository.findByEmail(email) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "error", "Email is already in use",
                    "email", email));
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
        String website = (String) companyData.get("website");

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
        String verificationToken = UUID.randomUUID().toString();

        Client client = new Client();
        client.setEmail(email);
        client.setUsername(username);
        client.setPhoneNumber(phoneNumber);
        client.setCompany(company);
        client.setPasswordSetupToken(setupToken);
        client.setVerificationToken(verificationToken);
        client.setVerified(false);
        client.setAddedDate(LocalDate.now());
        client.setHasSummary(false);
        clientRepository.save(client);

        System.out.println("➡️ Client Email: " + email);
        System.out.println("Saving new client: " + client.getEmail());
        System.out.println("Saved client with token: " + client.getVerificationToken());

        try {
            emailService.sendVerificationEmail(email, username, verificationToken);
        } catch (MessagingException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to send verification email");

        }

        return ResponseEntity.ok(Map.of(
                "message", "Client registered successfully",
                "client", client));
    }

    @GetMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam String token) {
        Client client = clientRepository.findByVerificationToken(token);

        if (client == null) {
            client = clientRepository.findByPasswordSetupToken(token);
            if (client != null && client.isVerified()) {
                return ResponseEntity.ok("Email already verified!");
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid verification token");
        }

        if (client.isVerified()) {
            return ResponseEntity.ok("Email already verified!");
        }

        client.setVerified(true);
        client.setVerificationToken(token);
        client.setHasSummary((Boolean) false);
        clientRepository.save(client);

        CompletableFuture.delayedExecutor(1, TimeUnit.MINUTES).execute(() -> {
            Client updatedClient = clientRepository.findByVerificationToken(token);
            if (updatedClient != null && updatedClient.isVerified()) {
                updatedClient.setVerificationToken(null);
                clientRepository.save(updatedClient);
            }
        });

        return ResponseEntity.ok("Email verified successfully!");
    }

    @GetMapping("/applied")
    public ResponseEntity<List<Client>> getAppliedClients() {
        List<Client> appliedClients = clientRepository.findByApprovedFalse()
                .stream()
                .filter(Client::isVerified)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appliedClients);
    }

    @PostMapping("/approve/{clientId}")
    public ResponseEntity<?> approveClient(@PathVariable Long clientId) {
        Client client = clientRepository.findById(clientId).orElse(null);
        if (client == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }

        if (!client.isVerified()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Client is not verified"));
        }

        // if (client.getPassword() != "") {
        // return ResponseEntity.badRequest().body(Map.of("error", "Client already has a
        // password set"));
        // }

        client.setApproved(true);

        String token = UUID.randomUUID().toString();
        client.setPasswordSetupToken(token);
        client.setTokenExpiration(Instant.now().plus(Duration.ofHours(24)));

        clientRepository.save(client);

        try {
            emailService.sendApprovalEmail(client.getEmail(), client.getUsername(), token);
        } catch (MessagingException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to send approval email"));
        }

        return ResponseEntity.ok(Map.of("message", "Client approved and password setup email sent"));
    }

    @PostMapping("/reject/{clientId}")
    public ResponseEntity<?> rejectClient(@PathVariable Long clientId) {
        Optional<Client> clientOptional = clientRepository.findById(clientId);

        if (clientOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");
        }

        Client client = clientOptional.get();

        String clientEmail = client.getEmail();
        String clientName = client.getUsername();
        String companyName = client.getCompany().getName();

        clientRepository.delete(client);

        try {
            emailService.sendRejectionEmail(clientEmail, clientName, companyName);
        } catch (MessagingException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Client rejected but failed to send rejection email.");
        }

        return ResponseEntity.ok(Map.of("message", "Client rejected and removed successfully"));
    }

    @GetMapping("/approved")
    public ResponseEntity<List<Map<String, Object>>> getApprovedClients() {
        List<Client> approvedClients = clientRepository.findByApprovedTrueAndVerifiedTrue();
        List<Map<String, Object>> clientList = approvedClients.stream()
                .map(client -> Map.of(
                        "id", client.getId(),
                        "company", Map.of(
                                "name", client.getCompany().getName()),
                        "dateApproved", client.getAddedDate()))
                .collect(Collectors.toList());

        return ResponseEntity.ok(clientList);

    }
}