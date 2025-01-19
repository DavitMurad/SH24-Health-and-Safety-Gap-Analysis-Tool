package com.example.spring_app.Entities.Category_Dir;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String categoryName;
    private int score;
    private String slug;

 
    public Category() {}


    public Category(String categoryName, int scoreOutOfFive) {
        this.categoryName = categoryName;
        this.score = scoreOutOfFive;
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

    public int getScoreOutOfFive() {
        return score;
    }

    public void setScoreOutOfFive(int scoreOutOfFive) {
        this.score = scoreOutOfFive;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug= slug;
    }
}