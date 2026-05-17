package com.TK.treading.model;

import com.TK.treading.domain.PaymentMethod;
import com.TK.treading.domain.PaymentOrderStatus;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class PaymentOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private Long amount;
    private PaymentOrderStatus status;

    private PaymentMethod paymentMethod;
    @ManyToOne
    private User user;
}
