package com.example.bugtracker.controller;

import com.example.bugtracker.controller.dto.LoginRequest;
import com.example.bugtracker.controller.dto.RegisterRequest;
import com.example.bugtracker.model.User;
import com.example.bugtracker.repository.UserRepository;
import com.example.bugtracker.security.JwtUtil;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/auth")
@CrossOrigin
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthController(
        UserRepository userRepository,
        PasswordEncoder encoder,
        JwtUtil jwtUtil
    ) {
        this.userRepository = userRepository;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody LoginRequest request) {
        User user = userRepository
            .findByUsername(request.username())
            .orElseThrow(() ->
                new ResponseStatusException(HttpStatus.UNAUTHORIZED)
            );

        if (!encoder.matches(request.password(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }

        String token = jwtUtil.generateToken(user.getUsername());

        return Map.of("token", token);
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.findByUsername(request.username()).isPresent()) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Username already exists"
            );
        }

        User user = new User();

        user.setUsername(request.username());
        user.setPassword(encoder.encode(request.password()));

        userRepository.save(user);
    }
}
