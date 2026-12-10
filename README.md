Sprint-01

Este projeto tem como objetivo realizar o levantamento de requisitos e desenvolver a modelagem conceitual inicial de um banco de dados, aplicando os conceitos de entidades, atributos, relacionamentos e cardinalidades.

O cenário escolhido foi o de uma Academia, considerando suas principais operações, como cadastro de alunos, gerenciamento de professores e organização de planos de treinamento.

A proposta é identificar as principais informações que precisam ser armazenadas e como elas se relacionam dentro do sistema.

🎯 2. Definição do Cenário
O sistema de gerenciamento de uma academia tem como finalidade organizar as informações de alunos, professores e planos oferecidos pelo estabelecimento.

A academia precisa manter os dados cadastrais dos alunos, registrar os professores responsáveis pelas atividades e controlar os planos contratados pelos clientes.

Principais funcionalidades do sistema:
Cadastrar alunos.
Cadastrar professores.
Cadastrar planos de mensalidade.
Associar alunos aos planos contratados.
Consultar informações dos alunos e professores.
Gerenciar os planos disponíveis na academia.
📋 3. Levantamento de Requisitos
Com base no cenário escolhido, foram definidos os seguintes requisitos:

Requisitos funcionais
RF01 – O sistema deve permitir o cadastro de alunos.
RF02 – O sistema deve permitir o cadastro de professores.
RF03 – O sistema deve permitir o cadastro de planos.
RF04 – O sistema deve permitir associar alunos aos planos.
RF05 – O sistema deve permitir consultar os dados cadastrados.
RF06 – O sistema deve permitir identificar os professores responsáveis pelos alunos.
Requisitos não funcionais
RNF01 – Os dados cadastrados devem ser armazenados de forma organizada.
RNF02 – O sistema deve garantir a integridade das informações.
RNF03 – Cada registro deve possuir um identificador único.
RNF04 – As informações devem ser acessíveis somente por usuários autorizados.
🧩 4. Identificação das Entidades
Foram identificadas quatro entidades principais para representar o cenário da academia:

Aluno: representa as pessoas matriculadas na academia.
Professor: representa os profissionais responsáveis por orientar e acompanhar os alunos.
Plano: representa os planos de mensalidade oferecidos pela academia.
Matrícula: representa o vínculo entre um aluno e um plano contratado.


Srint-02

1. Introdução
Este projeto tem como objetivo dar continuidade à modelagem de banco de dados iniciada na Semana 01, avançando da modelagem conceitual para a implementação física inicial.

O cenário escolhido foi o de uma Academia, considerando suas principais operações, como cadastro de alunos, gerenciamento de professores, planos e matrículas.

Nesta etapa, serão apresentados o Modelo Entidade-Relacionamento (MER), a identificação das entidades fortes e fracas, seus atributos, chaves primárias, relacionamentos, cardinalidades e a implementação inicial do banco de dados utilizando SQL (DDL).

2. Definição do Cenário
O sistema de gerenciamento de uma academia tem como finalidade organizar as informações dos alunos, professores, planos e matrículas.

A academia precisa armazenar os dados cadastrais dos alunos, controlar os planos disponíveis, registrar as matrículas e identificar os professores responsáveis pelo acompanhamento dos alunos.

Principais funcionalidades:
Cadastrar alunos.
Cadastrar professores.
Cadastrar planos.
Registrar matrículas.
Associar alunos aos planos contratados.
Identificar os professores responsáveis pelos alunos.
Consultar informações cadastradas.
3. Identificação das Entidades
Foram identificadas quatro entidades principais para representar o funcionamento do sistema.

3.1 Entidades Fortes
As entidades fortes possuem identificadores próprios e não dependem de outras entidades para existir no modelo.

Aluno: representa os clientes matriculados na academia.

Professor: representa os profissionais responsáveis por orientar e acompanhar os alunos.

Plano: representa os planos de mensalidade oferecidos pela academia.

3.2 Entidade Associativa
Matrícula: representa o registro de contratação de um plano por um aluno.

A matrícula depende da existência de um aluno e de um plano para estabelecer o vínculo entre eles. Ela possui um identificador próprio, chamado id_matricula, além das chaves estrangeiras que fazem referência às outras entidades.

4. Definição dos Atributos
Os atributos representam as informações armazenadas em cada entidade.

4.1 Entidade: Aluno
Responsável por armazenar os dados pessoais dos alunos cadastrados.

id_aluno (PK): identificador único do aluno, do tipo INT.
nome: nome completo do aluno, do tipo VARCHAR(100).
cpf: CPF do aluno, do tipo VARCHAR(11).
data_nascimento: data de nascimento, do tipo DATE.
telefone: telefone para contato, do tipo VARCHAR(20).
email: endereço de e-mail, do tipo VARCHAR(100).
id_professor (FK): identificador do professor responsável, do tipo INT.
4.2 Entidade: Professor
Responsável por armazenar os dados dos professores da academia.

id_professor (PK): identificador único do professor, do tipo INT.
nome: nome completo do professor, do tipo VARCHAR(100).
cpf: CPF do professor, do tipo VARCHAR(11).
especialidade: área de atuação do professor, do tipo VARCHAR(100).
telefone: telefone para contato, do tipo VARCHAR(20).
email: endereço de e-mail, do tipo VARCHAR(100).
4.3 Entidade: Plano
Responsável por armazenar os planos de mensalidade oferecidos pela academia.

id_plano (PK): identificador único do plano, do tipo INT.
nome: nome do plano, do tipo VARCHAR(100).
descricao: descrição dos benefícios do plano, do tipo VARCHAR(255).
valor: valor da mensalidade, do tipo DECIMAL(10,2).
duracao: duração do plano em dias, do tipo INT.
4.4 Entidade: Matrícula
Responsável por registrar a contratação de planos pelos alunos.

id_matricula (PK): identificador único da matrícula, do tipo INT.
id_aluno (FK): referência ao aluno matriculado, do tipo INT.
id_plano (FK): referência ao plano contratado, do tipo INT.
data_inicio: data de início da matrícula, do tipo DATE.
data_fim: data de encerramento da matrícula, do tipo DATE.
status: situação atual da matrícula, do tipo VARCHAR(20).
Legenda das chaves e tipos de dados
PK (Primary Key): chave primária que identifica exclusivamente cada registro.
FK (Foreign Key): chave estrangeira utilizada para estabelecer relacionamentos entre entidades.
INT: representa números inteiros.
VARCHAR: armazena textos com tamanho variável.
DATE: armazena datas.
DECIMAL: armazena números decimais, utilizado para valores monetários.
5. Relacionamentos e Cardinalidades
Os relacionamentos representam como as entidades se conectam dentro do banco de dados.

