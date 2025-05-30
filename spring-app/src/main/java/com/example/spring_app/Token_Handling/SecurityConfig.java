package com.example.spring_app.Token_Handling;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtRequestFilter jwtRequestFilter) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource())) // Use global CORS configuration
            .authorizeHttpRequests(authorize -> authorize
                // Public endpoints (no authentication required)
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
                    "/api/client/forgot-password", 
                    "/api/client/reset-password",
                    "/api/client/verify-email",
                    "/api/client/applied",
                    "/api/public/**",
                    "/api/companies/find/**",
                    "/api/categories/**",
                    "api/evidence/download/{fileName:.+}",
                    "/api/unified/categories-with-details/{companyId}",
                    "api/categories/details/{companyId}",
                    "/api/client/{companyId}/scores",
                    "api/evidence/point/{companyId}/{pointId}",
                    "/api/companies/with-status",
                     "/api/point/{pointId}"

                        ).permitAll()

                        .requestMatchers(
                                "/api/client/approve/**",
                                "/api/client/approved",
                                "/api/client/reject/**",
                                "/api/client/rejected",
                                "/api/client/reinstate/**",
                                "api/evidence/submit",
                                "api/evidence/client/{clientId}",
                                "api/improvement/submit",
                                "api/improvement/point/{pointId}",
                                "/api/companyreports/newReport"
                               

                        ).hasAuthority("ADMIN")

                        .requestMatchers("/api/point/{adminId}/{companyId}/{reportId}/{categoryId}/submit")
                        .hasAuthority("ADMIN")
                        // .requestMatchers("/api/point/**").hasAuthority("ADMIN")
                        // .requestMatchers("/api/evidence/**").hasAuthority("ADMIN")
                        .requestMatchers("/api/improvement/**").hasAnyAuthority("ADMIN", "CLIENT")
                        .requestMatchers("api/companyreports/company/{companyId}/reportId").hasAnyAuthority("ADMIN")
                        .requestMatchers("/api/evidence/point/{companyId}/{pointId}").hasAnyAuthority("ADMIN", "CLIENT")
                        .requestMatchers("/api/evidence/point/{companyId}/{pointId}/{reportId}")
                        .hasAnyAuthority("ADMIN", "CLIENT")
                        .requestMatchers("/api/companyreports/company/{companyId}/latest-report")
                        .hasAnyAuthority("ADMIN", "CLIENT")
                        // .requestMatchers("/api/unified/categories-with-details/{companyId}/{reportId}").hasAnyAuthority("ADMIN",
                        // "CLIENT")
                        .requestMatchers("/api/unified/categories-with-details/**").hasAnyAuthority("ADMIN", "CLIENT")
                        .requestMatchers("/api/categories/details/**").hasAnyAuthority("ADMIN")

                        // ALL OTHER ROUTES REQUIRE AUTHENTICATION
                        .anyRequest().authenticated())
                .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // ✅ Global CORS Configuration (Ensures CORS is correctly applied)
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

}
