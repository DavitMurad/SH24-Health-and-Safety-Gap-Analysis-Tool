package com.example.spring_app.Controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.CategoryReport.CategoryReportRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;
import com.example.spring_app.Entities.Point_Dir.Point;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    CategoryReportRepository crRepository;

    class ScoreUpdateDTO{
        Long categoryReportId;
        private int score;

        public int getScore() {
            return score;
        }
        public void setScore(int score) {
            this.score = score;
        }   
    }

    @GetMapping("/{slug}/{companyId}/{reportId}/scores")
    public List<Integer> getScoresForCategory(@PathVariable String slug, @PathVariable Long companyId, @PathVariable Long reportId) {
        Category category = categoryRepository.findBySlug(slug);
        if (category == null) {
            System.out.println("here");
            List<Integer> fail = new ArrayList<>();
            fail.add(-1);
            return fail;
        }
        else{
            System.out.println("worked");
            Long categoryId = category.getId();
            List<CategoryReport> crs = crRepository.findByCompanyIdAndReportIdAndCategoryId(companyId, reportId, categoryId);
            //get list of questions in that category
            //go through category and get each one
            List<Integer> scores = new ArrayList();
            for (CategoryReport cr : crs){
                scores.add(cr.getScore());
                System.out.println(cr.getScore());
            }
            return scores;
            
        }
    }

    @PostMapping("/{adminId}/{companyId}/{reportId}/{catId}/{result}")
    public void updateScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable int result){
       CategoryReportKey key = new CategoryReportKey(catId, reportId, companyId);
        crRepository.updateScore(key, result);
    }

    @GetMapping
    public ResponseEntity<?> getAllCategories() {
        List<Category> categories = categoryRepository.findAll();
        if (categories.isEmpty()) {
            return ResponseEntity.status(404).body("No categories found");
        }
        return ResponseEntity.ok(categories);
    }

    /* 
    @GetMapping("/{slug}")
    public ResponseEntity<?> findBySlug(@PathVariable String slug) {
        Category category = categoryRepository.findBySlug(slug);
        if (category == null) {
            return ResponseEntity.status(404).body("Category not found");
        }
        return ResponseEntity.ok(category);
    }
        */

    @GetMapping("/{slug}")
    public Category findBySlug(@PathVariable String slug) {
        Category category = categoryRepository.findBySlug(slug);
        if (category != null) {
            return category;
        }
        return new Category();
    }

    @PostMapping("/add")
    public ResponseEntity<?> createCategory(@RequestBody Category category) {
        if (categoryRepository.findBySlug(category.getSlug()) != null) {
            return ResponseEntity.badRequest().body("Category with this slug already exists!");
        }
        Category savedCategory = categoryRepository.save(category);
        return ResponseEntity.ok(savedCategory);
    }

    @GetMapping("/all")
public ResponseEntity<?> getAllCategoriesWithPoints() {
    List<Category> categories = categoryRepository.findAll();
    
    if (categories.isEmpty()) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No categories found.");
    }

    Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

    for (Category category : categories) {
        Hibernate.initialize(category.getQuestions()); // ✅ Ensure lazy-loaded questions are initialized

        List<Map<String, Object>> pointsList = new ArrayList<>();
        for (Point point : category.getQuestions()) {
            pointsList.add(Map.of(
                "id", point.getId(),
                "title", point.getTitle()
            ));
        }

        categoryMap.put(category.getCategoryName(), pointsList);
    }

    return ResponseEntity.ok(categoryMap);
}

}