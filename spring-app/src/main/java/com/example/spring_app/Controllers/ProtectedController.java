package com.example.spring_app.Controllers;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/protected")
public class ProtectedController {    
    @GetMapping("/data")
    public ResponseEntity<?> getProtectedData() {
        return ResponseEntity.ok(Map.of("message", "This is protected data!"));
    }
}