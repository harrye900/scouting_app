package com.scoutingapp.service;

import com.scoutingapp.dto.AuthResponse;
import com.scoutingapp.dto.LoginRequest;
import com.scoutingapp.dto.RegisterRequest;
import com.scoutingapp.model.Player;
import com.scoutingapp.model.Scout;
import com.scoutingapp.model.User;
import com.scoutingapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtService jwtService;
    
    public AuthResponse registerPlayer(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        Player player = new Player(
            request.getUsername(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword()),
            request.getFirstName(),
            request.getLastName()
        );
        player.setPhoneNumber(request.getPhoneNumber());
        
        User savedUser = userRepository.save(player);
        String token = jwtService.generateToken(savedUser.getUsername());
        
        return new AuthResponse(token, savedUser.getId(), savedUser.getUsername(), 
                               savedUser.getEmail(), "PLAYER");
    }
    
    public AuthResponse registerScout(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        Scout scout = new Scout(
            request.getUsername(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword()),
            request.getFirstName(),
            request.getLastName()
        );
        scout.setPhoneNumber(request.getPhoneNumber());
        
        User savedUser = userRepository.save(scout);
        String token = jwtService.generateToken(savedUser.getUsername());
        
        return new AuthResponse(token, savedUser.getId(), savedUser.getUsername(), 
                               savedUser.getEmail(), "SCOUT");
    }
    
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        String token = jwtService.generateToken(user.getUsername());
        String userType = user instanceof Player ? "PLAYER" : "SCOUT";
        
        return new AuthResponse(token, user.getId(), user.getUsername(), 
                               user.getEmail(), userType);
    }
}