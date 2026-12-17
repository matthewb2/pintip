package kr.pintip.api.tip.controller;

import jakarta.validation.Valid;
import kr.pintip.api.common.api.ApiResponse;
import kr.pintip.api.tip.dto.TipDtos;
import kr.pintip.api.tip.service.TipService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class TipController {

    private final TipService tipService;

    public TipController(TipService tipService) {
        this.tipService = tipService;
    }

    @PostMapping("/projects/{slug}/tips")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TipDtos.TipResponse> create(
            @PathVariable String slug,
            @Valid @RequestBody TipDtos.CreateTipRequest request
    ) {
        return ApiResponse.ok(tipService.create(slug, request));
    }

    @GetMapping("/projects/{slug}/tips")
    public ApiResponse<List<TipDtos.TipResponse>> listByProject(@PathVariable String slug) {
        return ApiResponse.ok(tipService.listByProject(slug));
    }

    @GetMapping("/tips/recent")
    public ApiResponse<List<TipDtos.TipResponse>> recent() {
        return ApiResponse.ok(tipService.listRecent());
    }
}
