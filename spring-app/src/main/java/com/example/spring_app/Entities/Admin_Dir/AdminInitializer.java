// package com.example.spring_app.Entities.Admin_Dir;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Component;

// import com.example.spring_app.Roles.Role;

// import jakarta.annotation.PostConstruct;

// @Component
// public class AdminInitializer {

//     private final AdminRepository adminRepository;
//     private final PasswordEncoder passwordEncoder;

//     @Autowired
//     public AdminInitializer(AdminRepository adminRepository, PasswordEncoder passwordEncoder) {
//         this.adminRepository = adminRepository;
//         this.passwordEncoder = passwordEncoder;
//     }

//     @PostConstruct
//     public void initAdminUser() {
//         Admin existingAdmin = adminRepository.findByEmail("adavmuradian@gmail.com");

//         if (existingAdmin == null) {
//             String rawPassword = "Admin2003#";
//             String hashedPassword = passwordEncoder.encode(rawPassword);

//             Admin admin = new Admin("adavmuradian@gmail.com", "David", hashedPassword, "Gordon-Foley");
//             admin.setRole(Role.ADMIN);
//             adminRepository.save(admin);

//             System.out.println("Admin initialized with hashed password.");
//         } else {
//             System.out.println("⚠️ Admin already exists, skipping initialization.");
//         }
//     }
// }