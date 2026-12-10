package com.delivery.app.order.service;

import com.delivery.app.catalog.CatalogApi;
import com.delivery.app.catalog.ProductResponse;
import com.delivery.app.order.OrderService;
import com.delivery.app.order.dto.OrderRequest;
import com.delivery.app.order.dto.OrderResponse;
import com.delivery.app.order.dto.OrderStatusUpdate;
import com.delivery.app.order.dto.OrderItemResponse;
import com.delivery.app.order.entity.Order;
import com.delivery.app.order.entity.OrderItem;
import com.delivery.app.order.event.OrderCreatedEvent;
import com.delivery.app.order.event.OrderStatusChangedEvent;
import com.delivery.app.order.repository.OrderRepository;
import com.delivery.app.shared.BusinessException;
import com.delivery.app.shared.config.SecurityConfig;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Implementação interna do módulo de pedidos.
 * <p>
 * Classe {@code package-private}: não é exposta a outros módulos. O contrato
 * público é a interface {@link OrderService}.
 * <p>
 * Consulta o catálogo exclusivamente através da API pública
 * {@link CatalogApi}, respeitando a fronteira do monolito modular.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Service
class OrderServiceImpl implements OrderService {

    private static final String STATUS_CREATED = "CREATED";
    private static final String STATUS_CONFIRMED = "CONFIRMED";
    private static final String STATUS_PREPARING = "PREPARING";
    private static final String STATUS_DELIVERING = "DELIVERING";
    private static final String STATUS_DELIVERED = "DELIVERED";
    private static final String STATUS_CANCELLED = "CANCELLED";

    private final OrderRepository orderRepository;
    private final CatalogApi catalogApi;
    private final ApplicationEventPublisher eventPublisher;

    /**
     * Constrói o serviço de pedidos.
     *
     * @param orderRepository repositório de pedidos
     * @param catalogApi      API pública do módulo catálogo
     * @param eventPublisher  publicador de eventos de domínio
     */
    OrderServiceImpl(OrderRepository orderRepository,
                     CatalogApi catalogApi,
                     ApplicationEventPublisher eventPublisher) {
        this.orderRepository = orderRepository;
        this.catalogApi = catalogApi;
        this.eventPublisher = eventPublisher;
    }

