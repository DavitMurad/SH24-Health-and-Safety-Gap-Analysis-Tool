package com.example.spring_app.Entities.Report_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Graph_Dir.Graph;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Roles.Role;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.example.spring_app.ReportStatus.Status;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // ✅ Prevents Hibernate serialization issues
@JsonInclude(JsonInclude.Include.NON_NULL) // ✅ Removes null values from JSON response
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String information;

    @Enumerated(EnumType.STRING)
    private Status status = Status.NEW;

    @ManyToOne(fetch = FetchType.LAZY) // ✅ Use Lazy Fetching
    @JoinColumn(name = "company_id")
    @JsonIgnoreProperties({"reports", "employees", "pastReports", "scores", "questionsScores"}) // ✅ Prevent recursion
    private Company company;

    @OneToMany(mappedBy = "report", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("report") // ✅ Prevent recursion
    private List<Graph> graphs = new ArrayList<>();

    @OneToMany(mappedBy = "report", fetch = FetchType.LAZY)
    @JsonIgnoreProperties("report") // ✅ Prevent recursion
    private List<CategoryReport> scores;

    @OneToMany(mappedBy = "report", fetch = FetchType.LAZY)
    @JsonIgnoreProperties("report") // ✅ Prevent recursion
    private List<PointCategoryReport> questionsScores;

    @OneToMany(mappedBy = "report", fetch = FetchType.LAZY)
    @JsonIgnoreProperties("report") // ✅ Prevent recursion
    private List<CompanyReport> companyReports;

    public Report() {
    }

    public Report(String title) {
        this.title = title;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getInformation() {
        return information;
    }

    public void setInformation(String information) {
        this.information = information;
    }

    

}