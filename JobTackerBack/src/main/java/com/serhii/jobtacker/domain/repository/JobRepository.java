package com.serhii.jobtacker.domain.repository;

import com.serhii.jobtacker.domain.model.Job;

import java.util.List;

public interface JobRepository {
    List<Job> findAll();
    Job save(Job job);
    void deleteById(Long id);
    Job update(Long id, Job job);


}

