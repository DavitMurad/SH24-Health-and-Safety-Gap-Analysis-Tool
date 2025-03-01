package com.example.spring_app.Entities.CompanyReport_Dir;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyReportRepository extends JpaRepository<CompanyReport, CompanyReportKey>{
    List<CompanyReport> findByAdminId(Long id);

    CompanyReport findBySlug(String slug);

    CompanyReport findByCompanyIdAndYear(Long companyId, int year);
}

