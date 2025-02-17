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
}