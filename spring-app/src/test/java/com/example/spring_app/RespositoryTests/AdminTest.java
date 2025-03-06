package com.example.spring_app.RespositoryTests;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Admin_Dir.AdminRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Company_Dir.Company;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import static org.junit.jupiter.api.Assertions.*;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class AdminTest {

    @Autowired
    AdminRepository adminRepository;


    @Test 
    public void savesToAdminRepository(){
        Admin admin = new Admin("admin1@gmail.com", "admin1", "password");
        Admin savedAdmin = adminRepository.save(admin);

        assertNotNull(savedAdmin);
    }

    @Test
    public void getAdminUsername(){
        Admin admin = new Admin("admin2@gmail.com", "admin2", "password");

        assertTrue(admin.getUsername().equals("admin2"));
    }

    @Test
    public void getAdminEmail(){
        Admin admin = new Admin("admin3@gmail.com", "admin3", "password");

        assertTrue(admin.getEmail().equals("admin3@gmail.com"));
    }



    
}
