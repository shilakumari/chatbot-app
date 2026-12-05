package com.chatbot.backend.services;

import com.chatbot.backend.dto.ChatRequest;
import com.chatbot.backend.dto.ChatResponse;
import com.chatbot.backend.models.ChatMessage;
import com.chatbot.backend.models.Conversation;
import com.chatbot.backend.repositories.ConversationRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class ChatServiceImpl implements ChatService {
    private final ConversationRepository conversationRepository;
    private final AiService aiService;

    public ChatServiceImpl(ConversationRepository conversationRepository, AiService aiService) {
        this.conversationRepository = conversationRepository;
        this.aiService = aiService;
    }

    @Override
    public ChatResponse sendMessage(ChatRequest request, String userId) {
        Instant now = Instant.now();
        Conversation conversation;

        if (request.conversationId() == null || request.conversationId().isBlank()) {
            conversation = new Conversation();
            conversation.setUserId(userId);
            conversation.setCreatedAt(now);
        }else{
            conversation = conversationRepository
            .findByIdAndUserId(request.conversationId(), userId)
            .orElseThrow(() ->
                new ConversationNotFoundException("Conversation not found"));
        }

        conversation.getMessages().add(new ChatMessage(ChatMessage.Role.USER, request.message().trim(), now));
        conversation.setUpdatedAt(now);

        //Save first so a new conversation gets its MongoDB ID before the AI call.
        conversation = conversationRepository.save(conversation);

        String reply = aiService.generateReply(conversation.getMessages());

        conversation.getMessages().add(new ChatMessage(
                ChatMessage.Role.ASSISTANT,
                reply,
                Instant.now()
        ));
        conversation.setUpdatedAt(Instant.now());
        conversationRepository.save(conversation);

        return new ChatResponse(reply, conversation.getId());
    }
}