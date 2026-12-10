package com.delivery.app.shared.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuração da documentação OpenAPI (Swagger).
 * <p>
 * Configura o esquema de segurança Bearer Token (JWT) para que o Swagger UI
 * exiba o botão "Authorize" e permita testar endpoints autenticados.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@Configuration
public class OpenApiConfig {

    private static final String BEARER_AUTH = "bearerAuth";

    /**
     * Configura a documentação OpenAPI com esquema de segurança JWT Bearer.
     *
     * @return instância de {@link OpenAPI}
     */
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Delivery App API")
                        .version("1.0.0")
                        .description("""
                                Backend de aplicativo de delivery de comida.
                                
                                Autenticação via JWT (Access Token + Refresh Token).
                                Utilize o botão "Authorize" para informar o Access Token
                                obtido em /api/auth/login e testar os endpoints protegidos.
                                """))
                .components(new Components()
                        .addSecuritySchemes(BEARER_AUTH, new SecurityScheme()
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")
                                .description("Informe o Access Token JWT obtido no login. Exemplo: Bearer <token>")));
    }
}
