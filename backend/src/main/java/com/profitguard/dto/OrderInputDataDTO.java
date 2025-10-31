package com.profitguard.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Schema(description = "Input data required for order profitability calculation")
public class OrderInputDataDTO {

    @NotNull(message = "Hours required is required")
    @Schema(description = "Number of hours required for the order", example = "120.50", required = true)
    private BigDecimal hoursRequired;

    @NotNull(message = "Material costs is required")
    @Schema(description = "Material costs for the order", example = "5000.00", required = true)
    private BigDecimal materialCosts;

    @NotNull(message = "External services is required")
    @Schema(description = "External services costs", example = "2500.00", required = true)
    private BigDecimal externalServices;

    @Schema(description = "Estimated price for the order", example = "15000.00")
    private BigDecimal priceEstimate;
}