5.1 Professor e Aluno
Um professor pode acompanhar vários alunos, mas cada aluno está associado a um único professor responsável.

Cardinalidade: 1:N

Um professor pode acompanhar vários alunos.
Cada aluno possui um professor responsável.
5.2 Aluno e Matrícula
Um aluno pode possuir várias matrículas ao longo do tempo, mas cada matrícula pertence a apenas um aluno.

Cardinalidade: 1:N

Um aluno pode ter várias matrículas.
Cada matrícula pertence a um único aluno.
5.3 Plano e Matrícula
Um plano pode estar associado a várias matrículas, mas cada matrícula está vinculada a apenas um plano.

Cardinalidade: 1:N

Um plano pode possuir várias matrículas.
Cada matrícula está associada a um único plano.
6. Resumo do Modelo Entidade-Relacionamento
O modelo possui quatro entidades principais: Aluno, Professor, Plano e Matrícula.

Os relacionamentos definidos são:

Professor possui relacionamento 1:N com Aluno.
Aluno possui relacionamento 1:N com Matrícula.
Plano possui relacionamento 1:N com Matrícula.
A entidade Matrícula funciona como entidade associativa entre Aluno e Plano, permitindo registrar diferentes contratações realizadas pelos alunos ao longo do tempo.

7. Diagrama Entidade-Relacionamento (MER)
O diagrama ER representa graficamente a estrutura do banco de dados, apresentando as entidades, seus atributos, chaves primárias, chaves estrangeiras e relacionamentos.

O modelo será elaborado utilizando a notação Crow's Foot, facilitando a visualização das cardinalidades entre as entidades.

Arquivo do diagrama:

diagrama-er-academia.png

O diagrama deverá apresentar:

As quatro entidades identificadas.
Todos os atributos de cada entidade.
Identificação das chaves primárias (PK).
Identificação das chaves estrangeiras (FK).
Relacionamentos entre as entidades.
Cardinalidades representadas corretamente.
8. Implementação Física – SQL (DDL)
Nesta etapa, foi desenvolvido o código SQL responsável pela criação das tabelas do banco de dados.

Foram utilizadas as seguintes restrições:

PRIMARY KEY: identifica exclusivamente cada registro.
FOREIGN KEY: estabelece relacionamentos entre as tabelas.
NOT NULL: impede que campos obrigatórios recebam valores vazios.
UNIQUE: impede valores duplicados em campos que precisam ser exclusivos.
AUTO_INCREMENT: gera automaticamente os identificadores numéricos.

Sprint-03

1. Introdução
Este projeto tem como objetivo dar continuidade à modelagem de banco de dados desenvolvida nas semanas anteriores, avançando para a modelagem lógica e aplicando as técnicas de normalização até a Terceira Forma Normal (3FN).

O cenário escolhido foi o de um Sistema de Gerenciamento de Academia, responsável por organizar informações de alunos, professores, planos e matrículas.

Nesta etapa, será realizada a transformação do Modelo Entidade-Relacionamento (MER) em um modelo relacional, definindo as tabelas, seus atributos, chaves primárias, chaves estrangeiras e restrições de integridade.

Também serão desenvolvidos scripts SQL utilizando comandos DDL e DML, além de consultas que relacionam diferentes tabelas por meio do JOIN.

2. Definição do Cenário
O sistema de gerenciamento de academia tem como finalidade facilitar a administração das informações do estabelecimento.

O banco de dados será responsável por armazenar os dados dos alunos, professores, planos disponíveis e matrículas realizadas.

Principais funcionalidades
Cadastrar alunos.
Cadastrar professores.
Cadastrar planos de mensalidade.
Registrar matrículas.
Associar alunos aos planos contratados.
Identificar os professores responsáveis pelos alunos.
Consultar informações dos alunos e suas matrículas.
Consultar os planos contratados.
3. Identificação das Entidades
O modelo lógico é composto por quatro entidades principais.

3.1 Professor
Armazena as informações dos profissionais responsáveis pelo acompanhamento dos alunos.

Seus atributos são:

id_professor: identificador único do professor (PK).
nome: nome completo do professor.
cpf: CPF do professor.
especialidade: área de atuação.
telefone: telefone para contato.
email: endereço de e-mail.
3.2 Aluno
Armazena as informações pessoais dos alunos cadastrados na academia.

Seus atributos são:

id_aluno: identificador único do aluno (PK).
nome: nome completo do aluno.
cpf: CPF do aluno.
data_nascimento: data de nascimento.
telefone: telefone para contato.
email: endereço de e-mail.
id_professor: referência ao professor responsável (FK).
3.3 Plano
Armazena os planos de mensalidade oferecidos pela academia.

Seus atributos são:

id_plano: identificador único do plano (PK).
nome: nome do plano.
descricao: descrição dos benefícios.
valor: valor da mensalidade.
duracao: duração do plano em dias.
3.4 Matrícula
Registra a contratação de planos pelos alunos.

Seus atributos são:

id_matricula: identificador único da matrícula (PK).
id_aluno: referência ao aluno matriculado (FK).
id_plano: referência ao plano contratado (FK).
data_inicio: data de início da matrícula.
data_fim: data de encerramento da matrícula.
status: situação atual da matrícula.
4. Relacionamentos e Cardinalidades
Os relacionamentos definem como as entidades estão conectadas dentro do banco de dados.

4.1 Professor e Aluno
Um professor pode acompanhar vários alunos, mas cada aluno está associado a um único professor responsável.

Cardinalidade: 1:N.

A chave estrangeira id_professor está localizada na tabela Aluno.

4.2 Aluno e Matrícula
Um aluno pode possuir várias matrículas ao longo do tempo, mas cada matrícula pertence a apenas um aluno.

Cardinalidade: 1:N.

A chave estrangeira id_aluno está localizada na tabela Matricula.

4.3 Plano e Matrícula
Um plano pode estar associado a várias matrículas, mas cada matrícula está vinculada a apenas um plano.

Cardinalidade: 1:N.

A chave estrangeira id_plano está localizada na tabela Matricula.

