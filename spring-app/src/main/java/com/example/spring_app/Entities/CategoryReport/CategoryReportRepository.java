package com.example.spring_app.Entities.CategoryReport;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryReportRepository extends JpaRepository<CategoryReport, CategoryReportKey> {
    CategoryReport findBySlug(String slug);

}
