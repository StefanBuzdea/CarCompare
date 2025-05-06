package com.carcompare.carcomparebackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.client.WebClient;

import com.carcompare.carcomparebackend.model.Car;
import com.carcompare.carcomparebackend.repository.CarRepository;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;
import java.util.Base64;


@RestController
@RequestMapping("/api/image")
public class ImageIdentificationController {

    @Autowired
    private CarRepository carRepository;

    @Value("${spring.ai.openai.api-key}")
    private String openaiApiKey;


    @PostMapping("/identify")
    public ResponseEntity<Map<String, Object>> identifyCar(@RequestParam("image") MultipartFile imageFile) throws IOException {
        // 1. Convertim imaginea în Base64
        byte[] imageBytes = imageFile.getBytes();
        String base64Image = Base64.getEncoder().encodeToString(imageBytes);

        // 2. Construim promptul și facem cerere către OpenAI
        String prompt = "What car make, model and year is shown in this image? Return as: Brand, Model, Year range (if visible).";
        String openAiResponse = callOpenAiVision(prompt, base64Image);

        // 3. Căutăm în DB (cautare tolerantă)
        List<Car> matchedCars = findBestCarMatches(openAiResponse);

        Map<String, Object> result = new HashMap<>();
        result.put("ai_guess", openAiResponse);
        result.put("found", !matchedCars.isEmpty());
        result.put("matches", matchedCars);

        return ResponseEntity.ok(result);
    }

    private String callOpenAiVision(String prompt, String base64Image) {
        WebClient client = WebClient.builder()
                .baseUrl("https://api.openai.com/v1/chat/completions")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + openaiApiKey)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();

        Map<String, Object> requestBody = Map.of(
                "model", "gpt-4o",
                "messages", List.of(
                        Map.of("role", "user", "content", List.of(
                                Map.of("type", "text", "text", prompt),
                                Map.of("type", "image_url", "image_url", Map.of("url", "data:image/jpeg;base64," + base64Image))
                        ))
                ),
                "max_tokens", 300
        );

        return client.post()
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(Map.class)
                .map(json -> {
                    List<Map<String, Object>> choices = (List<Map<String, Object>>) json.get("choices");
                    return (String) ((Map<String, Object>) choices.get(0).get("message")).get("content");
                })
                .block();
    }

    private List<Car> findBestCarMatches(String aiText) {
        String normalized = aiText.toLowerCase();

        return carRepository.findAll().stream()
                .filter(car -> {
                    String carBrand = car.getBrand().toLowerCase().replaceAll("\\s+", "");
                    String aiBrand = normalized.replaceAll("\\s+", "");

                    String carModel = car.getModel().toLowerCase();
                    boolean brandMatch = aiBrand.contains(carBrand);
                    boolean modelMatch = Arrays.stream(carModel.split("\\s+"))
                            .allMatch(token -> normalized.contains(token));

                    return brandMatch && modelMatch;
                })
                .limit(3)
                .collect(Collectors.toList());
    }

}

