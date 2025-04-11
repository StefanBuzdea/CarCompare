package com.carcompare.carcomparebackend.controller;

import com.carcompare.carcomparebackend.model.ContactMessage;
import com.carcompare.carcomparebackend.model.PasswordResetToken;
import com.carcompare.carcomparebackend.model.User;
import com.carcompare.carcomparebackend.repository.ContactMessageRepository;
import com.carcompare.carcomparebackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;
import com.carcompare.carcomparebackend.repository.PasswordResetTokenRepository;
import com.carcompare.carcomparebackend.service.EmailService;


import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @GetMapping("/session-info")
    public Map<String, Object> getSessionInfo(HttpSession session) {
        Map<String, Object> sessionData = new HashMap<>();
        sessionData.put("userId", session.getAttribute("userId"));
        sessionData.put("username", session.getAttribute("username"));
        sessionData.put("isAdmin", session.getAttribute("isAdmin"));
        return sessionData;
    }


    @PostMapping("/signup")
    public String registerUser(@RequestBody User user, HttpSession session) {
        if (userRepository.existsByEmail(user.getEmail())) return "Email already registered!";
        if (userRepository.existsByUsername(user.getUsername())) return "Username already taken!";

        String hashed = BCrypt.hashpw(user.getPasswordHash(), BCrypt.gensalt());
        user.setPasswordHash(hashed);

        userRepository.save(user);

        session.setAttribute("userId", user.getId());
        session.setAttribute("username", user.getUsername());

        return "User registered successfully!";
    }

    @PostMapping("/login")
    public String loginUser(@RequestBody User loginRequest, HttpSession session) {
        return userRepository.findByEmail(loginRequest.getEmail())
                .map(user -> {
                    if (BCrypt.checkpw(loginRequest.getPasswordHash(), user.getPasswordHash())) {
                        session.setAttribute("userId", user.getId());
                        session.setAttribute("username", user.getUsername());
                        session.setAttribute("isAdmin", user.isAdmin());
                        return "Login successful!";
                    } else {
                        return "Invalid credentials!";
                    }
                })
                .orElse("User not found!");
    }

    @GetMapping("/me")
    public String getCurrentUser(HttpSession session) {
        Object username = session.getAttribute("username");
        if (username != null) {
            return "Logged in as: " + username;
        } else {
            return "Not logged in";
        }
    }

    @PostMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "Logged out successfully!";
    }

    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        Optional<User> optionalUser = userRepository.findByEmail(email);
        if (optionalUser.isEmpty()) {
            return "Email not registered!";
        }

        String token = UUID.randomUUID().toString();

        // Salvează token în DB (simplu: folosim o mapă statică sau un tabel separat)
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setEmail(email);
        resetToken.setToken(token);
        tokenRepository.save(resetToken);

        // Trimite email cu link
        emailService.sendPasswordResetEmail(email, token);

        return "Password reset link sent!";
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestParam String token, @RequestBody Map<String, String> request) {
        String newPassword = request.get("password");

        Optional<PasswordResetToken> tokenRecord = tokenRepository.findByToken(token);
        if (tokenRecord.isEmpty()) {
            return "Invalid token!";
        }

        PasswordResetToken resetToken = tokenRecord.get();

        // verif dacă tokenul a expirat (15 minute)
        long tokenAgeSeconds = (System.currentTimeMillis() - resetToken.getCreatedAt().getTime()) / 1000;
        if (tokenAgeSeconds > 900) {
            tokenRepository.delete(resetToken);
            return "Reset link expired. Please request a new one.";
        }


        String email = tokenRecord.get().getEmail();
        Optional<User> optionalUser = userRepository.findByEmail(email);
        if (optionalUser.isEmpty()) {
            return "User not found!";
        }

        User user = optionalUser.get();
        user.setPasswordHash(BCrypt.hashpw(newPassword, BCrypt.gensalt()));
        userRepository.save(user);

        tokenRepository.delete(tokenRecord.get());

        return "Password successfully reset!";
    }

    @PostMapping("/contact")
    public String submitContactMessage(@RequestBody ContactMessage contactMessage, HttpSession session) {
        Object userId = session.getAttribute("userId");
        Object username = session.getAttribute("username");

        if (userId != null && username != null) {
            contactMessage.setUserId((Integer) userId);
            contactMessage.setUsername(username.toString());
        }

        contactMessageRepository.save(contactMessage);
        return "Your message was sent successfully!";
    }

}
