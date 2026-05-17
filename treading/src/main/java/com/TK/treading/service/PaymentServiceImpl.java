package com.TK.treading.service;

import com.TK.treading.domain.PaymentMethod;
import com.TK.treading.domain.PaymentOrderStatus;
import com.TK.treading.model.PaymentOrder;
import com.TK.treading.model.User;
import com.TK.treading.repository.PaymentOrderRepository;

import com.TK.treading.response.PaymentResponse;
import com.razorpay.Payment;
import com.razorpay.PaymentLink;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;


@Service
public class PaymentServiceImpl implements PaymentService{

    @Autowired
    private PaymentOrderRepository paymentOrderRepository;

    @Value("${stripe.api.key}")
    private String stripeSecretKey;
    @Value("${razorpay.api.key}")
    private String apiKey;
    @Value("${razorpay.api.secret}")
    private String apiSecretKey;

    @Override
    public PaymentOrder createOrder(User user, Long amount, PaymentMethod paymentMethod) {
        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setAmount(amount);
        paymentOrder.setUser(user);
        paymentOrder.setPaymentMethod(paymentMethod);
        paymentOrder.setStatus(PaymentOrderStatus.PENDING);

        return paymentOrderRepository.save(paymentOrder);
    }

    @Override
    public PaymentOrder getPaymentOrderById(Long id) throws Exception {
        return paymentOrderRepository.findById(id).orElseThrow(
                () -> new Exception("payment order not found")
        );
    }

    @Override
    public Boolean ProceedPaymentOrder(PaymentOrder paymentOrder, String paymentId) throws RazorpayException {
        if(paymentOrder.getStatus()==null){
            paymentOrder.setStatus(PaymentOrderStatus.PENDING);
        }
        if(paymentOrder.getStatus().equals(PaymentOrderStatus.PENDING)){
            if(paymentOrder.getPaymentMethod().equals(PaymentMethod.RAZORPAY)){
                RazorpayClient razorpay = new RazorpayClient(apiKey,apiSecretKey);
                Payment payment =razorpay.payments.fetch(paymentId);

                Integer amount = payment.get("amount");
                String status = payment.get("status");

                if(status.equals("captured")){
                    paymentOrder.setStatus(PaymentOrderStatus.SUCCESS);
                    return true;
                }
                paymentOrder.setStatus(PaymentOrderStatus.FAILED);
                paymentOrderRepository.save(paymentOrder);
                return false;
            }
            paymentOrder.setStatus(PaymentOrderStatus.SUCCESS);
            paymentOrderRepository.save(paymentOrder);
            return true;
        }

        return null;
    }

    @Override
    public PaymentResponse createRazorpayPayment(User user, Long amount,Long orderId) throws RazorpayException {
        Long Amount = amount*100;

        try{
            //Instantiate a razorpay client with your key ID and secret
            RazorpayClient razorpay = new RazorpayClient(apiKey,apiSecretKey);

            //Create a json object with the payment link request parameters
            JSONObject paymentLinkRequest = new JSONObject();
                paymentLinkRequest.put("amount",Amount);
                paymentLinkRequest.put("currency","INR");


            //Create a JSON object with the customer details

            JSONObject customer = new JSONObject();
            customer.put("name",user.getFullName());
            customer.put("email",user.getEmail());
            paymentLinkRequest.put("customer",customer);
            //CREATE a JSON object with the notification settings

            JSONObject notify = new JSONObject();
            notify.put("email",true);
            paymentLinkRequest.put("notify",notify);

            //SET THE REMINDER SETTINGS

            paymentLinkRequest.put("reminder_enable",true);

            //SET THE CALLBACK URL and method
            paymentLinkRequest.put("callback_url","http://localhost:5173/wallet?order_id="+orderId);
            paymentLinkRequest.put("callback_method","get");

            //CREATE the payment link using the paymentLink.create() method

            PaymentLink payment =razorpay.paymentLink.create(paymentLinkRequest);

            String paymentLinkId = payment.get("id");
            String paymentLinkURL = payment.get("short_url");

            PaymentResponse res = new PaymentResponse();
            res.setPayment_url(paymentLinkURL);

            return res;

        } catch (RazorpayException e) {
            System.out.println("Error creating payment link:" + e.getMessage());
            throw new RazorpayException(e.getMessage());
        }


    }

    @Override
    public PaymentResponse createStripePayment(User user, Long amount,Long orderId) throws StripeException {

        Stripe.apiKey = stripeSecretKey;

        SessionCreateParams params =
                SessionCreateParams.builder()

                        .addPaymentMethodType(
                                SessionCreateParams.PaymentMethodType.CARD
                        )

                        .setMode(
                                SessionCreateParams.Mode.PAYMENT
                        )

                        .setSuccessUrl(
                                "http://localhost:5173/wallet?session_id={CHECKOUT_SESSION_ID}"
                        )

                        .setCancelUrl(
                                "http://localhost:5173/payment/cancel"
                        )

                        .addLineItem(
                                SessionCreateParams.LineItem.builder()

                                        .setQuantity(1L)

                                        .setPriceData(
                                                SessionCreateParams
                                                        .LineItem
                                                        .PriceData
                                                        .builder()

                                                        .setCurrency("usd")

                                                        .setUnitAmount(amount * 100)

                                                        .setProductData(
                                                                SessionCreateParams
                                                                        .LineItem
                                                                        .PriceData
                                                                        .ProductData
                                                                        .builder()

                                                                        .setName("Top up wallet")

                                                                        .build()
                                                        )

                                                        .build()
                                        )

                                        .build()
                        )

                        .build();

        Session session = Session.create(params);

        PaymentResponse res = new PaymentResponse();

        res.setPayment_url(session.getUrl());

        return res;
    }

    @Override
    public Boolean proceedStripePayment(String sessionId) throws Exception {
        Session session =
                Session.retrieve(sessionId);

        return session.getPaymentStatus()
                .equals("paid");
    }

    @Override
    public BigDecimal getStripeAmount(String sessionId) throws Exception {
        Stripe.apiKey = stripeSecretKey;

        Session session =
                Session.retrieve(sessionId);

        return BigDecimal.valueOf(
                session.getAmountTotal()
        ).divide(BigDecimal.valueOf(100));
    }

}
