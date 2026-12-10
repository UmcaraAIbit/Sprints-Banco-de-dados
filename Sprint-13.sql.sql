Postgres

-- Criação da tabela de faturas

CREATE TABLE IF NOT EXISTS faturas (
    id SERIAL PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    descricao VARCHAR(200),
    valor DECIMAL(10,2) NOT NULL,
    data_emissao DATE NOT NULL,
    status VARCHAR(20) NOT NULL
);

-- Inserção de dois registros

INSERT INTO faturas
(cliente, descricao, valor, data_emissao, status)
VALUES
('João Silva', 'Venda de notebook', 3500.00, '2026-12-01', 'PAGA'),
('Maria Souza', 'Venda de celular', 2200.00, '2026-12-02', 'PENDENTE');

-- Consulta do total faturado

SELECT SUM(valor) AS total_faturado
FROM faturas;

SELECT SUM(valor) AS total_pago
FROM faturas
WHERE status = 'PAGA';

MongoDb

// Selecionar o banco de dados

use('ERP_Estoque');

// Inserir produtos com atributos diferentes

db.produtos.insertMany([
    {
        nome: "Smartphone",
        categoria: "Eletrônicos",
        preco: 2500.00,
        quantidade: 15,
        especificacoes: {
            marca: "Samsung",
            memoriaRAM: "8GB",
            armazenamento: "256GB"
        }
    },
    {
        nome: "Camiseta",
        categoria: "Vestuário",
        preco: 79.90,
        quantidade: 50,
        especificacoes: {
            tamanho: "M",
            cor: "Azul",
            material: "Algodão"
        }
    }
]);

// Consultar todos os produtos

db.produtos.find();

// Consultar somente produtos eletrônicos

db.produtos.find({
    categoria: "Eletrônicos"
});

Redis

# Criar sessão do carrinho

HSET vendas:cart:1001 usuario 1001

# Adicionar produtos ao carrinho

HSET vendas:cart:1001 produto:101 2
HSET vendas:cart:1001 produto:102 1
HSET vendas:cart:1001 produto:103 3

# Recuperar todos os dados do carrinho

HGETALL vendas:cart:1001

# Consultar quantidade de um produto

HGET vendas:cart:1001 produto:101

# Definir expiração de 24 horas

EXPIRE vendas:cart:1001 86400

# Consultar o tempo restante

TTL vendas:cart:1001

BONUS

-- Criar tabela de contas

CREATE TABLE IF NOT EXISTS contas (
    id SERIAL PRIMARY KEY,
    titular VARCHAR(100) NOT NULL,
    saldo DECIMAL(12,2) NOT NULL
        CHECK (saldo >= 0)
);

-- Inserir contas de exemplo

INSERT INTO contas (id, titular, saldo)
VALUES
(1, 'João Silva', 1000.00),
(2, 'Maria Souza', 500.00)
ON CONFLICT (id) DO NOTHING;

-- Iniciar transação

BEGIN;

-- Bloquear a conta de origem

SELECT id, saldo
FROM contas
WHERE id = 1
FOR UPDATE;

-- Realizar transferência de R$ 300,00

UPDATE contas
SET saldo = saldo - 300.00
WHERE id = 1
AND saldo >= 300.00
RETURNING id, saldo;

-- Se não houver saldo suficiente,
-- a aplicação deve executar ROLLBACK.
-- Se a atualização retornar uma linha:

UPDATE contas
SET saldo = saldo + 300.00
WHERE id = 2;

-- Confirmar operação

COMMIT;



