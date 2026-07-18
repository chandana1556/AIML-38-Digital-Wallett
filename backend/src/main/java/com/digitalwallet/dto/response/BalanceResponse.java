package com.digitalwallet.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BalanceResponse {
    private BigDecimal availableBalance;
    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private String currency;
    
    public static BalanceResponse create(BigDecimal balance, BigDecimal income, BigDecimal expense) {
        return new BalanceResponse(balance, income, expense, "INR");
    }
}
