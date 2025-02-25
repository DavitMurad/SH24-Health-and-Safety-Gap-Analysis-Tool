package com.example.spring_app.Token_Handling;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtRequestFilter jwtRequestFilter)
            throws Exception {
        http
                .cors(cors -> cors.configurationSource(request -> {
                    CorsConfiguration config = new CorsConfiguration();
                    config.setAllowedOrigins(List.of("http://localhost:3000"));
                    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                    config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
                    config.setAllowCredentials(true);
                    return config;
                }))
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers(
                                "/api/auth/login",
                                "/api/client/register",
                                "/PastSummaries",
                                "/client",
                                "/admin",
                                "/api/companies",
                                "/api/auth/check-email",
                                "/api/auth/setup-password",
                                "/api/auth/generate-password-token",
                                "/api/client/verify-email",
                                "/api/client/applied",
                                "/api/public/**")
                        .permitAll()
                        .requestMatchers("/api/categories/**").authenticated()
                        .requestMatchers("/api/client/approve/**").hasAuthority("ADMIN")
                        .requestMatchers("/api/client/approved").hasAuthority("ADMIN")
                        .requestMatchers("/api/client/reject/**").hasAuthority("ADMIN")
                        .requestMatchers("/api/evaluation/submit-evidence-by").hasAuthority("ADMIN")
                        .requestMatchers("/api/evaluation/evidence**").hasAuthority("ADMIN")


                        .anyRequest().authenticated())
                .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}