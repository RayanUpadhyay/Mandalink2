package com.mandalink.api.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiHelpController {

    private static final Logger log = LoggerFactory.getLogger(AiHelpController.class);

    @Value("${app.groq.api-key:}")
    private String groqApiKey;

    // llama-3.1-8b-instant was shut down by Groq on 16 Aug 2026; openai/gpt-oss-20b is its replacement.
    @Value("${app.groq.model:openai/gpt-oss-20b}")
    private String groqModel;

    public record ChatRequest(String message) {}
    public record ChatResponse(boolean success, String reply) {}

    @PostMapping("/chat")
    public ChatResponse chat(@RequestBody ChatRequest req) {
        if (groqApiKey == null || groqApiKey.isBlank()) {
            return new ChatResponse(false,
                "AI help isn't configured yet. Set the GROQ_API_KEY environment variable on the backend service.");
        }

        RestClient client = RestClient.create();

        String systemPrompt = "You are a friendly Mandarin Chinese radicals tutor for the Mandalink app. "
            + "Answer questions about Chinese radicals, their meanings, stroke order, and pronunciation. "
            + "Keep answers concise, encouraging, and beginner-friendly.";

        try {
            Map<String, Object> body = Map.of(
                "model", groqModel,
                "messages", List.of(
                    Map.of("role", "system", "content", systemPrompt),
                    Map.of("role", "user", "content", req.message())
                ),
                "temperature", 0.7
            );

            Map<?, ?> response = client.post()
                .uri("https://api.groq.com/openai/v1/chat/completions")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + groqApiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(Map.class);

            List<?> choices = (List<?>) response.get("choices");
            Map<?, ?> firstChoice = (Map<?, ?>) choices.get(0);
            Map<?, ?> message = (Map<?, ?>) firstChoice.get("message");
            String reply = (String) message.get("content");

            return new ChatResponse(true, reply);
        } catch (RestClientResponseException e) {
            // Log Groq's own error (bad key, retired model, rate limit...) so it shows in the server logs.
            log.warn("Groq returned {} for model {}: {}", e.getStatusCode().value(), groqModel, e.getResponseBodyAsString());
            String msg = e.getStatusCode().value() == 429
                ? "The AI tutor is busy right now. Try again in a minute."
                : "Something went wrong reaching the AI tutor. Try again in a moment.";
            return new ChatResponse(false, msg);
        } catch (Exception e) {
            log.warn("AI tutor request failed", e);
            return new ChatResponse(false, "Something went wrong reaching the AI tutor. Try again in a moment.");
        }
    }
}
