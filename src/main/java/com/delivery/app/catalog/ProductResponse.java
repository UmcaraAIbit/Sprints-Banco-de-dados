package com.delivery.app.catalog;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Resposta pública de um produto.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record ProductResponse(
        UUID id,
        String name,
        String description,
        Integer priceCents,
        boolean available
) {
}
