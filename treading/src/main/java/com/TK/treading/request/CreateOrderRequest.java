package com.TK.treading.request;

import com.TK.treading.domain.OrderType;
import lombok.Data;


@Data
public class CreateOrderRequest {

    private String coinId;
    private double quantity;
    private OrderType orderType;
}
