package com.example.spring_app.RespositoryTests;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Company_Dir.Company;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import static org.junit.jupiter.api.Assertions.*;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class CompanyTest {

    @Autowired
	CompanyRepository companyRepository;

	@Test
	public void savesToCompanyRepository(){
		Company company = new Company("1 Smith Street", "company0","Company0", "Retail & E-commerce", "company0@gmail.com");
		Company savedCompany = companyRepository.save(company);

		assertNotNull(savedCompany);
	}

	@Test
	public void getCompanyName(){
		Company company = new Company("2 Smith Street", "company1","Company8", "Retail & E-commerce", "company8@gmail.com");
		Company savedCompany = companyRepository.save(company);

		assertTrue(savedCompany.getName().equals("Company8"));

	}

	@Test
	public void getCompanySlugSimple(){
		Company company = new Company("1 Smith Street", "company","Company", "Retail & E-commerce", "company1@gmail.com");
		Company savedCompany = companyRepository.save(company);

		assertTrue(savedCompany.getSlug().equals("company"));
		
	}

	@Test
	public void getCompanySlugSpace(){
		Company company = new Company("1 Gordon Street", "company","Company Test 2", "Retail & E-commerce", "company2@gmail.com");
		Company savedCompany = companyRepository.save(company);

		assertTrue(savedCompany.getSlug().equals("company-test-2"));
		
	}

	@Test
	public void getCompanySlugSpecialCharacter(){
		Company company = new Company("1 Green Street", "company","Company & Company2", "Retail & E-commerce", "company3@gmail.com");
		Company savedCompany = companyRepository.save(company);

		assertTrue(savedCompany.getSlug().equals("company-&-company2"));
		
	}

	@Test
	public void getCompanySlugOverride(){
		Company company = new Company("1 Red Street", "company","Next Company", "Retail & E-commerce", "company4@gmail.com");
		Company savedCompany = companyRepository.save(company);
		savedCompany.setSlug("company4");
		assertTrue(savedCompany.getSlug().equals("company4"));
		
	}

    
}
