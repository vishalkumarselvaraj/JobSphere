package com.jobsphere.joblisting.security;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.jobsphere.joblisting.model.Role;

import jakarta.servlet.http.HttpServletRequest;

/** Helpers for reading the logged-in user inside controllers. */
public final class CurrentUser {

	public static final String ATTR = "jobsphere.user";

	private CurrentUser() {
	}

	public static Optional<AuthUser> get(HttpServletRequest request) {
		Object value = request.getAttribute(ATTR);
		return value instanceof AuthUser user ? Optional.of(user) : Optional.empty();
	}

	public static AuthUser require(HttpServletRequest request) {
		return get(request).orElseThrow(
				() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please log in to continue"));
	}

	public static AuthUser requireRole(HttpServletRequest request, Role role) {
		AuthUser user = require(request);
		if (user.role() != role) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN,
					role == Role.EMPLOYER ? "Only employers can do this" : "Only job seekers can do this");
		}
		return user;
	}
}
