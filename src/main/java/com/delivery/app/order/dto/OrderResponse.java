package com.delivery.app.order.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Resposta com dados de um pedido.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderResponse(
        UUID id,
        UUID userId,
        String status,
        Integer totalCents,
        List<OrderItemResponse> items,
        Instant createdAt,
        Instant updatedAt
) {
}
