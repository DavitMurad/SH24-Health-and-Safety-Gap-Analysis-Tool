package com.example.spring_app.Entities.EvidenceBy;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.spring_app.Controllers.UnifiedEvaluationController.EvidenceResponse;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Point_Dir.Point;

@Repository
public interface EvidenceByRepository extends JpaRepository<EvidenceBy, Long> {

    List<EvidenceBy> findByCategoryId(Long categoryId);

    @Query("SELECT e FROM EvidenceBy e WHERE e.point.id = :pointId")
    List<EvidenceBy> findByPointId(@Param("pointId") Long pointId);

    Optional<EvidenceBy> findTopByPointIdOrderBySubmittedAtDesc(Long pointId);

    @Query("SELECT e FROM EvidenceBy e WHERE e.company.id = :companyId AND e.point.id = :pointId")
    List<EvidenceBy> findByCompanyIdAndPointId(@Param("companyId") Long companyId, @Param("pointId") Long pointId);

    List<EvidenceBy> findByCompanyIdAndPointIdAndReportId(Long companyId, Long pointId, Long reportId);


}