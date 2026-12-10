package com.delivery.app.order;

import com.delivery.app.order.dto.OrderRequest;
import com.delivery.app.order.dto.OrderResponse;
import com.delivery.app.order.dto.OrderStatusUpdate;

import java.util.List;
import java.util.UUID;

/**
 * API pública do módulo de pedidos.
 * <p>
 * Este é o único contrato exposto pelo módulo {@code order} para os demais
 * módulos e para a camada de controle. Implementações internas são
 * {@code package-private} e não são visíveis a outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface OrderService {

    /**
     * Cria um novo pedido para o usuário autenticado.
     * <p>
     * O fluxo é: valida os itens (existência e disponibilidade dos produtos),
     * calcula subtotais e total com base nos preços vigentes no banco de dados
     * (nunca confia no preço enviado pelo cliente), persiste pedido e itens em
     * uma única transação e publica {@link com.delivery.app.order.event.OrderCreatedEvent}.
     *
     * @param request  itens do pedido (productId e quantidade)
     * @param userId   id do usuário autenticado (extraído do JWT)
     * @return pedido criado com status {@code CREATED}
     * @throws BusinessException se o usuário não existir, a lista de itens estiver vazia,
     *                           algum produto não estiver disponível ou a quantidade for inválida
     */
    OrderResponse createOrder(OrderRequest request, UUID userId);

    /**
     * Lista os pedidos de um usuário específico.
     *
     * @param userId id do usuário
     * @return lista de pedidos do usuário
     */
    List<OrderResponse> listByUser(UUID userId);

    /**
     * Lista todos os pedidos (apenas administradores).
     *
     * @return lista de todos os pedidos
     */
    List<OrderResponse> adminList();

    /**
     * Atualiza o status de um pedido (apenas administradores).
     * <p>
     * A transição deve respeitar a máquina de estados:
     * CREATED → CONFIRMED → PREPARING → DELIVERING → DELIVERED.
     * Qualquer estado não terminal pode ir para CANCELLED.
     *
     * @param orderId id do pedido
     * @param update  novo status
     * @return pedido atualizado
     * @throws BusinessException se o pedido não existir ou a transição for inválida
     */
    OrderResponse adminUpdateStatus(UUID orderId, OrderStatusUpdate update);
}
