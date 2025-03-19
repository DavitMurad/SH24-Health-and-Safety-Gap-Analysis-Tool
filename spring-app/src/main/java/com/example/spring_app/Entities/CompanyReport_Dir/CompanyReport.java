package com.example.spring_app.Entities.CompanyReport_Dir;

import java.util.List;
import java.util.Map;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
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

    @ManyToOne
    @MapsId("adminId")
    @JoinColumn(name = "admin_id")
    Admin admin;

    private int year;
    String slug;


    // public CompanyReport(Company company, int year) {
    //     this.company = company;
    //     this.year = year;
    //     this.report = new Report();
    //     this.slug = this.company.getSlug();
    //     this.admin = new Admin();
        
    // }

    public CompanyReport(Company company, int year, Admin admin) {
        this.company = company;
        this.year = year;
        this.report = new Report();
        this.slug = this.company.getSlug();
        this.admin = admin;
        
    }

    public CompanyReport(Company company, int year, Admin admin, Report report) {
        this.company = company;
        this.year = year;
        this.report = report;
        this.slug = this.company.getSlug();
        this.admin = admin;
        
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


    public Admin getAdmin() {
        return admin;
    }


    public void setAdmin(Admin admin) {
        this.admin = admin;
    }

    public CompanyReportKey getId() {
        return id;
    }

    public void setId(CompanyReportKey id) {
        this.id = id;
    }


    
    
}
