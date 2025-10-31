package com.profitguard.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Schema(description = "Calculated profitability results for an order")
public class OrderResultDTO {

    @Schema(description = "LQ2 calculated price", example = "2500.00", accessMode = Schema.AccessMode.READ_ONLY)
    private BigDecimal lq2Price;

    @Schema(description = "LQ1 calculated price", example = "7500.00", accessMode = Schema.AccessMode.READ_ONLY)
    private BigDecimal lq1Price;

    @Schema(description = "LQ value (ratio)", example = "3.00", accessMode = Schema.AccessMode.READ_ONLY)
    private BigDecimal lqValue;

    @Schema(description = "Profitability evaluation", example = "Good", accessMode = Schema.AccessMode.READ_ONLY)
    private String evaluation;
}
