package com.TK.treading.service;

import com.TK.treading.domain.WalletTransactionType;
import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;

import java.util.List;


public interface TransactionService {
     WalletTransaction createTransaction(
            Wallet wallet,
            WalletTransactionType type,
            Long referenceId,
            String purpose,
            Long amount
    );


    List<WalletTransaction> getTransactionByWallet(Wallet wallet);
}
