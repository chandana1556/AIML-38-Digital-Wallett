package com.digitalwallet.service;

import com.digitalwallet.dto.request.AddMoneyRequest;
import com.digitalwallet.dto.request.SendMoneyRequest;
import com.digitalwallet.dto.response.TransactionResponse;
import com.digitalwallet.entity.Transaction;
import com.digitalwallet.entity.Wallet;
import com.digitalwallet.exception.InvalidTransactionException;
import com.digitalwallet.exception.ResourceNotFoundException;
import com.digitalwallet.repository.TransactionRepository;
import com.digitalwallet.repository.WalletRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final WalletRepository walletRepository;
    private final WalletService walletService;
    private final BudgetService budgetService;

    @Transactional
    public TransactionResponse sendMoney(String userId, SendMoneyRequest request) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        if (request.getReceiverUpiId() == null && request.getReceiverAccountNumber() == null) {
            throw new InvalidTransactionException("Either UPI ID or account number is required");
        }

        if (wallet.getBalance().compareTo(request.getAmount()) < 0) {
            throw new com.digitalwallet.exception.InsufficientBalanceException("Insufficient balance");
        }

        Transaction transaction = new Transaction();
        transaction.setWallet(wallet);
        transaction.setTransactionType(Transaction.TransactionType.DEBIT);
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getNote());
        transaction.setCategory(request.getCategory());
        transaction.setStatus(Transaction.TransactionStatus.PENDING);
        transaction.setReferenceNumber(generateReferenceNumber());
        transaction.setReceiverName(request.getReceiverName());
        transaction.setReceiverUpiId(request.getReceiverUpiId());
        transaction.setReceiverAccountNumber(request.getReceiverAccountNumber());
        transaction.setTransactionDate(LocalDateTime.now());

        walletService.updateBalance(wallet.getId(), request.getAmount(), Transaction.TransactionType.DEBIT);

        // Update the spent amount of matching budget for the current month
        String month = transaction.getTransactionDate().format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM"));
        budgetService.updateSpentAmount(userId, request.getCategory(), month, request.getAmount());

        transaction.setStatus(Transaction.TransactionStatus.SUCCESS);
        transaction = transactionRepository.save(transaction);

        return TransactionResponse.fromTransaction(transaction);
    }

    @Transactional
    public TransactionResponse addMoney(String userId, AddMoneyRequest request) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        if (request.getAmount().compareTo(new BigDecimal("100000")) > 0) {
            throw new InvalidTransactionException("Maximum amount per transaction is ₹100,000");
        }

        Transaction transaction = new Transaction();
        transaction.setWallet(wallet);
        transaction.setTransactionType(Transaction.TransactionType.CREDIT);
        transaction.setAmount(request.getAmount());
        transaction.setDescription("Money added via " + request.getPaymentMethod());
        transaction.setCategory("DEPOSIT");
        transaction.setStatus(Transaction.TransactionStatus.PENDING);
        transaction.setReferenceNumber(generateReferenceNumber());
        transaction.setTransactionDate(LocalDateTime.now());

        walletService.updateBalance(wallet.getId(), request.getAmount(), Transaction.TransactionType.CREDIT);

        transaction.setStatus(Transaction.TransactionStatus.SUCCESS);
        transaction = transactionRepository.save(transaction);

        return TransactionResponse.fromTransaction(transaction);
    }

    public List<TransactionResponse> getTransactionHistory(String userId, int page, int size) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        Pageable pageable = PageRequest.of(page, size, Sort.by("transactionDate").descending());
        Page<Transaction> transactions = transactionRepository.findByWalletIdOrderByTransactionDateDesc(
                wallet.getId(), pageable);

        return transactions.stream()
                .map(TransactionResponse::fromTransaction)
                .collect(Collectors.toList());
    }

    public List<TransactionResponse> searchTransactions(String userId, String keyword, int page, int size) {
        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet", "userId", userId));

        Pageable pageable = PageRequest.of(page, size, Sort.by("transactionDate").descending());
        Page<Transaction> transactions = transactionRepository.searchTransactions(
                wallet.getId(), keyword, pageable);

        return transactions.stream()
                .map(TransactionResponse::fromTransaction)
                .collect(Collectors.toList());
    }

    private String generateReferenceNumber() {
        return "TXN" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
