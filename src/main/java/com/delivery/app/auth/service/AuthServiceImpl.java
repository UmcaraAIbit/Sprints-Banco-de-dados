package com.delivery.app.auth.service;

import com.delivery.app.auth.AuthService;
import com.delivery.app.auth.dto.AuthResponse;
import com.delivery.app.auth.dto.RegisterRequest;
import com.delivery.app.auth.dto.LoginRequest;
import com.delivery.app.auth.dto.RefreshRequest;
import com.delivery.app.auth.dto.UserResponse;
import com.delivery.app.auth.entity.RefreshToken;
import com.delivery.app.auth.entity.User;
import com.delivery.app.auth.event.UserRegisteredEvent;
import com.delivery.app.auth.repository.RefreshTokenRepository;
import com.delivery.app.auth.repository.UserRepository;
import com.delivery.app.shared.BusinessException;
import com.delivery.app.shared.JwtTokenProvider;
import com.delivery.app.shared.LoginAttemptService;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Implementação interna do módulo de autenticação.
 * <p>
 * Classe {@code package-private}: não é exposta a outros módulos. O contrato
 * público é a interface {@link AuthService}.
 * <p>
 * Também implementa {@link UserDetailsService} para integração com o
 * Spring Security. O subject do JWT é o identificador do usuário (UUID).
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Service
class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final ApplicationEventPublisher eventPublisher;
    private final LoginAttemptService loginAttemptService;

    /**
     * Constrói o serviço de autenticação.
     *
     * @param userRepository        repositório de usuários
     * @param refreshTokenRepository repositório de refresh tokens
     * @param passwordEncoder       codificador de senha (BCrypt)
     * @param jwtTokenProvider      provedor de JWT
     * @param eventPublisher        publicador de eventos de domínio
     * @param loginAttemptService   serviço de controle de tentativas de login
     */
    AuthServiceImpl(UserRepository userRepository,
                    RefreshTokenRepository refreshTokenRepository,
                    PasswordEncoder passwordEncoder,
                    JwtTokenProvider jwtTokenProvider,
                    ApplicationEventPublisher eventPublisher,
                    LoginAttemptService loginAttemptService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
        this.eventPublisher = eventPublisher;
        this.loginAttemptService = loginAttemptService;
    }

    @Override
    @Transactional
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BusinessException(
                    "Email já cadastrado",
                    org.springframework.http.HttpStatus.CONFLICT,
                    "EMAIL_ALREADY_EXISTS"
            );
        }

        User user = new User(
                request.email(),
                passwordEncoder.encode(request.password()),
                User.Role.USER
        );
        user = userRepository.save(user);

        // Publica evento de domínio para que outros módulos reajam (ex.: criar perfil de cliente).
        eventPublisher.publishEvent(new UserRegisteredEvent(
                user.getId(),
                user.getEmail(),
                user.getRole().name(),
                Instant.now()
        ));

        return toResponse(user);
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new BusinessException(
                        "Credenciais inválidas",
                        org.springframework.http.HttpStatus.UNAUTHORIZED,
                        "INVALID_CREDENTIALS"
                ));

        // Mensagem genérica: não revela se o email existe nem se a senha está errada.
        if (!passwordEncoder.matches(request.password(), user.getPasswordHash()) || !user.isEnabled()) {
            loginAttemptService.loginFailed(request.email());
            throw new BusinessException(
                    "Credenciais inválidas",
                    org.springframework.http.HttpStatus.UNAUTHORIZED,
                    "INVALID_CREDENTIALS"
            );
        }

        loginAttemptService.loginSucceeded(request.email());

        UserDetails userDetails = org.springframework.security.core.userdetails.User
                .withUsername(user.getId().toString()) // subject = id do usuário
                .password(user.getPasswordHash())
                .authorities(mapAuthorities(user.getRole()))
                .build();

        String accessToken = jwtTokenProvider.generateAccessToken(userDetails);
        String refreshToken = jwtTokenProvider.generateRefreshToken(userDetails);

        // Persiste o refresh token (hash) para permitir revogação (logout).
        saveRefreshToken(user, refreshToken);

        return new AuthResponse(accessToken, refreshToken, "Bearer");
    }

    @Override
    @Transactional
    public AuthResponse refresh(RefreshRequest request) {
        String tokenHash = hashToken(request.refreshToken());

        RefreshToken stored = refreshTokenRepository.findByTokenHash(tokenHash)
                .orElseThrow(() -> new BusinessException(
                        "Refresh token inválido",
                        org.springframework.http.HttpStatus.UNAUTHORIZED,
                        "INVALID_REFRESH_TOKEN"
                ));

        if (stored.isRevoked()) {
            throw new BusinessException(
                    "Refresh token revogado",
                    org.springframework.http.HttpStatus.UNAUTHORIZED,
                    "REFRESH_TOKEN_REVOKED"
                );
        }

        if (stored.getExpiresAt().isBefore(Instant.now())) {
            throw new BusinessException(
                    "Refresh token expirado",
                    org.springframework.http.HttpStatus.UNAUTHORIZED,
                    "REFRESH_TOKEN_EXPIRED"
                );
        }

        User user = stored.getUser();
        if (!user.isEnabled()) {
            throw new BusinessException(
                    "Usuário desabilitado",
                    org.springframework.http.HttpStatus.FORBIDDEN,
                    "USER_DISABLED"
                );
        }

        // Revoga o token antigo (rotação de refresh token).
        stored.setRevoked(true);
        refreshTokenRepository.save(stored);

        UserDetails userDetails = org.springframework.security.core.userdetails.User
                .withUsername(user.getId().toString())
                .password(user.getPasswordHash())
                .authorities(mapAuthorities(user.getRole()))
                .build();

        String newAccessToken = jwtTokenProvider.generateAccessToken(userDetails);
        String newRefreshToken = jwtTokenProvider.generateRefreshToken(userDetails);

        saveRefreshToken(user, newRefreshToken);

        return new AuthResponse(newAccessToken, newRefreshToken, "Bearer");
    }

    @Override
    @Transactional
    public void logout(String refreshToken) {
        String tokenHash = hashToken(refreshToken);
        refreshTokenRepository.findByTokenHash(tokenHash)
                .ifPresent(token -> {
                    token.setRevoked(true);
                    refreshTokenRepository.save(token);
                });
    }

    @Override
    public UserDetails loadUserByUsername(String username) {
        // username aqui é o id do usuário (UUID), conforme definido no JWT.
        User user = userRepository.findById(UUID.fromString(username))
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado"));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getId().toString())
                .password(user.getPasswordHash())
                .authorities(mapAuthorities(user.getRole()))
                .build();
    }

    /**
     * Mapeia o papel do usuário para autoridades do Spring Security.
     * Usuários comuns recebem ORDER_CREATE e ORDER_LIST_OWN.
     * Administradores recebem todas as autoridades.
     *
     * @param role papel do usuário
     * @return lista de autoridades
     */
    private java.util.List<SimpleGrantedAuthority> mapAuthorities(User.Role role) {
        switch (role) {
            case ADMIN:
                return List.of(
                        new SimpleGrantedAuthority("ROLE_ADMIN"),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_CREATE),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_LIST_OWN),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_ADMIN_LIST),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_STATUS_UPDATE)
                );
            case USER:
            default:
                return List.of(
                        new SimpleGrantedAuthority("ROLE_USER"),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_CREATE),
                        new SimpleGrantedAuthority(com.delivery.app.shared.config.SecurityConfig.ORDER_LIST_OWN)
                );
        }
    }

    /**
     * Gera o hash SHA-256 de um token para armazenamento seguro.
     *
     * @param token token em texto plano
     * @return hash do token
     */
    private String hashToken(String token) {
        try {
            java.security.MessageDigest digest = java.security.MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(token.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (java.security.NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 não disponível", e);
        }
    }

    /**
     * Persiste um novo refresh token para o usuário.
     *
     * @param user          usuário proprietário
     * @param refreshToken  token em texto plano
     */
    private void saveRefreshToken(User user, String refreshToken) {
        Instant expiresAt = Instant.now().plusSeconds(7 * 24 * 60 * 60); // 7 dias
        RefreshToken token = new RefreshToken(user, hashToken(refreshToken), expiresAt);
        refreshTokenRepository.save(token);
    }

    /**
     * Converte uma entidade {@link User} em {@link UserResponse}.
     *
     * @param user entidade de usuário
     * @return resposta pública (sem senha)
     */
    private UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getEmail(),
                user.getRole().name(),
                user.isEnabled(),
                user.getCreatedAt()
        );
    }
}
