package com.example.spring_app.Entities.Report_Dir;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;

import java.util.List;
import java.util.Optional;


public interface ReportRepository extends JpaRepository<Report, Long>{
    Optional<Report>findById(Long id);
    
    @Query("SELECT cr FROM CompanyReport cr WHERE cr.company.id = :companyId ORDER BY cr.year DESC LIMIT 1")
    Optional<CompanyReport> findLatestReportForCompany(@Param("companyId") Long companyId);
    
}
