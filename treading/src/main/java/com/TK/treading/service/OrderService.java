package com.TK.treading.service;

import com.TK.treading.domain.OrderType;
import com.TK.treading.model.Coin;
import com.TK.treading.model.Order;
import com.TK.treading.model.OrderItem;
import com.TK.treading.model.User;

import java.util.List;

public interface OrderService {

    Order createOrder(User user, OrderItem orderItem, OrderType orderType);

    Order getOrderById(Long orderId) throws Exception;

    List<Order> getAllOrderOfUser(Long userId, OrderType orderType, String assetSymbol);

    Order processOrder(Coin coin,double quantity,OrderType orderType,User user) throws Exception;
}
