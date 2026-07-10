package com.serhii.jobtacker.application.usecase;

import com.serhii.jobtacker.domain.model.Job;
import com.serhii.jobtacker.domain.repository.JobRepository;

public class CreateJobUseCase {

    private final JobRepository jobRepository;

    public CreateJobUseCase(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Job execute(String title, String company, String status) {
        Job job = new Job(null, title, company, status);
        return jobRepository.save(job);
    }
}

