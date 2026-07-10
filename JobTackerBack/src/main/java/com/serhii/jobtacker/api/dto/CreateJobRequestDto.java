package com.serhii.jobtacker.api.dto;

public record CreateJobRequestDto(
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
}

