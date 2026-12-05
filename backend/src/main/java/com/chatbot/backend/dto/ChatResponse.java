package com.chatbot.backend.dto;

public record ChatResponse(
        String reply,
        String conversationId
) {
}