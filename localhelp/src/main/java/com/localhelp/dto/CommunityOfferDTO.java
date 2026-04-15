package com.localhelp.dto;

import java.time.LocalDateTime;

public class CommunityOfferDTO {

    private Long id;
    private String category;
    private String location;
    private String description;
    private String offeredBy;
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getOfferedBy() { return offeredBy; }
    public void setOfferedBy(String offeredBy) { this.offeredBy = offeredBy; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}