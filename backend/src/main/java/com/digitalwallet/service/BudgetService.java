package com.digitalwallet.service;

import com.digitalwallet.dto.request.BudgetRequest;
import com.digitalwallet.dto.response.BudgetResponse;
import com.digitalwallet.entity.Budget;
import com.digitalwallet.entity.Transaction;
import com.digitalwallet.entity.User;
import com.digitalwallet.exception.ResourceNotFoundException;
import com.digitalwallet.repository.BudgetRepository;
import com.digitalwallet.repository.TransactionRepository;
import com.digitalwallet.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;

    private final UserRepository userRepository;

    private final TransactionRepository transactionRepository;

    public List<BudgetResponse> getUserBudgets(String userId) {

        User user = userRepository.findById(userId)

                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        return budgetRepository.findByUserId(userId)

                .stream()

                .map(budget -> calculateBudget(budget))

                .collect(Collectors.toList());

    }

    public List<BudgetResponse> getBudgetsByMonth(String userId, String month) {

        return budgetRepository
                .findByUserIdAndMonth(userId, month)

                .stream()

                .map(budget -> calculateBudget(budget))

                .collect(Collectors.toList());

    }

    private BudgetResponse calculateBudget(Budget budget) {

        String month = budget.getMonth();

        LocalDate date = LocalDate.parse(month + "-01");

        LocalDateTime startDate = date.atStartOfDay();

        LocalDateTime endDate = date.plusMonths(1)
                .atStartOfDay()
                .minusSeconds(1);

        BigDecimal spent = transactionRepository.calculateSpentAmount(

                budget.getUser().getWallet().getId(),

                budget.getCategory(),

                startDate,

                endDate,

                Transaction.TransactionType.DEBIT

        );

        BigDecimal remaining = budget.getLimitAmount()
                .subtract(spent);

        return BudgetResponse.builder()

                .id(budget.getId())

                .category(budget.getCategory())

                .limitAmount(budget.getLimitAmount())

                .spentAmount(spent)

                .remainingAmount(remaining)

                .month(budget.getMonth())

                .alertThreshold(budget.getAlertThreshold())

                .build();

    }

    @Transactional
    public BudgetResponse createBudget(
            String userId,
            BudgetRequest request) {

        User user = userRepository.findById(userId)

                .orElseThrow(() -> new ResourceNotFoundException(
                        "User",
                        "id",
                        userId));

        budgetRepository
                .findByUserIdAndCategoryAndMonth(
                        userId,
                        request.getCategory(),
                        request.getMonth())

                .ifPresent(existing -> {

                    throw new IllegalArgumentException(
                            "Budget already exists for this category and month");

                });

        Budget budget = new Budget();

        budget.setUser(user);

        budget.setCategory(request.getCategory());

        budget.setLimitAmount(request.getLimitAmount());

        budget.setSpentAmount(BigDecimal.ZERO);

        budget.setMonth(request.getMonth());

        budget.setAlertThreshold(request.getAlertThreshold());

        budget = budgetRepository.save(budget);

        return calculateBudget(budget);

    }

    @Transactional
    public BudgetResponse updateBudget(
            String userId,
            String budgetId,
            BudgetRequest request) {

        Budget budget = budgetRepository.findById(budgetId)

                .orElseThrow(() -> new ResourceNotFoundException(
                        "Budget",
                        "id",
                        budgetId));

        if (!budget.getUser().getId().equals(userId)) {

            throw new IllegalArgumentException(
                    "You can only update your own budgets");

        }

        if (request.getCategory() != null) {

            budget.setCategory(request.getCategory());

        }

        if (request.getLimitAmount() != null) {

            budget.setLimitAmount(
                    request.getLimitAmount());

        }

        budget = budgetRepository.save(budget);

        return calculateBudget(budget);

    }

    @Transactional
    public void deleteBudget(
            String userId,
            String budgetId) {

        Budget budget = budgetRepository.findById(budgetId)

                .orElseThrow(() -> new ResourceNotFoundException(
                        "Budget",
                        "id",
                        budgetId));

        if (!budget.getUser().getId().equals(userId)) {

            throw new IllegalArgumentException(
                    "You can only delete your own budgets");

        }

        budgetRepository.delete(budget);

    }

    @Transactional
    public void updateSpentAmount(String userId, String category, String month, java.math.BigDecimal amount) {
        // Update matching budget's spent amount if a budget exists for this category/month
        if (category == null || month == null) return;
        budgetRepository
                .findByUserIdAndCategoryAndMonth(userId, category, month)
                .ifPresent(budget -> {
                    budget.setSpentAmount(budget.getSpentAmount().add(amount));
                    budgetRepository.save(budget);
                });
    }

}