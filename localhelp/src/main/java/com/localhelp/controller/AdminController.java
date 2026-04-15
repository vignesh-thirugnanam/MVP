package com.localhelp.controller;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.localhelp.dto.AdminRequest;
import com.localhelp.dto.LoginRequest;
import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.Admin;
import com.localhelp.model.User;
import com.localhelp.repo.AdminRepository;
import com.localhelp.repo.UserRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    private final AdminRepository adminRepo;
    private final UserRepository userRepos;
    private final BCryptPasswordEncoder encoder;
    

    public AdminController(
        AdminRepository adminRepo,
        UserRepository userRepos,          
        BCryptPasswordEncoder encoder,
        JwtUtil jwtUtil
    ) {
        this.adminRepo = adminRepo;
        this.userRepos = userRepos;        
        this.encoder = encoder;
        
    }

    //  ADMIN SIGNUP
    @PostMapping("/signin")
    public ResponseEntity<?> signup(@RequestBody LoginRequest req) {

        if (adminRepo.existsByEmail(req.getEmail())) {
            return ResponseEntity.status(409)
                .body(Map.of("error", "Admin exists"));
        }

        Admin admin = new Admin();
        admin.setEmail(req.getEmail());
        admin.setPassword(encoder.encode(req.getPassword()));
        admin.setRole("ADMIN");

        adminRepo.save(admin);
        

        return ResponseEntity.status(201)
            .body(Map.of("message", "Admin created"));
    }

   
    

    //  GET ALL USERS
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepos.findAll();
    }
}