package com.example.spring_app;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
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
    private CompanyRepository companyRepository;

    @Autowired
    private CompanyReportRepository companyReportRepository;

    @Autowired
    private CategoryReportRepository categoryReportRepository;
    

    @PostConstruct
    public void init() {
        categoryRepository.deleteAll();
        companyRepository.deleteAll();
        if (categoryRepository.count() == 0) {

            Category Policy = new Category();
            Policy.setCategoryName("Policy");
            Policy.setSlug("policy");
            categoryRepository.save(Policy);

            Category Management = new Category();
            Management.setCategoryName("Management");
            Management.setSlug("management");
            categoryRepository.save(Management);

            Category DS = new Category();
            DS.setCategoryName("Documented System");
            DS.setSlug("documentedsystem");
            categoryRepository.save(DS);

            Category Meetings = new Category();
            Meetings.setCategoryName("Meetings");
            Meetings.setSlug("meetings");
            categoryRepository.save(Meetings);

            Category PM = new Category();
            PM.setCategoryName("Performance Measurement");
            PM.setSlug("performancemeasurement");
            categoryRepository.save(PM);

            Category CR = new Category();
            CR.setCategoryName("Committee & Representatives");
            CR.setSlug("committeerepresentatives");
            categoryRepository.save(CR);

            Category IP = new Category();
            IP.setCategoryName("Investigation Process");
            IP.setSlug("investigationprocess");
            categoryRepository.save(IP);

            Category IR = new Category();
            IR.setCategoryName("Incident Reporting");
            IR.setSlug("incidentreporting");
            categoryRepository.save(IR);

            Category TP = new Category();
            TP.setCategoryName("Training Plan");
            TP.setSlug("trainingplan");
            categoryRepository.save(TP);

            Category RMP = new Category();
            RMP.setCategoryName("Risk Management Process");
            RMP.setSlug("riskmanagementprocess");
            categoryRepository.save(RMP);

            Category AIP = new Category();
            AIP.setCategoryName("Audit & Inspection Process");
            AIP.setSlug("auditinspectionprocess");
            categoryRepository.save(AIP);

            Category Improvement = new Category();
            Improvement.setCategoryName("Improvement Plan");
            Improvement.setSlug("improvementplan");
            categoryRepository.save(Improvement);

            Company asda = new Company("3 Halbeath Road", "asda","Asda", "Retail & E-commerce");
            companyRepository.save(asda);

            Report report = new Report();

            CompanyReport cr = new CompanyReport(asda, 2025);
            cr.setReport(report);

        }
    }

    // @GetMapping("/categories")
    // public List<Category> getAllCategories() {
    //     return categoryRepository.findAll();
    // }

    // @GetMapping("/categories/{slug}")
    // public Category findBySlug(@PathVariable String slug) {
    //     return categoryRepository.findBySlug(slug);
    // }

    // @GetMapping("/companies")
    // public List<Company> findByName() {
    //     return companyRepository.findAll();
    // }


    // @GetMapping("/companies/{slug}")
    // public Company findByName(@PathVariable String slug) {
    //     return companyRepository.findBySlug(slug);
    // }

    // @GetMapping("/companyreports/{slug}")
    // public CompanyReport crfindBySlug(@PathVariable String slug) {
    //     return companyReportRepository.findBySlug(slug);
    // }

    // @GetMapping("/companyreports/{cat}/{slug}")
    // public CategoryReport crfindBySlug(@PathVariable String slug, @PathVariable String cat) {
    //     return categoryReportRepository.findBySlug(slug);
    // }

    /*
     * @GetMapping("/categories/{id}")
     * public Optional<Category> findById(@PathVariable Long id){
     * return categoryRepository.findById(id);
     * }
     */

    public static void main(String[] args) {
        SpringApplication.run(SpringAppApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(ClientRepository clientRepository, AdminRepository adminRepository) {
        return args -> {

            // if (categoryRepository.count() == 0) {
            //     List<Category> categories = List.of(new Category("Policy"),new Category("Management"),
            //         new Category("Documented System"),
            //         new Category("Meetings"),
            //         new Category("Performance Measurement"),
            //         new Category("Committee & Representatives"),
            //         new Category("Investigation Process"),
            //         new Category("Incident Reporting"),
            //         new Category("Training Plan"),
            //         new Category("Risk Management Process"),
            //         new Category("Audit & Inspection Process"),
            //         new Category("Improvement Plan")
            //     );
            //     categoryRepository.saveAll(categories);
            //     System.out.println("Categories initialized.");
            // }

            if (companyRepository.count() == 0) {
                Company asda = new Company("3 Halbeath Road", "asda", "Asda", "Retail & E-commerce");
                companyRepository.save(asda);
                System.out.println("Company initialized.");
            }

    
            if (adminRepository.findByEmail("david@gordon-foley.com") == null) {
                Admin admin = new Admin("david@gordon-foley.com", "David", "Admin2003#", "Gordon-Foley");
                admin.setRole(Role.ADMIN);
                adminRepository.save(admin);
            }
        };
    }
}

//     @Bean
//     CommandLineRunner clearDatabase(ClientRepository clientRepository) {
//         return args -> {
//             // Clear the Client table
//             clientRepository.deleteAll();
//             System.out.println("All records in the Client table have been cleared.");
//         };
//     }
// }
