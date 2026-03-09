package com.example.bugtracker.controller;

import com.example.bugtracker.controller.dto.CreateBugRequest;
import com.example.bugtracker.controller.dto.UpdateStatusRequest;
import com.example.bugtracker.model.Bug;
import com.example.bugtracker.repository.BugRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/bugs")
public class BugController {

    private final BugRepository bugRepository;

    public BugController(BugRepository bugRepository) {
        this.bugRepository = bugRepository;
    }

    @GetMapping
    public Page<Bug> getAllBugs(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return bugRepository.findAll(
            PageRequest.of(page, size, Sort.by("updatedAt").ascending())
        );
    }

    @GetMapping("/{id}")
    public Bug getBugById(@PathVariable Long id) {
        return bugRepository
            .findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Bug not found"
                )
            );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Bug createBug(@RequestBody CreateBugRequest request) {
        Bug bug = new Bug(
            request.getTitle(),
            request.getDescription(),
            request.getSeverity(),
            request.isBlocking()
        );

        return bugRepository.save(bug);
    }

    @PatchMapping("/{id}/status")
    public Bug updateStatus(
        @PathVariable Long id,
        @RequestBody UpdateStatusRequest request
    ) {
        Bug bug = bugRepository
            .findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Bug not found"
                )
            );

        bug.setStatus(request.getStatus());

        return bugRepository.save(bug);
    }
}
