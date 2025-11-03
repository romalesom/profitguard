package com.profitguard.controller;

import com.profitguard.dto.MasterDataDTO;
import com.profitguard.service.MasterDataService;
import io.swagger.v3.oas.annotations.Operation;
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

@RestController
@RequestMapping("/api/masterdata")
@RequiredArgsConstructor
@Tag(name = "Master Data", description = "Master data management API - Manage operational base data and cost structures")
public class MasterDataController {

    private final MasterDataService masterDataService;

    @Operation(
        summary = "Get latest master data for customer",
        description = "Retrieves the most recently updated master data entry for a specific customer"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Master data found",
            content = @Content(schema = @Schema(implementation = MasterDataDTO.class))
        ),
        @ApiResponse(
            responseCode = "204",
            description = "No master data available"
        )
    })
    @GetMapping
    public ResponseEntity<MasterDataDTO> getLatestMasterData(
        @io.swagger.v3.oas.annotations.Parameter(description = "Customer ID", required = true)
        @RequestParam Long customerId
    ) {
        MasterDataDTO masterData = masterDataService.getLatestMasterDataByCustomer(customerId);
        if (masterData == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(masterData);
    }

    @Operation(
        summary = "Create master data",
        description = "Creates a new master data entry with operational costs and revenue information"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "201",
            description = "Master data created successfully",
            content = @Content(schema = @Schema(implementation = MasterDataDTO.class))
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid input data"
        )
    })
    @PostMapping
    public ResponseEntity<MasterDataDTO> createMasterData(@Valid @RequestBody MasterDataDTO masterDataDTO) {
        MasterDataDTO created = masterDataService.saveMasterData(masterDataDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(
        summary = "Update master data",
        description = "Updates the existing master data entry"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Master data updated successfully",
            content = @Content(schema = @Schema(implementation = MasterDataDTO.class))
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid input data"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Master data not found"
        )
    })
    @PutMapping
    public ResponseEntity<MasterDataDTO> updateMasterData(@Valid @RequestBody MasterDataDTO masterDataDTO) {
        MasterDataDTO updated = masterDataService.updateMasterData(masterDataDTO);
        return ResponseEntity.ok(updated);
    }
}
