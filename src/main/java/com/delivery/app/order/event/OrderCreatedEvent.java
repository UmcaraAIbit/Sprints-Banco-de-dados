package com.delivery.app.order.event;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

/**
 * Evento de domínio publicado quando um pedido é criado.
 * <p>
 * Record imutável, nomeado no tempo passado. É consumido internamente pelo
 * módulo {@code order} (ex.: log de auditoria) e pode ser consumido por
 * outros módulos via {@code @ApplicationModuleListener}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderCreatedEvent(
        UUID orderId,
        UUID userId,
        Integer totalCents,
        Instant occurredAt
) {
}
