package com.jobsphere.joblisting.config;

import java.io.InputStream;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobsphere.joblisting.model.Post;
import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.model.User;
import com.jobsphere.joblisting.repository.PostRepository;
import com.jobsphere.joblisting.repository.UserRepository;

/**
 * On start (SEED_DATA=true):
 * 1. creates two demo accounts if they do not exist
 *    employer@jobsphere.dev / password123 and seeker@jobsphere.dev / password123
 * 2. fills an empty "jobs" collection with src/main/resources/seed-jobs.json
 * 3. upgrades old jobs that have no owner / posted date (from the first version of the app)
 */
@Component
public class DataSeeder implements CommandLineRunner {

	public static final String DEMO_EMPLOYER = "employer@jobsphere.dev";
	public static final String DEMO_SEEKER = "seeker@jobsphere.dev";
	private static final String DEMO_PASSWORD = "password123";

	private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

	private final PostRepository posts;
	private final UserRepository users;
	private final PasswordEncoder encoder;

	@Value("${app.seed-data:true}")
	private boolean seedData;

	public DataSeeder(PostRepository posts, UserRepository users, PasswordEncoder encoder) {
		this.posts = posts;
		this.users = users;
		this.encoder = encoder;
	}

	@Override
	public void run(String... args) {
		if (!seedData) {
			return;
		}
		try {
			User employer = users.findByEmail(DEMO_EMPLOYER).orElseGet(() -> createEmployer());
			if (!users.existsByEmail(DEMO_SEEKER)) {
				createSeeker();
			}
			if (posts.count() == 0) {
				seedJobs(employer.getId());
			} else {
				upgradeOldJobs(employer.getId());
			}
		} catch (Exception e) {
			// Never stop the app because of seeding - usually means MongoDB is not reachable
			log.warn("Could not seed sample data: {}", e.getMessage());
		}
	}

	private User createEmployer() {
		User u = new User();
		u.setName("Demo Employer");
		u.setEmail(DEMO_EMPLOYER);
		u.setPasswordHash(encoder.encode(DEMO_PASSWORD));
		u.setRole(Role.EMPLOYER);
		u.setCompany("JobSphere Demo Co");
		u.setCreatedAt(Instant.now());
		log.info("Created demo employer account: {} / {}", DEMO_EMPLOYER, DEMO_PASSWORD);
		return users.save(u);
	}

	private void createSeeker() {
		User u = new User();
		u.setName("Demo Seeker");
		u.setEmail(DEMO_SEEKER);
		u.setPasswordHash(encoder.encode(DEMO_PASSWORD));
		u.setRole(Role.SEEKER);
		u.setSkills(List.of("java", "spring", "springboot", "react", "javascript", "html", "css", "sql", "git"));
		u.setCreatedAt(Instant.now());
		users.save(u);
		log.info("Created demo job seeker account: {} / {}", DEMO_SEEKER, DEMO_PASSWORD);
	}

	private void seedJobs(String employerId) throws Exception {
		ObjectMapper mapper = new ObjectMapper()
				.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
		try (InputStream in = new ClassPathResource("seed-jobs.json").getInputStream()) {
			List<SeedJob> seeds = mapper.readValue(in, new TypeReference<List<SeedJob>>() {
			});
			List<Post> list = new ArrayList<>();
			for (int i = 0; i < seeds.size(); i++) {
				Post p = seeds.get(i).toPost();
				fillDefaults(p, i, employerId);
				list.add(p);
			}
			posts.saveAll(list);
			log.info("Seeded {} sample jobs into MongoDB", list.size());
		}
	}

	private void upgradeOldJobs(String employerId) {
		List<Post> all = posts.findAll();
		List<Post> changed = new ArrayList<>();
		for (int i = 0; i < all.size(); i++) {
			Post p = all.get(i);
			if (p.getPostedAt() == null || p.getEmployerId() == null) {
				fillDefaults(p, i, employerId);
				changed.add(p);
			}
		}
		if (!changed.isEmpty()) {
			posts.saveAll(changed);
			log.info("Upgraded {} existing jobs (owner + posted date)", changed.size());
		}
	}

	/** Spread posted dates over the last few weeks and give some starting view counts. */
	private static void fillDefaults(Post p, int index, String employerId) {
		if (p.getEmployerId() == null) {
			p.setEmployerId(employerId);
		}
		if (p.getPostedAt() == null) {
			p.setPostedAt(Instant.now().minus(Duration.ofHours(7L + index * 31L)));
			p.setViews(p.getViews() + 15 + (index * 37L) % 140);
		}
	}

	/** Shape of seed-jobs.json (uses "_id" like a MongoDB export). */
	static class SeedJob {
		public String _id;
		public String title;
		public String description;
		public int experience;
		public String profile;
		public List<String> technologies;
		public String location;
		public String jobType;
		public String salary;
		public String company;

		Post toPost() {
			Post p = new Post();
			p.setId(_id);
			p.setTitle(title);
			p.setDescription(description);
			p.setExperience(experience);
			p.setProfile(profile);
			p.setTechnologies(technologies);
			p.setLocation(location);
			p.setJobType(jobType);
			p.setSalary(salary);
			p.setCompany(company);
			return p;
		}
	}
}
