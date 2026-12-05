package com.chatbot.backend.services;

import com.chatbot.backend.models.ChatMessage;
import tools.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;

@Service
public class OpenAiService implements AiService {

    private final RestClient restClient;
    private final String apiKey;
    private final String model;

    public OpenAiService(
            RestClient openAiRestClient,
            @Value("${ai.openai.api-key:}") String apiKey,
            @Value("${ai.openai.model:openai/gpt-oss-120b}") String model
    ) {
        this.restClient = openAiRestClient;
        this.apiKey = apiKey;
        this.model = model;
    }

    @Override
    public String generateReply(List<ChatMessage> history) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new AiProviderException("AI provider is not configured");
        }

        List<Map<String, String>> messages = history.stream()
                .map(message -> Map.of(
                        "role", message.role().name().toLowerCase(),
                        "content", message.content()
                ))
                .toList();

        try {
            JsonNode response = restClient.post()
                    .uri("/chat/completions")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .body(Map.of(
                            "model", model,
                            "messages", messages
                    ))
                    .retrieve()
                    .body(JsonNode.class);

            JsonNode content = response == null
                    ? null
                    : response.path("choices")
                            .path(0)
                            .path("message")
                            .path("content");

            if (content == null || !content.isString() || content.stringValue().isBlank()) {
                throw new AiProviderException("AI provider returned an empty reply");
            }

            return content.stringValue();
        } catch (RestClientException exception) {
            throw new AiProviderException("AI provider request failed", exception);
        }
    }
}