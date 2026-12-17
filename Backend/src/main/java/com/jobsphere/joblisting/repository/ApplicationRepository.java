package com.jobsphere.joblisting.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.jobsphere.joblisting.model.Application;

public interface ApplicationRepository extends MongoRepository<Application, String> {

	List<Application> findBySeekerIdOrderByAppliedAtDesc(String seekerId);

	List<Application> findByEmployerIdOrderByAppliedAtDesc(String employerId);

	List<Application> findByJobId(String jobId);

	boolean existsByJobIdAndSeekerId(String jobId, String seekerId);

	boolean existsByEmployerIdAndResumeFileId(String employerId, String resumeFileId);

	void deleteByJobId(String jobId);
}
