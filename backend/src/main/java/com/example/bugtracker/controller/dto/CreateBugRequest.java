package com.example.bugtracker.controller.dto;

import com.example.bugtracker.model.Severity;

public class CreateBugRequest {

    private String title;
    private String description;
    private Severity severity;
    private boolean blocking;

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Severity getSeverity() {
        return severity;
    }

    public boolean isBlocking() {
        return blocking;
    }
}
