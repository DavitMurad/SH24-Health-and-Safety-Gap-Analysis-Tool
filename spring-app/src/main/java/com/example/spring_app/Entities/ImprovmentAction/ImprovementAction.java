package com.example.spring_app.Entities.ImprovmentAction;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class ImprovementAction {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @ManyToOne
    @JoinColumn(name = "point_id", nullable = false)
    private Point point;

    @Column(columnDefinition = "TEXT")
    private String actionDescription;

    private LocalDateTime submittedAt;


    @ManyToOne
    @JoinColumn(name = "report_id", nullable = true)
    private Report report;
    

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public Point getPoint() {
        return point;
    }

    public void setEvaluationPoint(Point evaluationPoint) {
        this.point = evaluationPoint;
    }

    public String getActionDescription() {
        return actionDescription;
    }

    public void setActionDescription(String actionDescription) {
        this.actionDescription = actionDescription;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public ImprovementAction() {}

    public ImprovementAction(Company company, Category category, Point point, Report report, String actionDescription) {
        this.category = category;
        this.point = point;
        this.report = report;
        this.actionDescription = actionDescription;
        this.submittedAt = LocalDateTime.now();
        this.company = company;
    }

}
