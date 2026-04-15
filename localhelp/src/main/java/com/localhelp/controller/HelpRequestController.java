package com.localhelp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.localhelp.dto.CommunityRequestResponse;
import com.localhelp.dto.HelpRequestDTO;
import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.HelpRequest;
import com.localhelp.model.User;
import com.localhelp.repo.HelpRequestRepository;
import com.localhelp.repo.UserRepository;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class HelpRequestController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private HelpRequestRepository helpRequestRepository;

    /* =====================================================
       CREATE REQUEST
       ===================================================== */
    @PostMapping
    public ResponseEntity<?> createHelpRequest(
            @RequestBody HelpRequestDTO dto,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        HelpRequest request = new HelpRequest();
        request.setCategory(dto.getCategory());
        request.setLocation(dto.getLocation());
        request.setUrgency(dto.getUrgency());
        request.setDescription(dto.getDescription());
        request.setUser(user);
        request.setStatus("OPEN");

        helpRequestRepository.save(request);
        return ResponseEntity.ok("Help request created");
    }

    /* =====================================================
       MY REQUESTS (EXCLUDES DELETED)
       ===================================================== */
    @GetMapping("/my")
    public ResponseEntity<?> getMyRequests(
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<HelpRequest> requests =
                helpRequestRepository
                    .findByUserIdAndDeletedFalseOrderByCreatedAtDesc(user.getId());

        return ResponseEntity.ok(requests);
    }

    /* =====================================================
       COMMUNITY FEED (EXCLUDES DELETED)
       ===================================================== */
    @GetMapping
    public ResponseEntity<?> getAllRequests() {

        List<HelpRequest> requests =
                helpRequestRepository.findAllActive();

        List<CommunityRequestResponse> response =
                requests.stream().map(req -> {
                    CommunityRequestResponse dto = new CommunityRequestResponse();

                    dto.setId(req.getId());
                    dto.setCategory(req.getCategory());
                    dto.setLocation(req.getLocation());
                    dto.setUrgency(req.getUrgency());
                    dto.setDescription(req.getDescription());
                    dto.setStatus(req.getStatus());
                    dto.setCreatedAt(req.getCreatedAt());
                    dto.setCreatedBy(req.getUser().getName());

                    return dto;
                }).toList();

        return ResponseEntity.ok(response);
    }

    /* =====================================================
       DELETE REQUEST (SOFT DELETE)
       ===================================================== */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRequest(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        HelpRequest request = helpRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        // ✅ Only owner can delete
        if (!request.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403)
                    .body("You cannot delete this request");
        }

        // ✅ SOFT DELETE (NO FK CRASH)
        request.markDeleted();
        helpRequestRepository.save(request);

        return ResponseEntity.ok("Request deleted");
    }
}
