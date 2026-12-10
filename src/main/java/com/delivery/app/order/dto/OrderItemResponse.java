package com.delivery.app.order.dto;

import java.util.UUID;

/**
 * Resposta com dados de um item de pedido.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderItemResponse(
        UUID id,
        UUID productId,
        Integer quantity,
        Integer unitPriceCents,
        Integer subtotalCents
) {
}
