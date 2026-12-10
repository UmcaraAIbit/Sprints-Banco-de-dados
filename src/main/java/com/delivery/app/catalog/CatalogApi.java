package com.delivery.app.catalog;



import java.util.Optional;
import java.util.UUID;

/**
 * API pública do módulo de catálogo.
 * <p>
 * Exposição mínima de produtos para que o módulo {@code order} possa
 * validar existência e disponibilidade de produtos ao criar pedidos, sem
 * acessar componentes internos do catálogo.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface CatalogApi {

    /**
     * Busca um produto pelo id, apenas se estiver disponível.
     *
     * @param productId id do produto
     * @return dados do produto, se existir e estiver disponível
     */
    Optional<ProductResponse> getProduct(UUID productId);
}
