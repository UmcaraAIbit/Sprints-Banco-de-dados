package com.delivery.app.catalog.entity;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.UuidGenerator;

/**
 * Entidade de produto do catálogo.
 * <p>
 * Mapeia a tabela {@code products}. O preço é armazenado em centavos para
 * evitar problemas de ponto flutuante.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Entity
@Table(name = "products")
public class Product {

    @Id
    @UuidGenerator
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "price_cents", nullable = false)
    private Integer priceCents;

    @Column(name = "available", nullable = false)
    private boolean available = true;

    /**
     * Construtor padrão requerido pelo JPA/Hibernate.
     */
    public Product() {
    }

    /**
     * Constrói um produto.
     *
     * @param name        nome do produto
     * @param description descrição
     * @param priceCents  preço em centavos
     * @param available   disponível para pedido?
     */
    public Product(String name, String description, Integer priceCents, boolean available) {
        this.name = name;
        this.description = description;
        this.priceCents = priceCents;
        this.available = available;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getPriceCents() {
        return priceCents;
    }

    public void setPriceCents(Integer priceCents) {
        this.priceCents = priceCents;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }
}
