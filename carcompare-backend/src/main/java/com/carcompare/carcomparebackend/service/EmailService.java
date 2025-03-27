package com.carcompare.carcomparebackend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.MimeMessageHelper;


@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendPasswordResetEmail(String to, String token) {
        String resetUrl = "http://localhost:3000/reset-password?token=" + token;

        String html = """
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
          <title>Reset Your Password</title>
        </head>
        <body style="font-family: Arial, sans-serif; background-color: #f6f6f6; padding: 20px;">
          <div style="max-width: 600px; margin: auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            <h2 style="color: #333;">Hello,</h2>
            <p style="font-size: 16px; color: #555;">
              We received a request to reset your password. Click the button below to choose a new one:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="%s" target="_blank" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-size: 16px;">
                Reset Password
              </a>
            </div>
            <p style="font-size: 14px; color: #999;">
              If you didn't request this, you can safely ignore this email.
            </p>
            <p style="font-size: 14px; color: #999;">
              This link will expire in 15 minutes.
            </p>
            <hr style="margin: 40px 0; border: none; border-top: 1px solid #eee;" />
            <p style="text-align: center; font-size: 12px; color: #ccc;">
              © 2025 CarCompare. All rights reserved.
            </p>
          </div>
        </body>
        </html>
        """.formatted(resetUrl);

        MimeMessage message = mailSender.createMimeMessage();
        try {
            MimeMessageHelper helper = new MimeMessageHelper(message, true);
            helper.setTo(to);
            helper.setSubject("Reset Your Password - CarCompare");
            helper.setText(html, true); // true = HTML
            helper.setFrom("your_email@gmail.com");

            mailSender.send(message);
        } catch (MessagingException e) {
            e.printStackTrace();
        }
    }
}
