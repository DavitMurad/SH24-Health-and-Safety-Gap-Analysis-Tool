package com.example.spring_app.Entities.Client_Dir;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Client findByEmail(String email);
    Client findByPasswordSetupToken(String token);
    Client findByVerificationToken(String token);
    List<Client> findByApprovedFalse();
    List<Client> findByApprovedTrueAndVerifiedTrue();
    List<Client> findByApprovedFalseAndVerifiedTrue();
    
    // New method to find clients by company ID
    @Query("SELECT c FROM Client c WHERE c.company.companyId = :companyId")
    List<Client> findByCompanyId(@Param("companyId") Long companyId);
}