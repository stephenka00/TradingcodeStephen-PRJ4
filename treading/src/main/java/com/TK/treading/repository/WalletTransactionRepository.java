package com.TK.treading.repository;

import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WalletTransactionRepository extends JpaRepository<WalletTransaction,Long> {
    List<WalletTransaction> findByWallet(Wallet wallet);

}
