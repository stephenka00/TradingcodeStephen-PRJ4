package com.TK.treading.service;

import com.TK.treading.domain.PaymentMethod;
import com.TK.treading.model.PaymentOrder;
import com.TK.treading.model.User;
import com.TK.treading.response.PaymentResponse;
import com.razorpay.RazorpayException;
import com.stripe.exception.StripeException;

import java.math.BigDecimal;

public interface PaymentService {
    PaymentOrder createOrder(User user, Long amount,
                             PaymentMethod paymentMethod);
    PaymentOrder getPaymentOrderById(Long id) throws Exception;

    Boolean ProceedPaymentOrder(PaymentOrder paymentOrder,String paymentId) throws RazorpayException;

    PaymentResponse createRazorpayPayment(User user,Long amount,Long orderId) throws RazorpayException;
    PaymentResponse createStripePayment(User user, Long amount,Long orderId) throws StripeException;
    Boolean proceedStripePayment(String sessionId)
            throws Exception;

    BigDecimal getStripeAmount(String sessionId)
            throws Exception;
}
