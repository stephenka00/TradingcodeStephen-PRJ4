package com.TK.treading.service;


import com.TK.treading.model.TwoFactorOTP;
import com.TK.treading.model.User;
import org.springframework.boot.autoconfigure.security.SecurityProperties;


public interface TwoFactorOtpService {


    TwoFactorOTP createTwoFactorOtp(User user, String otp, String jwt);

    TwoFactorOTP findByUser(Long userId);

    TwoFactorOTP findById(String id);

    boolean verifyTwoFactorOtp(TwoFactorOTP twoFactorOTP,String otp);

    void deleteTwoFactorOtp(TwoFactorOTP twoFactorOTP);
}
