package com.example.spring_app.Entities.Category_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
//import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;

@Entity
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String categoryName;
    private String slug;
    private int score = 0;

    @OneToMany(mappedBy = "category")
    List<CategoryReport> scores;
 
    public Category() {
        this.score = 0;
    }

    /* 
    @ManyToMany(mappedBy = "categories")
    private List<Report> reports = new ArrayList<>();
    */

    //@OneToMany(mappedBy = "category")
    //List<CategoryReport> reports;


    public Category(String categoryName) {
        this.categoryName = categoryName;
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
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug= slug;
    }
}
