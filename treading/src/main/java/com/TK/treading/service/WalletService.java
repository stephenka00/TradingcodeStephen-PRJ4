package com.TK.treading.service;

import com.TK.treading.model.Order;
import com.TK.treading.model.User;
import com.TK.treading.model.Wallet;

import java.math.BigDecimal;

public interface WalletService {

    Wallet getUserWallet (User user);
    Wallet addBalance (Wallet wallet,BigDecimal money);
    Wallet findWalletById(Long id) throws Exception;
    Wallet walletToWalletTransfer(User sender, Wallet receiverWallet, BigDecimal amount) throws Exception;
    Wallet payOrderPayment(Order order, User user) throws Exception;
}
