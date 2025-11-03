-- Mock Data for ProfitGuard Database

-- Test Customer
INSERT INTO customers (
    company_name,
    created_at,
    updated_at
) VALUES (
    'Demo Company GmbH',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

INSERT INTO customers (
    company_name,
    created_at,
    updated_at
) VALUES (
    'Profitguard',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- Master Data
INSERT INTO master_data (
    customer_id,
    revenue,
    material_costs,
    personnel_costs_production,
    personnel_costs_administration,
    production_capacity_hours,
    target_profit,
    depreciation,
    rent_facility_costs,
    insurance_contributions,
    marketing_travel_costs,
    vehicle_costs,
    business_taxes,
    costs_goods_delivery,
    leasing,
    it_costs,
    machinery_costs,
    repairs,
    interest_expenses,
    other_costs,
    created_at,
    updated_at
) VALUES (
    2,
    500000.00,
    150000.00,
    120000.00,
    80000.00,
    2000.00,
    50000.00,
    10000.00,
    5000.00,
    3000.00,
    8000.00,
    4000.00,
    7000.00,
    2500.00,
    6000.00,
    3500.00,
    5500.00,
    2000.00,
    1500.00,
    1000.00,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- Order 1: Website Redesign Project
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    2,
    'Website Redesign Project',
    120.50,
    5000.00,
    2500.00,
    15000.00,
    7620.50,
    2540.17,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '5 days',
    CURRENT_TIMESTAMP - INTERVAL '5 days'
);

-- Order 2: Mobile App Development
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    2,
    'Mobile App Development',
    200.00,
    8000.00,
    3000.00,
    25000.00,
    11200.00,
    3733.33,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '4 days',
    CURRENT_TIMESTAMP - INTERVAL '4 days'
);

-- Order 3: Logo Design
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'Logo Design',
    25.00,
    500.00,
    0.00,
    2000.00,
    525.00,
    175.00,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '3 days',
    CURRENT_TIMESTAMP - INTERVAL '3 days'
);

-- Order 4: ERP System Implementation
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'ERP System Implementation',
    500.00,
    20000.00,
    15000.00,
    80000.00,
    35500.00,
    11833.33,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '2 days',
    CURRENT_TIMESTAMP - INTERVAL '2 days'
);

-- Order 5: IT Consulting Services
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'IT Consulting Services',
    80.00,
    1000.00,
    500.00,
    NULL,
    1580.00,
    526.67,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    CURRENT_TIMESTAMP - INTERVAL '1 day'
);

-- Order 6: E-Commerce Platform
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'E-Commerce Platform',
    350.00,
    12000.00,
    8000.00,
    45000.00,
    20350.00,
    6783.33,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '6 hours',
    CURRENT_TIMESTAMP - INTERVAL '6 hours'
);

-- Order 7: Database Migration
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'Database Migration',
    60.00,
    2000.00,
    1500.00,
    8000.00,
    3560.00,
    1186.67,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '2 hours',
    CURRENT_TIMESTAMP - INTERVAL '2 hours'
);

-- Order 8: Cloud Infrastructure Setup (Optimal profitability)
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'Cloud Infrastructure Setup',
    150.00,
    3000.00,
    2000.00,
    18000.00,
    5150.00,
    429.17,
    12.00,
    'Optimal',
    CURRENT_TIMESTAMP - INTERVAL '30 minutes',
    CURRENT_TIMESTAMP - INTERVAL '30 minutes'
);

-- Order 9: SEO Optimization (Low profitability)
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'SEO Optimization',
    40.00,
    200.00,
    100.00,
    1500.00,
    340.00,
    113.33,
    3.00,
    'Good',
    CURRENT_TIMESTAMP - INTERVAL '10 minutes',
    CURRENT_TIMESTAMP - INTERVAL '10 minutes'
);

-- Order 10: Security Audit
INSERT INTO orders (
    customer_id,
    name,
    hours_required,
    material_costs,
    external_services,
    price_estimate,
    result_lq1_price,
    result_lq2_price,
    result_lq_value,
    result_evaluation,
    created_at,
    updated_at
) VALUES (
    1,
    'Security Audit',
    100.00,
    500.00,
    3000.00,
    12000.00,
    3600.00,
    1200.00,
    3.00,
    'Good',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);
