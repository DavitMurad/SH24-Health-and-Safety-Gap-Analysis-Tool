package com.example.spring_app.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.example.spring_app.Email.EmailService;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.fasterxml.jackson.annotation.JsonInclude;

import jakarta.mail.MessagingException;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/client")
@CrossOrigin(origins = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ClientController {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private PointCategoryReportRepository pcrRepository;

    @Autowired
    private CategoryRepository categoryRepository;


    @Autowired
    private EmailService emailService;

    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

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

        System.out.println("✅ Registered Company ID: " + company.getId());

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
        client.setApproved(false);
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

    @PostMapping("/forgot-password")
public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {
    String email = request.get("email");

    // Check if user is a Client
    Client client = clientRepository.findByEmail(email);
    if (client != null) {
        return processPasswordReset(client.getEmail(), client.getId(), "client");
    }

    // Check if user is an Admin
    Admin admin = adminRepository.findByEmail(email);
    if (admin != null) {
        return processPasswordReset(admin.getEmail(), admin.getId(), "admin");
    }

    // If no user is found
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Email not registered"));
}

/**
 * Generates a reset token and sends an email for password reset.
 */
private ResponseEntity<?> processPasswordReset(String email, Long userId, String userType) {
    String resetToken = UUID.randomUUID().toString();
    
    if ("client".equals(userType)) {
        Client client = clientRepository.findById(userId).orElse(null);
        if (client == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");

        client.setPasswordSetupToken(resetToken);
        client.setTokenExpiration(Instant.now().plus(Duration.ofHours(1)));
        clientRepository.save(client);
    } else if ("admin".equals(userType)) {
        Admin admin = adminRepository.findById(userId).orElse(null);
        if (admin == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");

        admin.setPasswordSetupToken(resetToken);
        admin.setTokenExpiration(Instant.now().plus(Duration.ofHours(1)));
        adminRepository.save(admin);
    }

    try {
        emailService.sendResetPasswordEmail(email, resetToken);
    } catch (MessagingException e) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Failed to send reset email"));
    }

    return ResponseEntity.ok(Map.of("message", "Password reset link sent"));
}

@PostMapping("/reset-password")
public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
    String token = request.get("token");
    String newPassword = request.get("password");

    // Check if the token belongs to a Client
    Client client = clientRepository.findByPasswordSetupToken(token);
    if (client != null) {
        return updateUserPassword(client, newPassword, "client");
    }

    // Check if the token belongs to an Admin
    Admin admin = adminRepository.findByPasswordSetupToken(token);
    if (admin != null) {
        return updateUserPassword(admin, newPassword, "admin");
    }

    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid or expired reset token"));
}

/**
 * Updates the user's password and removes the reset token.
 */
private ResponseEntity<?> updateUserPassword(Object user, String newPassword, String userType) {
    if ("client".equals(userType)) {
        Client client = (Client) user;
        if (client.getTokenExpiration() == null || Instant.now().isAfter(client.getTokenExpiration())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Reset token expired"));
        }

        client.setPassword(passwordEncoder.encode(newPassword));
        client.setPasswordSetupToken(null);
        client.setTokenExpiration(null);
        clientRepository.save(client);
    } else if ("admin".equals(userType)) {
        Admin admin = (Admin) user;
        if (admin.getTokenExpiration() == null || Instant.now().isAfter(admin.getTokenExpiration())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Reset token expired"));
        }

        admin.setPassword(passwordEncoder.encode(newPassword));
        admin.setPasswordSetupToken(null);
        admin.setTokenExpiration(null);
        adminRepository.save(admin);
    }

    return ResponseEntity.ok(Map.of("message", "Password reset successful"));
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
        // Retrieve all clients, then filter for:
        // - Not approved (pending)
        // - Verified
        // - Not rejected (rejectedAt is null)
        List<Client> appliedClients = clientRepository.findAll()
                .stream()
                .filter(client -> !client.isApproved() && client.isVerified() && client.getRejectedAt() == null)
                .collect(Collectors.toList());
        return ResponseEntity.ok(appliedClients);
    }

    @PostMapping("/approve/{clientId}")
    public ResponseEntity<?> approveClient(@PathVariable Long clientId) {
        Optional<Client> clientOpt = clientRepository.findById(clientId);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }
        Client client = clientOpt.get();

        if (!client.isVerified()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Client is not verified"));
        }

        client.setApproved(true);
        // Clear any rejection status if present
        client.setRejectedAt(null);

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

    // UPDATED: Reject client by marking as rejected instead of deletion
    @PostMapping("/reject/{clientId}")
    public ResponseEntity<?> rejectClient(@PathVariable Long clientId) {
        Optional<Client> clientOpt = clientRepository.findById(clientId);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");
        }
        Client client = clientOpt.get();

        // Instead of deleting, set the rejectedAt timestamp
        client.setRejectedAt(Instant.now());
        clientRepository.save(client);

        String clientEmail = client.getEmail();
        String clientName = client.getUsername();
        String companyName = client.getCompany().getName();

        try {
            emailService.sendRejectionEmail(clientEmail, clientName, companyName);
        } catch (MessagingException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Client rejected but failed to send rejection email.");
        }

        return ResponseEntity.ok(Map.of("message", "Client rejected successfully"));
    }

    @GetMapping("/rejected")
    public ResponseEntity<List<Client>> getRejectedClients() {
        List<Client> rejectedClients = clientRepository.findAll()
                .stream()
                .filter(client -> client.getRejectedAt() != null)
                .collect(Collectors.toList());
        return ResponseEntity.ok(rejectedClients);
    }

    @PostMapping("/reinstate/{clientId}")
    public ResponseEntity<?> reinstateClient(@PathVariable Long clientId) {
        Optional<Client> clientOpt = clientRepository.findById(clientId);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");
        }
        Client client = clientOpt.get();

        client.setRejectedAt(null);
        client.setApproved(false);
        clientRepository.save(client);

        return ResponseEntity.ok(Map.of("message", "Client reinstated successfully"));
    }

    @DeleteMapping("/permanent-reject/{clientId}")
    public ResponseEntity<?> permanentRejectClient(@PathVariable Long clientId) {
        Optional<Client> clientOpt = clientRepository.findById(clientId);
        if (clientOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");
        }
        Client client = clientOpt.get();
        clientRepository.delete(client);
        return ResponseEntity.ok(Map.of("message", "Client permanently rejected and removed"));
    }

    @GetMapping("/approved")
    public ResponseEntity<List<Map<String, Object>>> getApprovedClients() {
        List<Client> approvedClients = clientRepository.findByApprovedTrueAndVerifiedTrue();
        List<Map<String, Object>> clientList = approvedClients.stream()
                .map(client -> Map.of(
                        "id", client.getId(),
                        "company", Map.of("name", client.getCompany().getName()),
                        "dateApproved", client.getAddedDate()))
                .collect(Collectors.toList());

        return ResponseEntity.ok(clientList);
    }

   
    @GetMapping("/{companyId}/scores")
    public ResponseEntity<?> getCompanyScores(@PathVariable Long companyId) {
        Optional<Company> company = companyRepository.findById(companyId);

        if (company.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
        }

        List<PointCategoryReport> evaluations = pcrRepository.findByCompanyId(companyId);

        if (evaluations.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No reports available for this company");
        }

        List<Map<String, Object>> scores = new ArrayList<>();

        for (PointCategoryReport eval : evaluations) {
            Category category = categoryRepository.findById(eval.getCategory().getId()).orElse(null);
            String improvementAction = eval.getImprovAction() != null ? eval.getImprovAction() : "No Improvement Available";

            Map<String, Object> scoreData = new HashMap<>();
            scoreData.put("pointId", eval.getPoint().getId());
            scoreData.put("categoryName", category != null ? category.getCategoryName() : "Unknown");
            scoreData.put("improvementAction", improvementAction);
            scoreData.put("totalScore", eval.getScore());

            scores.add(scoreData);
        }

        return ResponseEntity.ok(scores);
    }

    @GetMapping("/{clientId}")
    public ResponseEntity<?> getClientWithCompany(@PathVariable Long clientId) {
        Optional<Client> clientOpt = clientRepository.findById(clientId);
        
        if (clientOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }
        
        Client client = clientOpt.get();
        
        // Create response object with client and company info
        Map<String, Object> response = new HashMap<>();
        response.put("id", client.getId());
        response.put("username", client.getUsername());
        response.put("email", client.getEmail());
        
        // Add company information
        if (client.getCompany() != null) {
            response.put("company", Map.of(
                "id", client.getCompany().getId(),
                "name", client.getCompany().getName()
            ));
        }
        
        return ResponseEntity.ok(response);
    }
}
