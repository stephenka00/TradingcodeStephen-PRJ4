package com.TK.treading.request;


import lombok.Data;

@Data
public class ResetPasswordRequest {
    private String otp;
    private String password;
}
