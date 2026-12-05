package com.chatbot.backend.services;

import com.chatbot.backend.dto.ChatRequest;
import com.chatbot.backend.dto.ChatResponse;

public interface ChatService {
    ChatResponse sendMessage(ChatRequest request, String userId);
}