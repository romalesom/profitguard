package com.profitguard.service;

import com.profitguard.dto.MasterDataDTO;
import com.profitguard.entity.MasterData;
import com.profitguard.repository.MasterDataRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MasterDataService {

    private final MasterDataRepository masterDataRepository;

    @Transactional(readOnly = true)
    public MasterDataDTO getLatestMasterData() {
        return masterDataRepository.findLatest()
                .map(this::toDTO)
                .orElse(null);
    }

    @Transactional(readOnly = true)
    public MasterDataDTO getLatestMasterDataByCustomer(Long customerId) {
        return masterDataRepository.findLatestByCustomerId(customerId)
                .map(this::toDTO)
                .orElse(null);
    }

    @Transactional
    public MasterDataDTO saveMasterData(MasterDataDTO dto) {
        MasterData masterData = toEntity(dto);
        masterData.setCustomerId(dto.getCustomerId());
        MasterData saved = masterDataRepository.save(masterData);
        return toDTO(saved);
    }

    @Transactional
    public MasterDataDTO updateMasterData(MasterDataDTO dto) {
        MasterData masterData = masterDataRepository.findLatestByCustomerId(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("No master data found for customer: " + dto.getCustomerId()));

        updateEntityFromDTO(masterData, dto);
        MasterData updated = masterDataRepository.save(masterData);
        return toDTO(updated);
    }

    private MasterDataDTO toDTO(MasterData entity) {
        MasterDataDTO dto = new MasterDataDTO();
        dto.setId(entity.getId());
        dto.setCustomerId(entity.getCustomerId());
        dto.setRevenue(entity.getRevenue());
        dto.setMaterialCosts(entity.getMaterialCosts());
        dto.setPersonnelCostsProduction(entity.getPersonnelCostsProduction());
        dto.setPersonnelCostsAdministration(entity.getPersonnelCostsAdministration());
        dto.setProductionCapacityHours(entity.getProductionCapacityHours());
        dto.setDepreciation(entity.getDepreciation());
        dto.setRentFacilityCosts(entity.getRentFacilityCosts());
        dto.setInsuranceContributions(entity.getInsuranceContributions());
        dto.setMarketingTravelCosts(entity.getMarketingTravelCosts());
        dto.setVehicleCosts(entity.getVehicleCosts());
        dto.setBusinessTaxes(entity.getBusinessTaxes());
        dto.setCostsGoodsDelivery(entity.getCostsGoodsDelivery());
        dto.setLeasing(entity.getLeasing());
        dto.setItCosts(entity.getItCosts());
        dto.setMachineryCosts(entity.getMachineryCosts());
        dto.setRepairs(entity.getRepairs());
        dto.setInterestExpenses(entity.getInterestExpenses());
        dto.setOtherCosts(entity.getOtherCosts());
        dto.setTargetProfit(entity.getTargetProfit());
        return dto;
    }

    private MasterData toEntity(MasterDataDTO dto) {
        MasterData entity = new MasterData();
        updateEntityFromDTO(entity, dto);
        return entity;
    }

    private void updateEntityFromDTO(MasterData entity, MasterDataDTO dto) {
        entity.setCustomerId(dto.getCustomerId());
        entity.setRevenue(dto.getRevenue());
        entity.setMaterialCosts(dto.getMaterialCosts());
        entity.setPersonnelCostsProduction(dto.getPersonnelCostsProduction());
        entity.setPersonnelCostsAdministration(dto.getPersonnelCostsAdministration());
        entity.setProductionCapacityHours(dto.getProductionCapacityHours());
        entity.setDepreciation(dto.getDepreciation());
        entity.setRentFacilityCosts(dto.getRentFacilityCosts());
        entity.setInsuranceContributions(dto.getInsuranceContributions());
        entity.setMarketingTravelCosts(dto.getMarketingTravelCosts());
        entity.setVehicleCosts(dto.getVehicleCosts());
        entity.setBusinessTaxes(dto.getBusinessTaxes());
        entity.setCostsGoodsDelivery(dto.getCostsGoodsDelivery());
        entity.setLeasing(dto.getLeasing());
        entity.setItCosts(dto.getItCosts());
        entity.setMachineryCosts(dto.getMachineryCosts());
        entity.setRepairs(dto.getRepairs());
        entity.setInterestExpenses(dto.getInterestExpenses());
        entity.setOtherCosts(dto.getOtherCosts());
        entity.setTargetProfit(dto.getTargetProfit());
    }
}
