package com.TK.treading.service;

import com.TK.treading.model.Asset;
import com.TK.treading.model.Coin;
import com.TK.treading.model.User;

import java.util.List;

public interface AssetService {

    Asset createAsset(User user, Coin coin, double quantity);


    Asset getAssetById(Long assetId) throws Exception;

    Asset getAsstByUserAndId(Long userId, Long assetId);

    List<Asset> getUsersAssets(Long userId);

    Asset updateAsset(Long assetId,double quantity) throws Exception;

    Asset findAssetByUserIdAndCoinId(Long userId, String coinId);

    void deleteAsset(Long assetId);
}
