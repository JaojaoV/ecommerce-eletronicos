const mongoose = require('mongoose');


const ProdutoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true 
    },
    marca: {
        type: String,
        required: true
    },
    preco: {
        type: Number,
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    urlImagem: {
        type: String, 
        required: false 
    },
    quantidadeEstoque: {
        type: Number,
        default: 0 
    }
}, {
    timestamps: true 
});


module.exports = mongoose.model('Produto', ProdutoSchema);