package com.jobsphere.joblisting.controller;

import java.time.Instant;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.jobsphere.joblisting.model.Application;
import com.jobsphere.joblisting.model.ApplicationStatus;
import com.jobsphere.joblisting.model.Post;
import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.model.User;
import com.jobsphere.joblisting.repository.ApplicationRepository;
import com.jobsphere.joblisting.repository.PostRepository;
import com.jobsphere.joblisting.repository.UserRepository;
import com.jobsphere.joblisting.security.AuthUser;
import com.jobsphere.joblisting.security.CurrentUser;
import com.jobsphere.joblisting.service.NotificationService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/applications")
@Tag(name = "Applications", description = "Apply to jobs and track application status")
public class ApplicationController {

	public record ApplyRequest(String jobId, String coverNote, Integer matchScore) {
	}

	public record StatusUpdate(ApplicationStatus status) {
	}

	private final ApplicationRepository applications;
	private final PostRepository posts;
	private final UserRepository users;
	private final NotificationService notifications;

	public ApplicationController(ApplicationRepository applications, PostRepository posts, UserRepository users,
			NotificationService notifications) {
		this.applications = applications;
		this.posts = posts;
		this.users = users;
		this.notifications = notifications;
	}

	@Operation(summary = "Apply to a job (job seeker)")
	@PostMapping
	public Application apply(@RequestBody ApplyRequest req, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.SEEKER);
		if (req == null || req.jobId() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "jobId is required");
		}
		Post job = posts.findById(req.jobId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
		if (applications.existsByJobIdAndSeekerId(job.getId(), auth.id())) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already applied to this job");
		}
		User seeker = users.findById(auth.id())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Account not found"));

		Application app = new Application();
		app.setJobId(job.getId());
		app.setJobTitle(job.getTitle());
		app.setCompany(job.getCompany());
		app.setEmployerId(job.getEmployerId());
		app.setSeekerId(seeker.getId());
		app.setSeekerName(seeker.getName());
		app.setSeekerEmail(seeker.getEmail());
		app.setResumeFileId(seeker.getResumeFileId());
		app.setResumeName(seeker.getResumeName());
		app.setCoverNote(req.coverNote() == null ? "" : req.coverNote().trim());
		app.setMatchScore(req.matchScore() == null ? 0 : Math.max(0, Math.min(100, req.matchScore())));
		app.setStatus(ApplicationStatus.APPLIED);
		app.setAppliedAt(Instant.now());
		app.setUpdatedAt(app.getAppliedAt());
		app = applications.save(app);

		if (job.getEmployerId() != null) {
			users.findById(job.getEmployerId()).ifPresent(employer -> notifications.send(employer.getEmail(),
					"New application: " + job.getTitle(),
					seeker.getName() + " applied for " + job.getTitle() + " (match score " + req.matchScore()
							+ "%).\nReview applicants: " + notifications.link("/employer/applicants")));
		}
		return app;
	}

	@Operation(summary = "My applications (job seeker)")
	@GetMapping("/me")
	public List<Application> mine(HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.SEEKER);
		return applications.findBySeekerIdOrderByAppliedAtDesc(auth.id());
	}

	@Operation(summary = "Applications received for my jobs (employer). Optional ?jobId=")
	@GetMapping("/employer")
	public List<Application> received(@RequestParam(required = false) String jobId, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		List<Application> list = applications.findByEmployerIdOrderByAppliedAtDesc(auth.id());
		if (jobId != null && !jobId.isBlank()) {
			list = list.stream().filter(a -> jobId.equals(a.getJobId())).toList();
		}
		return list;
	}

	@Operation(summary = "Change application status (employer). Emails the candidate.")
	@PutMapping("/{id}/status")
	public Application updateStatus(@PathVariable String id, @RequestBody StatusUpdate req,
			HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		if (req == null || req.status() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "status is required");
		}
		Application app = applications.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
		if (!auth.id().equals(app.getEmployerId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This application is not for your job");
		}
		if (app.getStatus() == req.status()) {
			return app;
		}
		app.setStatus(req.status());
		app.setUpdatedAt(Instant.now());
		app = applications.save(app);

		notifications.send(app.getSeekerEmail(),
				"Update on your application: " + app.getJobTitle(),
				"Hi " + app.getSeekerName() + ",\n\nYour application for " + app.getJobTitle() + " at "
						+ app.getCompany() + " is now: " + pretty(req.status()) + ".\n\nTrack it here: "
						+ notifications.link("/applications"));
		return app;
	}

	@Operation(summary = "Withdraw my application (job seeker)")
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> withdraw(@PathVariable String id, HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.SEEKER);
		Application app = applications.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
		if (!auth.id().equals(app.getSeekerId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This is not your application");
		}
		applications.delete(app);
		return ResponseEntity.noContent().build();
	}

	private static String pretty(ApplicationStatus status) {
		String s = status.name().toLowerCase();
		return Character.toUpperCase(s.charAt(0)) + s.substring(1);
	}
}
