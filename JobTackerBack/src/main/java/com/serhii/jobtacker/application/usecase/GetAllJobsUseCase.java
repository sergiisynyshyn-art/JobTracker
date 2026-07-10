package com.serhii.jobtacker.application.usecase;

import com.serhii.jobtacker.domain.model.Job;
import com.serhii.jobtacker.domain.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

public class GetAllJobsUseCase {

    private final JobRepository jobRepository;

    public GetAllJobsUseCase(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public List<Job> execute() {
        return jobRepository.findAll();
    }
}

