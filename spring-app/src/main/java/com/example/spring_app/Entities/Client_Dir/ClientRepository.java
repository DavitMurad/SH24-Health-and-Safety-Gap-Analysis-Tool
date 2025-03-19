package com.example.spring_app.Entities.Client_Dir;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Client findByEmail(String email);
    Client findByPasswordSetupToken(String token);
    Client findByVerificationToken(String token);
    List<Client> findByApprovedFalse();
    List<Client> findByApprovedTrueAndVerifiedTrue();
    List<Client> findByApprovedFalseAndVerifiedTrue();
    Optional<Client> findByCompanyId(Long companyId);


}
