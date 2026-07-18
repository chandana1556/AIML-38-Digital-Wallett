package com.digitalwallet.dto.response;

import com.digitalwallet.entity.Transaction;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponse {
    private String id;
    private String date;
    private String name;
    private BigDecimal amount;
    private String status;
    private String type;
    private String category;
    private String description;
    
    public static TransactionResponse fromTransaction(Transaction transaction) {
        String name = transaction.getReceiverName() != null ? transaction.getReceiverName() : 
                    (transaction.getDescription() != null ? transaction.getDescription() : "Transaction");
        
        return new TransactionResponse(
            transaction.getId(),
            transaction.getTransactionDate().toLocalDate().toString(),
            name,
            transaction.getAmount(),
            transaction.getStatus().name(),
            transaction.getTransactionType().name(),
            transaction.getCategory(),
            transaction.getDescription()
        );
    }
}
