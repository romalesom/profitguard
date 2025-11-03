package com.profitguard.service;

import com.profitguard.dto.CustomerDTO;
import com.profitguard.entity.Customer;
import com.profitguard.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;

    @Transactional
    public CustomerDTO loginOrRegister(String companyName) {
        // Try to find existing customer
        Customer customer = customerRepository.findByCompanyName(companyName)
                .orElseGet(() -> {
                    // Create new customer if not exists
                    Customer newCustomer = new Customer();
                    newCustomer.setCompanyName(companyName);
                    return customerRepository.save(newCustomer);
                });

        return convertToDTO(customer);
    }

    public CustomerDTO getById(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        return convertToDTO(customer);
    }

    private CustomerDTO convertToDTO(Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setCompanyName(customer.getCompanyName());
        dto.setCreatedAt(customer.getCreatedAt());
        dto.setUpdatedAt(customer.getUpdatedAt());
        return dto;
    }
}
