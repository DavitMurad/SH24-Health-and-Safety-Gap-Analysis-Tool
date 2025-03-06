package com.example.spring_app.Entities.Point_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.ManyToOne;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Point {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String uiId;

    @Column(nullable = false, length = 500)
    private String title;

    private String pointNum;

    public String getPointNum() {
        return pointNum;
    }

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    @JsonIgnoreProperties({"questions", "scores", "questionsScores"}) 
    private Category category;

    @OneToMany(mappedBy = "point", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties({"point"}) // Prevent infinite recursion
    private List<PointCategoryReport> scores = new ArrayList<>();

    public Point() {
    }

    public Point(Long id) {
        this.id = id;
    }

    public Point(String pointTitle, Category category) {
        this.title = pointTitle;
        this.category = category;
    }

    public Point(String pointNum, String pointTitle) {
        this.title = pointTitle;
        this.pointNum = pointNum;
    }


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public List<PointCategoryReport> getScores() {
        return scores;
    }

    public void setScores(List<PointCategoryReport> scores) {
        this.scores = scores;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }



    public Point(String title) {
        this.title = title;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getUiId() {
        return uiId;
    }

    public void setUiId(String uiId) {
        this.uiId = uiId;
    }
}
