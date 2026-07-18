package com.digitalwallet.service;

import com.digitalwallet.dto.response.BalanceResponse;
import com.digitalwallet.dto.response.WalletResponse;
import com.digitalwallet.entity.Transaction;
import com.digitalwallet.entity.Wallet;
import com.digitalwallet.exception.ResourceNotFoundException;
import com.digitalwallet.repository.TransactionRepository;
import com.digitalwallet.repository.WalletRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;

    public WalletResponse getWalletDetails(String userId) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));
        return WalletResponse.fromWallet(wallet);
    }

    public BalanceResponse getBalance(String userId) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        BigDecimal totalIncome = transactionRepository.sumAmountByWalletIdAndTransactionTypeAndStatus(
                wallet.getId(),
                Transaction.TransactionType.CREDIT,
                Transaction.TransactionStatus.SUCCESS);

        BigDecimal totalExpense = transactionRepository.sumAmountByWalletIdAndTransactionTypeAndStatus(
                wallet.getId(),
                Transaction.TransactionType.DEBIT,
                Transaction.TransactionStatus.SUCCESS);

        if (totalIncome == null)
            totalIncome = BigDecimal.ZERO;
        if (totalExpense == null)
            totalExpense = BigDecimal.ZERO;

        return BalanceResponse.create(wallet.getBalance(), totalIncome, totalExpense);
    }

    @Transactional
    public void updateBalance(String walletId, BigDecimal amount, Transaction.TransactionType type) {
        Wallet wallet = walletRepository.findById(walletId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "id", walletId));

        if (type == Transaction.TransactionType.DEBIT) {
            if (wallet.getBalance().compareTo(amount) < 0) {
                throw new com.digitalwallet.exception.InsufficientBalanceException("Insufficient balance");
            }
            wallet.setBalance(wallet.getBalance().subtract(amount));
        } else {
            wallet.setBalance(wallet.getBalance().add(amount));
        }

        walletRepository.save(wallet);
    }
}
