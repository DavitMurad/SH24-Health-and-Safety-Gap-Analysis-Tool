package com.example.spring_app.Entities.PointCategoryReport_Dir;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;

import jakarta.transaction.Transactional;

public interface PointCategoryReportRepository extends JpaRepository<PointCategoryReport, PointCategoryReportKey> {

    /**
     * ✅ Fetch all reports by admin ID
     */
    List<PointCategoryReport> findByAdminId(Long adminId);

    /**
     * ✅ Fetch all reports by company ID
     */
    List<PointCategoryReport> findByCompanyId(Long companyId);

    /**
     * ✅ Fetch all reports by category ID
     */
    List<PointCategoryReport> findByCategoryId(Long categoryId);

    /**
     * ✅ Fetch a list of points that correspond to the given admin, company, report,
     * and category
     */
    List<PointCategoryReport> findByAdminIdAndCategoryIdAndCompanyIdAndReportId(
            Long adminId, Long categoryId, Long companyId, Long reportId);

    /**
     * ✅ Retrieve a specific record by composite key
     */
    Optional<PointCategoryReport> findById(PointCategoryReportKey id);

    /**
     * ✅ Update result/score for a given point report
     */
    @Transactional
    @Modifying
    @Query("UPDATE PointCategoryReport p SET p.score = :score WHERE p.id = :id")
    void updateScore(@Param("id") PointCategoryReportKey id, @Param("score") int score);

    @Query("SELECT pcr.score FROM PointCategoryReport pcr WHERE pcr.point.id = :pointId")
    List<Integer> findScoresByPointId(@Param("pointId") Long pointId);

    @Query("SELECT pcr.score FROM PointCategoryReport pcr WHERE pcr.point.id = :pointId AND pcr.company.id = :companyId")
    List<Integer> findScoresByPointIdAndCompanyId(@Param("pointId") Long pointId, @Param("companyId") Long companyId);

    @Query("SELECT p FROM PointCategoryReport p WHERE p.company.id = :companyId AND p.report.id = :reportId AND p.category.id = :categoryId")
    List<PointCategoryReport> findByCompanyIdAndReportIdAndCategoryId(
            @Param("companyId") Long companyId,
            @Param("reportId") Long reportId,
            @Param("categoryId") Long categoryId);

    List<PointCategoryReport> findByCompanyIdAndReportId(Long companyId, Long reportId);

    @Query("SELECT p.score FROM PointCategoryReport p WHERE p.point.id = :pointId AND p.company.id = :companyId AND p.report.id = :reportId")
    List<Integer> findScoresByPointIdAndCompanyIdAndReportId(
            @Param("pointId") Long pointId,
            @Param("companyId") Long companyId,
            @Param("reportId") Long reportId);

}
