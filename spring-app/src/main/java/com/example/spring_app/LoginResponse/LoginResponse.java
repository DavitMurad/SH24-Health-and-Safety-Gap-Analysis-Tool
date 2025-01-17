package com.example.spring_app.LoginResponse;
public class LoginResponse {
    private String username;
    private String email;
    private String company;

    public LoginResponse(String username, String email, String company) {
        this.username = username;
        this.email = email;
        this.company = company;
    }

    // Getters and setters
    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getCompany() {
        return company;
    }
}