package com.delivery.app.order.controller;

import com.delivery.app.order.OrderService;
import com.delivery.app.order.dto.OrderRequest;
import com.delivery.app.order.dto.OrderResponse;
import com.delivery.app.order.dto.OrderStatusUpdate;
import com.delivery.app.shared.config.SecurityConfig;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;

import org.springframework.security.access.prepost.PreAuthorize;

/**
 * Controlador de pedidos.
 * <p>
 * Expõe endpoints de criação, consulta (própria e admin) e atualização de
 * status. A autorização é feita com {@code @PreAuthorize} utilizando as
 * authorities definidas em {@link SecurityConfig}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@RestController
@RequestMapping("/api/orders")
@Validated
@Tag(name = "Pedidos", description = "Criação, consulta e atualização de status de pedidos")
public class OrderController {

    private final OrderService orderService;

    /**
     * Constrói o controlador.
     *
     * @param orderService API pública do módulo order
     */
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * Cria um novo pedido para o usuário autenticado.
     *
     * @param userDetails dados do usuário autenticado (subject = id do usuário)
     * @param request     itens do pedido
     * @return pedido criado (201)
     */
    @Operation(
            summary = "Criação de pedido",
            description = "Cria um novo pedido para o usuário autenticado. " +
                    "Valida a disponibilidade dos produtos e calcula o total com base " +
                    "nos preços vigentes no banco de dados.",
            security = @SecurityRequirement(name = "bearerAuth")
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Pedido criado",
                    content = @Content(schema = @Schema(implementation = OrderResponse.class))),
            @ApiResponse(responseCode = "400", description = "Itens inválidos ou produtos indisponíveis"),
            @ApiResponse(responseCode = "401", description = "Usuário não autenticado")
    })
    @PostMapping
    @PreAuthorize("hasAuthority('" + SecurityConfig.ORDER_CREATE + "')")
    public ResponseEntity<OrderResponse> createOrder(
            @Parameter(hidden = true) @AuthenticationPrincipal UserDetails userDetails,
            @Parameter(description = "Itens do pedido", required = true)
            @Valid @RequestBody OrderRequest request) {
        UUID userId = UUID.fromString(userDetails.getUsername());
        OrderResponse response = orderService.createOrder(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Lista os pedidos do usuário autenticado.
     *
     * @param userDetails dados do usuário autenticado
     * @return lista de pedidos do usuário
     */
    @Operation(
            summary = "Lista pedidos do usuário",
            description = "Retorna todos os pedidos do usuário autenticado.",
            security = @SecurityRequirement(name = "bearerAuth")
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Lista de pedidos",
                    content = @Content(schema = @Schema(implementation = OrderResponse.class))),
            @ApiResponse(responseCode = "401", description = "Usuário não autenticado")
    })
    @GetMapping
    @PreAuthorize("hasAuthority('" + SecurityConfig.ORDER_LIST_OWN + "')")
    public ResponseEntity<List<OrderResponse>> listByUser(
            @Parameter(hidden = true) @AuthenticationPrincipal UserDetails userDetails) {
        UUID userId = UUID.fromString(userDetails.getUsername());
        List<OrderResponse> response = orderService.listByUser(userId);
        return ResponseEntity.ok(response);
    }

    /**
     * Lista todos os pedidos (apenas administradores).
     *
     * @return lista de todos os pedidos
     */
    @Operation(
            summary = "Lista todos os pedidos (admin)",
            description = "Retorna todos os pedidos do sistema. Requer autoridade de administrador.",
            security = @SecurityRequirement(name = "bearerAuth")
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Lista de todos os pedidos"),
            @ApiResponse(responseCode = "403", description = "Acesso negado (não é admin)"),
            @ApiResponse(responseCode = "401", description = "Usuário não autenticado")
    })
    @GetMapping("/admin")
    @PreAuthorize("hasAuthority('" + SecurityConfig.ORDER_ADMIN_LIST + "')")
    public ResponseEntity<List<OrderResponse>> adminList() {
        List<OrderResponse> response = orderService.adminList();
        return ResponseEntity.ok(response);
    }

    /**
     * Atualiza o status de um pedido (apenas administradores).
     *
     * @param orderId id do pedido
     * @param update  novo status
     * @return pedido atualizado
     */
    @Operation(
            summary = "Atualiza status do pedido (admin)",
            description = "Atualiza o status de um pedido respeitando a máquina de estados. " +
                    "Requer autoridade de administrador.",
            security = @SecurityRequirement(name = "bearerAuth")
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Status atualizado",
                    content = @Content(schema = @Schema(implementation = OrderResponse.class))),
            @ApiResponse(responseCode = "400", description = "Transição de status inválida"),
            @ApiResponse(responseCode = "403", description = "Acesso negado"),
            @ApiResponse(responseCode = "404", description = "Pedido não encontrado"),
            @ApiResponse(responseCode = "401", description = "Usuário não autenticado")
    })
    @PatchMapping("/{orderId}/status")
    @PreAuthorize("hasAuthority('" + SecurityConfig.ORDER_STATUS_UPDATE + "')")
    public ResponseEntity<OrderResponse> updateStatus(
            @Parameter(description = "ID do pedido", required = true)
            @PathVariable UUID orderId,
            @Parameter(description = "Novo status", required = true)
            @Valid @RequestBody OrderStatusUpdate update) {
        OrderResponse response = orderService.adminUpdateStatus(orderId, update);
        return ResponseEntity.ok(response);
    }
}
