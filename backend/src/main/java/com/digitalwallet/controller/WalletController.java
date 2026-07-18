package com.digitalwallet.controller;

import com.digitalwallet.dto.response.BalanceResponse;
import com.digitalwallet.dto.response.WalletResponse;
import com.digitalwallet.service.WalletService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;

    @GetMapping("/balance")
    public ResponseEntity<BalanceResponse> getBalance(Authentication authentication) {
        String userId = authentication.getName();
        BalanceResponse response = walletService.getBalance(userId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/details")
    public ResponseEntity<WalletResponse> getWalletDetails(Authentication authentication) {
        String userId = authentication.getName();
        WalletResponse response = walletService.getWalletDetails(userId);
        return ResponseEntity.ok(response);
    }
}
