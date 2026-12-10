package com.delivery.app.order.listener;

import com.delivery.app.order.event.OrderStatusChangedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Listener interno do evento {@link OrderStatusChangedEvent}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Component
class OrderStatusChangedListener {

    private static final Logger log = LoggerFactory.getLogger(OrderStatusChangedListener.class);

    /**
     * Reage à mudança de status de um pedido.
     *
     * @param event evento de mudança de status
     */
    @EventListener
    @Transactional(readOnly = true)
    public void onOrderStatusChanged(OrderStatusChangedEvent event) {
        log.info("[AUDITORIA] Status do pedido alterado - id: {}, de '{}' para '{}', em: {}",
                event.orderId(), event.oldStatus(), event.newStatus(), event.changedAt());
    }
}
