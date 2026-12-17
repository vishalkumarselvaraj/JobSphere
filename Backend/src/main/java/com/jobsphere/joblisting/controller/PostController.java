package com.jobsphere.joblisting.controller;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.jobsphere.joblisting.model.Post;
import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.repository.ApplicationRepository;
import com.jobsphere.joblisting.repository.PostRepository;
import com.jobsphere.joblisting.repository.SearchRepository;
import com.jobsphere.joblisting.repository.UserRepository;
import com.jobsphere.joblisting.security.AuthUser;
import com.jobsphere.joblisting.security.CurrentUser;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@Tag(name = "Jobs", description = "Create, read, update, delete and search job posts")
public class PostController {

	private final PostRepository repo;
	private final SearchRepository searchRepo;
	private final ApplicationRepository applications;
	private final UserRepository users;
	private final MongoTemplate mongo;

	public PostController(PostRepository repo, SearchRepository searchRepo, ApplicationRepository applications,
			UserRepository users, MongoTemplate mongo) {
		this.repo = repo;
		this.searchRepo = searchRepo;
		this.applications = applications;
		this.users = users;
		this.mongo = mongo;
	}

	/** Simple health check - also used by Render / Railway. */
	@GetMapping("/")
	public Map<String, String> health() {
		return Map.of("status", "ok", "app", "JobSphere API", "docs", "/swagger-ui/index.html");
	}

	@Operation(summary = "Get all job posts")
	@GetMapping("/allPosts")
	public List<Post> getAllPosts() {
		return repo.findAll();
	}

	@Operation(summary = "Get a single job post by id")
	@GetMapping("/post/{id}")
	public ResponseEntity<Post> getPost(@PathVariable String id) {
		return repo.findById(id)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@Operation(summary = "Count one view of a job post")
	@PostMapping("/post/{id}/view")
	public ResponseEntity<Void> addView(@PathVariable String id) {
		mongo.updateFirst(new Query(Criteria.where("_id").is(id)), new Update().inc("views", 1), Post.class);
		return ResponseEntity.noContent().build();
	}

	@Operation(summary = "Search job posts by keyword (case-insensitive)")
	@GetMapping("/posts/{text}")
	public List<Post> search(@PathVariable String text) {
		return searchRepo.findByText(text);
	}

	@Operation(summary = "Jobs posted by me (employer)")
	@GetMapping("/my/posts")
	public List<Post> myPosts(HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		return repo.findByEmployerId(auth.id());
	}

	@Operation(summary = "Create a new job post (employer)")
	@PostMapping("/post")
	public ResponseEntity<?> addPost(@RequestBody Post post, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		String error = validate(post);
		if (error != null) {
			return ResponseEntity.badRequest().body(Map.of("error", error));
		}
		post.setId(null); // let MongoDB generate an id
		post.setEmployerId(auth.id());
		post.setPostedAt(Instant.now());
		post.setViews(0);
		if (post.getCompany() == null || post.getCompany().isBlank()) {
			users.findById(auth.id()).ifPresent(u -> post.setCompany(u.getCompany()));
		}
		return ResponseEntity.ok(repo.save(post));
	}

	@Operation(summary = "Update my job post (id required in body)")
	@PutMapping("/post")
	public ResponseEntity<?> updatePost(@RequestBody Post post, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		if (post.getId() == null || post.getId().isBlank()) {
			return ResponseEntity.badRequest().body(Map.of("error", "id is required for update"));
		}
		Post existing = repo.findById(post.getId()).orElse(null);
		if (existing == null) {
			return ResponseEntity.notFound().build();
		}
		checkOwner(existing, auth);
		String error = validate(post);
		if (error != null) {
			return ResponseEntity.badRequest().body(Map.of("error", error));
		}
		// fields the client is not allowed to change
		post.setEmployerId(existing.getEmployerId() == null ? auth.id() : existing.getEmployerId());
		post.setPostedAt(existing.getPostedAt() == null ? Instant.now() : existing.getPostedAt());
		post.setViews(existing.getViews());
		return ResponseEntity.ok(repo.save(post));
	}

	@Operation(summary = "Delete my job post (also removes its applications)")
	@DeleteMapping("/post/{id}")
	public ResponseEntity<Void> deletePost(@PathVariable String id, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		Post existing = repo.findById(id).orElse(null);
		if (existing == null) {
			return ResponseEntity.notFound().build();
		}
		checkOwner(existing, auth);
		applications.deleteByJobId(id);
		repo.deleteById(id);
		return ResponseEntity.noContent().build();
	}

	/** Old jobs without an owner can be managed by any employer. */
	private static void checkOwner(Post post, AuthUser auth) {
		if (post.getEmployerId() != null && !post.getEmployerId().equals(auth.id())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only change jobs you posted");
		}
	}

	private String validate(Post post) {
		if (post == null) {
			return "request body is required";
		}
		if (post.getTitle() == null || post.getTitle().isBlank()) {
			return "title is required";
		}
		if (post.getExperience() < 0) {
			return "experience cannot be negative";
		}
		return null;
	}
}
