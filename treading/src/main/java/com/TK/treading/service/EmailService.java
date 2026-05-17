package com.TK.treading.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // 1. Khai báo là final để đảm bảo nó phải được khởi tạo
    private final JavaMailSender javaMailSender;

    // 2. Sử dụng Constructor để Spring tiêm bean JavaMailSender vào
    @Autowired
    public EmailService(JavaMailSender javaMailSender) {
        this.javaMailSender = javaMailSender;
    }

    public void sendVerificationOtpEmail(String email, String otp) throws MessagingException {
        // Bây giờ javaMailSender sẽ không còn bị null nữa
        MimeMessage mimeMessage = javaMailSender.createMimeMessage();

        // Lưu ý: "utf-8" thay vì "utf" để tránh lỗi encoding tiềm ẩn
        MimeMessageHelper mimeMessageHelper = new MimeMessageHelper(mimeMessage, "utf-8");

        String subject = "Verify OTP";
        String text = "Your verification code is " + otp;

        mimeMessageHelper.setSubject(subject);
        mimeMessageHelper.setText(text);
        mimeMessageHelper.setTo(email);

        try {
            javaMailSender.send(mimeMessage);
        } catch (MailException e) {
            throw new MailSendException("Failed to send email: " + e.getMessage());
        }
    }
}