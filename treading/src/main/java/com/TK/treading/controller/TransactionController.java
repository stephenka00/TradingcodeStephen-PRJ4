package com.TK.treading.controller;

import com.TK.treading.model.User;
import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;
import com.TK.treading.service.TransactionService;
import com.TK.treading.service.UserService;
import com.TK.treading.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TransactionController {
    @Autowired
    private WalletService walletService;
    @Autowired
    private UserService  userService;
    @Autowired
    private TransactionService transactionService;

    @GetMapping("/api/transaction")
    public ResponseEntity<List<WalletTransaction>> getUserWallet(
            @RequestHeader("Authorization") String jwt
    )throws Exception{
        User user = userService.findUserProfileByJwt(jwt);
        Wallet wallet = walletService.getUserWallet(user);
        List<WalletTransaction> transactionList = transactionService.getTransactionByWallet(wallet);

        return new ResponseEntity<>(transactionList, HttpStatus.ACCEPTED);
    }
}
