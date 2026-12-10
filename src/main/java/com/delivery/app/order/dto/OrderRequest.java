package com.delivery.app.order.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.util.List;
import java.util.UUID;

/**
 * Requisição de criação de pedido.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderRequest(
        @NotEmpty(message = "A lista de itens não pode estar vazia")
        List<OrderItemRequest> items
) {
}
