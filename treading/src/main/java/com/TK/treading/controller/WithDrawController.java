package com.TK.treading.controller;


import com.TK.treading.domain.WalletTransactionType;
import com.TK.treading.model.User;
import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;
import com.TK.treading.model.WithDraw;
import com.TK.treading.service.TransactionService;
import com.TK.treading.service.UserService;
import com.TK.treading.service.WalletService;
import com.TK.treading.service.WithDrawService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping()
public class WithDrawController {

    @Autowired
    private WithDrawService  withDrawService;

    @Autowired
    private WalletService walletService;

    @Autowired
    private UserService userService;


//    @Autowired
//    private WalletTransactionService walletTransactionService;

    @PostMapping("/api/withdrawal/{amount}")
    public ResponseEntity<?> withdrawalRequest(
            @PathVariable Long amount,
            @RequestHeader("Authorization")String jwt)throws Exception{

        User user = userService.findUserProfileByJwt(jwt);

        WithDraw withDraw = withDrawService.requestWithDraw(amount,user);

        return new ResponseEntity<>(withDraw,HttpStatus.OK);
    }

    @PostMapping("/api/admin/withdraw/{id}/proceed/{accept}")
        public ResponseEntity<?> proceedWithDraw(
            @PathVariable Long id,
            @PathVariable boolean accept,
            @RequestHeader("Authorization") String jwt)throws Exception{
        User user =  userService.findUserProfileByJwt(jwt);
        WithDraw withDraw = withDrawService.proceedWithDraw(id,accept);

        Wallet userWallet = walletService.getUserWallet(user);

        if(!accept){
            walletService.addBalance(userWallet, BigDecimal.valueOf(withDraw.getAmount()));
        }

        return new ResponseEntity<>(withDraw, HttpStatus.OK);
    }

    @GetMapping("/api/withdraw")
    public ResponseEntity<List<WithDraw>> getWithDrawHistory(
            @RequestHeader("Authorization") String jwt )throws Exception{
        User user = userService.findUserProfileByJwt(jwt);
        List<WithDraw> withDraws = withDrawService.getUserWithDrawHistory(user);

        return new ResponseEntity<>(withDraws,HttpStatus.OK);
    }


    @GetMapping("/api/admin/withdraw")
    public ResponseEntity<List<WithDraw>> getAllWithDrawRequest(
            @RequestHeader("Authorization")String jwt )throws Exception{
        User user = userService.findUserProfileByJwt(jwt);

        List<WithDraw> withDraws = withDrawService.getAllWithDrawRequest();

        return new ResponseEntity<>(withDraws,HttpStatus.OK);


    }




}
