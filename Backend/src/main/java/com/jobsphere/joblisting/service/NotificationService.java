package com.jobsphere.joblisting.service;

import java.util.concurrent.CompletableFuture;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Sends email notifications in the background.
 * If SMTP is not configured (no SPRING_MAIL_HOST), emails are only written to the log.
 */
@Service
public class NotificationService {

	private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

	private final ObjectProvider<JavaMailSender> mailSender;

	@Value("${app.mail.from}")
	private String from;

	@Value("${app.frontend-url}")
	private String frontendUrl;

	public NotificationService(ObjectProvider<JavaMailSender> mailSender) {
		this.mailSender = mailSender;
	}

	public String link(String path) {
		return frontendUrl.replaceAll("/+$", "") + path;
	}

	public void send(String to, String subject, String body) {
		if (to == null || to.isBlank()) {
			return;
		}
		JavaMailSender sender = mailSender.getIfAvailable();
		if (sender == null) {
			log.info("[email not sent - SMTP not configured] to={} subject=\"{}\"", to, subject);
			return;
		}
		CompletableFuture.runAsync(() -> {
			try {
				SimpleMailMessage message = new SimpleMailMessage();
				message.setFrom(from);
				message.setTo(to);
				message.setSubject(subject);
				message.setText(body + "\n\n- JobSphere");
				sender.send(message);
				log.info("Email sent to {}: {}", to, subject);
			} catch (Exception e) {
				log.warn("Email to {} failed: {}", to, e.getMessage());
			}
		});
	}
}
