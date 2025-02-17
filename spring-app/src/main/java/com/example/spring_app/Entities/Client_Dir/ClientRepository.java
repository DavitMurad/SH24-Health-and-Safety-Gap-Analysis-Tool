package com.example.spring_app.Entities.Client_Dir;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Client findByEmail(String email);
    Client findByPasswordSetupToken(String token);
    Client findByVerificationToken(String token);

}
