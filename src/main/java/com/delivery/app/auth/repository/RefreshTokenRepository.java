package com.delivery.app.auth.repository;

import com.delivery.app.auth.entity.RefreshToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

/**
 * Repositório de dados da entidade {@link RefreshToken}.
 * <p>
 * Componente interno do módulo {@code auth}; não deve ser importado por
 * outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, UUID> {

    /**
     * Busca um refresh token pelo hash.
     *
     * @param tokenHash hash do token
     * @return token encontrado, se existir
     */
    Optional<RefreshToken> findByTokenHash(String tokenHash);

    /**
     * Remove todos os revogados de um usuário.
     *
     * @param userId id do usuário
     */
    void deleteByUserIdAndRevokedTrue(UUID userId);
}
