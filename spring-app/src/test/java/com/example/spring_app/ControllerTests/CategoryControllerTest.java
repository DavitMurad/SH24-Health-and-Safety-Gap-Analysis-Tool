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
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@SpringBootTest
@AutoConfigureMockMvc
public class CategoryControllerTest {

    @Autowired
    MockMvc mockMvc;

    @Test
    void checkCategoryFetchNotNull() throws Exception {
        MvcResult response = this.mockMvc.perform(MockMvcRequestBuilders
  			.get("/api/categories")
  			.accept(MediaType.APPLICATION_JSON))
            .andReturn();

        assertNotNull(response);
        

    }

    @Test
    void checkCategoryNames() throws Exception {
        MvcResult response = this.mockMvc.perform(MockMvcRequestBuilders
  			.get("/api/categories")
  			.accept(MediaType.APPLICATION_JSON))
        .andExpect(MockMvcResultMatchers.jsonPath("$[0].categoryName").value("H&S Policy"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[1].categoryName").value("H&S Management"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[2].categoryName").value("H&S Documented System"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[3].categoryName").value("H&S Meetings"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[4].categoryName").value("H&S Performance Measurement"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[5].categoryName").value("H&S Committee & Representatives"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[6].categoryName").value("H&S Incident Investigation Process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[7].categoryName").value("H&S Incident Reporting Process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[8].categoryName").value("H&S Training Plan"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[9].categoryName").value("H&S Risk Management Process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[10].categoryName").value("H&S Audit & Inspection Process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[11].categoryName").value("H&S Improvement Planning"))
        .andReturn();

       // String category = response.getResponse().getContentAsString();
       // System.out.println(category);

    }

    @Test
    void checkCategorySlugs() throws Exception {
        MvcResult response = this.mockMvc.perform(MockMvcRequestBuilders
  			.get("/api/categories")
  			.accept(MediaType.APPLICATION_JSON))
        .andExpect(MockMvcResultMatchers.jsonPath("$[0].slug").value("h-s-policy"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[1].slug").value("h-s-management"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[2].slug").value("h-s-documented-system"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[3].slug").value("h-s-meetings"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[4].slug").value("h-s-performance-measurement"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[5].slug").value("h-s-committee-representatives"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[6].slug").value("h-s-incident-investigation-process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[7].slug").value("h-s-incident-reporting-process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[8].slug").value("h-s-training-plan"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[9].slug").value("risk-management-process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[10].slug").value("h-s-audit-inspection-process"))
        .andExpect(MockMvcResultMatchers.jsonPath("$[11].slug").value("h-s-improvement-planning"))
        .andReturn();
    }
    
}
