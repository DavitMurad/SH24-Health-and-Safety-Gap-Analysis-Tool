package com.example.spring_app.Entities.CompanyReport_Dir;

import java.io.Serializable;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class CompanyReportKey implements Serializable{

    @Column(name = "company_id")
    Long companyId;

    @Column(name = "report_id")
    Long reportId;

    @Column(name = "admin_id")
    Long adminId;

    public CompanyReportKey() {
    }

    public CompanyReportKey(Long companyId, Long reportId, Long adminId) {
        this.companyId = companyId;
        this.reportId = reportId;
        this.adminId = adminId;
    }



    public Long getCompanyId() {
        return companyId;
    }

    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }

    public Long getReportId() {
        return reportId;
    }

    public void setReportId(Long reportId) {
        this.reportId = reportId;
    }

    public Long getAdminId() {
        return adminId;
    }

    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }

    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((companyId == null) ? 0 : companyId.hashCode());
        result = prime * result + ((reportId == null) ? 0 : reportId.hashCode());
        result = prime * result + ((adminId == null) ? 0 : adminId.hashCode());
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
        CompanyReportKey other = (CompanyReportKey) obj;
        if (companyId == null) {
            if (other.companyId != null)
                return false;
        } else if (!companyId.equals(other.companyId))
            return false;
        if (reportId == null) {
            if (other.reportId != null)
                return false;
        } else if (!reportId.equals(other.reportId))
            return false;
        if (adminId == null) {
            if (other.adminId != null)
                return false;
        } else if (!adminId.equals(other.adminId))
            return false;
        return true;
    }

    
    
    
}
