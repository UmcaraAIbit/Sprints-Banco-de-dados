package com.delivery.app.integration;

import com.delivery.app.auth.entity.User;
import com.delivery.app.auth.repository.UserRepository;
import com.delivery.app.catalog.entity.Product;
import com.delivery.app.catalog.repository.ProductRepository;
import com.delivery.app.order.entity.Order;
import com.delivery.app.order.repository.OrderRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Teste de integração do fluxo principal (autenticação + pedidos).
 * <p>
 * Utiliza Testcontainers com PostgreSQL 16 para validar o comportamento
 * ponta-a-ponta dos endpoints, incluindo cadastro, login, criação de pedido
 * e consulta de pedidos próprios.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class DeliveryIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine")
            .withDatabaseName("delivery_db")
            .withUsername("delivery_user")
            .withPassword("delivery_pass");

    @LocalServerPort
    private int port;

    @Autowired
    private TestRestTemplate rest;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    @DynamicPropertySource
    static void registerPgProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }

    @BeforeEach
    void cleanUp() {
        orderRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    @DisplayName("Deve cadastrar usuário, fazer login e criar um pedido")
    void fullAuthAndOrderFlow() {
        // 1. Cadastra usuário comum
        String registerBody = """
                {
                  "email": "cliente@delivery.com",
                  "password": "senha123"
                }
                """;
        ResponseEntity<String> registerResponse = rest.postForEntity(
                "http://localhost:" + port + "/api/auth/register",
                registerBody, String.class);
        assertThat(registerResponse.getStatusCode().is2xxSuccessful()).isTrue();

        // O usuário não deve conter senha na resposta
        assertThat(registerResponse.getBody()).doesNotContain("password_hash");

        // 2. Faz login e obtém Access Token
        String loginBody = """
                {
                  "email": "cliente@delivery.com",
                  "password": "senha123"
                }
                """;
        ResponseEntity<String> loginResponse = rest.postForEntity(
                "http://localhost:" + port + "/api/auth/login",
                loginBody, String.class);
        assertThat(loginResponse.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(loginResponse.getBody()).contains("accessToken");
        assertThat(loginResponse.getBody()).contains("refreshToken");

        String accessToken = extractAccessToken(loginResponse.getBody());

        // 3. Obtém um produto disponível do catálogo (semente Flyway)
        Product product = productRepository.findByIdAndAvailable(productRepository.findAll().iterator().next().getId(), true)
                .orElseThrow();

        // 4. Cria um pedido com o produto
        String orderBody = """
                {
                  "items": [
                    {
                      "productId": "%s",
                      "quantity": 2
                    }
                  ]
                }
                """.formatted(product.getId());

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);
        HttpEntity<String> orderRequest = new HttpEntity<>(orderBody, headers);

        ResponseEntity<String> orderResponse = rest.exchange(
                "http://localhost:" + port + "/api/orders",
                HttpMethod.POST,
                orderRequest,
                String.class);
        assertThat(orderResponse.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(orderResponse.getBody()).contains("CREATED");

        // 5. Consulta os próprios pedidos
        HttpEntity<Void> listRequest = new HttpEntity<>(headers);
        ResponseEntity<String> listResponse = rest.exchange(
                "http://localhost:" + port + "/api/orders",
                HttpMethod.GET,
                listRequest,
                String.class);
        assertThat(listResponse.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(listResponse.getBody()).contains("CREATED");

        // Verifica no banco
        assertThat(orderRepository.count()).isEqualTo(1);
        Order order = orderRepository.findAll().iterator().next();
        assertThat(order.getUserId()).isEqualTo(UUID.fromString(extractUserId(accessToken)));
        assertThat(order.getStatus()).isEqualTo("CREATED");
    }

    @Test
    @DisplayName("Deve rejeitar login com credenciais inválidas (mensagem genérica)")
    void loginWithInvalidCredentialsReturnsGenericError() {
        // Tenta login com email não cadastrado
        String loginBody = """
                {
                  "email": "naoexiste@delivery.com",
                  "password": "qualquercoisa"
                }
                """;
        ResponseEntity<String> response = rest.postForEntity(
                "http://localhost:" + port + "/api/auth/login",
                loginBody, String.class);
        assertThat(response.getStatusCode().is4xxClientError()).isTrue();
        // Mensagem genérica, não revela se o email existe
        assertThat(response.getBody()).contains("Credenciais inválidas");
    }

    // ---------- helpers ----------

    private String extractAccessToken(String json) {
        int start = json.indexOf("\"accessToken\":\"") + "\"accessToken\":\"".length();
        int end = json.indexOf('"', start);
        return json.substring(start, end);
    }

    private String extractUserId(String accessToken) {
        // O subject do JWT é o id do usuário (UUID). Extrai do payload base64.
        String[] parts = accessToken.split("\\.");
        String payload = new String(java.util.Base64.getUrlDecoder().decode(parts[1]));
        int start = payload.indexOf("\"sub\":\"") + "\"sub\":\"".length();
        int end = payload.indexOf('"', start);
        return payload.substring(start, end);
    }
}
