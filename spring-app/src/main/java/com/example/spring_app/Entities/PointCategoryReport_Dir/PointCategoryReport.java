package com.example.spring_app.Entities.PointCategoryReport_Dir;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementAction;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;

// @Entity
// public class PointCategoryReport {

//     //add in admin entity here as well

//     @EmbeddedId
//     PointCategoryReportKey id;
    
//     @ManyToOne
//     @MapsId("companyId")
//     @JoinColumn(name = "company_id")
//     Company company;

//     @ManyToOne
//     @MapsId("reportId")
//     @JoinColumn(name = "report_id")
//     Report report;

//     @ManyToOne
//     @MapsId("categoryId")
//     @JoinColumn(name = "category_id")
//     Category category;

//     @ManyToOne
//     @MapsId("adminId")
//     @JoinColumn(name = "admin_id")
//     Admin admin;

//     @ManyToOne
//     @MapsId("pointId")
//     @JoinColumn(name = "point_id")
//     Point point;

//     int result;

//     //these will be slugs to the pages which contains information about these
//     //still thinking about how to properly represent this information
//     String improvAction;
//     String evidenceBy;

    
//     public PointCategoryReportKey getId() {
//         return id;
//     }
//     public void setId(PointCategoryReportKey id) {
//         this.id = id;
//     }
//     public Company getCompany() {
//         return company;
//     }
//     public void setCompany(Company company) {
//         this.company = company;
//     }
//     public Report getReport() {
//         return report;
//     }
//     public void setReport(Report report) {
//         this.report = report;
//     }
//     public Category getCategory() {
//         return category;
//     }
//     public void setCategory(Category category) {
//         this.category = category;
//     }
//     public Admin getAdmin() {
//         return admin;
//     }
//     public void setAdmin(Admin admin) {
//         this.admin = admin;
//     }
//     public Point getPoint() {
//         return point;
//     }
//     public void setPoint(Point point) {
//         this.point = point;
//     }
//     public int getResult() {
//         return result;
//     }
//     public void setResult(int result) {
//         this.result = result;
//     }
//     public String getImprovAction() {
//         return improvAction;
//     }
//     public void setImprovAction(String improvAction) {
//         this.improvAction = improvAction;
//     }
//     public String getEvidenceBy() {
//         return evidenceBy;
//     }
//     public void setEvidenceBy(String evidenceBy) {
//         this.evidenceBy = evidenceBy;
//     }
//     public PointCategoryReport(Company company, Report report, Category category, Admin admin, Point point) {
//         this.company = company;
//         this.report = report;
//         this.category = category;
//         this.admin = admin;
//         this.point = point;
//     }
//     public PointCategoryReport() {
//     }
    
    
// }

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonManagedReference;


@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // Prevents Hibernate JSON issues
@JsonInclude(JsonInclude.Include.NON_NULL) // Removes null values from JSON response
public class PointCategoryReport {

    @EmbeddedId
    private PointCategoryReportKey id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("companyId")
    @JoinColumn(name = "company_id")
    @JsonIgnoreProperties({"questionsScores"}) // Prevent infinite recursion
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("reportId")
    @JoinColumn(name = "report_id")
    @JsonIgnoreProperties({"questionsScores"})
    private Report report;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("categoryId")
    @JoinColumn(name = "category_id")
    @JsonIgnoreProperties({"questions", "questionsScores"})
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("adminId")
    @JoinColumn(name = "admin_id")
    @JsonIgnoreProperties({"companyReports"})
    private Admin admin;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("pointId")
    @JoinColumn(name = "point_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "category"})
    private Point point;

    private int result;
    private int score;

    @Column(length = 500)
    private String improvAction;
    private String evidenceBy;

    public PointCategoryReport() {}

    public PointCategoryReport(Company company, Report report, Category category, Admin admin, Point point, int score, String improvementAction) {
        this.company = company;
        this.report = report;
        this.category = category;
        this.admin = admin;
        this.point = point;
        this.score = score;
        this.id = new PointCategoryReportKey(company.getId(), report.getId(), category.getId(), admin.getId(), point.getId());
        this.improvAction = improvementAction;
    }


    public PointCategoryReport(Company company, Report report, Category category, Admin admin, Point point, int score) {
        this.company = company;
        this.report = report;
        this.category = category;
        this.admin = admin;
        this.point = point;
        this.score = score;
        this.id = new PointCategoryReportKey(company.getId(), report.getId(), category.getId(), admin.getId(), point.getId());
    }

    @JsonIgnore // Prevent serialization errors when fetching scores
    public Point getPoint() {
        return point;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
       this.score = score;
    }

    public Category getCategory() {
        return this.category;
    }
    public String getImprovAction() {
        return improvAction;
    }

    public void setImprovAction(String improvAction) {
        this.improvAction = improvAction;
    }
}