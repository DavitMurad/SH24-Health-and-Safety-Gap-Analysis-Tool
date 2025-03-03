package com.example.spring_app.Entities.Admin_Dir;

import java.util.ArrayList;
import java.util.List;

import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.CompanyReport_Dir.CompanyReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Roles.Role;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

// @Entity
// public class Admin {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(unique = true)
//     private String email;
    
//     @Column(name = "password_setup_token")
//     private String passwordSetupToken;


//     private String username;
//     private String password;

//     public Admin(String email, String username, String password, String company) {
//         this.email = email;
//         this.username = username;
//         this.password = password;
//     }

//     @OneToMany(mappedBy = "admin", cascade = CascadeType.ALL)
//     private List<Client> clients = new ArrayList<>();

//     @OneToMany(mappedBy = "admin")
//     List<CompanyReport> myReports;

//      @OneToMany(mappedBy = "admin")
//     List<PointCategoryReport> scores;

//     @Enumerated(EnumType.STRING)
//     private Role role = Role.ADMIN;


//     public Role getRole() {
//         return role;
//     }


//     public List<Client> getClients() {
//         return clients;
//     }



//     public void setClients(List<Client> clients) {
//         this.clients = clients;
//     }


//     public List<CompanyReport> getMyReports() {
//         return myReports;
//     }






//     public void setMyReports(List<CompanyReport> myReports) {
//         this.myReports = myReports;
//     }






//     public List<PointCategoryReport> getScores() {
//         return scores;
//     }






//     public void setScores(List<PointCategoryReport> scores) {
//         this.scores = scores;
//     }






//     public void setRole(Role role) {
//         this.role = role;
//     }




//     public Admin() {}

    


//     public String getEmail() {
//         return email;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public String getUsername() {
//         return username;
//     }

//     public void setUsername(String username) {
//         this.username = username;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }




//     public Long getId() {
//         return id;
//     }




//     public void setId(Long id) {
//         this.id = id;
//     }

    

// }
@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // ✅ Prevent Hibernate issues
@JsonInclude(JsonInclude.Include.NON_NULL) // ✅ Exclude null values from JSON response
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String email;

        @Enumerated(EnumType.STRING)
    private Role role = Role.ADMIN;

  
    @Column(name = "password_setup_token")
    @JsonIgnore // ✅ Hide sensitive fields
    private String passwordSetupToken;

    private String username;

    @JsonIgnore // ✅ Hide password in API response
    private String password;

    public String getPassword() {
        return password;
    }

    @OneToMany(mappedBy = "admin", fetch = FetchType.LAZY)
    @JsonIgnoreProperties("admin") 
    private List<CompanyReport> myReports;

    public Admin() {}

    public Admin(String email, String username, String password, String company) {
        this.email = email;
        this.username = username;
        this.password = password;
    }

    public Admin(String email, String username, String password) {
        this.email = email;
        this.username = username;
        this.password = password;
    }

    @OneToMany(mappedBy = "admin", cascade = CascadeType.ALL)
    private List<Client> clients = new ArrayList<>();

    @OneToMany(mappedBy = "admin")
    List<CompanyReport> myReports;

     @OneToMany(mappedBy = "admin")
    List<PointCategoryReport> scores;

    @Enumerated(EnumType.STRING)
    private Role role = Role.ADMIN;


    public Role getRole() {
        return role;
        
    public Long getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public String getUsername() {
        return username;
    }

    public List<CompanyReport> getMyReports() {
        return myReports;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

}