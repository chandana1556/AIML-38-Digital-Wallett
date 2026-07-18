package com.digitalwallet.repository;

import com.digitalwallet.entity.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, String> {

       Page<Transaction> findByWalletIdOrderByTransactionDateDesc(
                     String walletId,
                     Pageable pageable);

       List<Transaction> findByWalletIdAndTransactionDateBetweenOrderByTransactionDateDesc(
                     String walletId,
                     LocalDateTime startDate,
                     LocalDateTime endDate);

       @Query("""
                     SELECT t
                     FROM Transaction t
                     WHERE t.wallet.id = :walletId
                     AND (
                         LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))
                         OR LOWER(t.receiverName) LIKE LOWER(CONCAT('%', :keyword, '%'))
                         OR LOWER(t.category) LIKE LOWER(CONCAT('%', :keyword, '%'))
                     )
                     """)
       Page<Transaction> searchTransactions(
                     @Param("walletId") String walletId,
                     @Param("keyword") String keyword,
                     Pageable pageable);

       @Query("""
                     SELECT COALESCE(SUM(t.amount), 0)
                     FROM Transaction t
                     WHERE t.wallet.id = :walletId
                     AND t.transactionType = :type
                     AND t.status = :status
                     """)
       BigDecimal sumAmountByWalletIdAndTransactionTypeAndStatus(
                     @Param("walletId") String walletId,
                     @Param("type") Transaction.TransactionType type,
                     @Param("status") Transaction.TransactionStatus status);

       // Calculate spent amount for budget
       @Query("""
                     SELECT COALESCE(SUM(t.amount), 0)
                     FROM Transaction t
                     WHERE t.wallet.id = :walletId
                     AND t.category = :category
                     AND t.transactionDate BETWEEN :startDate AND :endDate
                     AND t.transactionType = :type
                     """)
       BigDecimal calculateSpentAmount(
                     @Param("walletId") String walletId,
                     @Param("category") String category,
                     @Param("startDate") LocalDateTime startDate,
                     @Param("endDate") LocalDateTime endDate,
                     @Param("type") Transaction.TransactionType type);

}