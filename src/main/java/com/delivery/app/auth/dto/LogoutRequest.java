package com.delivery.app.auth.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Requisição de logout contendo o refresh token a ser revogado.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record LogoutRequest(
        @NotBlank(message = "Refresh token é obrigatório")
        String refreshToken
) {
}
