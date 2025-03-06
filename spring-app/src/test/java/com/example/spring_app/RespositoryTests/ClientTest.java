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
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Company_Dir.Company;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import static org.junit.jupiter.api.Assertions.*;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class ClientTest {

    @Autowired
    ClientRepository clientRepository;

    @Autowired
    CompanyRepository companyRepository;


    @Test
    public void clientSavesToRepository(){
        Company company = new Company("1 Blue Street", "company","Company5", "Retail & E-commerce", "company5@gmail.com");
        companyRepository.save(company);
        Client client = new Client("client1", "password", "client1@gmail.com", "07777777777", company);
        Client savedClient = clientRepository.save(client);

        assertNotNull(savedClient);
    }

    @Test
    public void getClientUsername(){
        Company company2 = new Company("1 Pink Street", "company","Company6", "Retail & E-commerce", "company6@gmail.com");
        Client client = new Client("client2", "password", "client2@gmail.com", "07777777777", company2);
        
        assertTrue(client.getUsername().equals("client2"));
    }

    @Test
    public void getClientEmail(){
        Company company2 = new Company("1 Pink Street", "company","Company6", "Retail & E-commerce", "company6@gmail.com");
        Client client = new Client("client2", "password", "client2@gmail.com", "07777777777", company2);
        
        assertTrue(client.getEmail().equals("client2@gmail.com"));
    }

    @Test
    public void getClientPhoneNumber(){
        Company company2 = new Company("1 Pink Street", "company","Company6", "Retail & E-commerce", "company6@gmail.com");
        Client client = new Client("client2", "password", "client2@gmail.com", "07777777777", company2);
        
        assertTrue(client.getPhoneNumber().equals("07777777777"));
        
    }
    
}
