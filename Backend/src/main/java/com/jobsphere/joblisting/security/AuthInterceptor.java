package com.jobsphere.joblisting.security;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/**
 * Reads "Authorization: Bearer <token>" and, if valid, stores the user on the request.
 * It never blocks a request itself - each endpoint decides what it needs via {@link CurrentUser}.
 */
@Component
public class AuthInterceptor implements HandlerInterceptor {

	private final JwtService jwtService;

	public AuthInterceptor(JwtService jwtService) {
		this.jwtService = jwtService;
	}

	@Override
	public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
		String header = request.getHeader("Authorization");
		if (header != null && header.startsWith("Bearer ")) {
			jwtService.verify(header.substring(7).trim())
					.ifPresent(user -> request.setAttribute(CurrentUser.ATTR, user));
		}
		return true;
	}
}
