package com.jobsphere.joblisting.controller;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobsphere.joblisting.model.Application;
import com.jobsphere.joblisting.model.ApplicationStatus;
import com.jobsphere.joblisting.model.Post;
import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.repository.ApplicationRepository;
import com.jobsphere.joblisting.repository.PostRepository;
import com.jobsphere.joblisting.security.AuthUser;
import com.jobsphere.joblisting.security.CurrentUser;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@Tag(name = "Analytics", description = "Employer analytics")
public class StatsController {

	public record JobStat(String jobId, String title, long views, long applications, Map<String, Long> statuses) {
	}

	public record EmployerStats(int jobs, long views, long applications, Map<String, Long> statuses,
			List<JobStat> perJob) {
	}

	private final PostRepository posts;
	private final ApplicationRepository applications;

	public StatsController(PostRepository posts, ApplicationRepository applications) {
		this.posts = posts;
		this.applications = applications;
	}

	@Operation(summary = "Views, applications and status counts for my jobs (employer)")
	@GetMapping("/employer/stats")
	public EmployerStats stats(HttpServletRequest request) {
		AuthUser auth = CurrentUser.requireRole(request, Role.EMPLOYER);
		List<Post> myJobs = posts.findByEmployerId(auth.id());
		List<Application> received = applications.findByEmployerIdOrderByAppliedAtDesc(auth.id());

		Map<String, Long> totalStatuses = emptyStatuses();
		long totalViews = 0;
		List<JobStat> perJob = new ArrayList<>();
		for (Post job : myJobs) {
			Map<String, Long> statuses = emptyStatuses();
			long count = 0;
			for (Application a : received) {
				if (job.getId().equals(a.getJobId())) {
					count++;
					statuses.merge(a.getStatus().name(), 1L, Long::sum);
				}
			}
			totalViews += job.getViews();
			perJob.add(new JobStat(job.getId(), job.getTitle(), job.getViews(), count, statuses));
		}
		for (Application a : received) {
			totalStatuses.merge(a.getStatus().name(), 1L, Long::sum);
		}
		return new EmployerStats(myJobs.size(), totalViews, received.size(), totalStatuses, perJob);
	}

	private static Map<String, Long> emptyStatuses() {
		Map<String, Long> map = new LinkedHashMap<>();
		for (ApplicationStatus s : ApplicationStatus.values()) {
			map.put(s.name(), 0L);
		}
		return map;
	}
}
