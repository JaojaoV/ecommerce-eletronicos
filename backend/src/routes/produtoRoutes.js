const express = require('express');
const router = express.Router();

// array temporário simulando o banco de dados
let produtosFalsos = [
    { id: "1", nome: "Smartphone X", marca: "TechBrand", preco: 2500, descricao: "128GB, Tela 6.5" },
    { id: "2", nome: "Notebook Pro", marca: "MegaComp", preco: 5500, descricao: "Intel i7, 16GB RAM" }
];

// ROTA 1: Consultar (GET) - Traz todos os produtos
router.get('/', (req, res) => {
    res.json(produtosFalsos);
});

//  Incluir (POST) - Cadastra um novo produto
router.post('/', (req, res) => {
    const novoProduto = {
        id: (produtosFalsos.length + 1).toString(),
        nome: req.body.nome,
        marca: req.body.marca,
        preco: req.body.preco,
        descricao: req.body.descricao
    };
    
    produtosFalsos.push(novoProduto);
    res.status(201).json({ mensagem: "Produto cadastrado com sucesso!", produto: novoProduto });
});

// ROTA 3: Alterar (PUT) - Modifica um produto pelo ID (O diferencial do trabalho!)
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nome, marca, preco, descricao } = req.body;

    // Procura o produto na lista pelo ID
    const produto = produtosFalsos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ mensagem: "Produto não encontrado!" });
    }

    // Atualiza os dados do produto encontrado
    produto.nome = nome || produto.nome;
    produto.marca = marca || produto.marca;
    produto.preco = preco || produto.preco;
    produto.descricao = descricao || produto.descricao;

    res.json({ mensagem: "Produto atualizado com sucesso!", produto });
});

// ROTA 4: Excluir (DELETE) - Remove um produto pelo ID
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    
    // Filtra a lista para remover o produto com o ID enviado
    const totalAntes = produtosFalsos.length;
    produtosFalsos = produtosFalsos.filter(p => p.id !== id);

    if (produtosFalsos.length === totalAntes) {
        return res.status(404).json({ message: "Produto não encontrado!" });
    }

    res.json({ mensagem: "Produto excluído com sucesso!" });
});

module.exports = router;