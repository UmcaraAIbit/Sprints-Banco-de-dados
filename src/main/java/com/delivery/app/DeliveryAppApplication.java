package com.delivery.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Classe principal da aplicação Spring Boot.
 * <p>
 * Este é o ponto de entrada do monolito modular de delivery de comida.
 * O pacote base {@code com.delivery.app} é escaneado pelo Spring e pelos
 * módulos do Spring Modulith, que verificam as fronteiras entre os módulos
 * de negócio ({@code auth}, {@code order}, {@code catalog}, {@code shared}).
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@SpringBootApplication
public class DeliveryAppApplication {

    /**
     * Inicia o contexto Spring Boot.
     *
     * @param args argumentos de linha de comando
     */
    public static void main(String[] args) {
        SpringApplication.run(DeliveryAppApplication.class, args);
    }
}
