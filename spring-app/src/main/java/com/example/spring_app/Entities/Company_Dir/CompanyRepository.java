package com.example.spring_app.Entities.Company_Dir;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.transaction.Transactional;

public interface CompanyRepository extends JpaRepository<Company, Long>{
    Company findBySlug(String slug);
    Company findByName(String slug);
    Company findByCompanyId(Long id);
    
    @Modifying
    @Transactional
    @Query("UPDATE Company c SET c.hasSummary = true WHERE c.id = :companyId")
    void markSummaryAsCompleted(@Param("companyId") Long companyId);
}
