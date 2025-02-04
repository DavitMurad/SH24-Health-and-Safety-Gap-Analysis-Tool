package com.example.spring_app.Entities.Company_Dir;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyRepository extends JpaRepository<Company, Long>{
    Company findBySlug(String slug);
    Company findByName(String slug);
    
}
