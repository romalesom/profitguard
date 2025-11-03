package com.profitguard.controller;

import com.profitguard.dto.CustomerDTO;
import com.profitguard.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@Tag(name = "Customers", description = "Customer/Tenant management API")
public class CustomerController {

    private final CustomerService customerService;

    @PostMapping("/login")
    @Operation(
            summary = "Login or register customer",
            description = "Logs in existing customer or creates new customer with given company name"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Successfully logged in or registered"),
            @ApiResponse(responseCode = "400", description = "Invalid company name")
    })
    public ResponseEntity<CustomerDTO> loginOrRegister(
            @Parameter(description = "Company name", required = true)
            @RequestParam String companyName) {

        if (companyName == null || companyName.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        CustomerDTO customer = customerService.loginOrRegister(companyName.trim());
        return ResponseEntity.ok(customer);
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get customer by ID",
            description = "Retrieves customer information by ID"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Customer found"),
            @ApiResponse(responseCode = "404", description = "Customer not found")
    })
    public ResponseEntity<CustomerDTO> getById(
            @Parameter(description = "Customer ID", required = true)
            @PathVariable Long id) {
        CustomerDTO customer = customerService.getById(id);
        return ResponseEntity.ok(customer);
    }
}
