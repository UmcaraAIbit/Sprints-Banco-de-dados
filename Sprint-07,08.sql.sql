db.createCollection("produtos");

db.produtos.insertMany([

    {
        nome: "Smartphone Samsung Galaxy",
        descricao: "Smartphone com câmera de alta resolução e 128GB de armazenamento",
        preco: 1900,
        estoque: 25,

        tags: ["eletrônicos", "smartphone", "promoção"],

        fabricante: {
            nome: "Samsung",
            pais: "Coreia do Sul"
        },

        variacoes: [
            {
                tamanho: "M",
                cor: "Azul",
                estoque: 10
            },
            {
                tamanho: "G",
                cor: "Preto",
                estoque: 15
            }
        ]
    },

    {
        nome: "Notebook Lenovo IdeaPad",
        descricao: "Notebook com processador Intel Core i5 e 16GB de memória RAM",

        preco: 4500,
        estoque: 12,

        tags: ["informática", "notebook", "tecnologia"],

        fabricante: {
            nome: "Lenovo",
            pais: "China"
        },

        variacoes: [
            {
                tamanho: "M",
                cor: "Cinza",
                estoque: 5
            },
            {
                tamanho: "G",
                cor: "Prata",
                estoque: 7
            }
        ]
    },

    {
        nome: "Tênis Esportivo Nike",
        descricao: "Tênis confortável para corrida e atividades físicas",

        preco: 450,
        estoque: 40,

        tags: ["calçados", "esporte", "promoção"],

        fabricante: {
            nome: "Nike",
            pais: "Estados Unidos"
        },

        variacoes: [
            {
                tamanho: "M",
                cor: "Azul",
                estoque: 20
            },
            {
                tamanho: "G",
                cor: "Branco",
                estoque: 20
            }
        ]
    }

]);

// Exibe todos os produtos cadastrados
db.produtos.find();


// =======================================================
// PARTE 2 - CRIAÇÃO DE ÍNDICES E CONSULTAS
// =======================================================

// 1. Criação de índice simples pelo preço
db.produtos.createIndex({ preco: 1 });

// 2. Criação de índice de texto
db.produtos.createIndex({
    nome: "text",
    descricao: "text"
});

// Consulta 1 - Operadores de comparação
// Busca produtos com preço maior que 500
// e menor que 3000.

db.produtos.find({
    preco: {
        $gt: 500,
        $lt: 3000
    }
});

// Consulta 2 - Busca de valor dentro de um array
// Busca produtos que possuem a tag promoção.

db.produtos.find({
    tags: "promoção"
});

// Consulta 3 - Busca utilizando índice de texto
// Procura produtos relacionados à palavra smartphone.

db.produtos.find({
    $text: {
        $search: "smartphone"
    }
});


// =======================================================
// PARTE 3 - DESAFIO COM OPERADOR $elemMatch
// =======================================================

// Busca um produto que possua uma variação com:
// Tamanho M E cor Azul.
//
// O operador $elemMatch garante que as duas condições
// sejam atendidas pelo mesmo elemento do array.

db.produtos.find({
    variacoes: {
        $elemMatch: {
            tamanho: "M",
            cor: "Azul"
        }
    }
});


// =======================================================
// BÔNUS - ANÁLISE DE DESEMPENHO COM EXPLAIN
// =======================================================

// Analisa a utilização do índice simples de preço.
// O método hint() força a utilização do índice escolhido
// para facilitar a demonstração.

db.produtos.find({
    preco: {
        $gt: 500
    }
})
.hint({ preco: 1 })
.explain("executionStats");


// Outra forma de consultar as estatísticas
// de execução da consulta:

db.produtos.find({
    preco: {
        $gt: 500
    }
})
.explain("executionStats");


// =======================================================
// CONSULTAS ADICIONAIS PARA TESTES
// =======================================================

// Consulta todos os produtos de um fabricante específico.

db.produtos.find({
    "fabricante.nome": "Samsung"
});

// Consulta produtos com estoque superior a 10 unidades.

db.produtos.find({
    estoque: {
        $gt: 10
    }
});

// Ordena os produtos pelo preço em ordem crescente.

db.produtos.find().sort({
    preco: 1
});

// Exibe apenas nome e preço dos produtos.

db.produtos.find(
    {},
    {
        _id: 0,
        nome: 1,
        preco: 1
    }
);