package com.delivery.app.order.repository;

import com.delivery.app.order.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Repositório de dados da entidade {@link Order}.
 * <p>
 * Componente interno do módulo {@code order}; não deve ser importado por
 * outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface OrderRepository extends JpaRepository<Order, UUID> {

    /**
     * Busca pedidos por usuário.
     *
     * @param userId id do usuário
     * @return lista de pedidos
     */
    List<Order> findByUserId(UUID userId);

    /**
     * Busca um pedido pelo id.
     *
     * @param id id do pedido
     * @return pedido, se existir
     */
    Optional<Order> findById(UUID id);
}
