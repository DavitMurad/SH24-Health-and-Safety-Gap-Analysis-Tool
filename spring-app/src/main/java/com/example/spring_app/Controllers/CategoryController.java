package com.example.spring_app.Controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.CategoryReport.CategoryReportRepository;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Report_Dir.Report;
import com.example.spring_app.Entities.Report_Dir.ReportRepository;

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
    private CompanyRepository companyRepository;

    @Autowired
    private ReportRepository reportRepository;

    @Autowired
    CategoryReportRepository crRepository;

    @Autowired
    private PointCategoryReportRepository pcrRepository;

    class ScoreUpdateDTO {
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
    public List<Integer> getScoresForCategpry(@PathVariable String slug, @PathVariable Long companyId,
            @PathVariable Long reportId) {
        Category category = categoryRepository.findBySlug(slug);
        if (category == null) {
            System.out.println("here");
            List<Integer> fail = new ArrayList<>();
            fail.add(-1);
            return fail;
        } else {
            System.out.println("worked");
            Long categoryId = category.getId();
            List<CategoryReport> crs = crRepository.findByCompanyIdAndReportIdAndCategoryId(companyId, reportId,
                    categoryId);
            // get list of questions in that category
            // go through category and get each one
            List<Integer> scores = new ArrayList();
            for (CategoryReport cr : crs) {
                scores.add(cr.getScore());
                System.out.println(cr.getScore());
            }
            return scores;

        }
    }

    @PostMapping("/{adminId}/{companyId}/{reportId}/{catId}/{result}")
    public void updateScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId,
            @PathVariable Long catId, @PathVariable int result) {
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
     * @GetMapping("/{slug}")
     * public ResponseEntity<?> findBySlug(@PathVariable String slug) {
     * Category category = categoryRepository.findBySlug(slug);
     * if (category == null) {
     * return ResponseEntity.status(404).body("Category not found");
     * }
     * return ResponseEntity.ok(category);
     * }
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
            Hibernate.initialize(category.getQuestions());

            List<Map<String, Object>> pointsList = new ArrayList<>();
            for (Point point : category.getQuestions()) {
                pointsList.add(Map.of(
                        "id", point.getId(),
                        "title", point.getTitle()));
            }

            categoryMap.put(category.getCategoryName(), pointsList);
        }

        return ResponseEntity.ok(categoryMap);
    }

    @GetMapping("/details/{companyId}/{reportId}")
    public ResponseEntity<?> getCategoriesWithDetails(@PathVariable Long companyId, @PathVariable Long reportId) {
        System.out.println("🔹 Fetching Categories for Company ID: " + companyId + " and Report ID: " + reportId);

        Optional<Company> companyOpt = companyRepository.findById(companyId);
        if (companyOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Company not found");
        }

        // Verify the report exists
        Optional<Report> reportOpt = reportRepository.findById(reportId);
        if (reportOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Report not found");
        }

        List<Category> categories = categoryRepository.findAll();
        if (categories.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No categories found");
        }

        List<Map<String, Object>> responseList = new ArrayList<>();

        for (Category category : categories) {
            Map<String, Integer> scores = calculateCategoryScores(companyId, reportId, category.getId());

            int totalScore = scores.getOrDefault("total", 0);
            totalScore = Math.min(totalScore, 50);

            Map<String, Object> categoryData = new HashMap<>();
            categoryData.put("categoryName", category.getCategoryName());
            categoryData.put("scores", scores);
            categoryData.put("totalScore", totalScore);

            List<Map<String, Object>> improvementActions = new ArrayList<>();
            List<PointCategoryReport> evaluations = pcrRepository.findByCompanyIdAndReportIdAndCategoryId(companyId,
                    reportId, category.getId());

            for (PointCategoryReport eval : evaluations) {
                if (eval.getImprovAction() != null && !eval.getImprovAction().trim().isEmpty()) {
                    Map<String, Object> improvementData = new HashMap<>();
                    improvementData.put("elementNumber", eval.getPoint().getPointNum());
                    improvementData.put("gapElementDescription", eval.getPoint().getTitle());
                    improvementData.put("improvementAction", eval.getImprovAction());
                    improvementActions.add(improvementData);
                }
            }

            categoryData.put("improvementActions", improvementActions);
            responseList.add(categoryData);
        }

        return ResponseEntity.ok(responseList);
    }

    private Map<String, Integer> calculateCategoryScores(Long companyId, Long reportId, Long categoryId) {
        List<PointCategoryReport> evaluations = pcrRepository.findByCompanyIdAndReportIdAndCategoryId(companyId,
                reportId, categoryId);

        Map<String, Integer> scores = new HashMap<>();
        scores.put("exceptional", 0);
        scores.put("good", 0);
        scores.put("basic", 0);
        scores.put("needsImprovement", 0);
        scores.put("unsatisfactory", 0);

        // Also add count fields
        scores.put("exceptionalCount", 0);
        scores.put("goodCount", 0);
        scores.put("basicCount", 0);
        scores.put("needsImprovementCount", 0);
        scores.put("unsatisfactoryCount", 0);

        int totalScore = 0;

        for (PointCategoryReport eval : evaluations) {
            int score = eval.getScore();
            totalScore += score;

            if (score == 5) {
                scores.put("exceptional", scores.get("exceptional") + 5);
                scores.put("exceptionalCount", scores.get("exceptionalCount") + 1);
            } else if (score == 4) {
                scores.put("good", scores.get("good") + 4);
                scores.put("goodCount", scores.get("goodCount") + 1);
            } else if (score == 3) {
                scores.put("basic", scores.get("basic") + 3);
                scores.put("basicCount", scores.get("basicCount") + 1);
            } else if (score == 2) {
                scores.put("needsImprovement", scores.get("needsImprovement") + 2);
                scores.put("needsImprovementCount", scores.get("needsImprovementCount") + 1);
            } else if (score == 1) {
                scores.put("unsatisfactory", scores.get("unsatisfactory") + 1);
                scores.put("unsatisfactoryCount", scores.get("unsatisfactoryCount") + 1);
            }
        }

        scores.put("total", Math.min(totalScore, 50));

        return scores;
    }

}