5. Diagrama do Modelo Lógico
O modelo lógico representa a estrutura relacional do banco de dados, demonstrando as tabelas, seus atributos e os relacionamentos entre elas.

O diagrama será elaborado utilizando a notação Crow's Foot, identificando as chaves primárias e estrangeiras.

Estrutura do modelo
Professor possui relacionamento 1:N com Aluno.
Aluno possui relacionamento 1:N com Matricula.
Plano possui relacionamento 1:N com Matricula.
Arquivo do diagrama:

modelo-logico-academia.png

O diagrama deve apresentar as quatro tabelas, seus atributos, PKs, FKs e cardinalidades.

6. Normalização do Banco de Dados
A normalização é um processo utilizado para organizar as informações do banco de dados, reduzir redundâncias e evitar problemas de inserção, atualização e exclusão de registros.

Neste projeto, foram aplicadas as três primeiras formas normais.

6.1 Primeira Forma Normal (1FN)
A Primeira Forma Normal estabelece que todos os atributos devem possuir valores atômicos, ou seja, cada campo deve armazenar apenas uma informação, sem grupos repetitivos.

No sistema da academia, cada aluno possui seus próprios campos para nome, CPF, telefone, e-mail e data de nascimento.

Os dados dos professores, planos e matrículas também foram separados em suas respectivas entidades.

Problema evitado:

Evita armazenar várias informações no mesmo campo ou criar colunas repetidas para representar diferentes matrículas ou professores.

Resultado:

Todas as tabelas possuem atributos individuais e valores atômicos, atendendo à Primeira Forma Normal.

6.2 Segunda Forma Normal (2FN)
A Segunda Forma Normal estabelece que a tabela deve estar na 1FN e que todos os atributos não-chave devem depender completamente da chave primária, eliminando dependências parciais.

No projeto, as entidades possuem chaves primárias individuais:

Professor: id_professor.
Aluno: id_aluno.
Plano: id_plano.
Matricula: id_matricula.
Como as tabelas utilizam chaves primárias simples, não existem dependências parciais de uma chave composta.

Além disso, as informações de cada entidade foram mantidas em suas próprias tabelas, evitando misturar dados de alunos, professores e planos em um único registro.

Problema evitado:

Evita que informações de uma entidade dependam apenas de parte de uma chave composta.

Resultado:

As tabelas atendem à Segunda Forma Normal, pois todos os atributos não-chave dependem integralmente de suas respectivas chaves primárias.

6.3 Terceira Forma Normal (3FN)
A Terceira Forma Normal estabelece que a tabela deve estar na 2FN e não possuir dependências transitivas entre atributos não-chave.

No projeto, os dados foram separados de acordo com suas responsabilidades.

Por exemplo:

Os dados do professor ficam armazenados na tabela Professor.
Os dados do aluno ficam armazenados na tabela Aluno.
Os dados dos planos ficam armazenados na tabela Plano.
As informações das contratações ficam armazenadas na tabela Matricula.
O nome e a especialidade do professor não são repetidos na tabela Aluno. A tabela Aluno armazena apenas o identificador do professor responsável, permitindo consultar suas informações por meio de um relacionamento.

Da mesma forma, o nome e o valor do plano não são repetidos na tabela Matricula. Essa tabela armazena somente a referência ao plano contratado.

Problema evitado:

Evita que informações que pertencem a outras entidades sejam armazenadas repetidamente, reduzindo redundâncias e dependências transitivas.

Resultado:

O modelo atende à Terceira Forma Normal, pois os atributos não-chave dependem da chave primária, da chave completa e de nenhum outro atributo não-chave.

7. Justificativa da Normalização
A aplicação das três formas normais permitiu organizar melhor as informações do sistema da academia.

Na 1FN, foram eliminados grupos repetitivos e garantidos valores atômicos.

Na 2FN, foi garantida a dependência completa dos atributos em relação às chaves primárias, sem dependências parciais.

Na 3FN, foram eliminadas as dependências transitivas por meio da separação das informações em entidades específicas.

Com essa organização, o banco de dados apresenta menor redundância, maior integridade e facilidade de manutenção.


Sprint-04

📌 1. Introdução
Este projeto tem como objetivo dar continuidade às etapas de modelagem de banco de dados desenvolvidas nas semanas anteriores, avançando para a implementação física no PostgreSQL.

O cenário escolhido foi o de um Sistema de Gerenciamento de Academia, responsável por organizar informações de alunos, professores, planos e matrículas.

Nesta etapa, o foco está na implementação do banco de dados, buscando garantir integridade das informações, segurança, desempenho das consultas e confiabilidade das operações.

Serão desenvolvidos scripts SQL para criação das tabelas, implementação de índices, execução de transações, análise de desempenho com EXPLAIN ANALYZE e controle de acesso por meio de usuários e permissões.

🎯 2. Definição do Cenário
O sistema de gerenciamento de academia tem como finalidade facilitar a administração das atividades e informações do estabelecimento.

O banco de dados será responsável por armazenar os dados dos alunos, professores, planos oferecidos e matrículas realizadas.

⚙️ Principais funcionalidades
👤 Cadastrar alunos e professores.
📋 Cadastrar e gerenciar planos.
📝 Registrar matrículas dos alunos.
🔎 Consultar os planos contratados.
🏋️ Identificar os professores responsáveis pelos alunos.
📅 Acompanhar a situação das matrículas.
🔐 Controlar o acesso às informações armazenadas.
🧩 3. Estrutura do Banco de Dados
O projeto utiliza quatro tabelas principais:

👨‍🏫 Professor
Armazena os dados dos profissionais que trabalham na academia.

Seus principais atributos são:

id_professor: identificador único do professor (PK).
nome: nome completo do professor.
cpf: CPF do professor.
especialidade: área de atuação.
telefone: telefone para contato.
email: endereço de e-mail.
criado_em: data e horário de cadastro.
👤 Aluno
Armazena as informações pessoais dos alunos cadastrados.

Seus principais atributos são:

id_aluno: identificador único do aluno (PK).
nome: nome completo do aluno.
cpf: CPF do aluno.
data_nascimento: data de nascimento.
telefone: telefone para contato.
email: endereço de e-mail.
id_professor: referência ao professor responsável (FK).
criado_em: data e horário de cadastro.
📋 Plano
Armazena os planos oferecidos pela academia.

Seus principais atributos são:

