package com.profitguard.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Schema(description = "Master data containing operational costs, revenue and capacity information")
public class MasterDataDTO {

    @Schema(description = "Unique identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotNull(message = "Customer ID is required")
    @Schema(description = "Customer/Tenant identifier", example = "1", required = true)
    private Long customerId;

    @NotNull(message = "Revenue is required")
    @Schema(description = "Total revenue", example = "500000.00", required = true)
    private BigDecimal revenue;

    @NotNull(message = "Material costs is required")
    @Schema(description = "Material costs", example = "150000.00", required = true)
    private BigDecimal materialCosts;

    @NotNull(message = "Personnel costs (production) is required")
    @Schema(description = "Personnel costs for production", example = "120000.00", required = true)
    private BigDecimal personnelCostsProduction;

    @NotNull(message = "Personnel costs (administration) is required")
    @Schema(description = "Personnel costs for administration", example = "80000.00", required = true)
    private BigDecimal personnelCostsAdministration;

    @NotNull(message = "Production capacity hours is required")
    @Schema(description = "Available production capacity in hours", example = "2000.00", required = true)
    private BigDecimal productionCapacityHours;

    @Schema(description = "Depreciation expenses", example = "10000.00")
    private BigDecimal depreciation;

    @Schema(description = "Rent and facility costs", example = "5000.00")
    private BigDecimal rentFacilityCosts;

    @Schema(description = "Insurance contributions", example = "3000.00")
    private BigDecimal insuranceContributions;

    @Schema(description = "Marketing and travel costs", example = "8000.00")
    private BigDecimal marketingTravelCosts;

    @Schema(description = "Vehicle costs", example = "4000.00")
    private BigDecimal vehicleCosts;

    @Schema(description = "Business taxes", example = "7000.00")
    private BigDecimal businessTaxes;

    @Schema(description = "Costs for goods delivery", example = "2500.00")
    private BigDecimal costsGoodsDelivery;

    @Schema(description = "Leasing costs", example = "6000.00")
    private BigDecimal leasing;

    @Schema(description = "IT costs", example = "3500.00")
    private BigDecimal itCosts;

    @Schema(description = "Machinery costs", example = "5500.00")
    private BigDecimal machineryCosts;

    @Schema(description = "Repair costs", example = "2000.00")
    private BigDecimal repairs;

    @Schema(description = "Interest expenses", example = "1500.00")
    private BigDecimal interestExpenses;

    @Schema(description = "Other miscellaneous costs", example = "1000.00")
    private BigDecimal otherCosts;

    @NotNull(message = "Target profit is required")
    @Schema(description = "Target profit amount", example = "50000.00", required = true)
    private BigDecimal targetProfit;
}
