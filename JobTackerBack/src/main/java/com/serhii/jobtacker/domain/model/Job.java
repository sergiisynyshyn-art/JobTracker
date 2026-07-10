package com.serhii.jobtacker.domain.model;

public class Job {
    private Long id;
    private String title;
    private String company;
    private String status; // APPLIED, INTERVIEW, OFFER, REJECTED

    public Job(Long id, String title, String company, String status) {
        this.id = id;
        this.title = title;
        this.company = company;
        this.status = status;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getCompany() { return company; }
    public String getStatus() { return status; }
}
