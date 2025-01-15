package com.example.spring_app;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "http://localhost:3000")

public class SpringAppApplication {

	// @CrossOrigin(origins = "http://localhost:3000")
	// @GetMapping("/hello")
    // public Map<String, String> getUserDetails() {
    //     return Map.of(
    //         "name", "John",
    //         "occupation", "Software Engineer"
    //     );
    // }

	@Autowired
    private UserRepository userRepository;

	@GetMapping("/client")
    public List<Client> getAllUsers() {
        return userRepository.findAll();
    }

	public static void main(String[] args) {
		SpringApplication.run(SpringAppApplication.class, args);
	}
	@Bean
    CommandLineRunner initDatabase(UserRepository userRepository) {
        return args -> {
            userRepository.save(new Client("John", "smth123", "Soft-Construct"));
            userRepository.save(new Client("Jane", "pass555", "JP Morgan."));
        };
    }
}
