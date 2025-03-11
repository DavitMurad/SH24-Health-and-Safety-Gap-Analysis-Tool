package com.example.spring_app.CompositeEntityTests;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportKey;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class CompanyReportTest {

    @Autowired
	CompanyReportRepository companyReportRepository;

    @Autowired
	CompanyRepository companyRepository;

    @Autowired
	ReportRepository reportRepository;

    @Autowired
	AdminRepository adminRepository;

    /* 
    @Test
	public void savesToCompanyReportRepositoryDefineReport(){
		Company company = new Company("1 Purple Street", "company","Company15", "Retail & E-commerce", "company15@gmail.com");
		Report report = new Report();
        Admin admin = new Admin("admin2@gmail.com", "admin2", "password");
        adminRepository.save(admin);
        companyRepository.save(company);
        reportRepository.save(report);
        CompanyReport companyReport = new CompanyReport(company,2025, admin, report);
        CompanyReportKey crk = new CompanyReportKey(company.getId(), report.getId(), admin.getId());
        companyReport.setId(crk);
        CompanyReport savedCompanyReport = companyReportRepository.save(companyReport);
		assertNotNull(savedCompanyReport);
	}

    @Test
	public void savesToCompanyReportRepositoryGenerateReport(){
		Company company = new Company("1 Purple Street", "company","Company15", "Retail & E-commerce", "company15@gmail.com");
        Admin admin = new Admin("admin10@gmail.com", "admin10", "password");
        CompanyReport companyReport = new CompanyReport(company,2025, admin);
        //there is an issue here with setting the admin
        CompanyReport savedCompanyReport = companyReportRepository.save(companyReport);
        System.out.println(savedCompanyReport.getId());
		assertNotNull(savedCompanyReport.getId());
	}

    */


    
}
