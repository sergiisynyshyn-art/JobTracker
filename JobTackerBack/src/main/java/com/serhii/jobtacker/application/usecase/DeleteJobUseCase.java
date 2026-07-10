package com.serhii.jobtacker.application.usecase;

import com.serhii.jobtacker.domain.repository.JobRepository;

public class DeleteJobUseCase {

    private final JobRepository jobRepository;

    public DeleteJobUseCase(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public void execute(Long id) {
        jobRepository.deleteById(id);
    }
}

