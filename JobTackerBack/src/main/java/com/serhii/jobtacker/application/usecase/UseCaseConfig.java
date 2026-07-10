package com.serhii.jobtacker.application.usecase;

import com.serhii.jobtacker.domain.repository.JobRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class UseCaseConfig {

    @Bean
    public GetAllJobsUseCase getAllJobsUseCase(JobRepository jobRepository) {
        return new GetAllJobsUseCase(jobRepository);
    }
    @Bean
    public CreateJobUseCase createJobUseCase(JobRepository jobRepository) {
        return new CreateJobUseCase(jobRepository);
    }
    @Bean
    public DeleteJobUseCase deleteJobUseCase(JobRepository jobRepository) {
        return new DeleteJobUseCase(jobRepository);
    }
    @Bean
    public UpdateJobUseCase updateJobUseCase(JobRepository jobRepository) {
        return new UpdateJobUseCase(jobRepository);
    }

}

