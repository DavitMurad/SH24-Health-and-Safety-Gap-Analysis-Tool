package com.example.spring_app.Entities.Category_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@JsonInclude(JsonInclude.Include.NON_NULL) 
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String categoryName;
    private String slug;

    @OneToMany(mappedBy = "category")

    List<CategoryReport> scores;

    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("category")
    private List<Point> questions = new ArrayList<>();

    @OneToMany(mappedBy = "category")
    List<PointCategoryReport> questionsScores;
 
    public Category() {
    }

    /* 
    @ManyToMany(mappedBy = "categories")
    private List<Report> reports = new ArrayList<>();
    */

    //@OneToMany(mappedBy = "category")
    //List<CategoryReport> reports;


    public Category(String categoryName) {
        this.categoryName = categoryName;
        this.slug = generateSlug(categoryName);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
        this.slug = generateSlug(categoryName);
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug= slug;
    }
    private String generateSlug(String name) {
        return name.toLowerCase().replaceAll("[^a-z0-9]+", "-");
    }

    public List<Point> getQuestions() {
        return questions;
    }

    public void setQuestions(List<Point> questions) {
        this.questions = questions;
    }

    
}
