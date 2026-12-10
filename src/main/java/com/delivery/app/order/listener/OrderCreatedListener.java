package com.delivery.app.order.listener;

import com.delivery.app.order.event.OrderCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Listener interno do evento {@link OrderCreatedEvent}.
 * <p>
 * Registra um log de auditoria e simula o preparo de uma notificação.
 * Execução é desacoplada do retorno HTTP da criação do pedido.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Component
class OrderCreatedListener {

    private static final Logger log = LoggerFactory.getLogger(OrderCreatedListener.class);

    /**
     * Reage à criação de um pedido.
     *
     * @param event evento de pedido criado
     */
    @EventListener
    @Transactional(readOnly = true)
    public void onOrderCreated(OrderCreatedEvent event) {
        log.info("[AUDITORIA] Pedido criado - id: {}, usuário: {}, total: {} centavos, em: {}",
                event.orderId(), event.userId(), event.totalCents(), event.occurredAt());

        // Simula preparo de notificação (ex.: e-mail/push) via log.
        log.info("[NOTIFICAÇÃO SIMULADA] Enviando confirmação de criação para o usuário {}",
                event.userId());
    }
}
