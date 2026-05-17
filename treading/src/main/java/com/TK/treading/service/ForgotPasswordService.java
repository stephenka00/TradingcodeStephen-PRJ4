package com.TK.treading.service;

import com.TK.treading.domain.VerificationType;
import com.TK.treading.model.ForgotPasswordToken;
import com.TK.treading.model.User;

public interface ForgotPasswordService {

    ForgotPasswordToken createToken(User user,
                                    String id, String otp,
                                    VerificationType verificationType,
                                    String sendTo);


    ForgotPasswordToken findById(String id);

    ForgotPasswordToken findByUser(Long userId);

    void deleteToken(ForgotPasswordToken token);
}
