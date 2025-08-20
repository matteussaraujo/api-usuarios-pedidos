const express = require("express");

const app = express();

const usuarios = [
  { id: 1, nome: "Mateus", senha: "123", ativo: true },
  { id: 2, nome: "Izabele", senha: "456", ativo: false },
  { id: 3, nome: "Pedro", senha: "789", ativo: true },
];

const pedidos = [
  { id: 1, valor: 100 },
  { id: 2, valor: 250 },
  { id: 3, valor: 150 },
];

app.get("/usuarios", (req, res) => {
  const resposta = usuarios.map((u) => ({
    id: u.id,
    nome: u.nome,
    ativo: u.ativo,
  }));

  res.json(resposta);
});

app.get("/usuarios/ativos", (req, res) => {
  const ativos = usuarios.filter((u) => u.ativo === true);
  res.json(ativos);
});

app.get("/pedidos/total", (req, res) => {
  const total = pedidos.reduce((acc, pedido) => acc + pedido.valor, 0);
  res.json({ total });
});

// Start server
app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000 🚀");
});
