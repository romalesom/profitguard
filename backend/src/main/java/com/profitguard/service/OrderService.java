package com.profitguard.service;

import com.profitguard.dto.OrderDTO;
import com.profitguard.dto.OrderInputDataDTO;
import com.profitguard.dto.OrderResultDTO;
import com.profitguard.entity.MasterData;
import com.profitguard.entity.Order;
import com.profitguard.entity.OrderInputData;
import com.profitguard.entity.OrderResult;
import com.profitguard.repository.MasterDataRepository;
import com.profitguard.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final MasterDataRepository masterDataRepository;

    @Transactional(readOnly = true)
    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<OrderDTO> getAllOrdersByCustomer(Long customerId) {
        return orderRepository.findByCustomerIdOrderByCreatedAtDesc(customerId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public OrderDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        return toDTO(order);
    }

    @Transactional(readOnly = true)
    public OrderDTO getOrderByIdAndCustomer(Long id, Long customerId) {
        Order order = orderRepository.findByIdAndCustomerId(id, customerId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id + " for customer: " + customerId));
        return toDTO(order);
    }

    @Transactional
    public OrderDTO createOrder(OrderDTO dto) {
        MasterData masterData = masterDataRepository.findLatestByCustomerId(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("No master data found for customer: " + dto.getCustomerId() + ". Please create master data first."));

        Order order = new Order();
        order.setCustomerId(dto.getCustomerId());
        order.setName(dto.getName());
        order.setInputData(toInputDataEntity(dto.getInputData()));
        order.setMasterData(masterData);

        // Calculate results (dummy calculation for now)
        OrderResult result = calculateResults(dto.getInputData());
        order.setResults(result);

        Order saved = orderRepository.save(order);
        return toDTO(saved);
    }

    @Transactional
    public OrderDTO updateOrder(Long id, OrderDTO dto) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));

        order.setName(dto.getName());
        order.setInputData(toInputDataEntity(dto.getInputData()));

        // Recalculate results
        OrderResult result = calculateResults(dto.getInputData());
        order.setResults(result);

        Order updated = orderRepository.save(order);
        return toDTO(updated);
    }

    @Transactional
    public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new RuntimeException("Order not found with id: " + id);
        }
        orderRepository.deleteById(id);
    }

    @Transactional
    public void deleteOrderForCustomer(Long id, Long customerId) {
        Order order = orderRepository.findByIdAndCustomerId(id, customerId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id + " for customer: " + customerId));
        orderRepository.deleteById(order.getId());
    }

    private OrderResult calculateResults(OrderInputDataDTO inputData) {
        // Dummy calculation: Sum for LQ1, Average for LQ2
        BigDecimal hoursRequired = inputData.getHoursRequired() != null ? inputData.getHoursRequired() : BigDecimal.ZERO;
        BigDecimal materialCosts = inputData.getMaterialCosts() != null ? inputData.getMaterialCosts() : BigDecimal.ZERO;
        BigDecimal externalServices = inputData.getExternalServices() != null ? inputData.getExternalServices() : BigDecimal.ZERO;

        // LQ1 = Sum of all input data
        BigDecimal lq1Price = hoursRequired.add(materialCosts).add(externalServices);

        // LQ2 = Average of input data
        BigDecimal lq2Price = lq1Price.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP);

        // LQ Value (dummy calculation)
        BigDecimal lqValue = lq1Price.divide(lq2Price, 2, RoundingMode.HALF_UP);

        // Evaluation based on LQ value
        String evaluation;
        if (lqValue.compareTo(BigDecimal.TEN) > 0) {
            evaluation = "Optimal";
        } else if (lqValue.compareTo(BigDecimal.valueOf(5)) > 0) {
            evaluation = "Good";
        } else {
            evaluation = "Low";
        }

        return new OrderResult(lq2Price, lq1Price, lqValue, evaluation);
    }

    private OrderDTO toDTO(Order entity) {
        OrderDTO dto = new OrderDTO();
        dto.setId(entity.getId());
        dto.setCustomerId(entity.getCustomerId());
        dto.setName(entity.getName());
        dto.setInputData(toInputDataDTO(entity.getInputData()));
        dto.setResults(toResultDTO(entity.getResults()));
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }

    private OrderInputDataDTO toInputDataDTO(OrderInputData entity) {
        if (entity == null) return null;
        OrderInputDataDTO dto = new OrderInputDataDTO();
        dto.setHoursRequired(entity.getHoursRequired());
        dto.setMaterialCosts(entity.getMaterialCosts());
        dto.setExternalServices(entity.getExternalServices());
        dto.setPriceEstimate(entity.getPriceEstimate());
        return dto;
    }

    private OrderResultDTO toResultDTO(OrderResult entity) {
        if (entity == null) return null;
        OrderResultDTO dto = new OrderResultDTO();
        dto.setLq2Price(entity.getLq2Price());
        dto.setLq1Price(entity.getLq1Price());
        dto.setLqValue(entity.getLqValue());
        dto.setEvaluation(entity.getEvaluation());
        return dto;
    }

    private OrderInputData toInputDataEntity(OrderInputDataDTO dto) {
        if (dto == null) return null;
        return new OrderInputData(
            dto.getHoursRequired(),
            dto.getMaterialCosts(),
            dto.getExternalServices(),
            dto.getPriceEstimate()
        );
    }
}
