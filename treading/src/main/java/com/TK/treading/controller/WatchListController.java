package com.TK.treading.controller;

import com.TK.treading.model.Coin;
import com.TK.treading.model.User;
import com.TK.treading.model.WatchList;
import com.TK.treading.service.CoinService;
import com.TK.treading.service.UserService;
import com.TK.treading.service.WatchListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/watchlist")
public class WatchListController {

    @Autowired
    private WatchListService watchListService;
    @Autowired
    private UserService userService;

    @Autowired
    private CoinService coinService;

    @GetMapping("/user")
    public ResponseEntity<WatchList> getUserWatchList(
            @RequestHeader("Authorization") String jwt) throws Exception{

        User user = userService.findUserProfileByJwt(jwt);

        WatchList watchList = watchListService.findUserWatchList(user.getId());
        return ResponseEntity.ok(watchList);
    }



    @GetMapping("/{watchListId}")
    public ResponseEntity<WatchList> getWatchListById(
            @PathVariable Long watchListId) throws Exception{
        WatchList watchList = watchListService.findById(watchListId);
        return ResponseEntity.ok(watchList);

    }

    @PatchMapping("/add/coin/{coinId}")
    public ResponseEntity<Coin> addCoinToWatchList(
            @RequestHeader("Authorization")String jwt,
            @PathVariable String coinId
    )throws Exception{
        User user = userService.findUserProfileByJwt(jwt);

        Coin coin = coinService.findById(coinId);
        Coin addedCoin = watchListService.addItemToWatchList(coin,user);
        return ResponseEntity.ok(addedCoin);
    }


}
