
# Fullstack - Sistema de Produtos e Usuários

## Sobre o projeto

Este projeto consiste no desenvolvimento de uma aplicação Fullstack utilizando Node.js, Express e MySQL.

O sistema permite realizar operações de cadastro, consulta, atualização e exclusão de produtos, além de oferecer funcionalidades de cadastro e autenticação de usuários.

O projeto foi desenvolvido como atividade prática para aplicar os conceitos de desenvolvimento Back-end, criação de APIs REST e integração com banco de dados.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- HTML
- CSS
- JavaScript
- Insomnia
- Crypto (criptografia de senhas)

## Estrutura do projeto

```text
fullstack/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── produtoController.js
│   └── usuarioController.js
│
├── database/
│   └── loja.sql
│
├── models/
│   ├── produtoModel.js
│   └── usuarioModel.js
│
├── public/
│   ├── css/
│   │   ├── cadastro.css
│   │   ├── login.css
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── cadastro.js
│   │   ├── login.js
│   │   └── script.js
│   │
│   ├── cadastro.html
│   ├── index.html
│   └── login.html
│
├── routes/
│   ├── produtoRoutes.js
│   └── usuarioRoutes.js
│
├── utils/
│   └── cripto.js
│
├── prints/
│   ├── Prints Aquisições/
│   ├── Telas/
│   ├── Validação/
│   └── Banco de dados/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Funcionalidades

### Usuários

- Cadastro de novos usuários.
- Login utilizando e-mail e senha.
- Criptografia de senhas.
- Verificação da senha durante a autenticação.
- Validação dos dados informados.

### Produtos

- Cadastro de produtos.
- Listagem de todos os produtos.
- Busca de produtos por ID.
- Atualização de produtos.
- Exclusão de produtos.

## Rotas da API

### Produtos

| Método HTTP | Rota | Funcionalidade |
|---|---|---|
| GET | `/api/produtos` | Listar produtos |
| GET | `/api/produtos/:id` | Buscar produto por ID |
| POST | `/api/produtos` | Cadastrar produto |
| PUT | `/api/produtos/:id` | Atualizar produto |
| DELETE | `/api/produtos/:id` | Excluir produto |

### Usuários

| Método HTTP | Rota | Funcionalidade |
|---|---|---|
| POST | `/api/usuarios/cadastrar` | Cadastrar usuário |
| POST | `/api/usuarios/login` | Realizar login |

## Banco de dados

O projeto utiliza o MySQL para armazenar as informações dos usuários e produtos.

O arquivo `loja.sql`, localizado na pasta `database`, contém a estrutura do banco de dados.

A conexão com o banco é realizada através do arquivo `config/database.js`.

## Segurança

As senhas dos usuários são armazenadas em formato de hash, utilizando a biblioteca Crypto do Node.js.

O sistema utiliza salt e comparação segura para verificar as senhas durante o login.

## Como executar o projeto

1. Instale o Node.js.
2. Inicie o MySQL pelo XAMPP.
3. Importe o arquivo `database/loja.sql` no phpMyAdmin.
4. Configure as variáveis de ambiente no arquivo `.env`.
5. Instale as dependências:

```bash
npm install
```

6. Inicie o servidor:

```bash
npm start
```

7. Acesse pelo navegador:

```text
http://localhost:3000
```

## Evidências do projeto

### 1. Requisições realizadas no Insomnia

**Atualizar produto**

![Atualizar](<prints/Prints Aquisições/Atualizar.png>)

**Buscar usuários**

![Buscar usuários](<prints/Prints Aquisições/Buscar Usuários.png>)

**Buscar produto por ID**

![BuscarPorID](<prints/Prints Aquisições/BuscarPorID.png>)

**Cadastrar usuários**

![Cadastrar usuários](<prints/Prints Aquisições/Cadastrar Usuários.png>)

**Criar produto**

![Criar](<prints/Prints Aquisições/Criar.png>)

**Excluir produto**

![Excluir](<prints/Prints Aquisições/Excluir.png>)

**Listar produtos**

![Listar](<prints/Prints Aquisições/Listar.png>)

### 2. Telas do sistema

**Cadastro**

![Cadastro](<prints/Telas/Cadastro.png>)

**Criar conta**

![Criar conta](<prints/Telas/Criar conta.png>)

**Tela de produtos**

![Tela de Produtos](<prints/Telas/Tela De Produtos.png>)

### 3. Validações do sistema

**Preencher campo**

![Preencher campo](<prints/Validação/Preencher campo.png>)

**Usuário ou senha incorretos**

![Usuário ou senha incorretos](<prints/Validação/Usuário ou senha incorretos.png>)

### 4. Banco de dados

**Tabela de produtos**

![Tabela Produtos](<prints/Banco de dados/Tabela Produtos.png>)

**Tabela de usuários**

![Tabela Usuarios](<prints/Banco de dados/Tabela Usuarios.png>)

---

**Projeto desenvolvido como atividade prática de Desenvolvimento Fullstack.**

![Teste](Prints/Prints%20Aquisições/Atualizar.png)
