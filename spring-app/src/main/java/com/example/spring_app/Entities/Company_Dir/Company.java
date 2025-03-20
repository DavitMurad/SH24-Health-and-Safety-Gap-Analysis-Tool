package com.example.spring_app.Entities.Company_Dir;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "employees", "pastReports", "scores"}) // Prevent infinite recursion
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

    // Add addedDate field
    private LocalDate addedDate;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnoreProperties("company")
    private List<Client> employees = new ArrayList<>();

    @OneToMany(mappedBy = "company")
    @JsonIgnoreProperties("company")
    private List<CompanyReport> pastReports;

    @OneToMany(mappedBy = "company")
    @JsonIgnoreProperties("company")
    private List<CategoryReport> scores;

    @OneToMany(mappedBy = "company", fetch = FetchType.LAZY)
    @JsonIgnore // Prevent JSON serialization issue
    private List<PointCategoryReport> questionsScores;


    @Column(nullable = false)
    private boolean hasSummary = false;

    public Company() {
        this.addedDate = LocalDate.now(); // Set the default addedDate to now
    }

    public Company(String name) {
        this.name = name;
        this.addedDate = LocalDate.now();
    }


    public Company(String address, String slug, String name, String industry, String companyEmail) {
        this.address = address;
        this.slug = slug;
        this.name = name;
        this.industry = industry;
        this.companyEmail = companyEmail;
        this.slug = name.toLowerCase().replaceAll(" ", "-");
        this.addedDate = LocalDate.now();
    }

    // Getter and setter for addedDate
    public LocalDate getAddedDate() {
        return addedDate;
    }

    public void setAddedDate(LocalDate addedDate) {
        this.addedDate = addedDate;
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

     @JsonProperty("id")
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

    public boolean getHasSummary() {
        return hasSummary;
    }

    public void setHasSummary(boolean hasSummary) {
        this.hasSummary = hasSummary;
    }
}