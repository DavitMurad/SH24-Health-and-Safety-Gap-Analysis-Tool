package com.example.spring_app.Entities.CategoryReport;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.transaction.Transactional;

public interface CategoryReportRepository extends JpaRepository<CategoryReport, CategoryReportKey> {
    CategoryReport findBySlug(String slug);
    Optional findById(CategoryReportKey id);
    List<CategoryReport> findByCompanyIdAndReportIdAndCategoryId(Long companyId, Long reportId, Long categoryId);

    @Transactional
    @Modifying
    @Query("UPDATE CategoryReport c SET c.score = :score WHERE c.id = :id")
    void updateScore(@Param("id") CategoryReportKey id, @Param("score") int score);

}
