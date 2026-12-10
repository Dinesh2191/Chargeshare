package com.example.pems.controller;


import com.example.pems.DTO.ProviderLoginRequest;
import com.example.pems.DTO.ProviderResponse;
import com.example.pems.DTO.ProviderSignupRequest;
import com.example.pems.service.ProviderService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = {"http://localhost:5173","http://10.181.249.60:5173", "https://chargeshare-tau.vercel.app"})
public class ProviderController {

    private final ProviderService service;

    public ProviderController(ProviderService service) {
        this.service = service;
    }

    @PostMapping("/signup")
    public ResponseEntity<ProviderResponse> signup(
            @RequestBody ProviderSignupRequest request) {

        ProviderResponse response = service.signup(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<ProviderResponse> login(
            @RequestBody ProviderLoginRequest request) {

        ProviderResponse response = service.login(request);

        return ResponseEntity.ok(response);
    }
}

