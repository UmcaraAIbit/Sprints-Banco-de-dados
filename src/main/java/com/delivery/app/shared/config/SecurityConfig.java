package com.delivery.app.shared.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.delivery.app.shared.JwtTokenProvider;

import java.util.Collections;

/**
 * Configuração de segurança da aplicação.
 * <p>
 * Define:
 * <ul>
 *   <li>Sessões stateless (sem sessão HTTP).</li>
 *   <li>CSRF desabilitado (API stateless com Bearer Token).</li>
 *   <li>CORS não configurado (desabilitado por padrão).</li>
 *   <li>Filtro JWT executado antes do {@link UsernamePasswordAuthenticationFilter}.</li>
 *   <li>Autorização baseada em authorities ({@code @PreAuthorize}).</li>
 * </ul>
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    // ---------- Authorities (permissões granulares) ----------
    public static final String ORDER_CREATE = "ORDER_CREATE";
    public static final String ORDER_LIST_OWN = "ORDER_LIST_OWN";
    public static final String ORDER_ADMIN_LIST = "ORDER_ADMIN_LIST";
    public static final String ORDER_STATUS_UPDATE = "ORDER_STATUS_UPDATE";

    /**
     * Codificador de senhas usando BCrypt.
     *
     * @return instância de {@link PasswordEncoder}
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Filtro de autenticação JWT.
     *
     * @param tokenProvider         provedor de JWT
     * @param userDetailsService    serviço de dados do usuário
     * @return filtro configurado
     */
    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter(JwtTokenProvider tokenProvider,
                                                           UserDetailsService userDetailsService) {
        return new JwtAuthenticationFilter(tokenProvider, userDetailsService);
    }

    /**
     * Gerenciador de autenticação baseado em {@link DaoAuthenticationProvider}.
     *
     * @param userDetailsService serviço de dados do usuário
     * @param passwordEncoder    codificador de senha
     * @return {@link AuthenticationManager}
     */
    @Bean
    public AuthenticationManager authenticationManager(UserDetailsService userDetailsService,
                                                       PasswordEncoder passwordEncoder) {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder);
        return new ProviderManager(Collections.singletonList(provider));
    }

    /**
     * Define a cadeia de filtros de segurança.
     *
     * @param http                {@link HttpSecurity}
     * @param jwtFilter           filtro JWT
     * @return cadeia de segurança configurada
     * @throws Exception em caso de erro de configuração
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http,
                                           JwtAuthenticationFilter jwtFilter) throws Exception {
        http
                // Estateless: não cria nem usa sessões HTTP.
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                // CSRF desabilitado: API stateless com Bearer Token.
                .csrf(csrf -> csrf.disable())

                // CORS não configurado: backend puro sem frontend.
                .cors(cors -> cors.disable())

                // Autorização por endpoints.
                .authorizeHttpRequests(auth -> auth
                        // Autenticação: livre.
                        .requestMatchers("/api/auth/**").permitAll()

                        // Documentação da API: livre (Swagger UI).
                        .requestMatchers(
                                "/v3/api-docs/**",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/api-docs/**"
                        ).permitAll()

                        // Pedidos: apenas usuários autenticados com a autoridade adequada.
                        .requestMatchers("/api/orders").hasAnyAuthority(ORDER_CREATE, ORDER_LIST_OWN)
                        .requestMatchers("/api/orders/admin/**").hasAuthority(ORDER_ADMIN_LIST)
                        .requestMatchers("/api/orders/**").hasAnyAuthority(ORDER_LIST_OWN, ORDER_STATUS_UPDATE)

                        // Catálogo: leitura livre (consulta de produtos).
                        .requestMatchers("/api/catalog/**").permitAll()

                        // Qualquer outra requisição requer autenticação.
                        .anyRequest().authenticated()
                )

                // Adiciona o filtro JWT antes do filtro padrão de autenticação.
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
