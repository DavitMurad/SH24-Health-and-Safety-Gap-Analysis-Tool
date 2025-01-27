package com.example.spring_app.Entities.CompanyReport_Dir;

import com.example.spring_app.Roles.Role;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

//import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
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
public class CompanyReport{

    @EmbeddedId
    CompanyReportKey id;
    
    @ManyToOne
    @MapsId("companyId")
    @JoinColumn(name = "company_id")
    Company company;

    @ManyToOne
    @MapsId("reportId")
    @JoinColumn(name = "report_id")
    Report report;

    private int year;
    String slug;

    //@OneToMany(mappedBy = "companyReport")
    //List<CategoryReport> reports;


    public CompanyReport(Company company, int year) {
        this.company = company;
        this.year = year;
        this.report = new Report();
        this.slug = this.company.getSlug();
        
    }


    public CompanyReport() {
    }



    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
        this.company = company;
    }



    public Report getReport() {
        return report;
    }



    public void setReport(Report report) {
        this.report = report;
    }



    public int getYear() {
        return year;
    }



    public void setYear(int year) {
        this.year = year;
    }
    
}
