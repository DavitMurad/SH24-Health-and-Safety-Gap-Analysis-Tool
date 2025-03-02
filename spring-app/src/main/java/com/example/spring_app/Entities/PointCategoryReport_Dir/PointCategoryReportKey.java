package com.example.spring_app.Entities.PointCategoryReport_Dir;

import java.io.Serializable;
import java.util.Objects;

import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

// @Embeddable
// public class PointCategoryReportKey implements Serializable{

//     @Column(name = "company_id")
//     Long companyId;

//     @Column(name = "category_id")
//     Long categoryId;

//     @Column(name = "report_id")
//     Long reportId;

//     @Column(name = "point_id")
//     Long pointId;

//     @Column(name = "admin_id")
//     Long adminId;

//     public PointCategoryReportKey() {
//     }    

//     public PointCategoryReportKey(Long companyId, Long categoryId, Long reportId, Long pointId, Long adminId) {
//         this.companyId = companyId;
//         this.categoryId = categoryId;
//         this.reportId = reportId;
//         this.pointId = pointId;
//         this.adminId = adminId;
//     }



//     @Override
//     public int hashCode() {
//         final int prime = 31;
//         int result = 1;
//         result = prime * result + ((companyId == null) ? 0 : companyId.hashCode());
//         result = prime * result + ((categoryId == null) ? 0 : categoryId.hashCode());
//         result = prime * result + ((reportId == null) ? 0 : reportId.hashCode());
//         result = prime * result + ((pointId == null) ? 0 : pointId.hashCode());
//         result = prime * result + ((adminId == null) ? 0 : adminId.hashCode());
//         return result;
//     }

//     @Override
//     public boolean equals(Object obj) {
//         if (this == obj)
//             return true;
//         if (obj == null)
//             return false;
//         if (getClass() != obj.getClass())
//             return false;
//         PointCategoryReportKey other = (PointCategoryReportKey) obj;
//         if (companyId == null) {
//             if (other.companyId != null)
//                 return false;
//         } else if (!companyId.equals(other.companyId))
//             return false;
//         if (categoryId == null) {
//             if (other.categoryId != null)
//                 return false;
//         } else if (!categoryId.equals(other.categoryId))
//             return false;
//         if (reportId == null) {
//             if (other.reportId != null)
//                 return false;
//         } else if (!reportId.equals(other.reportId))
//             return false;
//         if (pointId == null) {
//             if (other.pointId != null)
//                 return false;
//         } else if (!pointId.equals(other.pointId))
//             return false;
//         if (adminId == null) {
//             if (other.adminId != null)
//                 return false;
//         } else if (!adminId.equals(other.adminId))
//             return false;
//         return true;
//     }

// }


@Embeddable
public class PointCategoryReportKey implements Serializable {

    private Long companyId;
    private Long reportId;
    private Long categoryId;
    private Long adminId;
    private Long pointId;

    public PointCategoryReportKey() {}

    public PointCategoryReportKey(Long companyId, Long reportId, Long categoryId, Long adminId, Long pointId) {
        this.companyId = companyId;
        this.reportId = reportId;
        this.categoryId = categoryId;
        this.adminId = adminId;
        this.pointId = pointId;
    }

    // 🔹 Ensure equals() and hashCode() are correctly implemented
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        PointCategoryReportKey that = (PointCategoryReportKey) o;
        return Objects.equals(companyId, that.companyId) &&
               Objects.equals(reportId, that.reportId) &&
               Objects.equals(categoryId, that.categoryId) &&
               Objects.equals(adminId, that.adminId) &&
               Objects.equals(pointId, that.pointId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(companyId, reportId, categoryId, adminId, pointId);
    }
}