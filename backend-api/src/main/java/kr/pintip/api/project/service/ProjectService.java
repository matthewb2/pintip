package kr.pintip.api.project.service;

import kr.pintip.api.common.exception.BusinessException;
import kr.pintip.api.common.exception.ErrorCode;
import kr.pintip.api.project.dto.ProjectDtos;
import kr.pintip.api.project.entity.ProjectCategory;
import kr.pintip.api.project.entity.ProjectEntity;
import kr.pintip.api.project.repository.ProjectRepository;
import kr.pintip.api.tip.dto.TipDtos;
import kr.pintip.api.tip.entity.TipTransactionEntity;
import kr.pintip.api.tip.repository.TipTransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.text.Normalizer;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TipTransactionRepository tipTransactionRepository;

    public ProjectService(ProjectRepository projectRepository, TipTransactionRepository tipTransactionRepository) {
        this.projectRepository = projectRepository;
        this.tipTransactionRepository = tipTransactionRepository;
    }

    @Transactional
    public ProjectDtos.CreateProjectResponse create(ProjectDtos.CreateProjectRequest request) {
        String slug = normalizeSlug(request.slug() != null && !request.slug().isBlank() ? request.slug() : request.title());
        if (slug.isBlank()) {
            slug = "project-" + Instant.now().toEpochMilli();
        }
        if (projectRepository.existsBySlug(slug)) {
            throw new BusinessException(ErrorCode.PROJECT_SLUG_ALREADY_EXISTS);
        }

        ProjectCategory category = request.category() != null ? request.category() : ProjectCategory.UTILITY;
        ProjectEntity entity = ProjectEntity.create(
                slug,
                request.title().trim(),
                request.tagline().trim(),
                category,
                normalizeUrl(request.websiteUrl()),
                request.walletAddress().trim(),
                request.network(),
                Instant.now()
        );
        ProjectEntity saved = projectRepository.save(entity);
        return new ProjectDtos.CreateProjectResponse(saved.getId(), saved.getSlug(), saved.getTitle());
    }

    @Transactional(readOnly = true)
    public List<ProjectDtos.ProjectSummaryResponse> list() {
        List<ProjectEntity> projects = projectRepository.findAll();
        List<Long> ids = projects.stream().map(ProjectEntity::getId).toList();
        Map<Long, TipTransactionRepository.ProjectTipAggregate> aggMap = ids.isEmpty()
                ? Map.of()
                : tipTransactionRepository.aggregateByProjectIds(ids).stream()
                .collect(Collectors.toMap(TipTransactionRepository.ProjectTipAggregate::getProjectId, a -> a));

        return projects.stream()
                .map(p -> toSummary(p, aggMap.get(p.getId())))
                .sorted((a, b) -> b.updatedAt().compareTo(a.updatedAt()))
                .toList();
    }

    @Transactional(readOnly = true)
    public ProjectDtos.ProjectDetailResponse getBySlug(String slug) {
        ProjectEntity project = projectRepository.findBySlug(slug)
                .orElseThrow(() -> new BusinessException(ErrorCode.PROJECT_NOT_FOUND));

        List<TipTransactionEntity> logs = tipTransactionRepository.findTop50ByProjectOrderByCreatedAtDesc(project);
        long count = tipTransactionRepository.countByProject(project);
        BigDecimal total = tipTransactionRepository.sumAmountByProject(project);

        List<TipDtos.TipResponse> logResponses = logs.stream()
                .map(tx -> toTipResponse(tx, project.getSlug(), project.getTitle()))
                .toList();

        return new ProjectDtos.ProjectDetailResponse(
                project.getId(),
                project.getSlug(),
                project.getTitle(),
                project.getTagline(),
                project.getCategory(),
                project.getWebsiteUrl(),
                project.getWalletAddress(),
                project.getNetwork(),
                count,
                total,
                project.getCreatedAt(),
                project.getUpdatedAt(),
                logResponses
        );
    }

    @Transactional(readOnly = true)
    public ProjectEntity getEntityBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .orElseThrow(() -> new BusinessException(ErrorCode.PROJECT_NOT_FOUND));
    }

    public static TipDtos.TipResponse toTipResponse(TipTransactionEntity tx, String projectSlug, String projectTitle) {
        return new TipDtos.TipResponse(
                tx.getId(),
                tx.getSenderAddress(),
                tx.getAmount(),
                tx.getToken(),
                tx.getTxHash(),
                tx.getNetwork(),
                projectSlug,
                projectTitle,
                tx.getCreatedAt()
        );
    }

    private ProjectDtos.ProjectSummaryResponse toSummary(ProjectEntity p, TipTransactionRepository.ProjectTipAggregate agg) {
        long count = agg == null ? 0L : agg.getTipCount();
        BigDecimal total = agg == null ? BigDecimal.ZERO : defaultZero(agg.getTotalAmount());
        return new ProjectDtos.ProjectSummaryResponse(
                p.getId(),
                p.getSlug(),
                p.getTitle(),
                p.getTagline(),
                p.getCategory(),
                p.getWebsiteUrl(),
                p.getWalletAddress(),
                p.getNetwork(),
                count,
                total,
                p.getCreatedAt(),
                p.getUpdatedAt()
        );
    }

    private BigDecimal defaultZero(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    private String normalizeSlug(String input) {
        String s = Normalizer.normalize(input == null ? "" : input, Normalizer.Form.NFKC)
                .toLowerCase(Locale.ROOT)
                .trim();
        s = s.replaceAll("[^a-z0-9가-힣]+", "-");
        s = s.replaceAll("^-+|-+$", "");
        if (s.length() > 120) {
            s = s.substring(0, 120).replaceAll("-+$", "");
        }
        return s;
    }

    private String normalizeUrl(String url) {
        if (url == null) return null;
        String trimmed = url.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
