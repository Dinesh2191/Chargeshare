package com.example.pems.service;

import com.example.pems.entity.Provider;
import com.example.pems.DTO.ProviderLoginRequest;
import com.example.pems.DTO.ProviderResponse;
import com.example.pems.DTO.ProviderSignupRequest;
import com.example.pems.repo.ProviderRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProviderService {

    private final ProviderRepository repository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public ProviderService(ProviderRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public ProviderResponse signup(ProviderSignupRequest request) {

        if (request.name() == null || request.name().isBlank()
                || request.email() == null || request.email().isBlank()
                || request.password() == null
                || request.password().length() < 8) {
            throw new IllegalArgumentException(
                    "Enter your name, email, and a password of at least 8 characters"
            );
        }

        String email = request.email().trim().toLowerCase();

        if (repository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists"
            );
        }

        Provider provider = new Provider();
        provider.setName(request.name().trim());
        provider.setEmail(email);

        // Store a hash, not the original password.
        provider.setPassword(
                passwordEncoder.encode(request.password())
        );

        Provider saved = repository.save(provider);

        return new ProviderResponse(
                saved.getId(),
                saved.getName(),
                saved.getEmail()
        );
    }

    public ProviderResponse login(ProviderLoginRequest request) {

        if (request.email() == null || request.password() == null) {
            throw new IllegalArgumentException(
                    "Email and password are required"
            );
        }

        String email = request.email().trim().toLowerCase();

        Provider provider = repository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid email or password"
                ));

        if (!passwordEncoder.matches(
                request.password(), provider.getPassword())) {
            throw new IllegalArgumentException(
                    "Invalid email or password"
            );
        }

        return new ProviderResponse(
                provider.getId(),
                provider.getName(),
                provider.getEmail()
        );
    }
}

