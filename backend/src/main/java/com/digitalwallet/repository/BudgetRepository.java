package com.digitalwallet.repository;

import com.digitalwallet.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BudgetRepository extends JpaRepository<Budget, String> {
    List<Budget> findByUserId(String userId);
    Optional<Budget> findByUserIdAndCategoryAndMonth(String userId, String category, String month);
    List<Budget> findByUserIdAndMonth(String userId, String month);
}
