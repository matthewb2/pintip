package kr.pintip.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI pinTipOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("PinTip API")
                        .description("PinTip 비수탁형 후원 위젯 백엔드 API. 프로젝트 등록과 온체인 후원 원장 기록을 제공합니다.")
                        .version("v1"));
    }
}
