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
import com.example.spring_app.Entities.Client_Dir.ClientRepository;


@SpringBootApplication
@RestController
@CrossOrigin(origins = "http://localhost:3000")

public class SpringAppApplication {

    @Autowired
    private ClientRepository clientRepository;

    @GetMapping("/client")
    public List<Client> getAllUsers() {
        return clientRepository.findAll();
    }

    public static void main(String[] args) {
        SpringApplication.run(SpringAppApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(ClientRepository clientRepository) {
        return args -> {
            if (clientRepository.findByEmail("davitmuradyan2021@gmail.com") == null) {
                clientRepository.save(new Client("Davit", "Password2003#", "davitmuradyan2021@gmail.com", "1234567890", "Address 1", "www.user1.com", "Company1"));
            }
    
            if (clientRepository.findByEmail("client2@example.com") == null) {
                clientRepository.save(new Client("client2", "securepass", "client2@example.com", "0987654321", "456 High Street", "www.client2.com", "TechSolutions"));
            }
        };
    }

    // @Bean
    // CommandLineRunner clearDatabase(ClientRepository clientRepository) {
    //     return args -> {
    //         // Clear the Client table
    //         clientRepository.deleteAll();
    //         System.out.println("All records in the Client table have been cleared.");
    //     };
    // }
}
