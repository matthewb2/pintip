package kr.pintip.api.project.controller;

import jakarta.validation.Valid;
import kr.pintip.api.common.api.ApiResponse;
import kr.pintip.api.project.dto.ProjectDtos;
import kr.pintip.api.project.service.ProjectService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProjectDtos.CreateProjectResponse> create(@Valid @RequestBody ProjectDtos.CreateProjectRequest request) {
        return ApiResponse.ok(projectService.create(request));
    }

    @GetMapping
    public ApiResponse<List<ProjectDtos.ProjectSummaryResponse>> list() {
        return ApiResponse.ok(projectService.list());
    }

    @GetMapping("/{slug}")
    public ApiResponse<ProjectDtos.ProjectDetailResponse> getBySlug(@PathVariable String slug) {
        return ApiResponse.ok(projectService.getBySlug(slug));
    }
}
