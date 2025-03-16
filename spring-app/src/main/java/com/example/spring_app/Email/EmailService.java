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
        String verificationLink = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/verify-email?token=" + token;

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
        String passwordSetupLink = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/password-setup?token=" + token;

        String body = "<h2>Congratulations " + username + "!</h2>"
                + "<p>Your partnership application has been approved. Please set up your password to complete your registration:</p>"
                + "<p><a href='" + passwordSetupLink + "'>Set Up Your Password</a></p>"
                + "<p>This link will expire in 24 hours.</p>";

        sendHtmlEmail(email, subject, body);
    }
    public void sendRejectionEmail(String to, String clientName, String companyName) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(to);
        helper.setSubject("Application Rejection Notification");

        String emailContent = String.format(
                "<h1>Application Status</h1>" +
                        "<p>Dear %s,</p>" +
                        "<p>We regret to inform you that your application for partnering with <strong>%s</strong> has been rejected.</p>" +
                        "<p>If you have any questions or require further information, feel free to contact us.</p>" +
                        "<p>Best Regards,</p>" +
                        "<p>The Team</p>",
                clientName, companyName
        );

        helper.setText(emailContent, true);

        mailSender.send(message);
    }

    public void sendResetPasswordEmail(String toEmail, String resetToken) throws MessagingException {
        String subject = "Reset Your Password";
        String resetLink = "https://hs-gap.delightfulisland-c1f2c64b.ukwest.azurecontainerapps.io/reset-password?token=" + resetToken;

        String content = "<p>Dear User,</p>"
                + "<p>You have requested to reset your password. Click the link below to set a new password:</p>"
                + "<p><a href=\"" + resetLink + "\">Reset Password</a></p>"
                + "<p>If you did not request this, please ignore this email.</p>";

        System.out.println("Sending reset email to: " + toEmail);
        System.out.println("Reset link: " + resetLink);

        sendHtmlEmail(toEmail, subject, content);
    }
    
    
}