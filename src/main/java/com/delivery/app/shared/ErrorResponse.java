package com.delivery.app.shared;

import java.time.Instant;

/**
 * Resposta padronizada de erro da API REST.
 * <p>
 * Faz parte da API pública do módulo {@code shared}. Toda exceção tratada
 * pelo {@link com.delivery.app.shared.exception.GlobalExceptionHandler}
 * retorna este schema, garantindo que stack traces nunca vazem para o cliente.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record ErrorResponse(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        String errorCode
) {
}
