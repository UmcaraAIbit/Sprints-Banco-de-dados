package com.delivery.app.order.event;

import java.time.Instant;
import java.util.UUID;

/**
 * Evento de domínio publicado quando o status de um pedido é alterado.
 * <p>
 * Record imutável, nomeado no tempo passado. Consumido para auditoria e
 * possíveis notificações.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record OrderStatusChangedEvent(
        UUID orderId,
        String oldStatus,
        String newStatus,
        Instant changedAt
) {
}
