package com.profitguard.controller;

import com.profitguard.dto.OrderDTO;
import com.profitguard.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Tag(name = "Orders", description = "Order management API - Create, read, update and delete orders with profitability calculations")
public class OrderController {

    private final OrderService orderService;

    @Operation(
        summary = "Get all orders for customer",
        description = "Retrieves a list of all orders for a specific customer sorted by creation date (newest first)"
    )
    @ApiResponse(
        responseCode = "200",
        description = "List of orders retrieved successfully",
        content = @Content(schema = @Schema(implementation = OrderDTO.class))
    )
    @GetMapping
    public ResponseEntity<List<OrderDTO>> getAllOrders(
        @Parameter(description = "Customer ID", required = true)
        @RequestParam Long customerId
    ) {
        List<OrderDTO> orders = orderService.getAllOrdersByCustomer(customerId);
        return ResponseEntity.ok(orders);
    }

    @Operation(
        summary = "Get order by ID for customer",
        description = "Retrieves a specific order by its unique identifier for a given customer"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Order found",
            content = @Content(schema = @Schema(implementation = OrderDTO.class))
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Order not found"
        )
    })
    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrderById(
        @Parameter(description = "Order ID", required = true)
        @PathVariable Long id,
        @Parameter(description = "Customer ID", required = true)
        @RequestParam Long customerId
    ) {
        OrderDTO order = orderService.getOrderByIdAndCustomer(id, customerId);
        return ResponseEntity.ok(order);
    }

    @Operation(
        summary = "Create new order",
        description = "Creates a new order with input data and automatically calculates LQ1/LQ2 prices and profitability evaluation"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "201",
            description = "Order created successfully",
            content = @Content(schema = @Schema(implementation = OrderDTO.class))
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid input data"
        )
    })
    @PostMapping
    public ResponseEntity<OrderDTO> createOrder(@Valid @RequestBody OrderDTO orderDTO) {
        OrderDTO created = orderService.createOrder(orderDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(
        summary = "Update order",
        description = "Updates an existing order and recalculates profitability metrics"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Order updated successfully",
            content = @Content(schema = @Schema(implementation = OrderDTO.class))
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid input data"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Order not found"
        )
    })
    @PutMapping("/{id}")
    public ResponseEntity<OrderDTO> updateOrder(
        @Parameter(description = "Order ID", required = true)
        @PathVariable Long id,
        @Valid @RequestBody OrderDTO orderDTO
    ) {
        OrderDTO updated = orderService.updateOrder(id, orderDTO);
        return ResponseEntity.ok(updated);
    }

    @Operation(
        summary = "Delete order for customer",
        description = "Permanently deletes an order from the system for a specific customer"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "204",
            description = "Order deleted successfully"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Order not found"
        )
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(
        @Parameter(description = "Order ID", required = true)
        @PathVariable Long id,
        @Parameter(description = "Customer ID", required = true)
        @RequestParam Long customerId
    ) {
        orderService.deleteOrderForCustomer(id, customerId);
        return ResponseEntity.noContent().build();
    }
}

