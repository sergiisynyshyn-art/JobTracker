package com.serhii.jobtacker.api.dto;

public record JobResponseDto(
        Long id,
        String title,
        String company,
        String status
) {
    @Override
    public Long id() {
        return id;
    }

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

