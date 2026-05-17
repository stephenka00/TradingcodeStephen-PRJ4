package com.TK.treading.controller;


import com.TK.treading.domain.PaymentMethod;
import com.TK.treading.model.PaymentOrder;
import com.TK.treading.model.User;
import com.TK.treading.response.PaymentResponse;
import com.TK.treading.service.PaymentService;
import com.TK.treading.service.UserService;
import com.razorpay.RazorpayException;
import com.stripe.exception.StripeException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class PaymentController {
    @Autowired
    private UserService userService;

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/api/payment/{paymentMethod}/amount/{amount}")
    public ResponseEntity<PaymentResponse> paymentHandler(
            @PathVariable PaymentMethod paymentMethod,
            @PathVariable Long amount,
            @RequestHeader("Authorization")String jwt)
            throws Exception,RazorpayException, StripeException {
        User user =userService.findUserProfileByJwt(jwt);
        PaymentResponse paymentResponse;

        PaymentOrder order = paymentService.createOrder(user,amount,paymentMethod);

        if(paymentMethod.equals(PaymentMethod.RAZORPAY)){
            paymentResponse = paymentService.createRazorpayPayment(user,amount, order.getId());
        }else{
            paymentResponse = paymentService.createStripePayment(user,amount,order.getId());
        }
        return new  ResponseEntity<>(paymentResponse, HttpStatus.CREATED);
    }

}
