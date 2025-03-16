package com.example.spring_app.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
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

import jakarta.mail.MessagingException;

import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io")
public class PasswordSetupController {

    @Autowired
    private ClientRepository clientRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Autowired
    private EmailService emailService;

    @GetMapping("/generate-password-token/{email}")
    public ResponseEntity<?> generatePasswordToken(@PathVariable String email) {
        Client client = clientRepository.findByEmail(email);
        if (client == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Client not found");
        }
        if (!client.isVerified()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Client not verified"));
        }

        String token = UUID.randomUUID().toString();
        client.setResetToken(token);
        clientRepository.save(client);

        return ResponseEntity.ok(Map.of(
                "message", "Password setup token generated",
                "token", token));
    }

    @PostMapping("/generate-token")
    public ResponseEntity<?> generatePasswordToken(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String token = request.get("token");
        Client client = clientRepository.findByEmail(email);
        if (client == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }

        client.setPasswordSetupToken(token);
        client.setResetToken(null);
        client.setTokenExpiration(Instant.now().plus(Duration.ofHours(1)));
        clientRepository.save(client);

        return ResponseEntity.ok(Map.of(
                "message", "Password setup token generated",
                "token", token));
    }

    @PostMapping("/setup-password")
    public ResponseEntity<?> setupPassword(@RequestBody Map<String, String> request) {
        String token = request.get("token");
        String email = request.get("email");
        String newPassword = request.get("password");

        Client client = clientRepository.findByEmail(email);
        if (client == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }

        if (client.getPasswordSetupToken() == null || !client.getPasswordSetupToken().equals(token)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid or expired token"));
        }

        String hashedPassword = passwordEncoder.encode(newPassword);
        client.setPassword(hashedPassword);
        client.setPasswordSetupToken(null);
        client.setTokenExpiration(null);
        clientRepository.save(client);

        return ResponseEntity.ok(Map.of("message", "Password setup successful"));
    }

    @GetMapping("/check-email")
    public ResponseEntity<?> checkEmail(@RequestParam String email) {
        boolean exists = clientRepository.findByEmail(email) != null;
        return exists
                ? ResponseEntity.ok(Map.of("exists", true))
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Email not found"));
    }
     
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        Client client = clientRepository.findByEmail(email);
        if (client == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Client not found"));
        }

        String resetToken = UUID.randomUUID().toString();
        client.setPasswordSetupToken(resetToken);
        client.setTokenExpiration(Instant.now().plus(Duration.ofHours(1)));
        clientRepository.save(client);

        try {
            emailService.sendResetPasswordEmail(email, resetToken);
        } catch (MessagingException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Failed to send email"));
        }

        return ResponseEntity.ok(Map.of("message", "Password reset email sent"));
    }
}
