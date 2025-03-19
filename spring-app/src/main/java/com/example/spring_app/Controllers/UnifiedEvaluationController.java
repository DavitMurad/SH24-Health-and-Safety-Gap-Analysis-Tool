package com.example.spring_app.Controllers;

import java.security.Principal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Controllers.UnifiedEvaluationController.EvidenceResponse;
import com.example.spring_app.Controllers.UnifiedEvaluationController.ImprovementActionResponse;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.EvidenceBy.EvidenceBy;
import com.example.spring_app.Entities.EvidenceBy.EvidenceByRepository;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementActionRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.UnifiedEvaluation.ScoreRepository;

@RestController
@RequestMapping("/api/unified")
public class UnifiedEvaluationController {

    private final CategoryRepository categoryRepository;
    private final PointRepository pointRepository;
    private final EvidenceByRepository evidenceByRepository;
    private final ImprovementActionRepository improvementActionRepository;
    private final PointCategoryReportRepository pointCategoryReportRepository;

    public record CategoryResponse(Long categoryId, String categoryName, double overallCategoryScore,
            List<PointResponse> points) {
    }

    public record PointResponse(Long pointId, String title, String uiId, String pointNum, double overallPointScore,
            List<EvidenceResponse> evidence, List<ImprovementActionResponse> improvementActions) {
    }

    public record EvidenceResponse(Long evidenceId, String adminComment, String evidenceFileUrl,
            LocalDateTime submittedAt) {
    }

    public record ImprovementActionResponse(Long improvementId, String description) {
    }

    @Autowired
    public UnifiedEvaluationController(
            CategoryRepository categoryRepository,
            PointRepository pointRepository,
            EvidenceByRepository evidenceByRepository,
            ImprovementActionRepository improvementActionRepository,
            PointCategoryReportRepository pointCategoryReportRepository) {
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
        this.evidenceByRepository = evidenceByRepository;
        this.improvementActionRepository = improvementActionRepository;
        this.pointCategoryReportRepository = pointCategoryReportRepository;
    }

    // @GetMapping("/categories-with-details")
    // public ResponseEntity<List<CategoryResponse>> getCategoriesWithDetails() {
    // List<Category> categories = categoryRepository.findAll();
    // List<CategoryResponse> response =
    // categories.stream().map(this::mapToCategoryResponse).toList();
    // return ResponseEntity.ok(response);
    // }

    // private CategoryResponse mapToCategoryResponse(Category category) {
    // List<PointResponse> pointResponses =
    // pointRepository.findByCategoryId(category.getId()).stream()
    // .map(this::mapToPointResponse)
    // .toList();

    // double overallCategoryScore = calculateCategoryScore(category.getId());

    // return new CategoryResponse(category.getId(), category.getCategoryName(),
    // overallCategoryScore, pointResponses);
    // }

    // private PointResponse mapToPointResponse(Point point) {
    // List<EvidenceResponse> evidenceResponses =
    // evidenceByRepository.findByEvaluationPointId(point.getId()).stream()
    // .map(e -> new EvidenceResponse(e.getId(), e.getAdminComment(),
    // e.getEvidenceFileUrl(), e.getSubmittedAt()))
    // .toList();

    // List<ImprovementActionResponse> improvementResponses =
    // improvementActionRepository.findByEvaluationPointId(point.getId()).stream()
    // .map(i -> new ImprovementActionResponse(i.getId(), i.getActionDescription()))
    // .toList();

    // double overallPointScore = calculatePointScore(point.getId());

    // return new PointResponse(point.getId(), point.getTitle(), point.getUiId(),
    // point.getPointNum(), overallPointScore, evidenceResponses,
    // improvementResponses);
    // }

    // private double calculateCategoryScore(Long categoryId) {
    // List<Point> points = pointRepository.findByCategoryId(categoryId);
    // List<Double> scores = points.stream()
    // .map(p -> calculatePointScore(p.getId()))
    // // .filter(score -> score > 0.0)
    // .toList();

    // if (scores.isEmpty()) return 0.0;
    // return
    // scores.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
    // }

    // private double calculatePointScore(Long pointId) {
    // List<Integer> scores =
    // pointCategoryReportRepository.findScoresByPointId(pointId);
    // if (scores.isEmpty()) return 0.0;

    // return scores.stream().mapToInt(Integer::intValue).average().orElse(0.0);
    // }

    // @GetMapping("/categories-with-details/{companyId}")
    // public ResponseEntity<List<CategoryResponse>>
    // getCategoriesWithDetailsForCompany(@PathVariable Long companyId) {
    // System.out.println("🔍 Received companyId: " + companyId);

    // if (companyId == null || companyId <= 0) {
    // System.err.println("❌ Invalid companyId received: " + companyId);
    // return ResponseEntity.badRequest().build();
    // }

    // List<Category> categories = categoryRepository.findAll();
    // List<CategoryResponse> response = categories.stream()
    // .map(category -> mapToCategoryResponseForCompany(category, companyId))
    // .toList();

    // return ResponseEntity.ok(response);
    // }

    // // ✅ Map Category -> Points for a specific company
    // private CategoryResponse mapToCategoryResponseForCompany(Category category,
    // Long companyId) {
    // List<PointResponse> pointResponses =
    // pointRepository.findByCategoryId(category.getId()).stream()
    // .map(point -> mapToPointResponseForCompany(point, companyId))
    // .toList();

    // double overallCategoryScore =
    // calculateCategoryScoreForCompany(category.getId(), companyId);

