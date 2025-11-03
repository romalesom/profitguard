package com.profitguard.repository;

import com.profitguard.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByCompanyName(String companyName);

    boolean existsByCompanyName(String companyName);
}
