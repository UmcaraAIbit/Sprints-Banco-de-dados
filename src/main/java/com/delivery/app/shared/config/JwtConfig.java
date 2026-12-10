package com.delivery.app.shared.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.time.Duration;

/**
 * Configurações centralizadas de JWT.
 * <p>
 * Os valores são lidos do {@code application.yml} sob o prefixo {@code jwt}.
 * O segredo deve ser fornecido via variável de ambiente em produção
 * (ex.: {@code JWT_SECRET}), nunca comitado em código.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Component
@ConfigurationProperties(prefix = "jwt")
public class JwtConfig {

    private String secret = "change-me-in-production-min-256-bits-secret";
    private long accessExpirationMs = Duration.ofHours(2).toMillis();      // 2 horas
    private long refreshExpirationMs = Duration.ofDays(7).toMillis();      // 7 dias
    private String issuer = "delivery-app";

    /**
     * Retorna a chave secreta usada para assinar e validar os tokens JWT.
     *
     * @return segredo do JWT
     */
    public String getSecret() {
        return secret;
    }

    /**
     * Define a chave secreta do JWT.
     *
     * @param secret nova chave secreta
     */
    public void setSecret(String secret) {
        this.secret = secret;
    }

    /**
     * Retorna o tempo de expiração do Access Token em milissegundos.
     *
     * @param expiração em ms
     */
    public long getAccessExpirationMs() {
        return accessExpirationMs;
    }

    /**
     * Define o tempo de expiração do Access Token.
     *
     * @param accessExpirationMs expiração em ms
     */
    public void setAccessExpirationMs(long accessExpirationMs) {
        this.accessExpirationMs = accessExpirationMs;
    }

    /**
     * Retorna o tempo de expiração do Refresh Token em milissegundos.
     *
     * @param expiração em ms
     */
    public long getRefreshExpirationMs() {
        return refreshExpirationMs;
    }

    /**
     * Define o tempo de expiração do Refresh Token.
     *
     * @param refreshExpirationMs expiração em ms
     */
    public void setRefreshExpirationMs(long refreshExpirationMs) {
        this.refreshExpirationMs = refreshExpirationMs;
    }

    /**
     * Retorna o emissor (issuer) do token.
     *
     * @return emissor
     */
    public String getIssuer() {
        return issuer;
    }

    /**
     * Define o emissor do token.
     *
     * @param issuer novo emissor
     */
    public void setIssuer(String issuer) {
        this.issuer = issuer;
    }
}
