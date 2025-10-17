package com.finance.gestaofinanceira;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Classe principal da aplicação Spring Boot para o sistema de gestão financeira.
 * Configura a aplicação e habilita auditoria JPA para campos de data automáticos.
 */
@SpringBootApplication
@EnableJpaAuditing
public class GestaoFinanceiraApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestaoFinanceiraApplication.class, args);
    }
}
