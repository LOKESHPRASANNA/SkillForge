package com.application.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.application.model.LoginResponse;
import com.application.model.Professor;
import com.application.model.User;
import com.application.security.JwtUtils;
import com.application.services.ProfessorService;
import com.application.services.UserService;

import java.util.Map;

/**
 * Login Controller
 * Handles user, professor, and admin login requests.
 * Returns a LoginResponse with JWT token and role info.
 * Author: Lokesh Prasanna M
 */
@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class LoginController {

    @Autowired
    private UserService userService;

    @Autowired
    private ProfessorService professorService;

    @Autowired
    private JwtUtils jwtUtils;

    // Simple token generation without full Spring Security AuthenticationManager
    // to keep compatibility with plaintext passwords in DB.
    private String generateSimpleToken(String subject, String role) {
        return jwtUtils.generateSimpleToken(subject, role);
    }

    @PostMapping({"/userlogin", "/loginuser"})
    public ResponseEntity<?> userLogin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        User userObj = userService.fetchUserByEmailAndPassword(email, password);
        if (userObj != null) {
            String token = generateSimpleToken(userObj.getEmail(), "user");
            LoginResponse response = new LoginResponse(token, "user", userObj.getEmail(), userObj.getUsername());
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(Map.of("error", "Invalid email or password"), HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping({"/professorlogin", "/loginprofessor"})
    public ResponseEntity<?> professorLogin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Professor professorObj = professorService.fetchProfessorByEmailAndPassword(email, password);
        if (professorObj != null) {
            String token = generateSimpleToken(professorObj.getEmail(), "professor");
            LoginResponse response = new LoginResponse(
                token, "professor", professorObj.getEmail(),
                professorObj.getProfessorname(), professorObj.getStatus()
            );
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(Map.of("error", "Invalid email or password"), HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping({"/adminlogin", "/loginadmin"})
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        // Admin credentials validated server-side (stored in properties / env var)
        String adminEmail = System.getProperty("admin.email", "mlokeshprasanna@gmail.com");
        String adminPassword = System.getProperty("admin.password", "Lokeshvl@2508");

        if (adminEmail.equals(email) && adminPassword.equals(password)) {
            String token = generateSimpleToken(email, "admin");
            LoginResponse response = new LoginResponse(token, "admin", email, "Admin");
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(Map.of("error", "Invalid admin credentials"), HttpStatus.UNAUTHORIZED);
        }
    }
}
