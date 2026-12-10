package com.delivery.app.auth.dto;

import java.time.Instant;
import java.util.UUID;

/**
 * Resposta com dados públicos de um usuário.
 * <p>
 * A senha nunca é incluída neste registro.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record UserResponse(
        UUID id,
        String email,
        String role,
        boolean enabled,
        Instant createdAt
) {
}
