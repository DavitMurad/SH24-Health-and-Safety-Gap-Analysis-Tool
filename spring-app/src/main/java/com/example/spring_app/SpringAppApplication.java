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

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;

import jakarta.annotation.PostConstruct;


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

    @Autowired
    private CategoryRepository categoryRepository;

    @PostConstruct
    public void init(){
        if (categoryRepository.count()==0){
            Category Policy = new Category();
            Policy.setCategoryName("Policy");
            Policy.setSlug("/policy");
            categoryRepository.save(Policy);

            Category Management = new Category();
            Policy.setCategoryName("Management");
            Policy.setSlug("/management");
            categoryRepository.save(Management);

            Category DS = new Category();
            Policy.setCategoryName("Documented System");
            Policy.setSlug("/documentedsystem");
            categoryRepository.save(DS);

            Category Meetings = new Category();
            Policy.setCategoryName("Meetings");
            Policy.setSlug("/meetings");
            categoryRepository.save(Meetings);

            Category PM = new Category();
            Policy.setCategoryName("Performance Measurement");
            Policy.setSlug("/performance measurement");
            categoryRepository.save(PM);

            Category CR = new Category();
            Policy.setCategoryName("Committee & Representatives");
            Policy.setSlug("/committeerepresentatives");
            categoryRepository.save(CR);

            Category IP = new Category();
            Policy.setCategoryName("Investigation Process");
            Policy.setSlug("/investigationprocess");
            categoryRepository.save(IP);

            Category IR = new Category();
            Policy.setCategoryName("Incident Reporting");
            Policy.setSlug("/incidentreporting");
            categoryRepository.save(IR);

            Category TP = new Category();
            Policy.setCategoryName("Training Plan");
            Policy.setSlug("/trainingplan");
            categoryRepository.save(TP);

            Category RMP = new Category();
            Policy.setCategoryName("Risk Management Process");
            Policy.setSlug("/riskmanagementprocess");
            categoryRepository.save(RMP);

            Category AIP = new Category();
            Policy.setCategoryName("Audit & Inspection Process");
            Policy.setSlug("/auditinspectionprocess");
            categoryRepository.save(AIP);

            Category Improvement = new Category();
            Policy.setCategoryName("Improvement Plan");
            Policy.setSlug("/improvementplan");
            categoryRepository.save(Improvement);

        }
    }

    @GetMapping("/categories")
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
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
