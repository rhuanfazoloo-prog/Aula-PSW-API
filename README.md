# Acervo de Livros API

API REST criada com Node.js e Express para gerenciar um acervo de livros em memória.

## Como executar

```bash
npm install
npm start
```

O servidor será iniciado em:

```bash
http://localhost:3000
```

## Endpoints

### Listar todos os livros

```http
GET /livros
```

### Buscar livro por ID

```http
GET /livros/:id
```

Retorna `404` se o livro não existir.

### Cadastrar novo livro

```http
POST /livros
```

Exemplo de corpo da requisição:

```json
{
  "titulo": "A Revolução dos Bichos",
  "autor": "George Orwell",
  "ano": 1945,
  "genero": "Sátira política"
}
```

Retorna `201` ao cadastrar com sucesso.

### Atualizar todos os dados do livro

```http
PUT /livros/:id
```

Exemplo de corpo da requisição:

```json
{
  "titulo": "Livro Atualizado",
  "autor": "Autor Atualizado",
  "ano": 2024,
  "genero": "Ficção"
}
```

### Atualizar apenas título ou gênero

```http
PATCH /livros/:id
```

Exemplo de corpo da requisição:

```json
{
  "genero": "Drama"
}
```

Também é possível atualizar apenas o título:

```json
{
  "titulo": "Novo Título"
}
```

### Remover livro

```http
DELETE /livros/:id
```

Retorna `204` ao remover com sucesso.

## Observação

A pasta `node_modules` não deve ser enviada no arquivo compactado. Para instalar as dependências, basta rodar `npm install`.
