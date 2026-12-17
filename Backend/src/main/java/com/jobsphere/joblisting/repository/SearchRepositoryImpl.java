package com.jobsphere.joblisting.repository;

import java.util.List;
import java.util.regex.Pattern;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import com.jobsphere.joblisting.model.Post;

/**
 * Keyword search using regular MongoDB regex queries.
 * Works on any MongoDB (local or Atlas) - no Atlas Search index needed.
 */
@Repository
public class SearchRepositoryImpl implements SearchRepository {

	private static final String[] SEARCH_FIELDS = {
			"title", "company", "profile", "description", "technologies", "location", "jobType"
	};

	private final MongoTemplate mongoTemplate;

	public SearchRepositoryImpl(MongoTemplate mongoTemplate) {
		this.mongoTemplate = mongoTemplate;
	}

	@Override
	public List<Post> findByText(String text) {
		if (text == null || text.isBlank()) {
			return mongoTemplate.findAll(Post.class);
		}
		// Quote the user input so characters like "c++" or "." are matched literally
		Pattern pattern = Pattern.compile(Pattern.quote(text.trim()), Pattern.CASE_INSENSITIVE);

		Criteria[] conditions = new Criteria[SEARCH_FIELDS.length];
		for (int i = 0; i < SEARCH_FIELDS.length; i++) {
			conditions[i] = Criteria.where(SEARCH_FIELDS[i]).regex(pattern);
		}
		Query query = new Query(new Criteria().orOperator(conditions));
		return mongoTemplate.find(query, Post.class);
	}
}
