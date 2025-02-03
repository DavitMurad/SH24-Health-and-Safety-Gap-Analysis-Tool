package com.example.spring_app.Entities.CompanyReport_Dir;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyReportRepository extends JpaRepository<CompanyReport, CompanyReportKey>{
    CompanyReport findBySlug(String slug);
}
