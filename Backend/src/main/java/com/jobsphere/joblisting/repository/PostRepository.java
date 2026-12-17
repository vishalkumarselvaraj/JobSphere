package com.jobsphere.joblisting.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.jobsphere.joblisting.model.Post;

public interface PostRepository extends MongoRepository<Post, String> {

	List<Post> findByEmployerId(String employerId);
}
