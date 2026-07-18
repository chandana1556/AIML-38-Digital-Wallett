package com.digitalwallet.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddMoneyRequest {

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "10.00", message = "Amount must be at least ₹10")
    private BigDecimal amount;

    @NotBlank(message = "Payment method is required")
    @Pattern(regexp = "UPI|CARD|BANK", message = "Payment method must be UPI, CARD, or BANK")
    private String paymentMethod;

    @NotBlank(message = "Payment details are required")
    @Size(max = 255, message = "Payment details must not exceed 255 characters")
    private String paymentDetails;
}
