package com.example.spring_app.Entities.EvidenceBy;

import java.time.LocalDateTime;
import java.util.Optional;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;

@Entity
public class EvidenceBy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "point_id", nullable = false)
    private Point point;

    @Column(columnDefinition = "TEXT")
    private String adminComment;

    private String evidenceFileUrl = "";

    @Column(nullable = false, updatable = false)
    private LocalDateTime submittedAt;

    @ManyToOne
    @JoinColumn(name = "report_id", nullable = true)
    private Report report;

    @PrePersist
    protected void onCreate() {
        this.submittedAt = LocalDateTime.now();
    }

    // ✅ Constructors
    public EvidenceBy() {
        evidenceFileUrl = "";
    }

    public EvidenceBy(Category category, Company company, Point point, String adminComment, String evidenceFileUrl) {
        this.category = category;
        this.point = point;
        this.adminComment = adminComment;
        this.evidenceFileUrl = evidenceFileUrl;
        this.submittedAt = LocalDateTime.now();
        this.company = company;
    }

    public Long getId() {
        return id;
    }

    public Category getCategory() {
        return category;
    }

    public Point getPoint() {
        return point;
    }

    public String getAdminComment() {
        return adminComment;
    }

    public String getEvidenceFileUrl() {
        return evidenceFileUrl;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setAdminComment(String adminComment) {
        this.adminComment = adminComment;
    }

    public void setEvidenceFileUrl(String evidenceFileUrl) {
        this.evidenceFileUrl = evidenceFileUrl;
    }

    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
        this.company = company;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public void setPoint(Point point) {
        this.point = point;
    }

    public void setReport(Report report) {
        this.report = report;
    }
}