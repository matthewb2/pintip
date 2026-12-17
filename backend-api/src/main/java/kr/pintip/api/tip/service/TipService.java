package kr.pintip.api.tip.service;

import kr.pintip.api.common.exception.BusinessException;
import kr.pintip.api.common.exception.ErrorCode;
import kr.pintip.api.project.entity.ProjectEntity;
import kr.pintip.api.project.service.ProjectService;
import kr.pintip.api.tip.dto.TipDtos;
import kr.pintip.api.tip.entity.TipTransactionEntity;
import kr.pintip.api.tip.repository.TipTransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class TipService {

    private final TipTransactionRepository tipTransactionRepository;
    private final ProjectService projectService;

    public TipService(TipTransactionRepository tipTransactionRepository, ProjectService projectService) {
        this.tipTransactionRepository = tipTransactionRepository;
        this.projectService = projectService;
    }

    @Transactional
    public TipDtos.TipResponse create(String projectSlug, TipDtos.CreateTipRequest request) {
        ProjectEntity project = projectService.getEntityBySlug(projectSlug);

        if (tipTransactionRepository.existsByTxHash(request.txHash())) {
            throw new BusinessException(ErrorCode.DUPLICATE_TX_HASH);
        }

        TipTransactionEntity entity = TipTransactionEntity.create(
                project,
                request.senderAddress().trim(),
                request.amount(),
                request.token(),
                request.txHash().trim(),
                request.network() != null ? request.network() : project.getNetwork(),
                Instant.now()
        );
        TipTransactionEntity saved = tipTransactionRepository.save(entity);
        return ProjectService.toTipResponse(saved, project.getSlug(), project.getTitle());
    }

    @Transactional(readOnly = true)
    public List<TipDtos.TipResponse> listRecent() {
        return tipTransactionRepository.findTop20ByOrderByCreatedAtDesc().stream()
                .map(tx -> ProjectService.toTipResponse(tx, tx.getProject().getSlug(), tx.getProject().getTitle()))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<TipDtos.TipResponse> listByProject(String projectSlug) {
        ProjectEntity project = projectService.getEntityBySlug(projectSlug);
        return tipTransactionRepository.findTop50ByProjectOrderByCreatedAtDesc(project).stream()
                .map(tx -> ProjectService.toTipResponse(tx, project.getSlug(), project.getTitle()))
                .toList();
    }
}
