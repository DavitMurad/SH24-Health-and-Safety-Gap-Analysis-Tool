package com.example.spring_app.Entities.CompanyReport_Dir;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CompanyReportRepository extends JpaRepository<CompanyReport, CompanyReportKey>{
    List<CompanyReport> findByAdminId(Long id);

    CompanyReport findBySlug(String slug);

    CompanyReport findByCompanyIdAndYear(Long companyId, int year);

    @Query("SELECT cr.report.id FROM CompanyReport cr WHERE cr.company.id = :companyId")
    Long findReportIdByCompanyId(@Param("companyId") Long companyId);

    @Query("SELECT c FROM CompanyReport c WHERE c.company.id = :companyId ORDER BY c.year DESC LIMIT 1")
    Optional<CompanyReport> findLatestReportForCompany(@Param("companyId") Long companyId);
}
