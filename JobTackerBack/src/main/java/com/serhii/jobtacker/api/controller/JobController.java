package com.serhii.jobtacker.api.controller;

import com.serhii.jobtacker.api.dto.CreateJobRequestDto;
import com.serhii.jobtacker.api.dto.JobResponseDto;
import com.serhii.jobtacker.api.dto.UpdateJobRequestDto;
import com.serhii.jobtacker.application.usecase.CreateJobUseCase;
import com.serhii.jobtacker.application.usecase.DeleteJobUseCase;
import com.serhii.jobtacker.application.usecase.GetAllJobsUseCase;
import com.serhii.jobtacker.application.usecase.UpdateJobUseCase;
import com.serhii.jobtacker.domain.model.Job;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final GetAllJobsUseCase getAllJobsUseCase;
    private final CreateJobUseCase createJobUseCase;
    private final DeleteJobUseCase deleteJobUseCase;
    private final UpdateJobUseCase updateJobUseCase;

    public JobController(GetAllJobsUseCase getAllJobsUseCase, CreateJobUseCase createJobUseCase, DeleteJobUseCase deleteJobUseCase, UpdateJobUseCase updateJobUseCase) {
        this.getAllJobsUseCase = getAllJobsUseCase;
        this.createJobUseCase = createJobUseCase;
        this.deleteJobUseCase = deleteJobUseCase;
        this.updateJobUseCase = updateJobUseCase;
    }

    @GetMapping
    public List<JobResponseDto> getAll() {
        return getAllJobsUseCase.execute()
                .stream()
                .map(job -> new JobResponseDto(
                        job.getId(),
                        job.getTitle(),
                        job.getCompany(),
                        job.getStatus()
                ))
                .toList();
    }
    @PostMapping("createJob")
    public JobResponseDto create(@RequestBody CreateJobRequestDto dto) {
        Job job = createJobUseCase.execute(dto.title(), dto.company(), dto.status());
        return new JobResponseDto(
                job.getId(),
                job.getTitle(),
                job.getCompany(),
                job.getStatus()
        );
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        deleteJobUseCase.execute(id);
    }
    @PutMapping("/{id}")
    public JobResponseDto update(
            @PathVariable Long id,
            @RequestBody UpdateJobRequestDto dto
    ) {
        Job job = updateJobUseCase.execute(id, dto.title(), dto.company(), dto.status());
        return new JobResponseDto(job.getId(), job.getTitle(), job.getCompany(), job.getStatus());
    }



}

