package com.delivery.app.auth.event;

import java.time.Instant;
import java.util.UUID;

/**
 * Evento de domínio publicado quando um novo usuário é cadastrado.
 * <p>
 * É um record imutável, nomeado no tempo passado, conforme convenção de
 * eventos de domínio. Outros módulos (ex.: {@code order}) podem consumir
 * este evento via {@code @ApplicationModuleListener} para, por exemplo,
 * criar perfis de cliente ou disparar boas-vindas.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public record UserRegisteredEvent(
        UUID userId,
        String email,
        String role,
        Instant occurredAt
) {
}
