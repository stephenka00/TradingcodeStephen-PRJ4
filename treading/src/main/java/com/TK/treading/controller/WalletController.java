package com.TK.treading.controller;

import com.TK.treading.domain.WalletTransactionType;
import com.TK.treading.model.*;
import com.TK.treading.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping
public class WalletController {

    @Autowired
    private WalletService walletService;

    @Autowired
    private UserService userService;

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentService paymentService;
    @Autowired
    private TransactionService transactionService;

    @GetMapping("/api/wallet")
    public ResponseEntity<Wallet> getUserWallet(@RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserProfileByJwt(jwt);

        Wallet wallet = walletService.getUserWallet(user);

        return new ResponseEntity<>(wallet, HttpStatus.ACCEPTED);
    }


    @PutMapping("/api/wallet/{walletId}/transfer")
    public ResponseEntity<Wallet> walletToWalletTransfer(
            @RequestHeader("Authorization") String jwt,
            @PathVariable Long walletId,
            @RequestBody WalletTransaction walletTransaction
    ) throws Exception{
        User senderUser = userService.findUserProfileByJwt(jwt);
        Wallet receiverWallet = walletService.findWalletById(walletId);
        Wallet wallet = walletService.walletToWalletTransfer(
                senderUser,receiverWallet,
                BigDecimal.valueOf(walletTransaction.getAmount()));

        transactionService.createTransaction(wallet,
                WalletTransactionType.WALLET_TRANSFER,
                receiverWallet.getId(),
                walletTransaction.getPurpose(),
                walletTransaction.getAmount());
        return new ResponseEntity<>(wallet, HttpStatus.ACCEPTED);
    }

    @PutMapping("/api/wallet/order/{orderId}/pay")
    public ResponseEntity<Wallet> payOrderPayment(
            @RequestHeader("Authorization") String jwt,
            @PathVariable Long orderId

    ) throws Exception{
        User senderUser = userService.findUserProfileByJwt(jwt);
        Order order = orderService.getOrderById(orderId);
        Wallet wallet = walletService.payOrderPayment(order,senderUser);
        return new ResponseEntity<>(wallet, HttpStatus.ACCEPTED);
    }
    @PutMapping("/api/wallet/deposit")
    public ResponseEntity<Wallet> addBalanceToWallet(
            @RequestHeader("Authorization") String jwt,
            @RequestParam(name="order_id") Long orderId,
            @RequestParam(name="payment_id")String paymentId

    ) throws Exception{
        User senderUser = userService.findUserProfileByJwt(jwt);
        Wallet wallet = walletService.getUserWallet(senderUser);
        PaymentOrder order= paymentService.getPaymentOrderById(orderId);
        Boolean status = paymentService.ProceedPaymentOrder(order,paymentId);

        if(wallet.getBalance()==null){
            wallet.setBalance(BigDecimal.valueOf(0));
        }
        if(status){
            wallet = walletService.addBalance(wallet, BigDecimal.valueOf(order.getAmount()));
        }
        return new ResponseEntity<>(wallet, HttpStatus.ACCEPTED);
    }
    @PutMapping("/api/wallet/stripe/deposit")
    public ResponseEntity<Wallet> addBalanceToWalletStripe(
            @RequestHeader("Authorization") String jwt,
            @RequestParam(name = "session_id") String sessionId
    ) throws Exception {

        User user =
                userService.findUserProfileByJwt(jwt);

        Wallet wallet =
                walletService.getUserWallet(user);

        Boolean status =
                paymentService.proceedStripePayment(
                        sessionId
                );

        if(wallet.getBalance() == null){
            wallet.setBalance(BigDecimal.ZERO);
        }

        if(status){

            BigDecimal amount =
                    paymentService.getStripeAmount(sessionId);

            wallet = walletService.addBalance(
                    wallet,
                    amount
                    );
        }

        return new ResponseEntity<>(
                wallet,
                HttpStatus.ACCEPTED
        );
    }
}
