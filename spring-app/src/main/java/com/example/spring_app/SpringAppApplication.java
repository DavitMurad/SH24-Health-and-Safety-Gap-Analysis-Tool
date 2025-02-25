package com.example.spring_app;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Roles.Role;

import jakarta.annotation.PostConstruct;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "http://localhost:3000")

public class SpringAppApplication {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;


    @GetMapping("/client")
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    @GetMapping("/admin")
    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private PointRepository pointRepository;


    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private CompanyReportRepository companyReportRepository;

    @Autowired
    private CategoryReportRepository categoryReportRepository;
    

    @PostConstruct
    public void init() {
        categoryRepository.deleteById((long) 13);
        categoryRepository.deleteById((long) 14);
        categoryRepository.deleteById((long) 15);
        categoryRepository.deleteById((long) 16);
        categoryRepository.deleteById((long) 17);
        categoryRepository.deleteById((long) 18);
        categoryRepository.deleteById((long) 19);
        categoryRepository.deleteById((long) 20);
        categoryRepository.deleteById((long) 21);
        categoryRepository.deleteById((long) 22);
        categoryRepository.deleteById((long) 23);
        categoryRepository.deleteById((long) 24);
        if (categoryRepository.count() == 0) {

            Category Policy = new Category();
            Policy.setCategoryName("H&S Policy");
            Policy.setSlug("policy");
            categoryRepository.save(Policy);

            Category Management = new Category();
            Management.setCategoryName("H&S Management");
            Management.setSlug("management");
            categoryRepository.save(Management);

            Category DS = new Category();
            DS.setCategoryName("H&S Documented System");
            DS.setSlug("documentedsystem");
            categoryRepository.save(DS);

            Category Meetings = new Category();
            Meetings.setCategoryName("H&S Meetings");
            Meetings.setSlug("meetings");
            categoryRepository.save(Meetings);

            Category PM = new Category();
            PM.setCategoryName("H&S Performance Measurement");
            PM.setSlug("performancemeasurement");
            categoryRepository.save(PM);

            Category CR = new Category();
            CR.setCategoryName("H&S Committee & Representatives");
            CR.setSlug("committeerepresentatives");
            categoryRepository.save(CR);

            Category IP = new Category();
            IP.setCategoryName("H&S Investigation Process");
            IP.setSlug("investigationprocess");
            categoryRepository.save(IP);

            Category IR = new Category();
            IR.setCategoryName("H&S Incident Reporting");
            IR.setSlug("incidentreporting");
            categoryRepository.save(IR);

            Category TP = new Category();
            TP.setCategoryName("H&S Training Plan");
            TP.setSlug("trainingplan");
            categoryRepository.save(TP);

            Category RMP = new Category();
            RMP.setCategoryName("Risk Management Process");
            RMP.setSlug("riskmanagementprocess");
            categoryRepository.save(RMP);

            Category AIP = new Category();
            AIP.setCategoryName("H&S Audit & Inspection Process");
            AIP.setSlug("auditinspectionprocess");
            categoryRepository.save(AIP);

            Category Improvement = new Category();
            Improvement.setCategoryName("H&S Improvement Plan");
            Improvement.setSlug("improvementplan");
            categoryRepository.save(Improvement);

            Company asda = new Company("3 Halbeath Road", "asda","Asda", "Retail & E-commerce", "company@gmail.com");
            companyRepository.save(asda);

            Report report = new Report();

            CompanyReport cr = new CompanyReport(asda, 2025);
            cr.setReport(report);

        }
    }


    public static void main(String[] args) {
        SpringApplication.run(SpringAppApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(ClientRepository clientRepository, AdminRepository adminRepository) {
        return args -> {
            if (companyRepository.count() == 0) {
                Company asda = new Company("3 Halbeath Road", "asda","Asda", "Retail & E-commerce", "company@gmail.com");
                companyRepository.save(asda);
                System.out.println("Company initialized.");
            }
        };
    }
}
