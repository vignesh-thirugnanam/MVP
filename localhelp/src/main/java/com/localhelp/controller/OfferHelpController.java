package com.localhelp.controller;

import com.localhelp.dto.CommunityOfferDTO;
import com.localhelp.dto.OfferHelpDTO;
import com.localhelp.jwt.JwtUtil;
import com.localhelp.model.OfferHelp;
import com.localhelp.model.User;
import com.localhelp.repo.OfferHelpRepository;
import com.localhelp.repo.UserRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "*")
public class OfferHelpController {

    @Autowired
    private OfferHelpRepository offerHelpRepository;

    @Autowired
    private UserRepository userRepository;
    
    

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> createOffer(
            @RequestBody OfferHelpDTO dto,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        OfferHelp offer = new OfferHelp();
        offer.setCategory(dto.getCategory());
        offer.setLocation(dto.getLocation());
        offer.setDescription(dto.getDescription());
        offer.setUser(user);

        offerHelpRepository.save(offer);

        return ResponseEntity.ok("Offer created");
    }
   

    @GetMapping("/community")
    public ResponseEntity<List<CommunityOfferDTO>> getCommunityOffers() {

        List<CommunityOfferDTO> offers =
            offerHelpRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(offer -> {
                    CommunityOfferDTO dto = new CommunityOfferDTO();
                    dto.setId(offer.getId());
                    dto.setCategory(offer.getCategory());
                    dto.setLocation(offer.getLocation());
                    dto.setDescription(offer.getDescription());
                    dto.setCreatedAt(offer.getCreatedAt());
                    dto.setOfferedBy(offer.getUser().getName());
                    return dto;
                })
                .toList();

        return ResponseEntity.ok(offers);
    }
               
}