id_plano: identificador único do plano (PK).
nome: nome do plano.
descricao: descrição dos benefícios.
valor: valor da mensalidade.
duracao: duração do plano em dias.
criado_em: data e horário de cadastro.
📝 Matrícula
Registra os planos contratados pelos alunos.

Seus principais atributos são:

id_matricula: identificador único da matrícula (PK).
id_aluno: referência ao aluno matriculado (FK).
id_plano: referência ao plano contratado (FK).
data_inicio: data de início da matrícula.
data_fim: data de encerramento da matrícula.
status: situação atual da matrícula.
criado_em: data e horário de cadastro.
🔗 4. Relacionamentos e Cardinalidades
Os relacionamentos definem como as entidades estão conectadas dentro do banco de dados.

👨‍🏫 Professor e Aluno
Um professor pode acompanhar vários alunos, mas cada aluno está associado a um único professor responsável.

Cardinalidade: 1:N.

A chave estrangeira id_professor está localizada na tabela Aluno.

👤 Aluno e Matrícula
Um aluno pode possuir várias matrículas ao longo do tempo, mas cada matrícula pertence a apenas um aluno.

Cardinalidade: 1:N.

A chave estrangeira id_aluno está localizada na tabela Matricula.

📋 Plano e Matrícula
Um plano pode estar associado a várias matrículas, mas cada matrícula está vinculada a apenas um plano.

Cardinalidade: 1:N.

A chave estrangeira id_plano está localizada na tabela Matricula.

🐘 5. Implementação Física – PostgreSQL
Nesta etapa, o banco de dados será implementado utilizando o PostgreSQL.

Foram escolhidos tipos de dados específicos do SGBD para representar corretamente as informações e garantir a integridade dos registros.

Sprint-06


📌 1. Introdução
Este projeto tem como objetivo dar continuidade ao desenvolvimento do Sistema de Gerenciamento de Academia, iniciado nas Sprints anteriores, acrescentando novos recursos relacionados à segurança, disponibilidade e armazenamento de dados.

Nesta etapa, serão implementadas rotinas automatizadas de backup do PostgreSQL, procedimentos de restauração e uma introdução à modelagem de banco de dados NoSQL utilizando MongoDB.

O objetivo é compreender as diferenças entre bancos de dados relacionais e não relacionais, identificando as vantagens de cada tecnologia de acordo com as necessidades do sistema.

🎯 2. Descrição do Domínio
O sistema de gerenciamento de academia tem como finalidade organizar as informações de alunos, professores, planos e matrículas.

O PostgreSQL será utilizado para armazenar os dados principais do sistema, garantindo integridade referencial, consistência e segurança nas operações.

O MongoDB será utilizado para demonstrar uma abordagem flexível de armazenamento, permitindo registrar informações complementares dos alunos, como histórico de atividades, avaliações físicas e preferências de treinamento.

⚙️ Principais funcionalidades
👤 Cadastro de alunos.
👨‍🏫 Cadastro de professores.
📋 Gerenciamento de planos.
📝 Registro de matrículas.
📊 Armazenamento de avaliações físicas.
🏋️ Registro de atividades dos alunos.
🔐 Controle de acesso às informações.
💾 Backup e restauração dos dados.
🗄️ 3. Modelo Relacional – PostgreSQL
O PostgreSQL continua sendo o banco de dados principal do projeto.

A estrutura relacional é composta por quatro tabelas principais:

👨‍🏫 Professor
Armazena os dados dos profissionais responsáveis pelo acompanhamento dos alunos.

Atributos:

id_professor: identificador único (PK).
nome: nome completo.
cpf: CPF do professor.
especialidade: área de atuação.
telefone: telefone para contato.
email: endereço de e-mail.
criado_em: data e horário do cadastro.
👤 Aluno
Armazena os dados pessoais dos alunos cadastrados.

Atributos:

id_aluno: identificador único (PK).
nome: nome completo.
cpf: CPF do aluno.
data_nascimento: data de nascimento.
telefone: telefone para contato.
email: endereço de e-mail.
id_professor: referência ao professor responsável (FK).
criado_em: data e horário do cadastro.
📋 Plano
Armazena os planos oferecidos pela academia.

Atributos:

id_plano: identificador único (PK).
nome: nome do plano.
descricao: descrição dos benefícios.
valor: valor da mensalidade.
duracao: duração em dias.
criado_em: data e horário do cadastro.
📝 Matrícula
Registra os planos contratados pelos alunos.

Atributos:

id_matricula: identificador único (PK).
id_aluno: referência ao aluno (FK).
id_plano: referência ao plano (FK).
data_inicio: data de início.
data_fim: data de encerramento.
status: situação da matrícula.
criado_em: data e horário do cadastro.
🔗 Relacionamentos
Professor e Aluno: relacionamento 1:N.
Aluno e Matrícula: relacionamento 1:N.
Plano e Matrícula: relacionamento 1:N.
O modelo relacional mantém as regras de integridade e normalização estabelecidas nas etapas anteriores.

💾 4. Rotina de Backup do PostgreSQL
O backup é um procedimento essencial para proteger os dados armazenados no banco de dados.

Nesta etapa, será desenvolvido um script Shell para automatizar a criação de cópias de segurança utilizando o comando pg_dump.

Será utilizado o formato customizado -Fc, que permite restaurar o banco utilizando o comando pg_restore.

♻️ 6. Teste de Restauração do Backup
Além de criar backups, é necessário verificar se os arquivos podem ser utilizados para recuperar os dados.

🔐 7. Estratégia de Backup – Regra 3-2-1
A regra 3-2-1 é uma estratégia utilizada para aumentar a segurança dos dados.

Ela estabelece três princípios:

3 cópias dos dados: manter o banco original e pelo menos duas cópias de segurança.
2 mídias diferentes: armazenar os backups em dois tipos de armazenamento distintos.
1 cópia externa: manter pelo menos uma cópia em outro local, protegida contra incidentes no ambiente principal.
📌 Aplicação no Projeto
No sistema da academia, a estratégia pode ser aplicada da seguinte maneira:

Banco PostgreSQL principal armazenado no servidor.
Backup diário armazenado em um dispositivo ou servidor de armazenamento separado.
Cópia adicional armazenada em um serviço de armazenamento externo, como uma nuvem.
A retenção de 30 dias ajuda a manter um histórico recente de backups.

Justificativa:

A regra 3-2-1 reduz o risco de perda definitiva das informações em situações como falhas de hardware, exclusões acidentais ou problemas no servidor principal.

