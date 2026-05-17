package com.TK.treading.service;

import com.TK.treading.model.PaymentDetails;
import com.TK.treading.model.User;

public interface PaymentDetailsService {
    public PaymentDetails addPaymentDetails(String accountNumber,
                                            String accountHolderName,
                                            String ifsc,
                                            String bankName,
                                            User user);
    public PaymentDetails getUserPaymentDetails(User user);
}
