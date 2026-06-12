const express = require('express');
const cors = require('cors');

require('dotenv').config(); 

const conectarBD = require('./config/db');
//importa as rotas dos produtos 
const produtoRoutes = require('./routes/produtoRoutes');
// Inicializa o aplicativo Express
const app = express();

// Conecta ao Banco de Dados
conectarBD();

// Middlewares obrigatórios
app.use(cors());
app.use(express.json());

// Rota de teste inicial
app.get('/', (req, res) => {
    res.json({ mensagem: "API do E-commerce de Eletrônicos rodando com sucesso!" });
});

app.use('/api/produtos', produtoRoutes);

const PORTA = 5000;

app.listen(PORTA, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORTA}`);
});