package com.example.spring_app.Entities.EvidenceBy;

import java.time.LocalDateTime;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Point_Dir.Point;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class EvidenceBy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Client client;

    @ManyToOne
    private Category category;

    @ManyToOne
    private Point evaluationPoint;

    private String adminComment;

    private String evidenceFileUrl;

    private LocalDateTime submittedAt;

    public EvidenceBy() {}

    public EvidenceBy(Client client, Category category, Point evaluationPoint, String adminComment, String evidenceFileUrl) {
        this.client = client;
        this.category = category;
        this.evaluationPoint = evaluationPoint;
        this.adminComment = adminComment;
        this.evidenceFileUrl = evidenceFileUrl;
        this.submittedAt = LocalDateTime.now();
    }
    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Point getEvaluationPoint() {
        return evaluationPoint;
    }

    public void setEvaluationPoint(Point evaluationPoint) {
        this.evaluationPoint = evaluationPoint;
    }

    public String getAdminComment() {
        return adminComment;
    }

    public void setAdminComment(String adminComment) {
        this.adminComment = adminComment;
    }

    public String getEvidenceFileUrl() {
        return evidenceFileUrl;
    }

    public void setEvidenceFileUrl(String evidenceFileUrl) {
        this.evidenceFileUrl = evidenceFileUrl;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
    
}