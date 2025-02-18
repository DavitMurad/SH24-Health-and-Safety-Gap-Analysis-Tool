package com.example.spring_app.Entities.PointCategoryReport_Dir;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.transaction.Transactional;


public interface PointCategoryReportRepository extends JpaRepository<PointCategoryReport, PointCategoryReportKey>{
    List<PointCategoryReport> findByAdminId(Long id);

    List<PointCategoryReport> findByCompanyId(Long id);

    List<PointCategoryReport> findByCategoryId(Long id);

    Optional findById(PointCategoryReportKey id);

    @Transactional
    @Modifying
    @Query("UPDATE PointCategoryReport p SET p.result = :result WHERE p.id = :id")
    void updateResult(@Param("id") PointCategoryReportKey id, @Param("result") int result);

    


}

