package com.serhii.jobtacker.infrastructure.repository;

import com.serhii.jobtacker.domain.model.Job;
import com.serhii.jobtacker.domain.repository.JobRepository;
import com.serhii.jobtacker.infrastructure.entity.JobEntity;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class JobRepositoryImpl implements JobRepository {

    private final JobJpaRepository jpa;

    public JobRepositoryImpl(JobJpaRepository jpa) {
        this.jpa = jpa;
    }

    @Override
    public List<Job> findAll() {
        return jpa.findAll()
                .stream()
                .map(JobEntity::toDomain)
                .toList();
    }

    @Override
    public Job save(Job job) {
        JobEntity entity = JobEntity.fromDomain(job);
        JobEntity saved = jpa.save(entity);
        return saved.toDomain();
    }

    @Override
    public void deleteById(Long id) {
        jpa.deleteById(id);
    }

    @Override
    public Job update(Long id, Job job) {
        JobEntity entity = jpa.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        entity.setTitle(job.getTitle());
        entity.setCompany(job.getCompany());
        entity.setStatus(job.getStatus());

        JobEntity saved = jpa.save(entity);
        return saved.toDomain();
    }

}

