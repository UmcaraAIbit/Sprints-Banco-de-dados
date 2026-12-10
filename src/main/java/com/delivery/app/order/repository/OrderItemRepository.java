package com.delivery.app.order.repository;

import com.delivery.app.order.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

/**
 * Repositório de dados da entidade {@link OrderItem}.
 * <p>
 * Componente interno do módulo {@code order}; não deve ser importado por
 * outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface OrderItemRepository extends JpaRepository<OrderItem, UUID> {

    /**
     * Busca itens por pedido.
     *
     * @param orderId id do pedido
     * @return lista de itens
     */
    List<OrderItem> findByOrderId(UUID orderId);
}
