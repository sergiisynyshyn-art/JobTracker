package com.serhii.jobtacker.infrastructure.repository;

import com.serhii.jobtacker.infrastructure.entity.JobEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Arrays;

@Repository
public interface JobJpaRepository extends JpaRepository<JobEntity, Long> {

}

