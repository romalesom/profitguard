package com.profitguard.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "master_data")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MasterData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long customerId;

    @Column(nullable = false)
    private BigDecimal revenue;

    @Column(nullable = false)
    private BigDecimal materialCosts;

    @Column(nullable = false)
    private BigDecimal personnelCostsProduction;

    @Column(nullable = false)
    private BigDecimal personnelCostsAdministration;

    @Column(nullable = false)
    private BigDecimal productionCapacityHours;

    private BigDecimal depreciation;
    private BigDecimal rentFacilityCosts;
    private BigDecimal insuranceContributions;
    private BigDecimal marketingTravelCosts;
    private BigDecimal vehicleCosts;
    private BigDecimal businessTaxes;
    private BigDecimal costsGoodsDelivery;
    private BigDecimal leasing;
    private BigDecimal itCosts;
    private BigDecimal machineryCosts;
    private BigDecimal repairs;
    private BigDecimal interestExpenses;
    private BigDecimal otherCosts;

    @Column(nullable = false)
    private BigDecimal targetProfit;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
