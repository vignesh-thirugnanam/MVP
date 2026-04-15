package com.localhelp.dto;

public class UserProfileStatsDTO {

    private String name;
    private String email;
    private int requestsCreated;
    private int helpsGiven;

    // getters & setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public int getRequestsCreated() {
        return requestsCreated;
    }

    public void setRequestsCreated(int requestsCreated) {
        this.requestsCreated = requestsCreated;
    }

    public int getHelpsGiven() {
        return helpsGiven;
    }

    public void setHelpsGiven(int helpsGiven) {
        this.helpsGiven = helpsGiven;
    }
}