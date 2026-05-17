package com.TK.treading.service;

import com.TK.treading.model.Coin;
import com.TK.treading.model.User;
import com.TK.treading.model.WatchList;


public interface WatchListService {

    WatchList findUserWatchList(Long userId) throws Exception;

    WatchList createWatchList(User user);

    WatchList findById(Long id) throws Exception;

    Coin addItemToWatchList(Coin coin,User user) throws Exception;
}
