package com.delivery.app.shared.config;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import com.delivery.app.shared.JwtTokenProvider;

import java.io.IOException;

/**
 * Filtro de autenticação JWT.
 * <p>
 * Executado uma vez por requisição. Extrai o Bearer token do cabeçalho
 * {@code Authorization}, valida-o com o {@link JwtTokenProvider} e, se válido,
 * popula o {@link SecurityContextHolder} com um token de autenticação contendo
 * as autoridades do usuário.
 * <p>
 * O filtro é estateless: não cria sessões HTTP.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String HEADER = "Authorization";
    private static final String PREFIX = "Bearer ";

    private final JwtTokenProvider tokenProvider;
    private final org.springframework.security.core.userdetails.UserDetailsService userDetailsService;

    /**
     * Constrói o filtro.
     *
     * @param tokenProvider       provedor de JWT
     * @param userDetailsService  serviço de carregamento de dados do usuário
     */
    public JwtAuthenticationFilter(JwtTokenProvider tokenProvider,
                                   org.springframework.security.core.userdetails.UserDetailsService userDetailsService) {
        this.tokenProvider = tokenProvider;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        final String header = request.getHeader(HEADER);
        if (header == null || !header.startsWith(PREFIX)) {
            filterChain.doFilter(request, response);
            return;
        }

        final String token = header.substring(PREFIX.length());
        try {
            final String userId = tokenProvider.extractSubject(token);
            if (userId != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = this.userDetailsService.loadUserByUsername(userId);
                if (tokenProvider.validateToken(token, userDetails)) {
                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities());
                    authToken.setDetails(
                            new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }
        } catch (Exception ex) {
            // Token inválido: limpa o contexto e continua sem autenticação.
            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }
}
