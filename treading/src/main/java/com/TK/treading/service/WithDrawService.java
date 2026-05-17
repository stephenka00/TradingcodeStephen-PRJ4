package com.TK.treading.service;

import com.TK.treading.model.User;
import com.TK.treading.model.WithDraw;

import java.util.List;

public interface WithDrawService {
    WithDraw requestWithDraw(Long amount, User user);

    WithDraw proceedWithDraw(Long withDrawId,boolean accept) throws Exception;

    List<WithDraw> getUserWithDrawHistory(User user);
    List<WithDraw> getAllWithDrawRequest();
}
