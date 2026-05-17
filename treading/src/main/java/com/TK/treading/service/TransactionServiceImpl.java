package com.TK.treading.service;

import com.TK.treading.domain.WalletTransactionType;
import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;

import com.TK.treading.repository.WalletTransactionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class TransactionServiceImpl implements TransactionService{
    @Autowired
    private WalletTransactionRepository walletTransactionRepository;
    @Override
    public WalletTransaction createTransaction(Wallet wallet,
                                               WalletTransactionType type,
                                               Long referenceId,
                                               String purpose,
                                               Long amount) {

        WalletTransaction tx = new WalletTransaction();

        tx.setWallet(wallet);
        tx.setType(type);
        tx.setTransferId(String.valueOf(referenceId));
        tx.setPurpose(purpose);
        tx.setAmount(amount);

        return walletTransactionRepository.save(tx);
    }

    @Override
    public List<WalletTransaction> getTransactionByWallet(Wallet wallet) {
        return walletTransactionRepository.findByWallet(wallet);
    }


}
