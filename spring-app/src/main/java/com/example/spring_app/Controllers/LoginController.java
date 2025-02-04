package com.example.spring_app.Controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Client_Dir.LoginRequest;
import com.example.spring_app.Token_Handling.JwUtil;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {

    private final ClientRepository clientRepository;
    private final AdminRepository adminRepository;
    private final JwUtil jwtUtil;

    public LoginController(ClientRepository clientRepository, AdminRepository adminRepository, JwUtil jwtUtil) {
        this.clientRepository = clientRepository;
        this.adminRepository = adminRepository;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        String email = loginRequest.getEmail();
        String password = loginRequest.getPassword();

        // Check if the user is a client
        Client client = clientRepository.findByEmail(email);
        if (client != null && client.getPassword().equals(password)) {
            String token = jwtUtil.generateToken(client.getEmail(), "CLIENT");
            return ResponseEntity.ok(Map.of(
                "username", client.getUsername(),
                "role", "CLIENT",
                "token", token
            ));
        }

        // Check if the user is an admin
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && admin.getPassword().equals(password)) {
            String token = jwtUtil.generateToken(admin.getEmail(), "ADMIN");
            return ResponseEntity.ok(Map.of(
                "username", admin.getUsername(),
                "role", "ADMIN",
                "token", token
            ));
        }

        // If no match found
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
    }
}