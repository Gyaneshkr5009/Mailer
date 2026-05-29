package com.mailer.writer.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mailer.writer.dto.TransRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class TranslatorService {
    private final WebClient webClient;
    public TranslatorService(WebClient.Builder webClientBuilder){
        this.webClient = WebClient.builder().build();
    }
    //@Value annotation is used to inject the values from application.properties or .yml file
    @Value("${gemini.api.url}")
    private String geminiApiUrl;
    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public String getTranslated(TransRequest transRequest){
        String prompt = buildPrompt(transRequest);
        Map<String , Object> requestBody = Map.of(
                "contents" , new Object[] {
                        Map.of("parts" , new Object[]{
                                Map.of("text" , prompt)
                        })
                }
        );
        String response = webClient.post()
                .uri("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent")
                .header("x-goog-api-key" , geminiApiKey)
                .header("Content-Type" , "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
        return extractResponseContent(response);
    }

    private String extractResponseContent(String response) {
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode read = mapper.readTree(response);
            return read.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        }catch (Exception e){
            return "Error processing request : " + e.getMessage();
        }
    }

    private String buildPrompt(TransRequest transRequest){
        StringBuilder prompt = new StringBuilder();
        prompt.append("Translate the following text into a natural ");
        if(transRequest.getTone() != null && !transRequest.getTone().isEmpty()){
            prompt.append(transRequest.getTone());
        } else {
            prompt.append("human-friendly");
        }
        prompt.append(
                " style while keeping the original meaning unchanged. "
        );
        prompt.append(
                "Return only the translated text.\n\n"
        );
        prompt.append("TEXT:\n");
        prompt.append(transRequest.getContent());
        return prompt.toString();
    }
}