O backup diário local, sozinho, não representa uma estratégia 3-2-1 completa. É necessário manter cópias independentes e externas.

🍃 8. Introdução ao MongoDB – Banco NoSQL
Além do PostgreSQL, será utilizado o MongoDB para demonstrar uma abordagem não relacional de armazenamento de dados.

O MongoDB trabalha com documentos BSON, que possuem estrutura semelhante ao JSON.

Diferentemente do modelo relacional, os documentos podem apresentar atributos diferentes dentro de uma mesma collection, oferecendo maior flexibilidade de esquema.

📌 8.1 Objetivo da Utilização
No projeto da academia, o MongoDB será utilizado para armazenar informações complementares dos alunos, como:

Histórico de atividades físicas.
Avaliações físicas.
Preferências de treinamento.
Observações dos professores.
Informações complementares sobre os treinos.
Essas informações podem variar entre os alunos, tornando interessante a utilização de documentos com estruturas flexíveis.

🗂️ 9. Modelagem do MongoDB
Serão utilizadas duas collections relacionadas ao domínio da academia:

alunos: armazena informações complementares dos alunos.
treinos: armazena os registros de atividades e treinamentos realizados.

sprint-07-08

📌 1. Introdução
Este projeto tem como objetivo aplicar os conceitos de modelagem de bancos de dados NoSQL utilizando o MongoDB, por meio da criação de um catálogo de produtos para um sistema de e-commerce.

Diferentemente dos bancos de dados relacionais, o MongoDB utiliza documentos BSON, permitindo armazenar informações estruturadas de maneira flexível, utilizando arrays e subdocumentos.

Durante o desenvolvimento, serão realizadas operações de criação de banco de dados, inserção de documentos, criação de índices e consultas com diferentes operadores.

O projeto também abordará os conceitos de Embedding e Referencing, demonstrando como organizar informações relacionadas dentro de um banco de dados orientado a documentos.

🎯 2. Definição do Cenário
O cenário escolhido foi um Catálogo de Produtos de um E-commerce.

O sistema tem como finalidade armazenar informações sobre produtos disponíveis para venda, incluindo nome, descrição, preço, categoria, fabricante, etiquetas e variações.

O MongoDB foi escolhido por permitir que diferentes produtos possuam características específicas, sem exigir que todos os documentos tenham exatamente os mesmos campos.

⚙️ Principais funcionalidades
📦 Cadastro de produtos.
🏷️ Organização por categorias e etiquetas.
🏭 Armazenamento de informações dos fabricantes.
💰 Consulta de produtos por faixa de preço.
🔎 Busca textual por nome e descrição.
🎨 Consulta de produtos por variações de tamanho e cor.
⚡ Otimização de consultas utilizando índices.
🍃 3. Criação do Banco de Dados
Inicialmente, será criado o banco de dados utilizando o MongoDB Shell (mongosh).

📦 4. Inserção e Manipulação de Dados
Nesta etapa, serão inseridos pelo menos três documentos utilizando o comando insertMany().

Cada documento terá obrigatoriamente:

Um array para armazenar informações agrupadas.
Um subdocumento para representar informações relacionadas.
Dados específicos do produto.

📝 4.2 Explicação da Inserção
Foram inseridos três produtos diferentes na collection produtos.

Cada documento possui características próprias, demonstrando a flexibilidade do MongoDB.

Elementos utilizados:

nome: nome do produto.
descricao: descrição detalhada.
preco: valor de venda.
categoria: categoria do produto.
tags: array com palavras relacionadas ao produto.
fabricante: subdocumento com informações do fabricante.
variacoes: array de subdocumentos com tamanho, cor e estoque.
A utilização de arrays permite armazenar várias informações relacionadas dentro de um mesmo documento.

Os subdocumentos permitem organizar informações complementares sem a necessidade de criar uma collection separada para cada detalhe.

⚡ 5. Criação de Índices
Os índices são utilizados para melhorar o desempenho das consultas, permitindo localizar documentos com maior eficiência.

Sprint-09-12

📌 1. Introdução
Este projeto tem como objetivo aplicar os conceitos de bancos de dados NoSQL utilizando duas tecnologias: Neo4j, um banco de dados orientado a grafos, e Redis, um banco de dados em memória utilizado como sistema de cache.

O cenário escolhido foi um sistema de recomendações de produtos para um e-commerce, no qual os usuários podem possuir amizades, realizar compras e receber sugestões de produtos com base em seus relacionamentos e interesses.

Além disso, será implementada uma estrutura de cache para armazenar temporariamente os carrinhos de compras dos usuários, reduzindo a necessidade de consultas frequentes ao banco de dados principal.

O projeto será dividido em duas partes principais:

🕸️ Modelagem de grafos com Neo4j para representar usuários, produtos e relacionamentos.
⚡ Estrutura de cache com Redis para armazenar e gerenciar os carrinhos de compras.
🎯 2. Definição do Cenário
O cenário escolhido é um Sistema de Recomendações para E-commerce.

A aplicação permite que usuários realizem compras, mantenham conexões de amizade com outros usuários e recebam recomendações personalizadas de produtos.

O sistema também utiliza um carrinho de compras temporário, armazenado no Redis para proporcionar maior velocidade nas operações.

⚙️ Principais funcionalidades
👤 Cadastro e representação de usuários.
🤝 Relacionamento de amizade entre usuários.
📦 Cadastro e representação de produtos.
🛍️ Registro das compras realizadas.
🕸️ Recomendação de produtos com base nas conexões entre usuários.
🛒 Armazenamento temporário de carrinhos de compras.
⏳ Expiração automática de carrinhos abandonados.
🧹 Limpeza do cache após a finalização de uma compra.
🕸️ PARTE 1 – MODELAGEM DE GRAFOS E ESTRUTURA DE CACHE
2. Modelo de Grafo – Neo4j
O Neo4j será utilizado para representar as conexões existentes entre usuários e produtos.

Diferentemente de um banco relacional tradicional, o banco de grafos organiza os dados por meio de nós e relacionamentos, facilitando consultas que dependem de múltiplas conexões.

👥 2.1 Tipos de Nós
Serão utilizados dois tipos principais de nós:

1. Usuario

Representa uma pessoa cadastrada no e-commerce.

Atributos:

id: identificador único do usuário.
nome: nome do usuário.
email: endereço de e-mail.
2. Produto

Representa um produto disponível no e-commerce.

