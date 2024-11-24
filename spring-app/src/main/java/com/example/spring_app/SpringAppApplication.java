package com.example.spring_app;

import java.util.Map;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@SpringBootApplication
public class SpringAppApplication {

	@CrossOrigin(origins = "http://localhost:3000")
	@GetMapping("/hello")
    public Map<String, String> getUserDetails() {
        return Map.of(
            "name", "John",
            "occupation", "Software Engineer"
        );
    }

	public static void main(String[] args) {
		SpringApplication.run(SpringAppApplication.class, args);
	}
}
