package com.delivery.app.catalog.repository;

import com.delivery.app.catalog.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

/**
 * Repositório de dados da entidade {@link Product}.
 * <p>
 * Componente interno do módulo {@code catalog}; não deve ser importado por
 * outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface ProductRepository extends JpaRepository<Product, UUID> {

    /**
     * Busca um produto pelo id, apenas se estiver disponível.
     *
     * @param id       id do produto
     * @param available disponibilidade
     * @return produto, se existir e corresponder à disponibilidade
     */
    Optional<Product> findByIdAndAvailable(UUID id, boolean available);
}