Atributos:

id: identificador único do produto.
nome: nome do produto.
categoria: categoria do produto.
preco: preço de venda.
🔗 2.2 Tipos de Relacionamentos
Serão utilizados dois relacionamentos principais:

1. AMIGO_DE

Representa uma conexão de amizade entre dois usuários.

Exemplo:

(Usuario)-[:AMIGO_DE]-(Usuario)

2. COMPROU

Representa uma compra realizada por um usuário.

⚡ 3. Estrutura de Cache – Redis
O Redis será utilizado para armazenar temporariamente os carrinhos de compras dos usuários.

Como o Redis trabalha principalmente com dados em memória, ele permite operações de leitura e escrita com baixa latência.

4. Consultas de Recomendação – Neo4j
🕸️ 4.1 Recomendação de Amigos de Amigos que Compraram um Produto
O objetivo é encontrar produtos comprados por amigos de amigos de determinado usuário.

Sprint-13

📌 1. Introdução
Este projeto tem como objetivo analisar a arquitetura de um sistema ERP (Enterprise Resource Planning), aplicando o conceito de Persistência Poliglota (Polyglot Persistence).

A proposta consiste em dividir o sistema em três contextos principais: Vendas, Estoque e Financeiro, identificando as necessidades específicas de cada área e escolhendo o tipo de banco de dados mais adequado para cada uma.

Para isso, foram utilizadas três tecnologias:

🐘 PostgreSQL: banco de dados relacional para o contexto Financeiro.
🍃 MongoDB: banco de dados NoSQL orientado a documentos para o contexto de Estoque.
⚡ Redis: banco de dados NoSQL baseado em chave-valor para o contexto de Vendas.
O objetivo é demonstrar como diferentes bancos de dados podem trabalhar em conjunto para oferecer consistência, flexibilidade e desempenho em um sistema complexo.

🎯 2. Definição do Cenário
O cenário escolhido foi um sistema ERP responsável por integrar diferentes operações de uma empresa.

O sistema possui três áreas principais:

🛒 Vendas: responsável pelo gerenciamento de carrinhos de compras e sessões dos clientes.
📦 Estoque: responsável pelo cadastro, armazenamento e controle dos produtos.
💰 Financeiro: responsável pelo gerenciamento de faturas, valores faturados e transações financeiras.
Cada contexto possui características próprias, exigindo diferentes estratégias de armazenamento e gerenciamento de dados.

🏗️ 3. Desenho da Arquitetura e Divisão dos Contextos
🛒 3.1 Contexto de Vendas
O contexto de Vendas é responsável por gerenciar as sessões dos clientes e seus respectivos carrinhos de compras.

Banco de dados escolhido: Redis.

Justificativa da escolha:

O Redis foi escolhido por trabalhar principalmente com dados em memória, proporcionando baixa latência nas operações de leitura e escrita.

Como os carrinhos de compras são atualizados frequentemente, o Redis permite armazenar e recuperar essas informações rapidamente.

Além disso, oferece suporte ao TTL (Time To Live), permitindo definir um tempo de expiração para sessões e carrinhos abandonados.

Principais entidades e informações:

Carrinho de compras.
Sessão do cliente.
Identificador do usuário.
Produtos adicionados.
Quantidade de cada produto.
Tempo de expiração da sessão.
📦 3.2 Contexto de Estoque
O contexto de Estoque é responsável por armazenar e gerenciar as informações dos produtos disponíveis na empresa.

Banco de dados escolhido: MongoDB.

Justificativa da escolha:

O MongoDB foi escolhido por oferecer flexibilidade de esquema, permitindo armazenar produtos com características e atributos diferentes.

Por exemplo, um celular pode possuir informações sobre memória RAM, armazenamento e câmera, enquanto uma camiseta pode possuir informações sobre tamanho, cor e material.

Essa flexibilidade facilita o cadastro e a manutenção de diferentes categorias de produtos sem exigir uma estrutura rígida para todos os registros.

Principais entidades e informações:

Produto.
Categoria.
Fabricante.
Quantidade em estoque.
Especificações técnicas.
Preço.
Disponibilidade.
💰 3.3 Contexto Financeiro
O contexto Financeiro é responsável por registrar e controlar as operações financeiras da empresa.

Banco de dados escolhido: PostgreSQL.

Justificativa da escolha:

O PostgreSQL foi escolhido por ser um banco de dados relacional que oferece suporte a transações ACID, garantindo maior segurança e consistência nas operações financeiras.

Como esse contexto trabalha com valores monetários, faturas e movimentações financeiras, é fundamental garantir que as operações sejam executadas corretamente, evitando inconsistências e perdas de informações.

Principais entidades e informações:

Fatura.
Transação financeira.
Cliente.
Valor faturado.
Data de emissão.
Status de pagamento.
Saldo financeiro.
🔄 4. Integração entre os Contextos
Os três contextos trabalham de maneira integrada, permitindo que as operações realizadas em uma área sejam refletidas nas demais.

A comunicação entre os bancos pode ocorrer por meio de APIs e mensageria assíncrona, evitando dependência direta entre as estruturas internas de cada banco.

🛒 4.1 Fluxo de uma Venda
O funcionamento integrado ocorre da seguinte maneira:

O cliente adiciona produtos ao carrinho no contexto de Vendas, utilizando o Redis.
Quando o cliente finaliza a compra, o sistema registra a solicitação de venda.
O contexto de Estoque recebe a informação e verifica a disponibilidade dos produtos no MongoDB.
Após a validação do estoque, a operação financeira é encaminhada ao contexto Financeiro.
O PostgreSQL registra a fatura e as informações financeiras da operação.
Após as confirmações necessárias, o sistema atualiza o status da venda.
O carrinho armazenado no Redis é removido ou invalidado.
📡 4.2 Comunicação Assíncrona
A integração pode utilizar um sistema de mensageria para transmitir eventos entre os contextos.

Exemplos de eventos:

VendaFinalizada: informa que uma venda foi concluída.
EstoqueReservado: informa que os produtos foram reservados.
PagamentoAprovado: informa que o pagamento foi confirmado.
FaturaGerada: informa que uma fatura foi registrada.
Essa abordagem permite que cada contexto processe suas responsabilidades independentemente, reduzindo o acoplamento entre os componentes.

🧪 5. Implementação e Modelagem dos Contextos
Nesta etapa, foram desenvolvidos scripts específicos para demonstrar a viabilidade técnica das escolhas realizadas.

