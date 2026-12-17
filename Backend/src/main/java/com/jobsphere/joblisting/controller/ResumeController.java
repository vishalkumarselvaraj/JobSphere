package com.jobsphere.joblisting.controller;

import java.io.IOException;
import java.io.InputStream;
import java.util.Objects;

import org.bson.Document;
import org.bson.types.ObjectId;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.gridfs.GridFsResource;
import org.springframework.data.mongodb.gridfs.GridFsTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.jobsphere.joblisting.model.Role;
import com.jobsphere.joblisting.model.User;
import com.jobsphere.joblisting.repository.ApplicationRepository;
import com.jobsphere.joblisting.repository.UserRepository;
import com.jobsphere.joblisting.security.AuthUser;
import com.jobsphere.joblisting.security.CurrentUser;
import com.mongodb.client.gridfs.model.GridFSFile;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;

/** Resume PDFs are stored in MongoDB GridFS. */
@RestController
@Tag(name = "Resume", description = "Upload and download resume PDFs")
public class ResumeController {

	private final GridFsTemplate gridFs;
	private final UserRepository users;
	private final ApplicationRepository applications;

	public ResumeController(GridFsTemplate gridFs, UserRepository users, ApplicationRepository applications) {
		this.gridFs = gridFs;
		this.users = users;
		this.applications = applications;
	}

	@Operation(summary = "Upload resume PDF (job seeker, max 2 MB)")
	@PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public User upload(@RequestParam("file") MultipartFile file, HttpServletRequest request) throws IOException {
		AuthUser auth = CurrentUser.requireRole(request, Role.SEEKER);
		if (file == null || file.isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please choose a PDF file");
		}
		if (file.getSize() > 2 * 1024 * 1024) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Resume must be smaller than 2 MB");
		}
		byte[] head = new byte[4];
		try (InputStream in = file.getInputStream()) {
			if (in.read(head) != 4 || !"%PDF".equals(new String(head))) {
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only PDF files are allowed");
			}
		}
		User user = users.findById(auth.id())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Account not found"));

		String name = file.getOriginalFilename() == null ? "resume.pdf" : file.getOriginalFilename();
		ObjectId id;
		try (InputStream in = file.getInputStream()) {
			id = gridFs.store(in, name, MediaType.APPLICATION_PDF_VALUE, new Document("ownerId", auth.id()));
		}
		user.setResumeFileId(id.toHexString());
		user.setResumeName(name);
		return users.save(user);
	}

	@Operation(summary = "Download a resume (its owner, or an employer who received it in an application)")
	@GetMapping("/resume/{fileId}")
	public ResponseEntity<InputStreamResource> download(@PathVariable String fileId, HttpServletRequest request)
			throws IOException {
		AuthUser auth = CurrentUser.require(request);
		if (!ObjectId.isValid(fileId)) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume not found");
		}
		GridFSFile file = gridFs.findOne(new Query(Criteria.where("_id").is(new ObjectId(fileId))));
		if (file == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume not found");
		}
		String ownerId = file.getMetadata() == null ? null : file.getMetadata().getString("ownerId");
		boolean allowed = Objects.equals(ownerId, auth.id())
				|| (auth.role() == Role.EMPLOYER && applications.existsByEmployerIdAndResumeFileId(auth.id(), fileId));
		if (!allowed) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot view this resume");
		}
		GridFsResource resource = gridFs.getResource(file);
		String safeName = file.getFilename().replaceAll("[^A-Za-z0-9._ -]", "_");
		return ResponseEntity.ok()
				.contentType(MediaType.APPLICATION_PDF)
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + safeName + "\"")
				.body(new InputStreamResource(resource.getInputStream()));
	}
}
