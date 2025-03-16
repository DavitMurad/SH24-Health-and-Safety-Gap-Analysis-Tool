package com.example.spring_app.Controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Client_Dir.LoginRequest;
import com.example.spring_app.Token_Handling.JwUtil;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io")
public class LoginController {

    private final ClientRepository clientRepository;
    private final AdminRepository adminRepository;
    private final JwUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public LoginController(ClientRepository clientRepository, AdminRepository adminRepository, JwUtil jwtUtil) {
        this.clientRepository = clientRepository;
        this.adminRepository = adminRepository;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        String email = loginRequest.getEmail();
        String password = loginRequest.getPassword();
    
        Client client = clientRepository.findByEmail(email);
        if (client != null && passwordEncoder.matches(password, client.getPassword())) {
            String token = jwtUtil.generateToken(client.getEmail(), "CLIENT");
    
            Long companyId = (client.getCompany() != null) ? client.getCompany().getId() : null;
    
            return ResponseEntity.ok(Map.of(
                    "id", client.getId(),
                    "username", client.getUsername(),
                    "role", "CLIENT",
                    "token", token,
                    "companyId", companyId 
            ));
        }
    
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && passwordEncoder.matches(password, admin.getPassword())) {
            String token = jwtUtil.generateToken(admin.getEmail(), "ADMIN");
            return ResponseEntity.ok(Map.of(
                    "id", admin.getId(),
                    "username", admin.getUsername(),
                    "role", "ADMIN",
                    "token", token
            ));
        }
    
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid email or password"));
    }
    
}