🐘 5.1 PostgreSQL – Contexto Financeiro
Foi desenvolvida a estrutura relacional para armazenar as informações das faturas.

As atividades realizadas incluem:

Criação da tabela de faturas.
Definição dos campos e tipos de dados.
Inserção de dois registros de exemplo.
Realização de consulta para calcular o valor total faturado utilizando a função de agregação SUM.
Aplicação de conceitos de integridade e consistência dos dados.
Objetivo: demonstrar como um banco relacional pode garantir maior controle sobre informações financeiras.

🍃 5.2 MongoDB – Contexto de Estoque
Foi desenvolvida uma estrutura de documentos para representar os produtos do estoque.

As atividades realizadas incluem:

Criação da coleção de produtos.
Inserção de documentos com diferentes estruturas.
Armazenamento de atributos específicos para diferentes categorias.
Demonstração da flexibilidade de esquema do MongoDB.
Objetivo: demonstrar como um banco orientado a documentos facilita o armazenamento de produtos com características variadas.

⚡ 5.3 Redis – Contexto de Vendas
Foi desenvolvida uma estrutura de armazenamento temporário para representar as sessões dos carrinhos de compras.

As atividades realizadas incluem:

Definição do padrão de nomenclatura das chaves.
Armazenamento de informações dos carrinhos.
Recuperação dos dados armazenados.
Configuração de tempo de expiração utilizando TTL.
Gerenciamento das sessões dos clientes.
Objetivo: demonstrar como o Redis pode melhorar o desempenho das operações que exigem respostas rápidas.

🏆 6. Desafio – Transação Financeira
Foi considerada a implementação de uma transação financeira no PostgreSQL para controlar operações que dependem da disponibilidade de saldo.

A lógica da operação consiste em:

Iniciar uma transação.
Consultar o saldo disponível do cliente.
Verificar se o saldo é suficiente para realizar a operação.
Caso exista saldo suficiente, registrar a movimentação e confirmar a transação.
Caso contrário, cancelar a operação e realizar o rollback.
Objetivo: demonstrar a importância das transações ACID para garantir que operações financeiras sejam executadas com segurança e consistência.

🧠 7. Reflexão – O que é Polyglot Persistence?
Polyglot Persistence, ou Persistência Poliglota, é uma abordagem arquitetural que consiste na utilização de diferentes tecnologias de bancos de dados dentro de um mesmo sistema, escolhendo cada uma de acordo com as necessidades específicas da aplicação.

Essa abordagem é importante porque diferentes tipos de dados possuem diferentes características, padrões de acesso e necessidades de consistência.

No projeto, cada banco foi escolhido considerando sua principal finalidade:

🐘 PostgreSQL: utilizado no Financeiro devido à necessidade de consistência, integridade e transações ACID.
🍃 MongoDB: utilizado no Estoque devido à flexibilidade de esquema e à variedade de características dos produtos.
⚡ Redis: utilizado em Vendas devido à baixa latência e à necessidade de armazenamento temporário das sessões.
Utilizar apenas um banco de dados para todas essas operações poderia gerar limitações de desempenho, dificuldades de modelagem e maior complexidade para atender às necessidades específicas de cada contexto.

Portanto, a Persistência Poliglota permite utilizar a tecnologia mais adequada para cada tipo de problema, tornando a arquitetura mais eficiente e flexível.


Sprint-14

📌 1. Introdução
Este projeto tem como objetivo desenvolver um Sistema de E-commerce, permitindo o gerenciamento de clientes, produtos, pedidos e pagamentos por meio de uma estrutura organizada de banco de dados.

Nesta primeira etapa, será realizado o levantamento dos requisitos funcionais e não-funcionais, a identificação das principais entidades do sistema e a escolha da tecnologia de banco de dados mais adequada.

O projeto também contempla a elaboração inicial da modelagem do banco de dados e a criação da estrutura inicial para armazenar as informações da aplicação.

🎯 2. Definição do Escopo
O sistema terá como finalidade facilitar o processo de compra e venda de produtos pela internet, oferecendo funcionalidades para clientes e administradores.

⚙️ 2.1 Funcionalidades do Sistema
👤 Cadastro e gerenciamento de clientes.
🔐 Autenticação e acesso dos usuários.
📦 Cadastro, edição e consulta de produtos.
🔎 Pesquisa de produtos por nome e categoria.
🛒 Adição e remoção de produtos do carrinho.
🧾 Realização e acompanhamento de pedidos.
💳 Registro e gerenciamento de pagamentos.
📊 Consulta do histórico de compras.
📋 3. Requisitos do Sistema
✅ 3.1 Requisitos Funcionais
Os requisitos funcionais representam as ações que o sistema deverá executar.

RF01 – Cadastro de Clientes: O sistema deve permitir que novos clientes realizem seu cadastro, informando nome, e-mail, senha e endereço.

RF02 – Autenticação: O sistema deve permitir que os clientes acessem suas contas utilizando e-mail e senha.

RF03 – Gerenciamento de Produtos: O sistema deve permitir que administradores cadastrem, editem, consultem e removam produtos.

RF04 – Pesquisa de Produtos: O sistema deve permitir que os clientes pesquisem produtos por nome e categoria.

RF05 – Carrinho de Compras: O sistema deve permitir que os clientes adicionem, removam e atualizem a quantidade de produtos no carrinho.

RF06 – Realização de Pedidos: O sistema deve permitir que os clientes finalizem suas compras e gerem pedidos.

RF07 – Gerenciamento de Pagamentos: O sistema deve registrar os pagamentos realizados e seus respectivos status.

RF08 – Histórico de Compras: O sistema deve permitir que os clientes consultem seus pedidos anteriores.

⚡ 3.2 Requisitos Não-Funcionais
Os requisitos não-funcionais definem características de qualidade, desempenho e segurança do sistema.

RNF01 – Desempenho: O sistema deve responder às principais consultas de produtos e clientes em até 2 segundos em condições normais de utilização.

RNF02 – Segurança: O sistema deve proteger os dados dos clientes, armazenando senhas de forma segura e restringindo o acesso às informações conforme o nível de permissão.

RNF03 – Integridade: O sistema deve garantir a consistência das informações relacionadas aos pedidos e pagamentos, evitando registros financeiros inconsistentes.

RNF04 – Disponibilidade: O sistema deve estar disponível para os clientes durante a maior parte do tempo, minimizando interrupções.

