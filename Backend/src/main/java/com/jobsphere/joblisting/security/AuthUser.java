package com.jobsphere.joblisting.security;

import com.jobsphere.joblisting.model.Role;

/** The logged-in user, read from the JWT on each request. */
public record AuthUser(String id, String name, String email, Role role) {
}