    @Override
    @Transactional
    public OrderResponse createOrder(OrderRequest request, UUID userId) {
        if (request.items() == null || request.items().isEmpty()) {
            throw new BusinessException(
                    "O pedido deve conter pelo menos um item",
                    org.springframework.http.HttpStatus.BAD_REQUEST,
                    "ORDER_ITEMS_EMPTY"
            );
        }

        // Valida cada item: produto existe, está disponível e quantidade > 0.
        // Os preços são sempre lidos do banco de dados (nunca confia no cliente).
        List<OrderItem> orderItems = request.items().stream()
                .map(itemRequest -> {
                    ProductResponse product = catalogApi.getProduct(itemRequest.productId())
                            .orElseThrow(() -> new BusinessException(
                                    "Produto não encontrado ou indisponível: " + itemRequest.productId(),
                                    org.springframework.http.HttpStatus.BAD_REQUEST,
                                    "PRODUCT_NOT_FOUND_OR_UNAVAILABLE"
                            ));
                    Integer subtotal = product.priceCents() * itemRequest.quantity();
                    return new OrderItem(
                            itemRequest.productId(),
                            itemRequest.quantity(),
                            product.priceCents(),
                            subtotal
                    );
                })
                .collect(Collectors.toList());

        Integer totalCents = orderItems.stream()
                .mapToInt(OrderItem::getSubtotalCents)
                .sum();

        Order order = new Order(userId, STATUS_CREATED, totalCents);
        orderItems.forEach(order::addItem);
        order = orderRepository.save(order);

        // Publica evento de domínio (assíncrono/desacoplado do retorno HTTP).
        eventPublisher.publishEvent(new OrderCreatedEvent(
                order.getId(),
                order.getUserId(),
                order.getTotalCents(),
                Instant.now()
        ));

        return toResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> listByUser(UUID userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> adminList() {
        return orderRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public OrderResponse adminUpdateStatus(UUID orderId, OrderStatusUpdate update) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new BusinessException(
                        "Pedido não encontrado: " + orderId,
                        org.springframework.http.HttpStatus.NOT_FOUND,
                        "ORDER_NOT_FOUND"
                ));

        String oldStatus = order.getStatus();
        String newStatus = validateTransition(oldStatus, update.status());

        order.setStatus(newStatus);
        orderRepository.save(order);

        eventPublisher.publishEvent(new OrderStatusChangedEvent(
                order.getId(),
                oldStatus,
                newStatus,
                Instant.now()
        ));

        return toResponse(order);
    }

    /**
     * Valida a transição de status conforme a máquina de estados.
     *
     * @param oldStatus status atual
     * @param newStatus status desejado
     * @return o novo status, se a transição for válida
     * @throws BusinessException se a transição for inválida
     */
    private String validateTransition(String oldStatus, String newStatus) {
        // Qualquer estado não terminal pode ser cancelado pelo admin.
        if (STATUS_CANCELLED.equals(newStatus)) {
            if (isTerminal(oldStatus)) {
                throw new BusinessException(
                        "Não é possível cancelar um pedido já finalizado",
                        org.springframework.http.HttpStatus.BAD_REQUEST,
                        "INVALID_TRANSITION_TO_CANCELLED"
                    );
            }
            return STATUS_CANCELLED;
        }

        return switch (oldStatus) {
            case STATUS_CREATED -> {
                if (STATUS_CONFIRMED.equals(newStatus)) yield STATUS_CONFIRMED;
                throw new BusinessException(
                        "Transição inválida de " + oldStatus + " para " + newStatus,
                        org.springframework.http.HttpStatus.BAD_REQUEST,
                        "INVALID_TRANSITION"
                    );
            }
            case STATUS_CONFIRMED -> {
                if (STATUS_PREPARING.equals(newStatus)) yield STATUS_PREPARING;
                throw new BusinessException(
                        "Transição inválida de " + oldStatus + " para " + newStatus,
                        org.springframework.http.HttpStatus.BAD_REQUEST,
                        "INVALID_TRANSITION"
                    );
            }
            case STATUS_PREPARING -> {
                if (STATUS_DELIVERING.equals(newStatus)) yield STATUS_DELIVERING;
                throw new BusinessException(
                        "Transição inválida de " + oldStatus + " para " + newStatus,
                        org.springframework.http.HttpStatus.BAD_REQUEST,
                        "INVALID_TRANSITION"
                    );
            }
            case STATUS_DELIVERING -> {
                if (STATUS_DELIVERED.equals(newStatus)) yield STATUS_DELIVERED;
                throw new BusinessException(
                        "Transição inválida de " + oldStatus + " para " + newStatus,
                        org.springframework.http.HttpStatus.BAD_REQUEST,
                        "INVALID_TRANSITION"
                    );
            }
            default -> throw new BusinessException(
                    "Pedido já está em estado terminal: " + oldStatus,
                    org.springframework.http.HttpStatus.BAD_REQUEST,
                    "INVALID_TRANSITION"
                );
        };
    }

    private boolean isTerminal(String status) {
        return STATUS_DELIVERED.equals(status) || STATUS_CANCELLED.equals(status);
    }

    /**
     * Converte uma entidade {@link Order} em {@link OrderResponse}.
     *
     * @param order entidade de pedido
     * @response resposta pública do pedido
     */
    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getProductId(),
                        item.getQuantity(),
                        item.getUnitPriceCents(),
                        item.getSubtotalCents()
                ))
                .collect(Collectors.toList());

        return new OrderResponse(
                order.getId(),
                order.getUserId(),
                order.getStatus(),
                order.getTotalCents(),
                items,
                order.getCreatedAt(),
                order.getUpdatedAt()
        );
    }
}