🧩 4. Entidades Principais
Foram identificadas cinco entidades principais para representar as informações necessárias ao funcionamento do sistema.

👤 4.1 Cliente
Representa as pessoas cadastradas na plataforma que realizam compras.

Principais atributos:

ID do cliente.
Nome.
E-mail.
Senha.
Endereço.
Data de cadastro.
Responsabilidade: armazenar os dados pessoais e permitir a identificação dos clientes.

📦 4.2 Produto
Representa os produtos disponíveis para comercialização.

Principais atributos:

ID do produto.
Nome.
Descrição.
Preço.
Quantidade em estoque.
Categoria.
Responsabilidade: armazenar as informações dos produtos disponíveis no e-commerce.

🧾 4.3 Pedido
Representa uma compra realizada por um cliente.

Principais atributos:

ID do pedido.
ID do cliente.
Data do pedido.
Valor total.
Status do pedido.
Responsabilidade: registrar as compras realizadas e acompanhar o andamento dos pedidos.

💳 4.4 Pagamento
Representa as informações financeiras relacionadas aos pedidos.

Principais atributos:

ID do pagamento.
ID do pedido.
Valor pago.
Forma de pagamento.
Status do pagamento.
Data do pagamento.
Responsabilidade: registrar e acompanhar os pagamentos realizados pelos clientes.

🛍️ 4.5 Item do Pedido
Representa os produtos e suas respectivas quantidades dentro de cada pedido.

Principais atributos:

ID do item.
ID do pedido.
ID do produto.
Quantidade.
Preço unitário.
Responsabilidade: relacionar os produtos aos pedidos, permitindo registrar vários produtos em uma mesma compra.

🔗 5. Relacionamentos entre as Entidades
As entidades possuem os seguintes relacionamentos:

Um Cliente pode realizar vários Pedidos (1:N).
Um Pedido pode possuir vários Itens do Pedido (1:N).
Um Produto pode aparecer em vários Itens do Pedido (1:N).
Um Pedido pode possuir um ou mais registros de Pagamento, conforme as regras de negócio adotadas (1:N).
A entidade Item do Pedido funciona como intermediária entre Pedido e Produto, resolvendo o relacionamento muitos-para-muitos (N:N).

🐘 6. Decisão Tecnológica
Banco de Dados Escolhido: PostgreSQL
A tecnologia escolhida para o desenvolvimento do projeto foi o PostgreSQL, um sistema gerenciador de banco de dados relacional.

📝 Justificativa da Escolha
A escolha do PostgreSQL foi baseada nas características do sistema de e-commerce, que trabalha com informações estruturadas e relacionamentos entre diferentes entidades.

O sistema precisa garantir a integridade dos dados dos clientes, pedidos, produtos e pagamentos, principalmente durante a realização das compras.

O PostgreSQL oferece suporte a transações ACID, chaves primárias, chaves estrangeiras e restrições de integridade, permitindo manter a consistência das informações e evitar operações inválidas.

Além disso, seu suporte a consultas SQL e relacionamentos entre tabelas facilita a geração de relatórios, consultas de pedidos e controle financeiro.

Por esses motivos, o PostgreSQL atende adequadamente às necessidades do projeto, oferecendo segurança, confiabilidade e organização dos dados.

🏗️ 7. Modelagem Inicial do Banco de Dados
A estrutura inicial será baseada em um modelo relacional, no qual cada entidade será representada por uma tabela.

As principais tabelas serão:

Cliente.
Produto.
Pedido.
Pagamento.
Item do Pedido.
A modelagem utilizará chaves primárias (PK) para identificar os registros e chaves estrangeiras (FK) para estabelecer os relacionamentos entre as tabelas.

📊 7.1 Diagrama Entidade-Relacionamento (DER)
O diagrama deverá representar visualmente as cinco entidades, seus atributos, identificadores e relacionamentos, incluindo as respectivas cardinalidades.

Arquivo do diagrama: DER_Ecommerce.png ou DER_Ecommerce.pdf.

O diagrama será elaborado utilizando uma ferramenta de modelagem, como draw.io, Lucidchart ou Mermaid.

💻 8. Script Inicial do Banco de Dados
Nesta etapa, foi desenvolvido o script inicial responsável pela criação do banco de dados e da primeira estrutura de armazenamento.

Arquivo: init.sql

O script contempla:

Criação do banco de dados.
Criação da primeira tabela principal.
Definição dos atributos.
Definição da chave primária.
Configuração dos tipos de dados.
Aplicação de restrições de integridade.
O objetivo é estabelecer a estrutura inicial que será ampliada nas próximas etapas do projeto.

🔐 9. Regra de Negócio e Integridade dos Dados
Como regra de negócio inicial, o sistema deverá impedir o cadastro de produtos com preços negativos.

Essa validação será realizada diretamente no banco de dados por meio de uma restrição CHECK.

Também será necessário garantir que a quantidade disponível em estoque não seja negativa.

Essas regras ajudam a evitar informações inválidas e aumentam a confiabilidade dos dados armazenados.

🧠 10. Reflexão – Escolha do SGBD
Por que a escolha do SGBD deve ser baseada nos requisitos do sistema e não na preferência da equipe?
A escolha de um Sistema Gerenciador de Banco de Dados (SGBD) deve considerar principalmente as necessidades e características do sistema que será desenvolvido.

Cada tecnologia possui vantagens e limitações. Bancos relacionais, como PostgreSQL, são indicados para aplicações que exigem relacionamentos estruturados, integridade referencial e transações consistentes.

Já bancos NoSQL, como MongoDB, podem ser mais adequados para aplicações que trabalham com dados flexíveis e estruturas que variam frequentemente.

Escolher uma tecnologia apenas por preferência ou familiaridade da equipe pode gerar problemas durante o desenvolvimento.

Uma escolha inadequada pode causar:

📉 Problemas de desempenho nas consultas.
🔄 Dificuldades para organizar e relacionar os dados.
🔧 Necessidade de alterações na arquitetura.
💰 Aumento dos custos de infraestrutura.
⏳ Retrabalho durante o desenvolvimento.
📈 Dificuldades para escalar a aplicação.
Portanto, a decisão tecnológica deve ser realizada após a análise dos requisitos funcionais e não-funcionais, considerando os padrões de acesso aos dados, a necessidade de consistência, a escalabilidade e a complexidade do sistema.
