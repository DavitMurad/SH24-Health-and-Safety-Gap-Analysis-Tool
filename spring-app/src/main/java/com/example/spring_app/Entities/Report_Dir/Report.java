package com.example.spring_app.Entities.Report_Dir;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
//import java.util.Locale.Category;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Graph_Dir.Graph;
import com.example.spring_app.Entities.Category_Dir.Category;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class Report{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String information;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    @OneToMany(mappedBy = "report", cascade = CascadeType.ALL)
    private List<Graph> graphs = new ArrayList<>();

    @OneToMany(mappedBy = "report")
    List<CategoryReport> scores;

    /*
    @ManyToMany

    @JoinTable(
        name = "report_category",
        joinColumns = @JoinColumn(name = "report_id"),
        inverseJoinColumns = @JoinColumn(name = "category_id")
    )
    private List<Category> categories = new ArrayList<>();
    */

    @OneToMany(mappedBy = "report")
    List<CompanyReport> companyReports;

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