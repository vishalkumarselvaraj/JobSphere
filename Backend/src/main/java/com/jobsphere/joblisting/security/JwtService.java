package com.jobsphere.joblisting.security;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.model.User;

/**
 * Creates and verifies JSON Web Tokens (HS256) using only the JDK.
 * Token payload: sub (user id), name, email, role, iat, exp.
 */
@Component
public class JwtService {

	private static final Base64.Encoder ENC = Base64.getUrlEncoder().withoutPadding();
	private static final Base64.Decoder DEC = Base64.getUrlDecoder();
	private static final String HEADER = ENC.encodeToString(
			"{\"alg\":\"HS256\",\"typ\":\"JWT\"}".getBytes(StandardCharsets.UTF_8));

	private final ObjectMapper mapper = new ObjectMapper();
	private final byte[] secret;
	private final long ttlSeconds;

	public JwtService(@Value("${app.jwt.secret}") String secret,
			@Value("${app.jwt.expiry-hours:72}") long expiryHours) {
		if (secret == null || secret.length() < 32) {
			throw new IllegalStateException("JWT_SECRET must be at least 32 characters long");
		}
		this.secret = secret.getBytes(StandardCharsets.UTF_8);
		this.ttlSeconds = expiryHours * 3600;
	}

	public String createToken(User user) {
		try {
			long now = Instant.now().getEpochSecond();
			Map<String, Object> payload = new LinkedHashMap<>();
			payload.put("sub", user.getId());
			payload.put("name", user.getName());
			payload.put("email", user.getEmail());
			payload.put("role", user.getRole().name());
			payload.put("iat", now);
			payload.put("exp", now + ttlSeconds);
			String body = ENC.encodeToString(mapper.writeValueAsBytes(payload));
			String data = HEADER + "." + body;
			return data + "." + ENC.encodeToString(sign(data));
		} catch (Exception e) {
			throw new IllegalStateException("Could not create token", e);
		}
	}

	public Optional<AuthUser> verify(String token) {
		try {
			String[] parts = token.split("\\.");
			if (parts.length != 3) {
				return Optional.empty();
			}
			String data = parts[0] + "." + parts[1];
			byte[] expected = sign(data);
			byte[] actual = DEC.decode(parts[2]);
			if (!MessageDigest.isEqual(expected, actual)) {
				return Optional.empty();
			}
			Map<String, Object> claims = mapper.readValue(DEC.decode(parts[1]),
					new TypeReference<Map<String, Object>>() {
					});
			long exp = ((Number) claims.get("exp")).longValue();
			if (Instant.now().getEpochSecond() > exp) {
				return Optional.empty();
			}
			return Optional.of(new AuthUser(
					(String) claims.get("sub"),
					(String) claims.get("name"),
					(String) claims.get("email"),
					Role.valueOf((String) claims.get("role"))));
		} catch (Exception e) {
			return Optional.empty();
		}
	}

	private byte[] sign(String data) throws Exception {
		Mac mac = Mac.getInstance("HmacSHA256");
		mac.init(new SecretKeySpec(secret, "HmacSHA256"));
		return mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
	}
}
