package com.delivery.app.auth.repository;

import com.delivery.app.auth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

/**
 * Repositório de dados da entidade {@link User}.
 * <p>
 * Componente interno do módulo {@code auth}; não deve ser importado por
 * outros módulos. O acesso externo é feito exclusivamente através da API
 * pública {@link com.delivery.app.auth.AuthService}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface UserRepository extends JpaRepository<User, UUID> {

    /**
     * Busca um usuário pelo email.
     *
     * @param email email do usuário
     * @return usuário encontrado, se existir
     */
    Optional<User> findByEmail(String email);

    /**
     * Verifica se já existe um usuário com o email informado.
     *
     * @param email email a ser verificado
     * @return {@code true} se existir
     */
    boolean existsByEmail(String email);
}
