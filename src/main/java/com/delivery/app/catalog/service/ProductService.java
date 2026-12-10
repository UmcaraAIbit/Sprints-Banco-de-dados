package com.delivery.app.catalog.service;

import com.delivery.app.catalog.CatalogApi;
import com.delivery.app.catalog.ProductResponse;

import java.util.Optional;
import java.util.UUID;

/**
 * API pública do serviço de catálogo (implícita via {@link CatalogApi}).
 * <p>
 * Declara as operações de consulta de produtos usadas pelo módulo order.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface ProductService {

    /**
     * Busca um produto disponível pelo id.
     *
     * @param productId id do produto
     * @return produto, se existir e estiver disponível
     */
    Optional<ProductResponse> findAvailableProduct(UUID productId);
}
