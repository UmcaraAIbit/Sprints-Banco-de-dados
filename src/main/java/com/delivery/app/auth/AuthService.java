package com.delivery.app.auth;

import com.delivery.app.auth.dto.AuthResponse;
import com.delivery.app.auth.dto.LoginRequest;
import com.delivery.app.auth.dto.RefreshRequest;
import com.delivery.app.auth.dto.RegisterRequest;
import com.delivery.app.auth.dto.UserResponse;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

/**
 * API pública do módulo de autenticação.
 * <p>
 * Este é o único contrato exposto pelo módulo {@code auth} para os demais
 * módulos. Qualquer interação com autenticação, cadastro, tokens e revogação
 * deve ser feita através desta interface. Implementações internas são
 * {@code package-private} e não são visíveis a outros módulos.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public interface AuthService extends UserDetailsService {

    /**
     * Cadastra um novo usuário comum (cliente).
     *
     * @param request dados de cadastro (email e senha)
     * @return resposta contendo os dados do usuário criado (sem senha)
     * @throws BusinessException se o email já estiver cadastrado
     */
    UserResponse register(RegisterRequest request);

    /**
     * Autentica um usuário e retorna um par de tokens (Access + Refresh).
     * A mensagem de erro é genérica para não revelar se o email existe.
     *
     * @param request email e senha do usuário
     * @return resposta com Access Token (2h) e Refresh Token (7d)
     * @throws BusinessException se as credenciais forem inválidas ou o usuário estiver desabilitado
     */
    AuthResponse login(LoginRequest request);

    /**
     * Renova o par de tokens usando um Refresh Token válido e não revogado.
     *
     * @param request refresh token válido
     * @return novo par de tokens
     * @throws BusinessException se o refresh token for inválido, expirado ou revogado
     */
    AuthResponse refresh(RefreshRequest request);

    /**
     * Revoga (invalida) o refresh token informado (logout).
     *
     * @param refreshToken token a ser revogado
     * @throws BusinessException se o token não for encontrado
     */
    void logout(String refreshToken);
}
