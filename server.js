// server.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Permitir JSON nas requisições
app.use(express.json());

// Rota raiz
app.get('/', (req, res) => {
  res.send('Albion API rodando!');
});

// Rota de exemplo: lista de itens
// Você vai substituir por dados reais do Albion depois
app.get('/items', (req, res) => {
  const items = [
    { id: 1, name: 'Seda', tier: 'T6.1', price: 82976 },
    { id: 2, name: 'Sapatos do Místico', tier: 'T2.1', price: 73232 },
    { id: 3, name: 'Machado de Batalha', tier: 'T2.4', price: 74703 }
  ];
  res.json(items);
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});