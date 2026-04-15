package com.localhelp.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.User;
import com.localhelp.repo.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    private final UserRepository userRepo;
    private final JwtUtil jwtUtil;

    public UserController(UserRepository userRepo, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.jwtUtil = jwtUtil;
    }

    /* =====================================================
       CONNECT FEED (LIST USERS EXCEPT SELF)
       ===================================================== */
    @GetMapping
    public List<User> getAllUsers(
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");
        String currentEmail = jwtUtil.extractEmail(token);

        return userRepo.findAll()
                .stream()
                .filter(u -> !u.getEmail().equals(currentEmail))
                .toList();
    }

    /* =====================================================
       VIEW USER PROFILE (USED BY MODAL)
       ===================================================== */
    @GetMapping("/{id}")
    public User getUserById(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader
    ) {
        // ✅ validate token
        String token = authHeader.replace("Bearer ", "");
        jwtUtil.extractEmail(token); // throws if invalid

        // ✅ return user profile
        return userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}