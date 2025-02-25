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
        if (categoryRepository.count() == 0) {

            Category Policy = new Category();
            Policy.setCategoryName("H&S Policy");
            Policy.setSlug("policy");
            categoryRepository.save(Policy);

            if (pointRepository.count() == 0){
                List<Point> policyPoints = new ArrayList<>();

            Point p1 = new Point();
            p1.setCategory(Policy);
            p1.setTitle("1.1 The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees.");
            pointRepository.save(p1);
            policyPoints.add(p1);
            System.out.println("point saved");

            Point p2 = new Point();
            p2.setCategory(Policy);
            p2.setTitle("1.2 The organisation understands its responsibilities for H&S towards employees, customers, visitors and members of the public.");
            pointRepository.save(p2);
            policyPoints.add(p2);

            Point p3 = new Point();
            p3.setCategory(Policy);
            p3.setTitle("1.3 The organisation regards the health and safety of employees as an important business objective.");
            pointRepository.save(p3);
            policyPoints.add(p3);

            Point p4 = new Point();
            p4.setCategory(Policy);
            p4.setTitle("1.4 The organisation is committed to continuous improvement in health and safety.");
            pointRepository.save(p4);
            policyPoints.add(p4);

            Point p5 = new Point();
            p5.setCategory(Policy);
            p5.setTitle("1.5 A named Director or Senior Manager is given overall responsibility for implementing & reviewing the policy.");
            pointRepository.save(p5);
            policyPoints.add(p5);

            Point p6 = new Point();
            p6.setCategory(Policy);
            p6.setTitle("1.6 The organisation commits to ensuring that all employees are competent to do their jobs safely.");
            pointRepository.save(p6);
            policyPoints.add(p6);

            Point p7 = new Point();
            p7.setCategory(Policy);
            p7.setTitle("1.7 Employees and safety representatives are encouraged to be involved in the health and safety effort.");
            pointRepository.save(p7);
            policyPoints.add(p7);

            Point p8 = new Point();
            p8.setCategory(Policy);
            p8.setTitle("1.8 Key persons responsible for health and safety are detailed in the policy documentation.");
            pointRepository.save(p8);
            policyPoints.add(p8);

            Point p9 = new Point();
            p9.setCategory(Policy);
            p9.setTitle("1.9 The arrangements for managing health and safety in practice are documented in a management system.");
            pointRepository.save(p9);
            policyPoints.add(p9);

            Point p10 = new Point();
            p10.setCategory(Policy);
            p10.setTitle("1.10 The organisation reviews its health and safety policy regularly and can demonstrate this.");
            pointRepository.save(p10);
            policyPoints.add(p10);

            Policy.setQuestions(policyPoints);

            }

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
