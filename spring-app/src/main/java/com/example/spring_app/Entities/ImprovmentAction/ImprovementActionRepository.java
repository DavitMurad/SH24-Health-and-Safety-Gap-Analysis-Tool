package com.example.spring_app.Entities.ImprovmentAction;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.spring_app.Controllers.UnifiedEvaluationController.ImprovementActionResponse;

@Repository
public interface ImprovementActionRepository extends JpaRepository<ImprovementAction, Long> {
    @Query("SELECT i FROM ImprovementAction i WHERE i.point.id = :pointId")
    List<ImprovementAction> findByPointId(@Param("pointId") Long pointId);

    @Query("SELECT i FROM ImprovementAction i WHERE i.company.id = :companyId AND i.point.id = :pointId")
    List<ImprovementAction> findByCompanyIdAndPointId(@Param("companyId") Long companyId,
            @Param("pointId") Long pointId);

    List<ImprovementAction> findByCompanyIdAndPointIdAndReportId(Long companyId, Long pointId, Long reportId);

}