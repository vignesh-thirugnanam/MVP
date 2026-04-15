package com.localhelp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ===== Identity ===== */

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String name;

    @JsonIgnore
    @Column(nullable = false)
    private String password;   // encrypted

    @Column(nullable = false)
    private String role;       // USER / ADMIN


    /* ===== Location (used in frontend) ===== */

    @Column(nullable = false)
    private String area;       // e.g. Anna Nagar

    @Column(nullable = false)
    private String city;       // e.g. Chennai


    /* ===== Verification ===== */

    @Column(nullable = false)
    private boolean emailVerified;


    /* ===== Metadata ===== */

    private LocalDateTime createdAt;


    /* ===== Defaults ===== */

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.emailVerified = true; // OTP already verified
    }


    /* ===== Getters & Setters ===== */

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    @JsonIgnore
    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public boolean isEmailVerified() {
        return emailVerified;
    }

    public void setEmailVerified(boolean emailVerified) {
        this.emailVerified = emailVerified;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}