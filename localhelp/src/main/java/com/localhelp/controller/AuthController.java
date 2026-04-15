package com.localhelp.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.localhelp.dto.LoginRequest;
import com.localhelp.dto.SignupOtpVerifyRequest;
import com.localhelp.jwt.JwtUtil;
import com.localhelp.repo.AdminRepository;
import com.localhelp.repo.UserRepository;
import com.localhelp.service.AuthService;
import com.localhelp.service.EmailService;
import com.localhelp.service.OtpService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final UserRepository userRepo;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private final OtpService otpService;
    private final EmailService emailService;
    private final AuthService authService;
    private final AdminRepository adminRepo;

    public AuthController(
            UserRepository userRepo,
            AdminRepository adminRepo,
            BCryptPasswordEncoder encoder,
            JwtUtil jwtUtil,
            OtpService otpService,
            EmailService emailService,
            AuthService authService
    ) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
        this.otpService = otpService;
        this.emailService = emailService;
        this.authService = authService;
        this.adminRepo = adminRepo;
    }

    /* =====================================================
       STEP 1: SEND OTP (NO USER CREATED)
       ===================================================== */
    @PostMapping("/send-signup-otp")
    public ResponseEntity<?> sendSignupOtp(@RequestBody Map<String, String> req) {

        String email = req.get("email").trim().toLowerCase();

        if (userRepo.existsByEmail(email)) {
            return ResponseEntity.status(409)
                    .body(Map.of("error", "Email already exists"));
        }

        String otp = otpService.generateOtp(email);
        emailService.sendOtp(email, otp);

        return ResponseEntity.ok(
                Map.of("message", "OTP sent to email")
        );
    }

    /* =====================================================
       STEP 2: VERIFY OTP + CREATE USER
       ===================================================== */
    @PostMapping("/verify-signup-otp")
    public ResponseEntity<?> verifyOtpAndSignup(
            @RequestBody SignupOtpVerifyRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        // ✅ Validate OTP
        otpService.validateOtp(email, request.getOtp());

        // ✅ Create USER (role decided by backend)
        authService.createUser(
                request.getName(),
                email,
                request.getPassword(),
                "USER",
                request.getArea(),
                request.getCity()
        );

        return ResponseEntity.ok(
                Map.of("message", "Signup successful")
        );
    }

    /* =====================================================
       RESEND OTP
       ===================================================== */
    @PostMapping("/resend-signup-otp")
    public ResponseEntity<?> resendSignupOtp(@RequestBody Map<String, String> req) {

        String email = req.get("email").trim().toLowerCase();

        if (userRepo.existsByEmail(email)) {
            return ResponseEntity.status(409)
                .body(Map.of("error", "Email already registered"));
        }

        String otp = otpService.generateOtp(email);
        emailService.sendOtp(email, otp);

        return ResponseEntity.ok(
            Map.of("message", "OTP resent successfully")
        );
    }

    /* =====================================================
       LOGIN
       ===================================================== */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {

        String email = req.getEmail().trim().toLowerCase();
        String password = req.getPassword();

        // ✅ 1. Check USER table
        var userOpt = userRepo.findByEmail(email);
        if (userOpt.isPresent()) {
            var user = userOpt.get();
            if (encoder.matches(password, user.getPassword())) {
                return ResponseEntity.ok(
                    Map.of(
                        "token", jwtUtil.generateToken(user.getEmail(), user.getRole()),
                        "role", user.getRole()
                    )
                );
            }
            return ResponseEntity.status(401)
                .body(Map.of("error", "Invalid credentials"));
        }

        // ✅ 2. Check ADMIN table
        var adminOpt = adminRepo.findByEmail(email);
        if (adminOpt.isPresent()) {
            var admin = adminOpt.get();
            if (encoder.matches(password, admin.getPassword())) {
                return ResponseEntity.ok(
                    Map.of(
                        "token", jwtUtil.generateToken(admin.getEmail(), "ADMIN"),
                        "role", "ADMIN"
                    )
                );
            }
            return ResponseEntity.status(401)
                .body(Map.of("error", "Invalid credentials"));
        }

        return ResponseEntity.status(401)
            .body(Map.of("error", "Invalid credentials"));
    }
}