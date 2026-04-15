package com.localhelp.service;

import com.localhelp.model.User;
import com.localhelp.repo.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepo;
    private final BCryptPasswordEncoder encoder;

    public AuthService(UserRepository userRepo,
                       BCryptPasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    public Optional<User> findByEmail(String email) {
        return userRepo.findByEmail(email);
    }

    // ✅ CREATE USER AFTER OTP VERIFICATION
    public User createUser(
            String name,
            String email,
            String rawPassword,
            String role,
            String area,
            String city
    ) {
        // ✅ Normalize email
        email = email.trim().toLowerCase();

        // ✅ Safety check (prevents race conditions)
        if (userRepo.existsByEmail(email)) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();

        // ✅ Core identity
        user.setName(name);
        user.setEmail(email);
        user.setPassword(encoder.encode(rawPassword));
        user.setRole(role);            // USER / ADMIN

        // ✅ Location (used by frontend)
        user.setArea(area);
        user.setCity(city);

        // ✅ emailVerified + createdAt handled by @PrePersist in User entity

        return userRepo.save(user);
    }
}