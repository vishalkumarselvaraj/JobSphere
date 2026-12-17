package com.jobsphere.joblisting.controller;

import java.time.Instant;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.model.User;
import com.jobsphere.joblisting.repository.UserRepository;
import com.jobsphere.joblisting.security.AuthUser;
import com.jobsphere.joblisting.security.CurrentUser;
import com.jobsphere.joblisting.security.JwtService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/auth")
@Tag(name = "Auth", description = "Register, login and profile")
public class AuthController {

	public record RegisterRequest(String name, String email, String password, Role role, String company) {
	}

	public record LoginRequest(String email, String password) {
	}

	public record ProfileUpdate(String name, String company, List<String> skills) {
	}

	public record AuthResponse(String token, User user) {
	}

	private final UserRepository users;
	private final PasswordEncoder encoder;
	private final JwtService jwt;

	public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
		this.users = users;
		this.encoder = encoder;
		this.jwt = jwt;
	}

	@Operation(summary = "Create an account (role: EMPLOYER or SEEKER)")
	@PostMapping("/register")
	public AuthResponse register(@RequestBody RegisterRequest req) {
		if (req == null || isBlank(req.name())) {
			throw bad("Name is required");
		}
		String email = normalizeEmail(req.email());
		if (email == null || !email.matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) {
			throw bad("Please enter a valid email");
		}
		if (req.password() == null || req.password().length() < 6) {
			throw bad("Password must be at least 6 characters");
		}
		if (req.role() == null) {
			throw bad("Please choose Employer or Job Seeker");
		}
		if (req.role() == Role.EMPLOYER && isBlank(req.company())) {
			throw bad("Company name is required for employers");
		}
		if (users.existsByEmail(email)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "This email is already registered");
		}
		User user = new User();
		user.setName(req.name().trim());
		user.setEmail(email);
		user.setPasswordHash(encoder.encode(req.password()));
		user.setRole(req.role());
		user.setCompany(req.role() == Role.EMPLOYER ? req.company().trim() : null);
		user.setCreatedAt(Instant.now());
		user = users.save(user);
		return new AuthResponse(jwt.createToken(user), user);
	}

	@Operation(summary = "Log in and receive a JWT")
	@PostMapping("/login")
	public AuthResponse login(@RequestBody LoginRequest req) {
		String email = req == null ? null : normalizeEmail(req.email());
		User user = email == null ? null : users.findByEmail(email).orElse(null);
		if (user == null || req.password() == null || !encoder.matches(req.password(), user.getPasswordHash())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
		}
		return new AuthResponse(jwt.createToken(user), user);
	}

	@Operation(summary = "Current user's profile")
	@GetMapping("/me")
	public User me(HttpServletRequest request) {
		return load(CurrentUser.require(request));
	}

	@Operation(summary = "Update name, company (employer) or skills (seeker)")
	@PutMapping("/me")
	public User updateMe(@RequestBody ProfileUpdate req, HttpServletRequest request) {
		User user = load(CurrentUser.require(request));
		if (req.name() != null && !req.name().isBlank()) {
			user.setName(req.name().trim());
		}
		if (user.getRole() == Role.EMPLOYER && req.company() != null && !req.company().isBlank()) {
			user.setCompany(req.company().trim());
		}
		if (req.skills() != null) {
			LinkedHashSet<String> clean = new LinkedHashSet<>();
			for (String s : req.skills()) {
				if (s != null && !s.isBlank() && clean.size() < 60) {
					clean.add(s.trim().toLowerCase(Locale.ROOT));
				}
			}
			user.setSkills(List.copyOf(clean));
		}
		return users.save(user);
	}

	private User load(AuthUser auth) {
		return users.findById(auth.id())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Account not found, please log in again"));
	}

	private static String normalizeEmail(String email) {
		return email == null ? null : email.trim().toLowerCase(Locale.ROOT);
	}

	private static boolean isBlank(String s) {
		return s == null || s.isBlank();
	}

	private static ResponseStatusException bad(String message) {
		return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
	}
}
