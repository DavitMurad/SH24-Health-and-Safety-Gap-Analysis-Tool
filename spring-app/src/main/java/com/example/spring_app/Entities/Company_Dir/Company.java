package com.example.spring_app.Entities.Company_Dir;


import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long companyId;

    @Column(nullable = false, unique = true)
    private String name;
    @Column(nullable = false)
    private String address;
   
    private String website;
    private String slug;

    @Column(nullable = false)
    private String industry;


    @Column(nullable = false, unique = true)
    private String companyEmail;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnoreProperties("company")
    private List<Client> employees = new ArrayList<>();

    //This is a list of previous report the company has received
    @OneToMany(mappedBy = "company")
    List<CompanyReport> pastReports;

    @OneToMany(mappedBy = "company")
    List<CategoryReport> scores;

    @OneToMany(mappedBy = "company")
    List<PointCategoryReport> questionsScores;

    public Company() {
    }

    public Company(String name) {
        this.name = name;
    }


    public Company(String address, String slug, String name, String industry, String companyEmail) {
        this.address = address;
        this.slug = slug;
        this.name = name;
        this.industry = industry;
        this.companyEmail = companyEmail;
        this.slug = name.toLowerCase().replaceAll(" ", "-");
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public List<Client> getEmployees() {
        return employees;
    }

    public void setEmployees(List<Client> employees) {
        this.employees = employees;
    }

    public Long getId() {
        return companyId;
    }

    public void setId(Long id) {
        this.companyId = id;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getCompanyEmail() {
        return companyEmail;
    }

    public void setCompanyEmail(String companyEmail) {
        this.companyEmail = companyEmail;
    }

    
}
