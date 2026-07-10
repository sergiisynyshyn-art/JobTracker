package com.serhii.jobtacker.application.usecase;

import com.serhii.jobtacker.domain.model.Job;
import com.serhii.jobtacker.domain.repository.JobRepository;

public class UpdateJobUseCase {

    private final JobRepository jobRepository;

    public UpdateJobUseCase(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Job execute(Long id, String title, String company, String status) {
        Job job = new Job(id, title, company, status);
        return jobRepository.update(id, job);
    }
}

