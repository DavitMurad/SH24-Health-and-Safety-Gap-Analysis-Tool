package com.example.spring_app.Entities.Point_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.ManyToOne;

@Entity
public class Point {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    String title;

    @ManyToOne
    Category category;

     @OneToMany(mappedBy = "point")
    List<PointCategoryReport> scores;

    

    public Point() {
    }

    public Point(Long id) {
        this.id = id;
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
}
