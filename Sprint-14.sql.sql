Projeto Final – Sistema de Delivery

1. Formação dos integrantes
Integrante 1: Jonas Colin

2. Tema do projeto
Aplicativo de Delivery de Alimentos
O projeto consiste no desenvolvimento de um aplicativo de delivery que permite aos clientes realizar pedidos de comida pela internet,
escolher restaurantes, visualizar cardápios, adicionar produtos ao carrinho e acompanhar o status da entrega.
O sistema também permitirá que os restaurantes gerenciem seus produtos e pedidos, enquanto os entregadores poderão visualizar e atualizar as entregas realizadas.

3. Requisitos funcionais
Os requisitos funcionais representam as funcionalidades que o sistema deverá oferecer.
Cadastro de usuários: O sistema deve permitir que clientes, restaurantes e entregadores realizem cadastro e login.
Visualização de restaurantes: O sistema deve permitir que os clientes visualizem os restaurantes disponíveis.
Cardápio: O sistema deve permitir que os clientes visualizem os produtos, preços e descrições dos alimentos.
Realização de pedidos: O sistema deve permitir que os clientes adicionem produtos ao carrinho e finalizem seus pedidos.
Pagamento: O sistema deve permitir que o cliente selecione uma forma de pagamento para realizar o pedido.
Acompanhamento: O sistema deve permitir que os clientes acompanhem o status do pedido.
Gerenciamento de pedidos: O restaurante deve conseguir aceitar, preparar e finalizar pedidos.
Entrega: O entregador deve conseguir visualizar os pedidos disponíveis e atualizar o status da entrega.

4. Requisitos não funcionais
Desempenho: O sistema deve responder às solicitações dos usuários em até 3 segundos em condições normais de utilização.
Segurança: As senhas dos usuários devem ser armazenadas de forma criptografada, e os dados pessoais devem ser protegidos contra acessos não autorizados.
Disponibilidade: O sistema deve estar disponível para utilização durante a maior parte do dia.

Cliente 
Restaurante
Produto
Pedido
Entrega

Relacionamento entre as entidades
Um cliente pode realizar vários pedidos.
Um restaurante pode possuir vários produtos.
Um restaurante pode receber vários pedidos.
Um pedido pertence a um cliente e a um restaurante.
Um entregador pode realizar várias entregas.
Um pedido pode conter vários produtos, e um produto pode estar presente em vários pedidos.

Decisão tecnológica
Postsgre




Parte03 

Modelo lógico proposto:

CLIENTE (1) ───── (N) PEDIDO

RESTAURANTE (1) ── (N) PRODUTO

RESTAURANTE (1) ── (N) PEDIDO

PEDIDO (1) ─────── (N) ITEM_PEDIDO

PRODUTO (1) ────── (N) ITEM_PEDIDO

ENTREGADOR (1) ─── (N) PEDIDO


-- CRIAÇÃO DO BANCO DE DADOS
CREATE DATABASE foodexpress;

-- Conectar ao banco foodexpress antes de executar o restante.

-- TABELA CLIENTES
CREATE TABLE clientes (
    id_cliente SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    endereco TEXT NOT NULL
);

-- TABELA RESTAURANTES
CREATE TABLE restaurantes (
    id_restaurante SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    endereco TEXT NOT NULL,
    telefone VARCHAR(20)
);

-- TABELA PRODUTOS
CREATE TABLE produtos (
    id_produto SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco NUMERIC(10,2) NOT NULL
        CHECK (preco >= 0),
    id_restaurante INTEGER NOT NULL,
    FOREIGN KEY (id_restaurante)
        REFERENCES restaurantes(id_restaurante)
);

-- TABELA ENTREGADORES
CREATE TABLE entregadores (
    id_entregador SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    disponibilidade BOOLEAN DEFAULT TRUE
);

-- TABELA PEDIDOS
CREATE TABLE pedidos (
    id_pedido SERIAL PRIMARY KEY,
    data_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valor_total NUMERIC(10,2) NOT NULL
        CHECK (valor_total >= 0),
    status VARCHAR(30) DEFAULT 'Pendente',
    id_cliente INTEGER NOT NULL,
    id_restaurante INTEGER NOT NULL,
    id_entregador INTEGER,
    FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente),
    FOREIGN KEY (id_restaurante)
        REFERENCES restaurantes(id_restaurante),
    FOREIGN KEY (id_entregador)
        REFERENCES entregadores(id_entregador)
);

-- TABELA ITENS DO PEDIDO
CREATE TABLE item_pedido (
    id_item SERIAL PRIMARY KEY,
    id_pedido INTEGER NOT NULL,
    id_produto INTEGER NOT NULL,
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    preco_unitario NUMERIC(10,2) NOT NULL
        CHECK (preco_unitario >= 0),
    FOREIGN KEY (id_pedido)
        REFERENCES pedidos(id_pedido),
    FOREIGN KEY (id_produto)
        REFERENCES produtos(id_produto)
);

preco NUMERIC(10,2) NOT NULL
CHECK (preco >= 0)
