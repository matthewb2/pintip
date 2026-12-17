package kr.pintip.api.tip.repository;

import kr.pintip.api.project.entity.ProjectEntity;
import kr.pintip.api.tip.entity.TipTransactionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface TipTransactionRepository extends JpaRepository<TipTransactionEntity, Long> {

    List<TipTransactionEntity> findTop50ByProjectOrderByCreatedAtDesc(ProjectEntity project);

    List<TipTransactionEntity> findTop20ByOrderByCreatedAtDesc();

    boolean existsByTxHash(String txHash);

    long countByProject(ProjectEntity project);

    @Query("select coalesce(sum(t.amount), 0) from TipTransactionEntity t where t.project = :project")
    BigDecimal sumAmountByProject(@Param("project") ProjectEntity project);

    interface ProjectTipAggregate {
        Long getProjectId();
        long getTipCount();
        BigDecimal getTotalAmount();
    }

    @Query("""
            select t.project.id as projectId, count(t) as tipCount, coalesce(sum(t.amount), 0) as totalAmount
            from TipTransactionEntity t
            where t.project.id in :projectIds
            group by t.project.id
            """)
    List<ProjectTipAggregate> aggregateByProjectIds(@Param("projectIds") List<Long> projectIds);
}
