package com.delivery.app;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

/**
 * Teste de modularidade do Spring Modulith.
 * <p>
 * Verifica que os módulos de negócio ({@code auth}, {@code order},
 * {@code catalog}, {@code shared}) respeitam as fronteiras definidas:
 * não existem dependências cíclicas nem acesso a pacotes internos de
 * outros módulos. Se qualquer módulo importar uma classe interna de
 * outro módulo, este teste falha.
 *
 * @author Engenharia de Software
 * @since 1.0.0
 */
class ModularityTest {

    /**
     * Verifica a integridade dos módulos da aplicação.
     *
     * @throws Exception se houver violação de fronteira entre módulos
     */
    @Test
    void verifyModuleBoundaries() throws Exception {
        ApplicationModules.of(DeliveryAppApplication.class).verify();
    }
}
