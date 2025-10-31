package com.profitguard.entity;

import jakarta.persistence.Embeddable;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderResult {

    private BigDecimal lq2Price;  // Break-even price
    private BigDecimal lq1Price;  // Price with profit
    private BigDecimal lqValue;
    private String evaluation;
}
