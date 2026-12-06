package com.alcas.backend.config;

import com.alcas.backend.service.CustomUserDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final CustomUserDetailsService customUserDetailsService;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            CustomUserDetailsService customUserDetailsService,
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.customUserDetailsService = customUserDetailsService;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {

        DaoAuthenticationProvider provider
                = new DaoAuthenticationProvider(customUserDetailsService);

        provider.setPasswordEncoder(passwordEncoder());

        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http)
            throws Exception {

        http
                .cors(cors -> {
                })
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session
                        -> session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers("/api/student/**").hasRole("STUDENT")
                        .requestMatchers("/api/consultations/student").hasRole("STUDENT")
                        .requestMatchers(HttpMethod.GET, "/api/lecturers/**").authenticated()
                        .requestMatchers(HttpMethod.GET, "/api/lecturers").authenticated()
                        .requestMatchers("/api/lecturer-availability/schedule/**").hasRole("LECTURER")
                        .requestMatchers(HttpMethod.GET, "/api/lecturer-availability/**").authenticated()
                        .requestMatchers(HttpMethod.GET, "/api/lecturer-availability").authenticated()
                        .requestMatchers("/api/attendance/student/**").hasRole("STUDENT")
                        .requestMatchers("/api/lecturer/**").hasRole("LECTURER")
                        .requestMatchers("/api/consultations/lecturer").hasRole("LECTURER")
                        .requestMatchers(HttpMethod.GET, "/api/block-out-dates/lecturer/**").authenticated()
                        .requestMatchers("/api/block-out-dates/**").hasRole("LECTURER")
                        .requestMatchers("/api/attendance/mark").hasRole("LECTURER")
                        .requestMatchers("/api/attendance/lecturer/**").hasRole("LECTURER")
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .requestMatchers("/api/notifications/**").permitAll()
                        .requestMatchers("/api/schools", "/api/schools/**", "/api/programs", "/api/programs/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/system-settings/**").authenticated()
                        .requestMatchers("/api/system-settings/**").hasRole("ADMIN")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}
