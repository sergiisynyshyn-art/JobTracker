package com.serhii.jobtacker.api.dto;

public record UpdateJobRequestDto(
        String title,
        String company,
        String status
) {
    @Override
    public String title() {
        return title;
    }

    @Override
    public String company() {
        return company;
    }

    @Override
    public String status() {
        return status;
    }

    public UpdateJobRequestDto(  String title, String company, String status) {
        this.title=title;
        this.company=company;
        this.status=status;

    }

}

