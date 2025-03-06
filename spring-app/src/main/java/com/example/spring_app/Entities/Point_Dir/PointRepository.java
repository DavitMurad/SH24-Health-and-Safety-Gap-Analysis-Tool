package com.example.spring_app.Entities.Point_Dir;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PointRepository extends JpaRepository<Point,Long>{
    List<Point> findByCategoryId(Long categoryId);
    Point findByTitle(String title);
    Point findByid(Long id);

    
}
