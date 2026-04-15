package com.localhelp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.HelpRequest;
import com.localhelp.model.Notification;
import com.localhelp.model.RequestResponse;
import com.localhelp.model.User;
import com.localhelp.repo.HelpRequestRepository;
import com.localhelp.repo.NotificationRepository;
import com.localhelp.repo.RequestResponseRepository;
import com.localhelp.repo.UserRepository;
import com.localhelp.service.ResponseService;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin("*")
public class ResponseController {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepo;
    private final HelpRequestRepository requestRepo;
    private final RequestResponseRepository responseRepo;
    private final NotificationRepository notificationRepo; // ✅ REQUIRED
    private final ResponseService responseService;

    public ResponseController(
            JwtUtil jwtUtil,
            UserRepository userRepo,
            HelpRequestRepository requestRepo,
            RequestResponseRepository responseRepo,
            NotificationRepository notificationRepo, // ✅ REQUIRED
            ResponseService responseService
    ) {
        this.jwtUtil = jwtUtil;
        this.userRepo = userRepo;
        this.requestRepo = requestRepo;
        this.responseRepo = responseRepo;
        this.notificationRepo = notificationRepo; // ✅ REQUIRED
        this.responseService = responseService;
    }

    /* =====================================================
       SEND RESPONSE
       ===================================================== */
    @PostMapping("/{requestId}/respond")
    public ResponseEntity<?> respond(
            @PathVariable Long requestId,
            @RequestBody Map<String, String> body,
            @RequestHeader("Authorization") String auth
    ) {
        String email = jwtUtil.extractEmail(auth.substring(7));
        User responder = userRepo.findByEmail(email).orElseThrow();
        HelpRequest request = requestRepo.findById(requestId).orElseThrow();

        if (responseRepo.existsByRequestAndResponder(request, responder)) {
            return ResponseEntity.status(409)
                    .body(Map.of("error", "Already responded"));
        }

        RequestResponse r = new RequestResponse();
        r.setRequest(request);
        r.setResponder(responder);
        r.setMessage(body.get("message"));
        r.setStatus("PENDING");

        responseRepo.save(r);
        return ResponseEntity.ok(Map.of("message", "Response sent"));
    }

    /* =====================================================
       VIEW RESPONSES (OWNER)
       ===================================================== */
    @GetMapping("/{requestId}/responses")
    public List<RequestResponse> responses(
            @PathVariable Long requestId,
            @RequestHeader("Authorization") String auth
    ) {
        String email = jwtUtil.extractEmail(auth.substring(7));
        User user = userRepo.findByEmail(email).orElseThrow();

        HelpRequest req = requestRepo.findById(requestId).orElseThrow();
        boolean isOwner = req.getUser().getId().equals(user.getId());

        return responseService.getAndMarkResponses(requestId, isOwner);
    }

    /* =====================================================
       OWNER INBOX (ONLY PENDING)
       ===================================================== */
    @GetMapping("/inbox")
    public List<RequestResponse> inbox(
            @RequestHeader("Authorization") String auth
    ) {
        String email = jwtUtil.extractEmail(auth.substring(7));
        User user = userRepo.findByEmail(email).orElseThrow();

        return responseRepo.findInboxResponses(user.getId());
    }

    /* =====================================================
       ACCEPT RESPONSE
       ===================================================== */
    @PostMapping("/responses/{responseId}/accept")
    @Transactional
    public ResponseEntity<?> accept(@PathVariable Long responseId) {

        RequestResponse r = responseRepo.findById(responseId).orElseThrow();
        HelpRequest req = r.getRequest();

        responseRepo.updateResponseStatus(responseId, "ACCEPTED");

        for (RequestResponse other : responseRepo.findByRequestId(req.getId())) {
            if (!other.getId().equals(responseId)) {
                responseRepo.updateResponseStatus(other.getId(), "REJECTED");
            }
        }

        req.setStatus("ACCEPTED");
        requestRepo.save(req);

        return ResponseEntity.ok(Map.of("message", "Accepted"));
    }

    /* =====================================================
       REJECT RESPONSE + NOTIFY RESPONDER
       ===================================================== */
    @PostMapping("/responses/{responseId}/reject")
    @Transactional
    public ResponseEntity<?> reject(@PathVariable Long responseId) {

        RequestResponse response = responseRepo.findById(responseId).orElseThrow();

        responseRepo.updateResponseStatus(responseId, "REJECTED");

        // ✅ Notify responder
        Notification notification = new Notification();
        notification.setUser(response.getResponder());
        notification.setMessage(
            "❌ Your help for \"" +
            response.getRequest().getCategory() +
            "\" was rejected by the requester."
        );

        notificationRepo.save(notification);

        return ResponseEntity.ok(Map.of("message", "Response rejected"));
    }
}
