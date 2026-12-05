package com.chatbot.backend.services;

import com.chatbot.backend.models.ChatMessage;

import java.util.List;

public interface AiService {
    String generateReply(List<ChatMessage> history);
}