package com.profitguard.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long customerId;

    @Column(nullable = false)
    private String name;

    @Embedded
    private OrderInputData inputData;

    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "lq2Price", column = @Column(name = "result_lq2_price")),
        @AttributeOverride(name = "lq1Price", column = @Column(name = "result_lq1_price")),
        @AttributeOverride(name = "lqValue", column = @Column(name = "result_lq_value")),
        @AttributeOverride(name = "evaluation", column = @Column(name = "result_evaluation"))
    })
    private OrderResult results;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "master_data_id")
    private MasterData masterData;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
