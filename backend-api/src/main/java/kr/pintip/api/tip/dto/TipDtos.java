package kr.pintip.api.tip.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import kr.pintip.api.project.entity.Network;
import kr.pintip.api.tip.entity.TokenType;

import java.math.BigDecimal;
import java.time.Instant;

public class TipDtos {

    public record CreateTipRequest(
            @NotBlank(message = "후원자 지갑 주소는 필수입니다.")
            @Size(max = 120, message = "지갑 주소가 너무 깁니다.")
            String senderAddress,

            @NotNull(message = "금액은 필수입니다.")
            @DecimalMin(value = "0.000000000000000001", message = "금액은 0보다 커야 합니다.")
            BigDecimal amount,

            @NotNull(message = "토큰은 필수입니다.")
            TokenType token,

            @NotBlank(message = "트랜잭션 해시는 필수입니다.")
            @Size(max = 160, message = "트랜잭션 해시가 너무 깁니다.")
            String txHash,

            Network network
    ) {
    }

    public record TipResponse(
            Long id,
            String senderAddress,
            BigDecimal amount,
            TokenType token,
            String txHash,
            Network network,
            String projectSlug,
            String projectTitle,
            Instant createdAt
    ) {
    }
}
