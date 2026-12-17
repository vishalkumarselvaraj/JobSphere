package com.jobsphere.joblisting.repository;

import java.util.List;

import com.jobsphere.joblisting.model.Post;

public interface SearchRepository {

	/**
	 * Case-insensitive keyword search across title, company, profile,
	 * description, technologies and location.
	 */
	List<Post> findByText(String text);
}
