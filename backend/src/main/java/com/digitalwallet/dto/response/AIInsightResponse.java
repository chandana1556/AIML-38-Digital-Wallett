package com.digitalwallet.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AIInsightResponse {
    private String insight;
    private Integer percentage;
    private String recommendation;
    private String category;
}
