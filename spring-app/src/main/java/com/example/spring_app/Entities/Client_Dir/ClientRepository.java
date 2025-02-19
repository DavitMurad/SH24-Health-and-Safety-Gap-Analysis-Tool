package com.example.spring_app.Entities.Client_Dir;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Client findByEmail(String email);
    Client findByPasswordSetupToken(String token);
    Client findByVerificationToken(String token);
    List<Client> findByApprovedFalse();
    List<Client> findByApprovedTrueAndVerifiedTrue();
    List<Client> findByApprovedFalseAndVerifiedTrue();
}
