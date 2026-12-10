package com.delivery.app.order.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Requisição de atualização de status de pedido (admin).
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderStatusUpdate(
        @NotBlank(message = "O status é obrigatório")
        String status
) {
}
