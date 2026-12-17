package kr.pintip.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class PinTipApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(PinTipApiApplication.class, args);
    }
}
