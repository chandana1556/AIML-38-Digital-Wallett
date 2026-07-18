package com.digitalwallet.controller;

import com.digitalwallet.dto.request.AIAnalysisRequest;
import com.digitalwallet.dto.response.AIInsightResponse;
import com.digitalwallet.service.AIService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final AIService aiService;

    @PostMapping("/analyze-expense")
    public ResponseEntity<AIInsightResponse> analyzeExpense(
            Authentication authentication,
            @Valid @RequestBody AIAnalysisRequest request) {
        String userId = authentication.getName();
        AIInsightResponse response = aiService.analyzeExpense(userId, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/insights")
    public ResponseEntity<Map<String, String>> getInsights(Authentication authentication) {
        String userId = authentication.getName();
        String insight = aiService.getSpendingInsight(userId);
        return ResponseEntity.ok(Map.of("insight", insight));
    }
}
