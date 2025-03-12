package com.example.spring_app.RespositoryTests;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class CategoryTest {

    @Test
	void contextLoads() {
	}

	//Test entities

	//Test Categories

	//@MockBean
	@Autowired
	CategoryRepository categoryRepository;

	@Test
	public void savesToCategoryRepository(){
		Category category = new Category("Test");
		Category savedCategory = categoryRepository.save(category);

		assertNotNull(savedCategory);
	}

	@Test
	public void correctCategoryName(){
		Category category = new Category("Test");
		//categoryRepository.save(category);
		System.out.println(category.getSlug());
		assertTrue(category.getCategoryName().equals("Test"));
	}

	@Test
	public void correctSlugSet(){
		Category category = new Category("Test");
		//categoryRepository.save(category);
		System.out.println(category.getSlug());
		category.setSlug("test");
		assertTrue(category.getSlug().equals("test"));
	}

	@Test
	public void correctSlugGeneratedSimple(){
		Category category = new Category("Test");
		categoryRepository.save(category);
		System.out.println(category.getSlug());
		assertTrue(category.getSlug().equals("test"));
	}

	@Test
	public void correctSlugGeneratedSpace(){
		Category category = new Category("Test Test");
		categoryRepository.save(category);
		assertTrue(category.getSlug().equals("test-test"));
	}
    
}
