package com.delivery.app.shared;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Serviço simples de controle de tentativas de login (rate limiting).
 * <p>
 * Armazena em memória o número de tentativas falhas por email e o instante
 * do bloqueio. Após o limite configurado, o email fica bloqueado por um
 * período. Destinado a ambientes de desenvolvimento/teste; em produção
 * recomenda-se usar Redis.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public class LoginAttemptService {

    public static final int MAX_ATTEMPTS = 5;
    public static final long BLOCK_DURATION_MINUTES = 15;

    private final ConcurrentMap<String, AtomicInteger> attempts = new ConcurrentHashMap<>();
    private final ConcurrentMap<String, Instant> blockUntil = new ConcurrentHashMap<>();

    /**
     * Verifica se o email está bloqueado por excesso de tentativas.
     *
     * @param email email do usuário
     * @return {@code true} se estiver bloqueado
     */
    public boolean isBlocked(String email) {
        Instant block = blockUntil.get(email);
        if (block == null) {
            return false;
        }
        if (Instant.now().isAfter(block)) {
            blockUntil.remove(email);
            attempts.remove(email);
            return false;
        }
        return true;
    }

    /**
     * Registra uma tentativa de login falha.
     *
     * @param email email do usuário
     */
    public void loginFailed(String email) {
        if (isBlocked(email)) {
            return;
        }
        attempts.computeIfAbsent(email, k -> new AtomicInteger()).incrementAndGet();
        if (attempts.get(email).get() >= MAX_ATTEMPTS) {
            blockUntil.put(email, Instant.now().plusSeconds(BLOCK_DURATION_MINUTES * 60));
        }
    }

    /**
     * Registra um login bem-sucedido, limpando o contador de falhas.
     *
     * @param email email do usuário
     */
    public void loginSucceeded(String email) {
        attempts.remove(email);
        blockUntil.remove(email);
    }
}
