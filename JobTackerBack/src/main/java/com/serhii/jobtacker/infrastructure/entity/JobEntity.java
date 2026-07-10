package com.serhii.jobtacker.infrastructure.entity;

import com.serhii.jobtacker.domain.model.Job;
import jakarta.persistence.*;
import lombok.Setter;

@Entity
@Table(name = "jobs")
public class JobEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Setter
    private String title;
    @Setter
    private String company;
    @Setter
    private String status;

    public JobEntity() {

    }

    public JobEntity(String title, String company, String status) {
        this.title = title;
        this.company = company;
        this.status = status;
    }

    // Conversión BD → Dominio
    public Job toDomain() {
        return new Job(id, title, company, status);
    }
    // Conversión Dominio → BD (útil para crear/actualizar)
    public static JobEntity fromDomain(Job job) {
        return new JobEntity(job.getTitle(), job.getCompany(), job.getStatus());
    }

}
