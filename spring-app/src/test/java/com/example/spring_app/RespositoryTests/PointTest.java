package com.example.spring_app.RespositoryTests;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.EmbeddedDatabaseConnection;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;
import com.example.spring_app.Entities.Company_Dir.Company;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import static org.junit.jupiter.api.Assertions.*;

@AutoConfigureTestDatabase(connection = EmbeddedDatabaseConnection.H2)
@SpringBootTest
public class PointTest {

    @Autowired
    PointRepository pointRepository;

    /*
    @Test
    public void savePoint(){
        Point point = new Point();
        Point savedPoint = pointRepository.save(point);

        assertNotNull(savedPoint);
    }
        */

    @Test
    public void setPointTitle(){
        Point point = new Point();
        point.setTitle("Point 1.1");

        assertTrue(point.getTitle().equals("Point 1.1"));
    }


    
}
