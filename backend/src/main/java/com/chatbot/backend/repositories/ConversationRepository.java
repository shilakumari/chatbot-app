package com.chatbot.backend.repositories;

import com.chatbot.backend.models.Conversation;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ConversationRepository extends MongoRepository<Conversation, String> {
        Optional<Conversation> findByIdAndUserId(String id, String userId);
}