package com.delivery.app.auth.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Requisição de renovação de token (refresh).
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record RefreshRequest(
        @NotBlank(message = "Refresh token é obrigatório")
        String refreshToken
) {
}
