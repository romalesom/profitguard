package com.profitguard.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Schema(description = "Order containing input data and calculated profitability results")
public class OrderDTO {

    @Schema(description = "Unique identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotNull(message = "Customer ID is required")
    @Schema(description = "Customer/Tenant identifier", example = "1", required = true)
    private Long customerId;

    @NotBlank(message = "Order name is required")
    @Schema(description = "Order name", example = "Project Alpha", required = true)
    private String name;

    @NotNull(message = "Input data is required")
    @Schema(description = "Order input data for calculations", required = true)
    private OrderInputDataDTO inputData;

    @Schema(description = "Calculated profitability results", accessMode = Schema.AccessMode.READ_ONLY)
    private OrderResultDTO results;

    @Schema(description = "Creation timestamp", example = "2025-10-30T10:30:00", accessMode = Schema.AccessMode.READ_ONLY)
    private LocalDateTime createdAt;

    @Schema(description = "Last update timestamp", example = "2025-10-30T14:20:00", accessMode = Schema.AccessMode.READ_ONLY)
    private LocalDateTime updatedAt;
}
