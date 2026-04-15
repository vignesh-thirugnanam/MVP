package com.localhelp.dto;


import java.time.LocalDateTime;

public class UserPublicDTO {

    public Long id;
    public String name;
    public String profileImageUrl;
    public String area;
    public String city;
    public String bio;
    public boolean emailVerified;
    public LocalDateTime createdAt;

    public UserPublicDTO(
            Long id,
            String name,
            String profileImageUrl,
            String area,
            String city,
            String bio,
            boolean emailVerified,
            LocalDateTime createdAt
    ) {
        this.id = id;
        this.name = name;
        this.profileImageUrl = profileImageUrl;
        this.area = area;
        this.city = city;
        this.bio = bio;
        this.emailVerified = emailVerified;
        this.createdAt = createdAt;
    }
}