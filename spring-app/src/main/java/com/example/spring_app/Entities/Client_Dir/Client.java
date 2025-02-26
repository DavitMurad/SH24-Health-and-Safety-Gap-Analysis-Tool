package com.example.spring_app.Entities.Client_Dir;

import com.example.spring_app.Roles.Role;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.time.Instant;
import java.time.LocalDate;

import com.example.spring_app.Entities.Admin_Dir.Admin;
import com.example.spring_app.Entities.Company_Dir.Company;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;
   
    @Column(nullable = false)
    private String username;

    @Column(nullable = true)
    private String password;

    private String passwordSetupToken;
    
    private Instant tokenExpiration;

    private boolean verified;

    private String verificationToken;

    @Column(nullable = false)
    private String phoneNumber;

    @ManyToOne
    @JsonIgnoreProperties("employees")
    private Company company;

    // @OneToMany(mappedBy = "client", cascade = CascadeType.ALL)
    // private List<Report> reports = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "admin_id")
    private Admin admin;

    @Enumerated(EnumType.STRING)
    private Role role = Role.CLIENT;

    String resetToken;

    @Column(nullable = false)
    private boolean approved = false;

    @Column(nullable = true)
    private LocalDate addedDate;

    @Column(nullable = true)
    private Boolean hasSummary;

    // NEW FIELD: rejectedAt to track when the client was rejected
    @Column(nullable = true)
    private Instant rejectedAt;

    public void setRole(Role role) {
        this.role = role;
    }

    public Client(String username, String password, String email, String phoneNumber, Company company) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.company = company;
    }

    public Client() {
        this.password = "";
        this.hasSummary = false;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }
    
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    
    public Company getCompany() {
        return company;
    }
    
    public void setCompany(Company company) {
        this.company = company;
    }
    
    public String getPasswordSetupToken() {
        return passwordSetupToken;
    }
    
    public void setPasswordSetupToken(String passwordSetupToken) {
        this.passwordSetupToken = passwordSetupToken;
    }
    
    public Instant getTokenExpiration() {
        return tokenExpiration;
    }
    
    public void setTokenExpiration(Instant tokenExpiration) {
        this.tokenExpiration = tokenExpiration;
    }
    
    public String getResetToken() {
        return resetToken;
    }
    
    public void setResetToken(String resetToken) {
        this.resetToken = resetToken;
    }
    
    public boolean isVerified() {
        return verified;
    }
    
    public void setVerified(boolean verified) {
        this.verified = verified;
    }
    
    public String getVerificationToken() {
        return verificationToken;
    }
    
    public void setVerificationToken(String verificationToken) {
        this.verificationToken = verificationToken;
    }
    
    public boolean isApproved() {
        return approved;
    }
    
    public void setApproved(boolean approved) {
        this.approved = approved;
    }
    
    public LocalDate getAddedDate() {
        return addedDate;
    }
    
    public void setAddedDate(LocalDate addedDate) {
        this.addedDate = addedDate;
    }
    
    public Boolean getHasSummary() {
        return hasSummary;
    }
    
    public void setHasSummary(Boolean hasSummary) {
        this.hasSummary = hasSummary;
    }
    
    // Getter and Setter for rejectedAt
    public Instant getRejectedAt() {
        return rejectedAt;
    }
    
    public void setRejectedAt(Instant rejectedAt) {
        this.rejectedAt = rejectedAt;
    }

    public Role getRole() {
        return role;
    }
    
    public void setRole(Role role) {
        this.role = role;
    }

    public Client(String username, String password, String email, String phoneNumber, Company company) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.company = company;
    }

    public Client() {
        this.password = "";
        this.hasSummary = false;
    }
}
