package com.example.spring_app.Entities.Company_Dir;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyRepository extends JpaRepository<Company, Long>{
    Company findBySlug(String slug);
    Company findByName(String slug);
    Company findByCompanyId(Long id);
    
}
