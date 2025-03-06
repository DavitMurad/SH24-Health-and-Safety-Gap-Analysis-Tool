package com.example.spring_app.RespositoryTests;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import static org.junit.jupiter.api.Assertions.*;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class ReportTest {

    @Autowired
    ReportRepository reportRepository;

    @Test
    public void savesToReportRepository(){
        Report report = new Report();
        Report savedReport = reportRepository.save(report);

        assertNotNull(report);

    }

    @Test
    public void setReportTitle(){
        Report report = new Report();
        report.setTitle("Company1 Annual Report");
        
        assertTrue(report.getTitle().equals("Company1 Annual Report"));
    }


    @Test
    public void setReportInformation(){
        Report report = new Report();
        report.setInformation("Company performance was excellent.");

        assertTrue(report.getInformation().equals("Company performance was excellent."));
    }
}