    // return new CategoryResponse(category.getId(), category.getCategoryName(),
    // overallCategoryScore, pointResponses);
    // }

    // private PointResponse mapToPointResponseForCompany(Point point, Long
    // companyId) {
    // List<EvidenceResponse> evidenceResponses =
    // evidenceByRepository.findByCompanyIdAndPointId(companyId,
    // point.getId()).stream()
    // .map(e -> new EvidenceResponse(e.getId(), e.getAdminComment(),
    // e.getEvidenceFileUrl(), e.getSubmittedAt()))
    // .toList();

    // List<ImprovementActionResponse> improvementResponses =
    // improvementActionRepository.findByCompanyIdAndPointId(companyId,
    // point.getId()).stream()
    // .map(i -> new ImprovementActionResponse(i.getId(), i.getActionDescription()))
    // .toList();

    // double overallPointScore = calculatePointScoreForCompany(point.getId(),
    // companyId);

    // return new PointResponse(point.getId(), point.getTitle(), point.getUiId(),
    // point.getPointNum(), overallPointScore, evidenceResponses,
    // improvementResponses);
    // }

    // // ✅ Calculate **Category Score** for a specific company
    // private double calculateCategoryScoreForCompany(Long categoryId, Long
    // companyId) {
    // List<Point> points = pointRepository.findByCategoryId(categoryId);
    // List<Double> scores = points.stream()
    // .map(p -> calculatePointScoreForCompany(p.getId(), companyId))
    // .filter(score -> score > 0.0)
    // .toList();

    // if (scores.isEmpty())
    // return 0.0;
    // return
    // scores.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
    // }

    // // ✅ Calculate **Point Score** for a specific company
    // private double calculatePointScoreForCompany(Long pointId, Long companyId) {
    // List<Integer> scores =
    // pointCategoryReportRepository.findScoresByPointIdAndCompanyId(pointId,
    // companyId);
    // if (scores.isEmpty())
    // return 0.0;

    // return scores.stream().mapToInt(Integer::intValue).average().orElse(0.0);
    // }

    @GetMapping("/categories-with-details/{companyId}/{reportId}")
    public ResponseEntity<List<CategoryResponse>> getCategoriesWithDetailsForCompany(
            @PathVariable Long companyId,
            @PathVariable Long reportId,
            Principal principal) {

        System.out.println("🔍 API HIT - User: " + principal.getName());
        System.out.println("🔍 Received companyId: " + companyId + ", reportId: " + reportId);

        if (companyId == null || companyId <= 0 || reportId == null || reportId <= 0) {
            System.err.println("❌ Invalid parameters received. companyId: " + companyId + ", reportId: " + reportId);
            return ResponseEntity.badRequest().build();
        }

        List<Category> categories = categoryRepository.findAll();
        List<CategoryResponse> response = categories.stream()
                .map(category -> mapToCategoryResponseForCompanyAndReport(category, companyId, reportId))
                .toList();

        return ResponseEntity.ok(response);
    }

    // Update mapping method to include reportId
    private CategoryResponse mapToCategoryResponseForCompanyAndReport(Category category, Long companyId,
            Long reportId) {
        List<PointResponse> pointResponses = pointRepository.findByCategoryId(category.getId()).stream()
                .map(point -> mapToPointResponseForCompanyAndReport(point, companyId, reportId))
                .toList();

        double overallCategoryScore = calculateCategoryScoreForCompanyAndReport(category.getId(), companyId, reportId);

        return new CategoryResponse(category.getId(), category.getCategoryName(), overallCategoryScore, pointResponses);
    }

    private PointResponse mapToPointResponseForCompanyAndReport(Point point, Long companyId, Long reportId) {
        List<EvidenceResponse> evidenceResponses = evidenceByRepository
                .findByCompanyIdAndPointIdAndReportId(companyId, point.getId(), reportId).stream()
                .map(e -> new EvidenceResponse(e.getId(), e.getAdminComment(), e.getEvidenceFileUrl(),
                        e.getSubmittedAt()))
                .toList();

        List<ImprovementActionResponse> improvementResponses = improvementActionRepository
                .findByCompanyIdAndPointIdAndReportId(companyId, point.getId(), reportId).stream()
                .map(i -> new ImprovementActionResponse(i.getId(), i.getActionDescription()))
                .toList();

        double overallPointScore = calculatePointScoreForCompanyAndReport(point.getId(), companyId, reportId);

        return new PointResponse(point.getId(), point.getTitle(), point.getUiId(), point.getPointNum(),
                overallPointScore, evidenceResponses, improvementResponses);
    }

    // Update calculation methods to include reportId
    private double calculateCategoryScoreForCompanyAndReport(Long categoryId, Long companyId, Long reportId) {
        List<Point> points = pointRepository.findByCategoryId(categoryId);
        List<Double> scores = points.stream()
                .map(p -> calculatePointScoreForCompanyAndReport(p.getId(), companyId, reportId))
                .filter(score -> score > 0.0)
                .toList();

        if (scores.isEmpty())
            return 0.0;
        return scores.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
    }

    private double calculatePointScoreForCompanyAndReport(Long pointId, Long companyId, Long reportId) {
        List<Integer> scores = pointCategoryReportRepository.findScoresByPointIdAndCompanyIdAndReportId(pointId,
                companyId, reportId);
        if (scores.isEmpty())
            return 0.0;

        return scores.stream().mapToInt(Integer::intValue).average().orElse(0.0);
    }

}
