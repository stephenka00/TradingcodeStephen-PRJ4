package com.TK.treading.service;

import com.TK.treading.domain.WalletTransactionType;
import com.TK.treading.domain.WithDrawStatus;
import com.TK.treading.model.User;
import com.TK.treading.model.Wallet;
import com.TK.treading.model.WalletTransaction;
import com.TK.treading.model.WithDraw;
import com.TK.treading.repository.WalletTransactionRepository;
import com.TK.treading.repository.WithDrawRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class WithDrawServiceImpl implements WithDrawService{

    @Autowired
    private WithDrawRepository withDrawRepository;
    @Autowired
    private WalletService walletService;
    @Autowired
    private TransactionService transactionService;

    @Autowired
    private WalletTransactionRepository transactionRepository;
    @Override
    @Transactional
    public WithDraw requestWithDraw(Long amount, User user) {

        WithDraw  withDraw = new WithDraw();
        withDraw.setUser(user);
        withDraw.setAmount(amount);
        withDraw.setStatus(WithDrawStatus.SUCCESS);
        try {
            Wallet userWallet = walletService.getUserWallet(user);
            walletService.addBalance(userWallet, BigDecimal.valueOf(-amount));

            WalletTransaction walletTransaction = transactionService.createTransaction(
                    userWallet,
                    WalletTransactionType.WITHDRAWAL,null,
                    "bank account withdrawal",
                    withDraw.getAmount());
            return withDrawRepository.save(withDraw);

        } catch (Exception e) {
            throw new RuntimeException("WITHDRAWAL FALURE: " + e.getMessage());
        }
    }


    @Override
    public WithDraw proceedWithDraw(Long withDrawId, boolean accept) throws Exception {
        Optional<WithDraw> withDraw = withDrawRepository.findById(withDrawId);
        if(withDraw.isEmpty()){
            throw new Exception("withdraw not found");
        }
        WithDraw withdraw1 = withDraw.get();
        withdraw1.setDate(LocalDateTime.now());

        if(accept){
            withdraw1.setStatus(WithDrawStatus.SUCCESS);
        }else{
            withdraw1.setStatus(WithDrawStatus.PENDING);
        }

        return withDrawRepository.save(withdraw1);
    }

    @Override
    public List<WithDraw> getUserWithDrawHistory(User user) {
        return withDrawRepository.findByUserId(user.getId());
    }

    @Override
    public List<WithDraw> getAllWithDrawRequest() {
        return withDrawRepository.findAll();
    }
}
