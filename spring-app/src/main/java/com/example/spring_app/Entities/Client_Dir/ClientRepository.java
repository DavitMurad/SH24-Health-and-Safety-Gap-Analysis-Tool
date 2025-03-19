package com.example.spring_app.Entities.Client_Dir;

import java.util.List;
import java.util.Optional;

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
  
    
    @Query("SELECT c FROM Client c WHERE c.company.id = :companyId")
    Optional<Client> findByCompanyId(@Param("companyId") Long companyId);

    

}