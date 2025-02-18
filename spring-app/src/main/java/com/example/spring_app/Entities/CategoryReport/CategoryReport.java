package com.example.spring_app.Entities.CategoryReport;

import java.util.List;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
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
    
    @Column(nullable = false, columnDefinition = "INT DEFAULT 0")
    private int score;

    String slug;

    public CategoryReport(){
        this.score = 0;

    }

    public CategoryReport(Company company, Report report, Category category) {
        this.company = company;
        this.report = report;
        this.category = category;
        this.slug = company.getName()+"report";
        this.score = 0;
    }

    public CategoryReport(CompanyReport companyReport, Category category){
        this.category = category;
        this.company = companyReport.getCompany();
        this.report = companyReport.getReport();
        this.slug = company.getName()+"report";
        this.score = 0;

    }

    public int getScore() {
        return score;
    }

    public void setScore(int mark) {
        this.score = mark;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    
}
