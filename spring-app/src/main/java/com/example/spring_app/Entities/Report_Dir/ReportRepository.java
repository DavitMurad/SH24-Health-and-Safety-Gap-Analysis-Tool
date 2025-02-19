package com.example.spring_app.Entities.Report_Dir;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;


public interface ReportRepository extends JpaRepository<Report, Long>{
    Optional findById(Long id);
    
}
