package com.digitalwallet.controller;

import com.digitalwallet.dto.request.BudgetRequest;
import com.digitalwallet.dto.response.BudgetResponse;
import com.digitalwallet.service.BudgetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;

    @GetMapping
    public ResponseEntity<List<BudgetResponse>> getBudgets(Authentication authentication) {
        String userId = authentication.getName();
        List<BudgetResponse> response = budgetService.getUserBudgets(userId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/month/{month}")
    public ResponseEntity<List<BudgetResponse>> getBudgetsByMonth(
            Authentication authentication,
            @PathVariable String month) {
        String userId = authentication.getName();
        List<BudgetResponse> response = budgetService.getBudgetsByMonth(userId, month);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<BudgetResponse> createBudget(
            Authentication authentication,
            @Valid @RequestBody BudgetRequest request) {
        String userId = authentication.getName();
        BudgetResponse response = budgetService.createBudget(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BudgetResponse> updateBudget(
            Authentication authentication,
            @PathVariable String id,
            @Valid @RequestBody BudgetRequest request) {
        String userId = authentication.getName();
        BudgetResponse response = budgetService.updateBudget(userId, id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(
            Authentication authentication,
            @PathVariable String id) {
        String userId = authentication.getName();
        budgetService.deleteBudget(userId, id);
        return ResponseEntity.noContent().build();
    }
}
