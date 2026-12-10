package com.delivery.app.auth.dto;

/**
 * Resposta de renovação de token (refresh).
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record RefreshResponse(
        String accessToken,
        String refreshToken,
        String tokenType
) {
}
