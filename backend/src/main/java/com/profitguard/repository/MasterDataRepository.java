package com.profitguard.repository;

import com.profitguard.entity.MasterData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MasterDataRepository extends JpaRepository<MasterData, Long> {

    @Query("SELECT m FROM MasterData m ORDER BY m.updatedAt DESC LIMIT 1")
    Optional<MasterData> findLatest();

    @Query("SELECT m FROM MasterData m WHERE m.customerId = :customerId ORDER BY m.updatedAt DESC LIMIT 1")
    Optional<MasterData> findLatestByCustomerId(@Param("customerId") Long customerId);
}
