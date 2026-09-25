package com.application.model;

/**
 * LoginResponse DTO
 * Returned by login endpoints to provide JWT token, role, and user info.
 * Author: Lokesh Prasanna M
 */
public class LoginResponse {

    private String token;
    private String role;
    private String email;
    private String name;
    private String status; // for professor approval status

    public LoginResponse() {}

    public LoginResponse(String token, String role, String email, String name) {
        this.token = token;
        this.role = role;
        this.email = email;
        this.name = name;
    }

    public LoginResponse(String token, String role, String email, String name, String status) {
        this.token = token;
        this.role = role;
        this.email = email;
        this.name = name;
        this.status = status;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
