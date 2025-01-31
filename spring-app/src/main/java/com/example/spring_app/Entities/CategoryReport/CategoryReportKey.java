package com.example.spring_app.Entities.CategoryReport;

import java.io.Serializable;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class CategoryReportKey implements Serializable{


    @Column(name = "category_id")
    Long categoryId;

    @Column(name = "report_id")
    Long reportId;

    @Column(name = "company_id")
    Long companyId;

    

    public CategoryReportKey() {
    }

    public CategoryReportKey(Long categoryId, Long reportId, Long companyId) {
        this.categoryId = categoryId;
        this.reportId = reportId;
        this.companyId = companyId;
    }



    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((categoryId == null) ? 0 : categoryId.hashCode());
        result = prime * result + ((reportId == null) ? 0 : reportId.hashCode());
        result = prime * result + ((companyId == null) ? 0 : companyId.hashCode());
        return result;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        if (getClass() != obj.getClass())
            return false;
        CategoryReportKey other = (CategoryReportKey) obj;
        if (categoryId == null) {
            if (other.categoryId != null)
                return false;
        } else if (!categoryId.equals(other.categoryId))
            return false;
        if (reportId == null) {
            if (other.reportId != null)
                return false;
        } else if (!reportId.equals(other.reportId))
            return false;
        if (companyId == null) {
            if (other.companyId != null)
                return false;
        } else if (!companyId.equals(other.companyId))
            return false;
        return true;
    }

    



    
    
}
