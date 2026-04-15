package com.localhelp.controller;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.localhelp.dto.UserProfileStatsDTO;
import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.User;
import com.localhelp.repo.HelpRequestRepository;
import com.localhelp.repo.RequestResponseRepository;
import com.localhelp.repo.UserRepository;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin("*")
public class UserProfileController {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepo;
    private final HelpRequestRepository helpRequestRepo;
    private final RequestResponseRepository responseRepo;

    public UserProfileController(
            JwtUtil jwtUtil,
            UserRepository userRepo,
            HelpRequestRepository helpRequestRepo,
            RequestResponseRepository responseRepo
    ) {
        this.jwtUtil = jwtUtil;
        this.userRepo = userRepo;
        this.helpRequestRepo = helpRequestRepo;
        this.responseRepo = responseRepo;
    }

    private String extractEmail(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Invalid Authorization header");
        }
        return jwtUtil.extractEmail(authHeader.substring(7));
    }

    // ✅ Own profile
    @GetMapping
    public ResponseEntity<UserProfileStatsDTO> getMyProfile(
            @RequestHeader("Authorization") String authHeader
    ) {
        String email = extractEmail(authHeader);

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserProfileStatsDTO dto = new UserProfileStatsDTO();
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRequestsCreated(
                helpRequestRepo.countByUserIdAndDeletedFalse(user.getId())
        );
        dto.setHelpsGiven(
                responseRepo.countByResponderId(user.getId())
        );

        return ResponseEntity.ok(dto);
    }

    // ✅ Public profile
    @GetMapping("/{userId}")
    public ResponseEntity<UserProfileStatsDTO> getPublicProfile(
            @PathVariable Long userId
    ) {
        return userRepo.findById(userId)
                .map(user -> {
                    UserProfileStatsDTO dto = new UserProfileStatsDTO();
                    dto.setName(user.getName());
                    dto.setRequestsCreated(
                            helpRequestRepo.countByUserIdAndDeletedFalse(userId)
                    );
                    dto.setHelpsGiven(
                            responseRepo.countByResponderId(userId)
                    );
                    return ResponseEntity.ok(dto);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}