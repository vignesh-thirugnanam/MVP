package com.localhelp.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.RequestResponse;
import com.localhelp.model.User;
import com.localhelp.repo.RequestResponseRepository;
import com.localhelp.repo.UserRepository;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin("*")
public class NotificationController {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepo;
    private final RequestResponseRepository responseRepo;

    public NotificationController(
            JwtUtil jwtUtil,
            UserRepository userRepo,
            RequestResponseRepository responseRepo
    ) {
        this.jwtUtil = jwtUtil;
        this.userRepo = userRepo;
        this.responseRepo = responseRepo;
    }

    /* =====================================================
       REQUEST OWNER: UNSEEN RESPONSE COUNT
       ===================================================== */
    @GetMapping("/responses/count")
    public long countOwnerNotifications(
            @RequestHeader("Authorization") String authHeader
    ) {
        String email = jwtUtil.extractEmail(authHeader.substring(7));
        User user = userRepo.findByEmail(email).orElseThrow();

        return responseRepo.countUnseenResponsesForUser(user.getId());
    }

    /* =====================================================
       RESPONDER: ACCEPT / REJECT FEEDBACK
       ===================================================== */
    @GetMapping("/responses/my")
    public List<RequestResponse> responderNotifications(
            @RequestHeader("Authorization") String authHeader
    ) {
        String email = jwtUtil.extractEmail(authHeader.substring(7));
        User user = userRepo.findByEmail(email).orElseThrow();

        return responseRepo.findResponderNotifications(user.getId());
    }
}