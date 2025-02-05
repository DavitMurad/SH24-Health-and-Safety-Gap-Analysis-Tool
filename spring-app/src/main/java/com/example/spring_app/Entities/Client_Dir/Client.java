package com.example.spring_app.Entities.Client_Dir;

import com.example.spring_app.Roles.Role;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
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

    @Column(unique = true)
    private String email;
   
    private String username;
    private String password;
    private String phoneNumber;
    private String addess_location;
    private String website;

    @ManyToOne
    @JsonIgnoreProperties("employees")
    private Company company;

    //@OneToMany(mappedBy = "client", cascade = CascadeType.ALL)
   // private List<Report> reports = new ArrayList<>();

     @ManyToOne
    @JoinColumn(name = "admin_id")
    private Admin admin;

    @Enumerated(EnumType.STRING)
    private Role role = Role.CLIENT;


    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Client(String username, String password, String email, String phoneNumber, String addess_location,
                  String website, Company company) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.addess_location = addess_location;
        this.website = website;
        this.company = company;
    }

    public Client() {}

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

    public String getAddess_location() {
        return addess_location;
    }

    public void setAddess_location(String addess_location) {
        this.addess_location = addess_location;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
        this.company = company;
    }
}
