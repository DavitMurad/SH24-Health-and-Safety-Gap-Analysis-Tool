package com.example.spring_app.Entities.ImprovmentAction;

import java.time.LocalDateTime;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Point_Dir.Point;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class ImprovementAction {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Client client;

    @ManyToOne
    private Category category;

    @ManyToOne
    private Point evaluationPoint;

    @Column(columnDefinition = "TEXT") // To allow long text entries
    private String actionDescription;

    private LocalDateTime submittedAt;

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

    public Point getEvaluationPoint() {
        return evaluationPoint;
    }

    public void setEvaluationPoint(Point evaluationPoint) {
        this.evaluationPoint = evaluationPoint;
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

    public ImprovementAction(Client client, Category category, Point evaluationPoint, String actionDescription) {
        this.client = client;
        this.category = category;
        this.evaluationPoint = evaluationPoint;
        this.actionDescription = actionDescription;
        this.submittedAt = LocalDateTime.now();
    }
}
