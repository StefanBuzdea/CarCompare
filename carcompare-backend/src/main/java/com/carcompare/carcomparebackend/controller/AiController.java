package com.carcompare.carcomparebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ai.openai.OpenAiChatClient;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    @Autowired
    private OpenAiChatClient openAiChatClient;

    @PostMapping("/compare-reviews")
    public Map<String, String> compareCars(@RequestBody Map<String, Object> payload) {
        String brand1 = (String) payload.get("brand1");
        String model1 = (String) payload.get("model1");
        var keywords1 = (Iterable<String>) payload.get("keywords1");

        String brand2 = (String) payload.get("brand2");
        String model2 = (String) payload.get("model2");
        var keywords2 = (Iterable<String>) payload.get("keywords2");

        String prompt = String.format("""
        Compare two cars based on real user reviews.

        Car 1: %s %s
        Main points: 
        - %s

        Car 2: %s %s
        Main points: 
        - %s

        Write a concise but insightful review-style comparison, clearly highlighting the strengths of each. Say the pros and cons of each one in comparison
        """,
                brand1, model1, String.join("\n- ", keywords1),
                brand2, model2, String.join("\n- ", keywords2)
        );

        String response = openAiChatClient.call(prompt);

        return Map.of("comparison", response);
    }
}
