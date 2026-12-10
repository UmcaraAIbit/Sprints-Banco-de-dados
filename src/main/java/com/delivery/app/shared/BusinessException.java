package com.delivery.app.shared;

import org.springframework.http.HttpStatus;

/**
 * Exceção de negócio com status HTTP associado.
 * <p>
 * Faz parte da API pública do módulo {@code shared} e pode ser usada por
 * qualquer módulo da aplicação para reportar erros de negócio previsíveis
 * (ex.: produto indisponível, pedido não encontrado, credenciais inválidas)
 * sem expor stack traces ao cliente.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
public class BusinessException extends RuntimeException {

    private final HttpStatus status;
    private final String errorCode;

    /**
     * Constrói uma exceção de negócio.
     *
     * @param message    mensagem amigável para o cliente
     * @param status     status HTTP da resposta
     * @param errorCode  código de erro para integração
     */
    public BusinessException(String message, HttpStatus status, String errorCode) {
        super(message);
        this.status = status;
        this.errorCode = errorCode;
    }

    /**
     * Constrói uma exceção de negócio com código de erro padrão.
     *
     * @param message mensagem amigável para o cliente
     * @param status  status HTTP da resposta
     */
    public BusinessException(String message, HttpStatus status) {
        this(message, status, "BUSINESS_ERROR");
    }

    /**
     * Retorna o status HTTP associado ao erro.
     *
     * @return status HTTP
     */
    public HttpStatus getStatus() {
        return status;
    }

    /**
     * Retorna o código de erro da aplicação.
     *
     * @return código de erro
     */
    public String getErrorCode() {
        return errorCode;
    }
}
