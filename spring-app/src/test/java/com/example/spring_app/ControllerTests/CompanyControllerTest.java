package com.example.spring_app.ControllerTests;

import static org.junit.jupiter.api.Assertions.assertNotNull;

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
public class CompanyControllerTest {

    @Autowired
    MockMvc mockMvc;

    @Test
    void checkCompanyFetchNotNull() throws Exception {
        MvcResult response = this.mockMvc.perform(MockMvcRequestBuilders
  			.get("/api/companies")
  			.accept(MediaType.APPLICATION_JSON))
            .andReturn();

        assertNotNull(response);  

    }
    
}
