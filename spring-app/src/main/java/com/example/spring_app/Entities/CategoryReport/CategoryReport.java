package com.example.spring_app.Entities.CategoryReport;

import com.example.spring_app.Roles.Role;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

//import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReportKey;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToMany;

@Entity
public class CategoryReport {

    @EmbeddedId
    CategoryReportKey id;
    
    @ManyToOne
    @MapsId("companyId")
    @JoinColumn(name = "company_id")
    Company company;

    @ManyToOne
    @MapsId("reportId")
    @JoinColumn(name = "report_id")
    Report report;

    @ManyToOne
    @MapsId("categoryId")
    @JoinColumn(name = "category_id")
    Category category;

    private int score;

    public CategoryReport(){

    }

    public CategoryReport(Company company, Report report, Category category) {
        this.company = company;
        this.report = report;
        this.category = category;
    }

    public CategoryReport(CompanyReport companyReport, Category category){
        this.category = category;
        this.company = companyReport.getCompany();
        this.report = companyReport.getReport();

    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    
}
