package com.example.spring_app.Entities.Admin_Dir;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;


public interface AdminRepository extends JpaRepository<Admin, Long> {
    Admin findByEmail(String email);
    Admin findByUsername(String username);
    Optional<Admin> findById(Long id);
    Admin findByPasswordSetupToken(String token);
}