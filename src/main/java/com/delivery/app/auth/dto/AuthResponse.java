package com.delivery.app.auth.dto;

/**
 * Resposta de autenticação contendo Access Token e Refresh Token.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record AuthResponse(
        String accessToken,
        String refreshToken,
        String tokenType
) {
}
