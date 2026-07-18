package com.digitalwallet.repository;

import com.digitalwallet.entity.LinkedCard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LinkedCardRepository extends JpaRepository<LinkedCard, String> {
    List<LinkedCard> findByWalletId(String walletId);
    Optional<LinkedCard> findByWalletIdAndIsPrimaryTrue(String walletId);
}
