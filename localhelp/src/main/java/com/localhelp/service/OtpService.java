package com.localhelp.service;

import com.localhelp.model.EmailOtp;
import com.localhelp.repo.EmailOtpRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class OtpService {

    private final EmailOtpRepository otpRepo;
    private final PasswordEncoder passwordEncoder;

    public OtpService(EmailOtpRepository otpRepo,
                      PasswordEncoder passwordEncoder) {
        this.otpRepo = otpRepo;
        this.passwordEncoder = passwordEncoder;
    }

    public String generateOtp(String email) {
        String otp = String.valueOf(
            ThreadLocalRandom.current().nextInt(100000, 999999)
        );

        EmailOtp emailOtp = new EmailOtp();
        emailOtp.setEmail(email);
        emailOtp.setOtpHash(passwordEncoder.encode(otp));
        emailOtp.setExpiresAt(LocalDateTime.now().plusMinutes(5));
        emailOtp.setAttempts(0);

        otpRepo.save(emailOtp);
        return otp;
    }

    public EmailOtp validateOtp(String email, String otp) {
        EmailOtp stored = otpRepo.findById(email)
                .orElseThrow(() -> new RuntimeException("OTP not found"));

        if (stored.getExpiresAt().isBefore(LocalDateTime.now()))
            throw new RuntimeException("OTP expired");

        if (stored.getAttempts() >= 5)
            throw new RuntimeException("Too many attempts");

        if (!passwordEncoder.matches(otp, stored.getOtpHash())) {
            stored.setAttempts(stored.getAttempts() + 1);
            otpRepo.save(stored);
            throw new RuntimeException("Invalid OTP");
        }

        return stored;
    }

    public void deleteOtp(String email) {
        otpRepo.deleteById(email);
    }
}
