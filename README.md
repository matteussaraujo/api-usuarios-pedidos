# API Usuários & Pedidos

API simples em Node.js/Express para listar usuários, filtrar usuários ativos e obter o valor total de pedidos. Apenas rotas GET.

## Rotas

- **GET `/usuarios`**  
  Lista todos os usuários (id, nome e status ativo).

- **GET `/usuarios/ativos`**  
  Lista apenas os usuários ativos.

- **GET `/pedidos/total`**  
  Retorna o valor total de todos os pedidos.

## Como rodar

1. Instale as dependências:

   ```
   npm install
   ```

2. Inicie o servidor:

   ```
   node src/server.js
   ```

3. Acesse em [http://localhost:3000](http://localhost:3000)

## Exemplo de resposta

**GET `/usuarios`**

```json
[
  { "id": 1, "nome": "Mateus", "ativo": true },
  { "id": 2, "nome": "Izabele", "ativo": false },
  { "id": 3, "nome": "Pedro", "ativo": true }
]
```

**GET `/usuarios/ativos`**

```json
[
  { "id": 1, "nome": "Mateus", "senha": "123", "ativo": true },
  { "id": 3, "nome": "Pedro", "senha": "789", "ativo": true }
]
```

**GET `/pedidos/total`**

```json
{ "total": 500 }
```

---
