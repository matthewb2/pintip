package kr.pintip.api.project.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "projects", indexes = {
        @Index(name = "idx_projects_slug", columnList = "slug", unique = true),
        @Index(name = "idx_projects_created_at", columnList = "created_at")
})
public class ProjectEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "slug", nullable = false, unique = true, length = 120)
    private String slug;

    @Column(name = "title", nullable = false, length = 100)
    private String title;

    @Column(name = "tagline", nullable = false, length = 140)
    private String tagline;

    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false, length = 30)
    private ProjectCategory category;

    @Column(name = "website_url", length = 500)
    private String websiteUrl;

    @Column(name = "wallet_address", nullable = false, length = 120)
    private String walletAddress;

    @Enumerated(EnumType.STRING)
    @Column(name = "network", nullable = false, length = 30)
    private Network network;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public static ProjectEntity create(String slug, String title, String tagline, ProjectCategory category,
                                       String websiteUrl, String walletAddress, Network network, Instant now) {
        ProjectEntity entity = new ProjectEntity();
        entity.slug = slug;
        entity.title = title;
        entity.tagline = tagline;
        entity.category = category;
        entity.websiteUrl = websiteUrl;
        entity.walletAddress = walletAddress;
        entity.network = network;
        entity.createdAt = now;
        entity.updatedAt = now;
        return entity;
    }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}
