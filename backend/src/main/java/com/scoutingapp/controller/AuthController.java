package com.scoutingapp.controller;

import com.scoutingapp.dto.LoginRequest;
import com.scoutingapp.dto.RegisterRequest;
import com.scoutingapp.dto.AuthResponse;
import com.scoutingapp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/register/player")
    public ResponseEntity<AuthResponse> registerPlayer(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.registerPlayer(request));
    }
    
    @PostMapping("/register/scout")
    public ResponseEntity<AuthResponse> registerScout(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.registerScout(request));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}