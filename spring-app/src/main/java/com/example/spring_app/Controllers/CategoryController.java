package com.example.spring_app.Controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;

    // ✅ **Get all categories**
    @GetMapping
    public ResponseEntity<?> getAllCategories() {
        List<Category> categories = categoryRepository.findAll();
        if (categories.isEmpty()) {
            return ResponseEntity.status(404).body("No categories found");
        }
        return ResponseEntity.ok(categories);
    }

    // ✅ **Get category by slug (No Optional)**
    @GetMapping("/{slug}")
    public ResponseEntity<?> findBySlug(@PathVariable String slug) {
        Category category = categoryRepository.findBySlug(slug);
        if (category == null) {
            return ResponseEntity.status(404).body("Category not found");
        }
        return ResponseEntity.ok(category);
    }

    // ✅ **Create a new category**
    @PostMapping("/add")
    public ResponseEntity<?> createCategory(@RequestBody Category category) {
        if (categoryRepository.findBySlug(category.getSlug()) != null) {
            return ResponseEntity.badRequest().body("Category with this slug already exists!");
        }
        Category savedCategory = categoryRepository.save(category);
        return ResponseEntity.ok(savedCategory);
    }

    // ✅ **Delete a category by ID**
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCategory(@PathVariable Long id) {
        if (!categoryRepository.existsById(id)) {
            return ResponseEntity.status(404).body("Category not found");
        }
        categoryRepository.deleteById(id);
        return ResponseEntity.ok("Category deleted successfully");
    }
}