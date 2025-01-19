package com.example.spring_app.Entities.Admin_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.Client_Dir.Client;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String password;
    private String company;

    @OneToMany(mappedBy = "admin", cascade = CascadeType.ALL)
    private List<Client> clients = new ArrayList<>();


    public Admin() {}

    public Admin(String username, String password, String company) {
        this.username = username;
        this.password = password;
        this.company = company;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }
}
