package com.example.spring_app.ControllerTests;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.Year;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportRepository;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;
import com.example.spring_app.Token_Handling.JwUtil;
import com.fasterxml.jackson.databind.ObjectMapper;

@SpringBootTest
@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@AutoConfigureMockMvc
public class CompanyReportController {

    @Autowired
    MockMvc mockMvc;

    private ObjectMapper objectMapper = new ObjectMapper();

    @MockBean
    JwUtil jwt;


    @MockBean
    CompanyRepository companyRepository;

    @MockBean
    AdminRepository adminRepository;

    @MockBean
    ReportRepository reportRepository;

    @MockBean
    CompanyReportRepository crRepository;

    @Test
    void testCreateNewReport() throws Exception {
        Admin exampleAdmin = new Admin();
        Company exampleCompany = new Company("1 Red Street", "company","Next Company", "Retail & E-commerce", "company4@gmail.com");
        Report exampleReport = new Report();
        Map<String, Long> content = new HashMap<>();
        content.put("cid", (long) 1);
        content.put("user", (long) 1);
        when(companyRepository.findById((long) 1)).thenReturn(Optional.of(exampleCompany));
        when(adminRepository.findById((long) 1)).thenReturn(Optional.of(exampleAdmin));
        when(reportRepository.save(any(Report.class))).thenReturn(exampleReport);
        when(crRepository.findByCompanyIdAndYear((long) 1, Year.now().getValue())).thenReturn(null);
        mockMvc.perform(post("/api/companyreports/newReport")
        .header("Authorization", "Bearer " + jwt.generateTestToken())
        .contentType(MediaType.APPLICATION_JSON)
        .content(objectMapper.writeValueAsString(content)))
        .andExpect(status().isCreated());
        
    }
    
}
