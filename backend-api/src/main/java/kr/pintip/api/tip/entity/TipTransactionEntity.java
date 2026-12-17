package kr.pintip.api.tip.entity;

import jakarta.persistence.*;
import kr.pintip.api.project.entity.Network;
import kr.pintip.api.project.entity.ProjectEntity;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "tip_transactions", indexes = {
        @Index(name = "idx_tip_tx_project_created_at", columnList = "project_id, created_at"),
        @Index(name = "idx_tip_tx_tx_hash", columnList = "tx_hash", unique = true)
})
public class TipTransactionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "project_id", nullable = false)
    private ProjectEntity project;

    @Column(name = "sender_address", nullable = false, length = 120)
    private String senderAddress;

    @Column(name = "amount", nullable = false, precision = 36, scale = 18)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    @Column(name = "token", nullable = false, length = 20)
    private TokenType token;

    @Column(name = "tx_hash", nullable = false, unique = true, length = 160)
    private String txHash;

    @Enumerated(EnumType.STRING)
    @Column(name = "network", nullable = false, length = 30)
    private Network network;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    public static TipTransactionEntity create(ProjectEntity project, String senderAddress, BigDecimal amount,
                                             TokenType token, String txHash, Network network, Instant now) {
        TipTransactionEntity entity = new TipTransactionEntity();
        entity.project = project;
        entity.senderAddress = senderAddress;
        entity.amount = amount;
        entity.token = token;
        entity.txHash = txHash;
        entity.network = network;
        entity.createdAt = now;
        return entity;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }
}
