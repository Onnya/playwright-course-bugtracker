package com.example.bugtracker.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "bugs")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Severity severity;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(name = "is_blocking", nullable = false)
    private boolean blocking;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Bug() {
        // JPA
    }

    public Bug(
        String title,
        String description,
        Severity severity,
        boolean blocking
    ) {
        this.title = title;
        this.description = description;
        this.severity = severity;
        this.blocking = blocking;
        this.status = Status.OPEN;
        this.createdAt = Instant.now();
        this.updatedAt = this.createdAt;
    }

    // --- getters ---

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Severity getSeverity() {
        return severity;
    }

    public Status getStatus() {
        return status;
    }

    public boolean isBlocking() {
        return blocking;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    // --- setters (минимум, что нужно) ---

    public void setStatus(Status status) {
        this.status = status;
        this.updatedAt = Instant.now();
    }
}
