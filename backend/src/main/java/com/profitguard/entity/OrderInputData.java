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
public class OrderInputData {

    private BigDecimal hoursRequired;
    private BigDecimal materialCosts;
    private BigDecimal externalServices;
    private BigDecimal priceEstimate;
}
