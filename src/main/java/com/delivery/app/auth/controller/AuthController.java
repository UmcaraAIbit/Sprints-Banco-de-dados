package com.delivery.app.auth.controller;

import com.delivery.app.auth.AuthService;
import com.delivery.app.auth.dto.AuthResponse;
import com.delivery.app.auth.dto.LoginRequest;
import com.delivery.app.auth.dto.LogoutRequest;
import com.delivery.app.auth.dto.RefreshRequest;
import com.delivery.app.auth.dto.RegisterRequest;
import com.delivery.app.auth.dto.UserResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

/**
 * Controlador de autenticação.
 * <p>
 * Expõe os endpoints públicos de cadastro, login, renovação e logout.
 * Todas as respostas de erro seguem o schema {@code ErrorResponse} gerado
 * pelo {@link com.delivery.app.shared.exception.GlobalExceptionHandler}.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
@RestController
@RequestMapping("/api/auth")
@Validated
@Tag(name = "Autenticação", description = "Cadastro, login, refresh e logout de usuários")
public class AuthController {

    private final AuthService authService;

    /**
     * Constrói o controlador.
     *
     * @param authService API pública do módulo auth
     */
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * Cadastra um novo usuário comum.
     *
     * @param request dados de cadastro
     * @return usuário criado (201)
     */
    @Operation(
            summary = "Cadastro de usuário",
            description = "Cadastra um novo usuário comum (cliente) com email e senha. " +
                    "A senha é armazenada com hash BCrypt e nunca é retornada."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Usuário cadastrado com sucesso",
                    content = @Content(schema = @Schema(implementation = UserResponse.class))),
            @ApiResponse(responseCode = "409", description = "Email já cadastrado"),
            @ApiResponse(responseCode = "400", description = "Dados de entrada inválidos")
    })
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @Parameter(description = "Dados de cadastro", required = true)
            @Valid @RequestBody RegisterRequest request) {
        UserResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Autentica um usuário e retorna Access Token (2h) + Refresh Token (7d).
     *
     * @param request credenciais (email e senha)
     * @return par de tokens
     */
    @Operation(
            summary = "Login",
            description = "Autentica o usuário e retorna um Access Token (validade 2h) " +
                    "e um Refresh Token (validade 7d). Em caso de falha, a mensagem é genérica " +
                    "(\"Credenciais inválidas\") para não revelar se o email existe."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Autenticado com sucesso",
                    content = @Content(schema = @Schema(implementation = AuthResponse.class))),
            @ApiResponse(responseCode = "401", description = "Credenciais inválidas"),
            @ApiResponse(responseCode = "400", description = "Dados de entrada inválidos")
    })
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Parameter(description = "Credenciais de acesso", required = true)
            @Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Renova o par de tokens usando um Refresh Token válido.
     * <p>
     * Implementa rotação de refresh token: o token antigo é revogado e um
     * novo par é gerado.
     *
     * @param request refresh token
     * @return novo par de tokens
     */
    @Operation(
            summary = "Renovação de token",
            description = "Recebe um refresh token válido e não revogado e retorna um novo " +
                    "par de Access Token + Refresh Token (rotação)."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Token renovado com sucesso",
                    content = @Content(schema = @Schema(implementation = AuthResponse.class))),
            @ApiResponse(responseCode = "401", description = "Refresh token inválido, expirado ou revogado")
    })
    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(
            @Parameter(description = "Refresh token válido", required = true)
            @Valid @RequestBody RefreshRequest request) {
        AuthResponse response = authService.refresh(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Revoga o refresh token informado (logout).
     * <p>
     * O refresh token é enviado no corpo da requisição e, após a revogação,
     * não pode mais ser usado para renovar o Access Token.
     *
     * @param request refresh token a ser revogado
     * @return 204 No Content
     */
    @Operation(
            summary = "Logout",
            description = "Revoga o refresh token informado, invalidando-o para futuras renovações."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Logout realizado com sucesso"),
            @ApiResponse(responseCode = "400", description = "Refresh token não informado"),
            @ApiResponse(responseCode = "404", description = "Refresh token não encontrado")
    })
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @Parameter(description = "Refresh token a ser revogado", required = true)
            @Valid @RequestBody LogoutRequest request) {
        authService.logout(request.refreshToken());
        return ResponseEntity.noContent().build();
    }
}
