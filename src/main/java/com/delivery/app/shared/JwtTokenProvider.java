package com.delivery.app.shared;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import com.delivery.app.shared.config.JwtConfig;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Provedor de tokens JWT.
 * <p>
 * Gera, assina, valida e extrai informações de Access Tokens (validade 2h) e
 * Refresh Tokens (validade 7 dias). O assunto ({@code sub}) do token é o
 * identificador do usuário ({@link java.util.UUID}), evitando que outros
 * módulos precisem consultar o módulo auth para obter o id do usuário logado.
 * <p>
 * As autoridades (roles e permissões customizadas) são armazenadas como uma
 * lista de strings na claim {@code authorities}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Component
public class JwtTokenProvider {

    private final SecretKey key;
    private final long accessExpirationMs;
    private final long refreshExpirationMs;
    private final String issuer;

    /**
     * Constrói o provedor com as configurações de JWT.
     *
     * @param jwtConfig configurações de JWT (segredo, expirações, emissor)
     */
    public JwtTokenProvider(JwtConfig jwtConfig) {
        this.key = Keys.hmacShaKeyFor(jwtConfig.getSecret().getBytes(StandardCharsets.UTF_8));
        this.accessExpirationMs = jwtConfig.getAccessExpirationMs();
        this.refreshExpirationMs = jwtConfig.getRefreshExpirationMs();
        this.issuer = jwtConfig.getIssuer();
    }

    /**
     * Gera um Access Token para o usuário autenticado.
     *
     * @param userDetails dados do usuário autenticado
     * @return JWT assinado e com expiração de 2 horas
     */
    public String generateAccessToken(UserDetails userDetails) {
        return buildToken(userDetails, accessExpirationMs, "access");
    }

    /**
     * Gera um Refresh Token para o usuário autenticado.
     *
     * @param userDetails dados do usuário autenticado
     * @return JWT assinado e com expiração de 7 dias
     */
    public String generateRefreshToken(UserDetails userDetails) {
        return buildToken(userDetails, refreshExpirationMs, "refresh");
    }

    /**
     * Valida se o token é válido para o usuário informado.
     *
     * @param token       token JWT a ser validado
     * @param userDetails dados do usuário (para comparação de subject)
     * @return {@code true} se o token é válido e não expirado para o usuário
     */
    public boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractSubject(token);
        return username.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }

    /**
     * Extrai o subject (id do usuário) do token.
     *
     * @param token token JWT
     * @return subject do token
     */
    public String extractSubject(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    /**
     * Extrai as autoridades concedidas ao titular do token.
     *
     * @param token token JWT
     * @return lista de {@link GrantedAuthority}
     */
    public List<GrantedAuthority> extractAuthorities(String token) {
        List<String> roles = extractClaim(token, claims -> claims.get("authorities", List.class));
        if (roles == null) {
            return List.of();
        }
        return roles.stream()
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());
    }

    /**
     * Verifica se o token expirou.
     *
     * @param token token JWT
     * @return {@code true} se expirado
     */
    public boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    /**
     * Extrai a data de expiração do token.
     *
     * @param token token JWT
     * @return data de expiração
     */
    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private <T> T extractClaim(String token, java.util.function.Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    private String buildToken(UserDetails userDetails, long expirationMs, String type) {
        Date now = new Date();
        Date validity = new Date(now.getTime() + expirationMs);

        List<String> authorities = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        return Jwts.builder()
                .setSubject(userDetails.getUsername()) // id do usuário (UUID)
                .claim("email", userDetails.getUsername()) // mantido para compatibilidade; subject já é o id
                .claim("authorities", authorities)
                .claim("type", type)
                .setIssuer(issuer)
                .setIssuedAt(now)
                .setExpiration(validity)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }
}
