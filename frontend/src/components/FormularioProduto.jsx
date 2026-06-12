import React, { useState, useEffect } from 'react';
import axios from 'axios';

function FormularioProduto({ atualizarLista, produtoEmEdicao, cancelarEdicao }) {
    const [nome, setNome] = useState('');
    const [marca, setMarca] = useState('');
    const [preco, setPreco] = useState('');
    const [descricao, setDescricao] = useState('');

    useEffect(() => {
        if (produtoEmEdicao) {
            setNome(produtoEmEdicao.nome);
            setMarca(produtoEmEdicao.marca);
            setPreco(produtoEmEdicao.preco);
            setDescricao(produtoEmEdicao.descricao);
        } else {
            setNome(''); setMarca(''); setPreco(''); setDescricao('');
        }
    }, [produtoEmEdicao]);

    const lidarComEnvio = async (e) => {
        e.preventDefault();
        try {
            if (produtoEmEdicao) {
                await axios.put(`http://localhost:5000/api/produtos/${produtoEmEdicao.id}`, {
                    nome, marca, preco: Number(preco), descricao
                });
                alert("Produto atualizado com sucesso! 📝");
                cancelarEdicao();
            } else {
                await axios.post('http://localhost:5000/api/produtos', {
                    nome, marca, preco: Number(preco), descricao
                });
                alert("Produto cadastrado com sucesso! 🎉");
            }
            setNome(''); setMarca(''); setPreco(''); setDescricao('');
            atualizarLista();
        } catch (erro) {
            console.error("Erro ao salvar produto:", erro);
        }
    };

    return (
        <form onSubmit={lidarComEnvio} style={{
            backgroundColor: '#ffffff',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
            border: '1px solid #edf2f7',
            width: '100%',
            boxSizing: 'border-box'
        }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
                {produtoEmEdicao ? "🔧 Editando Eletrônico" : "➕ Cadastrar Eletrônico"}
            </h3>
            
            <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#4a5568', fontWeight: '500', fontSize: '0.9rem' }}>Nome do Produto</label>
                <input type="text" placeholder="Ex: iPhone 14 Pro" value={nome} onChange={(e) => setNome(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#4a5568', fontWeight: '500', fontSize: '0.9rem' }}>Marca</label>
                <input type="text" placeholder="Ex: Apple" value={marca} onChange={(e) => setMarca(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#4a5568', fontWeight: '500', fontSize: '0.9rem' }}>Preço (R$)</label>
                <input type="number" placeholder="Ex: 5499" value={preco} onChange={(e) => setPreco(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#4a5568', fontWeight: '500', fontSize: '0.9rem' }}>Descrição Breve</label>
                <textarea placeholder="Ex: 128GB, Cor Grafite, Tela Super Retina XDR..." value={descricao} onChange={(e) => setDescricao(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e0', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
            </div>

            <button type="submit" style={{ backgroundColor: produtoEmEdicao ? '#ecc94b' : '#3182ce', color: produtoEmEdicao ? '#1a202c' : 'white', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', width: '100%', fontSize: '1rem' }}>
                {produtoEmEdicao ? "Atualizar Alterações" : "Salvar no Estoque"}
            </button>

            {produtoEmEdicao && (
                <button type="button" onClick={cancelarEdicao} style={{ backgroundColor: '#718096', color: 'white', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', width: '100%', marginTop: '10px', fontWeight: 'bold' }}>
                    Cancelar Edição
                </button>
            )}
        </form>
    );
}

export default FormularioProduto;