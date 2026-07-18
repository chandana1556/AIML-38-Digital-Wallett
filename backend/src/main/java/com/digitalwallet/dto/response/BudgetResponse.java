package com.digitalwallet.dto.response;

import com.digitalwallet.entity.Budget;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BudgetResponse {
    private String id;
    private String category;
    private BigDecimal limitAmount;
    private BigDecimal spentAmount;
    private BigDecimal remainingAmount;
    private String month;
    private Integer alertThreshold;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static BudgetResponse fromBudget(Budget budget) {
        BigDecimal remaining = budget.getLimitAmount().subtract(budget.getSpentAmount());
        return new BudgetResponse(
                budget.getId(),
                budget.getCategory(),
                budget.getLimitAmount(),
                budget.getSpentAmount(),
                remaining,
                budget.getMonth(),
                budget.getAlertThreshold(),
                budget.getCreatedAt(),
                budget.getUpdatedAt());
    }
}
