package com.chatbot.backend.dto;

public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresIn
) {}