package com.example.spring_app.ControllerTests;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

@SpringBootTest
@AutoConfigureMockMvc
public class CompanyReportController {

    @Autowired
    MockMvc mockMvc;

    @Test
    void testCreateNewReport() throws Exception {
        /* 
        MvcResult response = this.mockMvc.perform(MockMvcRequestBuilders
  			.post("/api/companyreports/newReport")
            .andReturn();
            */
        
    }
    
}
