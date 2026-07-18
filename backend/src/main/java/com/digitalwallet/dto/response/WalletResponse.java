package com.digitalwallet.dto.response;

import com.digitalwallet.entity.Wallet;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WalletResponse {
    private String walletId;
    private BigDecimal balance;
    private String maskedCardNumber;
    private String walletStatus;
    
    public static WalletResponse fromWallet(Wallet wallet) {
        return new WalletResponse(
            wallet.getId(),
            wallet.getBalance(),
            wallet.getMaskedCardNumber(),
            wallet.getWalletStatus().name()
        );
    }
}
