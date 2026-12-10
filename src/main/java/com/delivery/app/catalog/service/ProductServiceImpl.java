package com.delivery.app.catalog.service;

import com.delivery.app.catalog.CatalogApi;
import com.delivery.app.catalog.ProductResponse;
import com.delivery.app.catalog.entity.Product;
import com.delivery.app.catalog.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

/**
 * Implementação interna do módulo de catálogo.
 * <p>
 * Classe {@code package-private}: não é exposta a outros módulos. O contrato
 * público é a interface {@link CatalogApi}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Service
class ProductServiceImpl implements ProductService, CatalogApi {

    private final ProductRepository productRepository;

    /**
     * Constrói o serviço de catálogo.
     *
     * @param productRepository repositório de produtos
     */
    ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProductResponse> getProduct(UUID productId) {
        return productRepository.findByIdAndAvailable(productId, true)
                .map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProductResponse> findAvailableProduct(UUID productId) {
        return getProduct(productId);
    }

    /**
     * Converte uma entidade {@link Product} em {@link ProductResponse}.
     *
     * @param product entidade de produto
     * @return resposta pública do produto
     */
    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPriceCents(),
                product.isAvailable()
        );
    }
}
