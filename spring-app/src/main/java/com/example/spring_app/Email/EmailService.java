package com.example.spring_app.Email;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Service
public class EmailService {

    private final JavaMailSender mailSender;
    
    // Cache to prevent duplicate emails
    private final Map<String, LocalDateTime> emailSentTracker = new ConcurrentHashMap<>();
    private static final long DUPLICATE_PREVENTION_SECONDS = 60; // Prevent duplicates within 60 seconds

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String toEmail, String clientName, String token) throws MessagingException {
        String subject = "Verify Your Email";
        String verificationLink = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io/verify-email?token=" + token;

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
        // Create a unique key for this specific email
        String emailKey = "approval:" + email + ":" + token;
        
        // Check if we've sent this email recently to prevent duplicates
        if (isDuplicateEmail(emailKey)) {
            System.out.println("Prevented duplicate approval email to: " + email);
            return; // Skip sending if it's a duplicate
        }
        
        String subject = "Welcome to Our Partnership - Set Up Your Password";
        String passwordSetupLink = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io/password-setup?token=" + token;

        String body = "<h2>Thank you " + username + " for your request.</h2>"
            + "<p>We have reviewed your submission and are pleased to confirm that we can proceed with your GAP Analysis. A member of our team will be in touch shortly to discuss the next steps.</p>"
            + "<p>Please set up your password to complete your registration:</p>"
            + "<p><a href='" + passwordSetupLink + "'>Set Up Your Password</a></p>"
            + "<p>This link will expire in 24 hours.</p>";

        // Record this email before sending
        trackEmailSent(emailKey);
        
        // Send the email
        sendHtmlEmail(email, subject, body);
        System.out.println("Approval email sent to: " + email);
    }

    public void sendRejectionEmail(String to, String clientName, String companyName) throws MessagingException {
        // Create a unique key for this specific email
        String emailKey = "rejection:" + to + ":" + companyName;
        
        // Check for duplicates
        if (isDuplicateEmail(emailKey)) {
            System.out.println("Prevented duplicate rejection email to: " + to);
            return;
        }
        
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(to);
        helper.setSubject("Application Rejection Notification");

        String emailContent = String.format(
                "<h1>Application Status</h1>" +
                        "<p>Dear %s,</p>" +
                        "<p>We regret to inform you that your application for partnering with <strong>%s</strong> has been rejected.</p>"
                        +
                        "<p>If you have any questions or require further information, feel free to contact us.</p>" +
                        "<p>Best Regards,</p>" +
                        "<p>The Team</p>",
                clientName, companyName);

        helper.setText(emailContent, true);
        
        // Track this email
        trackEmailSent(emailKey);
        
        mailSender.send(message);
    }

    public void sendResetPasswordEmail(String toEmail, String resetToken) throws MessagingException {
        // Create a unique key for this specific email
        String emailKey = "reset:" + toEmail + ":" + resetToken;
        
        // Check for duplicates
        if (isDuplicateEmail(emailKey)) {
            System.out.println("Prevented duplicate password reset email to: " + toEmail);
            return;
        }
        
        String subject = "Reset Your Password";
        String resetLink = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io/reset-password?token=" + resetToken;

        String content = "<p>Dear User,</p>"
                + "<p>You have requested to reset your password. Click the link below to set a new password:</p>"
                + "<p><a href=\"" + resetLink + "\">Reset Password</a></p>"
                + "<p>If you did not request this, please ignore this email.</p>";

        System.out.println("Sending reset email to: " + toEmail);
        System.out.println("Reset link: " + resetLink);
        
        // Track this email
        trackEmailSent(emailKey);

        sendHtmlEmail(toEmail, subject, content);
    }

    public void sendSubmissionNotificationEmail(String toEmail, String clientName, String companyName)
            throws MessagingException {
        // Create a unique key for this specific email
        String emailKey = "submission:" + toEmail + ":" + companyName;
        
        // Check for duplicates
        if (isDuplicateEmail(emailKey)) {
            System.out.println("Prevented duplicate submission notification email to: " + toEmail);
            return;
        }
        
        String subject = "Gap Analysis Report Update";
        String link = "https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io/Login";

        String content = "<p>Dear " + clientName + ",</p>"
                + "<p>We're pleased to inform you that a new Gap Analysis report for <strong>" + companyName
                + "</strong> has been completed and submitted.</p>"
                + "<p>You can <a href=https://hs-gap-analysis-tool.thankfulplant-db2de2c2.ukwest.azurecontainerapps.io/Login>log in to your account</a> to view the analysis results.</p>"
                + "<p>Thank you for your partnership.</p>"
                + "<p>Best regards,<br/>The Gap Analysis Team</p>";
        
        // Track this email
        trackEmailSent(emailKey);

        sendHtmlEmail(toEmail, subject, content);
    }
    
    // Helper methods for preventing duplicate emails
    
    private boolean isDuplicateEmail(String emailKey) {
        LocalDateTime lastSent = emailSentTracker.get(emailKey);
        if (lastSent == null) {
            return false;
        }
        
        // Check if the email was sent recently (within DUPLICATE_PREVENTION_SECONDS)
        long secondsSinceLastEmail = ChronoUnit.SECONDS.between(lastSent, LocalDateTime.now());
        return secondsSinceLastEmail < DUPLICATE_PREVENTION_SECONDS;
    }
    
    private void trackEmailSent(String emailKey) {
        emailSentTracker.put(emailKey, LocalDateTime.now());
    }
}