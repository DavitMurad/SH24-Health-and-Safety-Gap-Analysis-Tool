package com.example.spring_app.Email;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String toEmail, String clientName, String token) throws MessagingException {
        String subject = "Verify Your Email";
        String verificationLink = "http://localhost:3000/verify-email?token=" + token;

        String content = "<p>Dear " + clientName + ",</p>"
                + "<p>Thank you for applying. Please verify your email by clicking the link below:</p>"
                + "<p><a href=\"" + verificationLink + "\">Verify Email</a></p>"
                + "<p>If you did not apply, you can ignore this email.</p>";

        sendHtmlEmail(toEmail, subject, content);
    }

    public void sendHtmlEmail(String toEmail, String subject, String htmlContent) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(toEmail);
        helper.setSubject(subject);
        helper.setText(htmlContent, true);
        helper.setFrom("teamprojectsh24@gmail.com");

        mailSender.send(message);
    }

    public void sendApprovalEmail(String email, String username, String token) throws MessagingException {
        String subject = "Welcome to Our Partnership - Set Up Your Password";
        String passwordSetupLink = "http://localhost:3000/password-setup?token=" + token;

        String body = "<h2>Congratulations " + username + "!</h2>"
                + "<p>Your partnership application has been approved. Please set up your password to complete your registration:</p>"
                + "<p><a href='" + passwordSetupLink + "'>Set Up Your Password</a></p>"
                + "<p>This link will expire in 24 hours.</p>";

        sendHtmlEmail(email, subject, body);
    }
}