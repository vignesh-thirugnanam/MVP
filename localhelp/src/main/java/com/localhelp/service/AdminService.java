package com.localhelp.service;

import com.localhelp.model.Admin;
import com.localhelp.repo.AdminRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AdminService {

    private final AdminRepository adminRepo;

    public AdminService(AdminRepository adminRepo) {
        this.adminRepo = adminRepo;
    }

    public Optional<Admin> findByEmail(String email) {
        return adminRepo.findByEmail(email);
    }
}