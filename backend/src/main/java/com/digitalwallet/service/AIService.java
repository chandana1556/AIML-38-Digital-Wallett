package com.digitalwallet.service;

import com.digitalwallet.dto.request.AIAnalysisRequest;
import com.digitalwallet.dto.response.AIInsightResponse;
import com.digitalwallet.entity.Transaction;
import com.digitalwallet.entity.Wallet;
import com.digitalwallet.exception.ResourceNotFoundException;
import com.digitalwallet.repository.TransactionRepository;
import com.digitalwallet.repository.WalletRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.YearMonth;

@Service
@RequiredArgsConstructor
public class AIService {

    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;

    public AIInsightResponse analyzeExpense(String userId, AIAnalysisRequest request) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        YearMonth currentMonth = YearMonth.now();
        LocalDateTime monthStart = currentMonth.atDay(1).atStartOfDay();
        LocalDateTime monthEnd = currentMonth.atEndOfMonth().atTime(23, 59, 59);

        BigDecimal monthlySpending = transactionRepository.findByWalletIdAndTransactionDateBetweenOrderByTransactionDateDesc(
                wallet.getId(), monthStart, monthEnd).stream()
                .filter(t -> t.getTransactionType() == Transaction.TransactionType.DEBIT 
                        && t.getStatus() == Transaction.TransactionStatus.SUCCESS)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (monthlySpending.compareTo(BigDecimal.ZERO) == 0) {
            monthlySpending = request.getAmount();
        }

        int percentage = request.getAmount()
                .divide(monthlySpending, 2, RoundingMode.HALF_UP)
                .multiply(new BigDecimal("100"))
                .intValue();

        percentage = Math.max(1, percentage);

        String insight = String.format("%s represents about %d%% of this month's spending. " +
                "Consider setting a limit for %s to keep your budget on track.",
                request.getExpenseName(), percentage, request.getCategory().toLowerCase());

        String recommendation = "Try moving 20% of your income to savings as soon as you get paid.";

        return new AIInsightResponse(insight, percentage, recommendation, request.getCategory());
    }

    public String getSpendingInsight(String userId) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        YearMonth currentMonth = YearMonth.now();
        LocalDateTime monthStart = currentMonth.atDay(1).atStartOfDay();
        LocalDateTime monthEnd = currentMonth.atEndOfMonth().atTime(23, 59, 59);

        BigDecimal monthlySpending = transactionRepository.findByWalletIdAndTransactionDateBetweenOrderByTransactionDateDesc(
                wallet.getId(), monthStart, monthEnd).stream()
                .filter(t -> t.getTransactionType() == Transaction.TransactionType.DEBIT 
                        && t.getStatus() == Transaction.TransactionStatus.SUCCESS)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (monthlySpending.compareTo(new BigDecimal("50000")) > 0) {
            return "Your spending this month is higher than usual. Consider reviewing your expenses.";
        } else if (monthlySpending.compareTo(new BigDecimal("20000")) < 0) {
            return "Great job keeping your spending low this month!";
        } else {
            return "Your spending is within normal range. Keep tracking your expenses.";
        }
    }
}
