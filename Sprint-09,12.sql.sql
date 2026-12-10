Parte01
Neo4j

// Criação de restrições de unicidade

CREATE CONSTRAINT usuario_id IF NOT EXISTS
FOR (u:Usuario)
REQUIRE u.id IS UNIQUE;

CREATE CONSTRAINT produto_id IF NOT EXISTS
FOR (p:Produto)
REQUIRE p.id IS UNIQUE;



// Inserção dos usuários

MERGE (u1:Usuario {id: 1})
SET u1.nome = 'João';

MERGE (u2:Usuario {id: 2})
SET u2.nome = 'Maria';

MERGE (u3:Usuario {id: 3})
SET u3.nome = 'Pedro';

MERGE (u4:Usuario {id: 4})
SET u4.nome = 'Ana';

MERGE (u5:Usuario {id: 5})
SET u5.nome = 'Carlos';

// Inserção dos produtos

MERGE (p1:Produto {id: 101})
SET p1.nome = 'Notebook';

MERGE (p2:Produto {id: 102})
SET p2.nome = 'Mouse';

MERGE (p3:Produto {id: 103})
SET p3.nome = 'Teclado';

MERGE (p4:Produto {id: 104})
SET p4.nome = 'Monitor';

// Relacionamentos de amizade

MATCH (a:Usuario {id: 1}),
      (b:Usuario {id: 2})
MERGE (a)-[:AMIGO_DE]-(b);

MATCH (a:Usuario {id: 2}),
      (b:Usuario {id: 3})
MERGE (a)-[:AMIGO_DE]-(b);

MATCH (a:Usuario {id: 3}),
      (b:Usuario {id: 4})
MERGE (a)-[:AMIGO_DE]-(b);

MATCH (a:Usuario {id: 4}),
      (b:Usuario {id: 5})
MERGE (a)-[:AMIGO_DE]-(b);

// Compras realizadas

MATCH (u:Usuario {id: 2}),
      (p:Produto {id: 101})
MERGE (u)-[:COMPROU]->(p);

MATCH (u:Usuario {id: 3}),
      (p:Produto {id: 101})
MERGE (u)-[:COMPROU]->(p);

MATCH (u:Usuario {id: 3}),
      (p:Produto {id: 102})
MERGE (u)-[:COMPROU]->(p);

MATCH (u:Usuario {id: 4}),
      (p:Produto {id: 103})
MERGE (u)-[:COMPROU]->(p);

MATCH (u:Usuario {id: 5}),
      (p:Produto {id: 102})
MERGE (u)-[:COMPROU]->(p);

Parte02
Cypher

// Identifica produtos comprados por amigos de amigos

MATCH (usuario:Usuario {id: 1})
      -[:AMIGO_DE]-
      (amigo:Usuario)
      -[:AMIGO_DE]-
      (amigoDoAmigo:Usuario)
      -[:COMPROU]->
      (produto:Produto)

WHERE usuario <> amigoDoAmigo

// Evita recomendar pessoas que já são amigas diretas
AND NOT (usuario)-[:AMIGO_DE]-(amigoDoAmigo)

// Evita recomendar produtos já comprados pelo usuário
AND NOT (usuario)-[:COMPROU]->(produto)

RETURN DISTINCT
       usuario.nome AS Usuario,
       amigoDoAmigo.nome AS UsuarioIndireto,
       produto.nome AS ProdutoRecomendado;

Redis

1. Adicionar produto ao carrinho

HINCRBY cart:user:1 101 1

2. Adicionar outro produto

HINCRBY cart:user:1 102 2

3. Consultar o carrinho completo

HGETALL cart:user:1

4. Consultar quantidade de um produto

HGET cart:user:1 101

5. Definir expiração de 24 horas

EXPIRE cart:user:1 86400

6. Consultar tempo restante

TTL cart:user:1


Parte03

Cypher

// Recomendação baseada em compras semelhantes

MATCH (usuario:Usuario {id: 1})
      -[:COMPROU]->
      (produtoEmComum:Produto)
      <-[:COMPROU]-
      (outroUsuario:Usuario)
      -[:COMPROU]->
      (produtoRecomendado:Produto)

WHERE usuario <> outroUsuario

// Não recomendar produtos já comprados

AND NOT (usuario)-[:COMPROU]->(produtoRecomendado)

// Agrupar e contar usuários com compras semelhantes

RETURN
    produtoRecomendado.nome AS Produto,
    COUNT(DISTINCT outroUsuario) AS UsuariosComInteresseSemelhante

ORDER BY UsuariosComInteresseSemelhante DESC;

redis

# Após a confirmação do pedido no banco principal:

DEL cart:user:1

# Verificar se a chave foi removida

EXISTS cart:user:1





