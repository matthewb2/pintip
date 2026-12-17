package kr.pintip.api.project.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import kr.pintip.api.project.entity.Network;
import kr.pintip.api.project.entity.ProjectCategory;
import kr.pintip.api.tip.dto.TipDtos;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public class ProjectDtos {

    public record CreateProjectRequest(
            @NotBlank(message = "프로젝트 이름은 필수입니다.")
            @Size(max = 100, message = "프로젝트 이름은 100자 이하여야 합니다.")
            String title,

            @NotBlank(message = "한두 줄 소개는 필수입니다.")
            @Size(max = 140, message = "소개는 140자 이하여야 합니다.")
            String tagline,

            ProjectCategory category,

            @Size(max = 500, message = "URL은 500자 이하여야 합니다.")
            String websiteUrl,

            @NotBlank(message = "수취 지갑 주소는 필수입니다.")
            @Size(max = 120, message = "지갑 주소가 너무 깁니다.")
            String walletAddress,

            @NotNull(message = "네트워크는 필수입니다.")
            Network network,

            @Pattern(regexp = "^[a-z0-9가-힣]+(?:-[a-z0-9가-힣]+)*$", message = "슬러그 형식이 올바르지 않습니다.")
            @Size(max = 120, message = "슬러그는 120자 이하여야 합니다.")
            String slug
    ) {
    }

    public record ProjectSummaryResponse(
            Long id,
            String slug,
            String title,
            String tagline,
            ProjectCategory category,
            String websiteUrl,
            String walletAddress,
            Network network,
            long supporterCount,
            BigDecimal totalAmount,
            Instant createdAt,
            Instant updatedAt
    ) {
    }

    public record ProjectDetailResponse(
            Long id,
            String slug,
            String title,
            String tagline,
            ProjectCategory category,
            String websiteUrl,
            String walletAddress,
            Network network,
            long supporterCount,
            BigDecimal totalAmount,
            Instant createdAt,
            Instant updatedAt,
            List<TipDtos.TipResponse> logs
    ) {
    }

    public record CreateProjectResponse(
            Long id,
            String slug,
            String title
    ) {
    }
}
