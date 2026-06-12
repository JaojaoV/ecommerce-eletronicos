import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ListaProdutos({ definirProdutoParaEditar }) {
    const [produtos, setProdutos] = useState([]);
   
    const [termoBusca, setTermoBusca] = useState('');

    const buscarProdutos = async () => {
        try {
            const resposta = await axios.get('http://localhost:5000/api/produtos');
            
            const produtosComImagens = resposta.data.map(p => {
                let urlImagem = "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80"; // Genérica
                if (p.nome.toLowerCase().includes('notebook') || p.nome.toLowerCase().includes('dell')) {
                    urlImagem = "https://images.unsplash.com/photo-1496181130204-755241524eab?w=300&q=80";
                } else if (p.nome.toLowerCase().includes('phone') || p.nome.toLowerCase().includes('smart')) {
                    urlImagem = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80";
                } else if (p.nome.toLowerCase().includes('fone') || p.nome.toLowerCase().includes('jbl')) {
                    urlImagem = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80";
                }
                return { ...p, imagem: urlImagem };
            });

            setProdutos(produtosComImagens);
        } catch (erro) {
            console.error("Erro ao buscar produtos:", erro);
        }
    };

    const deletarProduto = async (id) => {
        if (window.confirm("Tem certeza que deseja excluir este eletrônico?")) {
            try {
                await axios.delete(`http://localhost:5000/api/produtos/${id}`);
                alert("Produto excluído com sucesso! 🗑️");
                buscarProdutos();
            } catch (erro) {
                console.error("Erro ao deletar produto:", erro);
            }
        }
    };

    useEffect(() => {
        buscarProdutos();
    }, []);

    // LÓGICA DE FILTRO: Filtra os produtos pelo nome ou pela marca digitada
    const produtosFiltrados = produtos.filter(produto => 
        produto.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
        produto.marca.toLowerCase().includes(termoBusca.toLowerCase())
    );

    return (
        <div style={{ marginTop: '10px' }}>
            <h2 style={{ color: '#2d3748', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px' }}>
                📦 Produtos em Estoque
            </h2>

            {/* BARRA DE PESQUISA*/}
            <div style={{ marginBottom: '25px' }}>
                <input 
                    type="text" 
                    placeholder="🔍 Pesquisar por nome ou marca (ex: Dell, JBL...)" 
                    value={termoBusca}
                    onChange={(e) => setTermoBusca(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px 15px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e0',
                        fontSize: '1rem',
                        boxSizing: 'border-box',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                    }}
                />
            </div>
            
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {/* Mudamos aqui para renderizar a lista FILTRADA */}
                {produtosFiltrados.length > 0 ? (
                    produtosFiltrados.map((produto) => (
                        <div key={produto.id} style={{
                            borderRadius: '12px',
                            width: '260px',
                            backgroundColor: '#ffffff',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '1px solid #edf2f7'
                        }}>
                            <img 
                                src={produto.imagem} 
                                alt={produto.nome} 
                                style={{ width: '100%', height: '160px', objectFit: 'cover' }} 
                            />
                            
                            <div style={{ padding: '15px', flex: '1', display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ margin: '0 0 10px 0', color: '#1a202c', fontSize: '1.2rem' }}>{produto.nome}</h3>
                                <p style={{ margin: '0 0 5px 0', color: '#4a5568', fontSize: '0.9rem' }}><strong>Marca:</strong> {produto.marca}</p>
                                <p style={{ margin: '0 0 10px 0', color: '#3182ce', fontWeight: 'bold', fontSize: '1.1rem' }}>R$ {produto.preco}</p>
                                <p style={{ margin: '0 0 15px 0', color: '#718096', fontSize: '0.85rem', flex: '1' }}>{produto.descricao}</p>
                                
                                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                                    <button 
                                        onClick={() => definirProdutoParaEditar(produto)}
                                        style={{ flex: '1', backgroundColor: '#ecc94b', color: '#1a202c', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        onClick={() => deletarProduto(produto.id)}
                                        style={{ flex: '1', backgroundColor: '#e53e3e', color: 'white', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    // Mensagem de erro ao buscar
                    <p style={{ color: '#718096', fontStyle: 'italic', padding: '10px' }}>Nenhum produto encontrado com esse termo.</p>
                )}
            </div>
        </div>
    );
}

export default ListaProdutos;