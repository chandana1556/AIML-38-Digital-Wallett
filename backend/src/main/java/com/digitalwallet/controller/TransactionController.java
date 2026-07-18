package com.digitalwallet.controller;

import com.digitalwallet.dto.request.AddMoneyRequest;
import com.digitalwallet.dto.request.SendMoneyRequest;
import com.digitalwallet.dto.response.TransactionResponse;
import com.digitalwallet.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping("/send-money")
    public ResponseEntity<TransactionResponse> sendMoney(
            Authentication authentication,
            @Valid @RequestBody SendMoneyRequest request) {
        String userId = authentication.getName();
        TransactionResponse response = transactionService.sendMoney(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/add-money")
    public ResponseEntity<TransactionResponse> addMoney(
            Authentication authentication,
            @Valid @RequestBody AddMoneyRequest request) {
        String userId = authentication.getName();
        TransactionResponse response = transactionService.addMoney(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getTransactions(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        String userId = authentication.getName();
        List<TransactionResponse> response = transactionService.getTransactionHistory(userId, page, size);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<List<TransactionResponse>> searchTransactions(
            Authentication authentication,
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        String userId = authentication.getName();
        List<TransactionResponse> response = transactionService.searchTransactions(userId, keyword, page, size);
        return ResponseEntity.ok(response);
    }
}
