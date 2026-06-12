import React, { useState } from 'react';
import ListaProdutos from './components/ListaProdutos';
import FormularioProduto from './components/FormularioProduto';

function App() {
  const [chaveAtualizacao, setChaveAtualizacao] = useState(0);
  const [produtoEmEdicao, setProdutoEmEdicao] = useState(null);

  const forcarAtualizacao = () => {
    setChaveAtualizacao(prev => prev + 1);
  };

  return (
    <div style={{ backgroundColor: '#f7fafc', minHeight: '100vh', fontFamily: '"Segoe UI", Roboto, sans-serif', paddingBottom: '40px' }}>
      
      {/* HEADER / NAVBAR */}
      <div style={{ backgroundColor: '#1a202c', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h1 style={{ color: '#63b3ed', margin: 0, fontSize: '1.6rem', fontWeight: 'bold', letterSpacing: '1px' }}>
          ⚡ FATEC SHOP
        </h1>
        <div style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: '500' }}>
          Painel do Administrador | Status: <span style={{ color: '#48bb78', fontWeight: 'bold' }}>● Online</span>
        </div>
      </div>

      {/* BANNER PROMOCIONAL */}
      <div style={{ maxWidth: '1200px', margin: '25px auto 0 auto', padding: '0 20px', boxSizing: 'border-box' }}>
        <div style={{
          position: 'relative',
          height: '180px',
          borderRadius: '12px',
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: '40px',
          color: 'white',
          boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
        }}>
          <span style={{ backgroundColor: '#e53e3e', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', width: 'fit-content', marginBottom: '8px', letterSpacing: '1px' }}>OFERTA DA SEMANA</span>
          <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: '800', color: 'white' }}>Até 40% OFF em Computadores Pro</h2>
          <p style={{ margin: '5px 0 0 0', color: '#cbd5e0', fontSize: '1rem' }}>Gerencie o estoque e atualize as promoções em tempo real.</p>
        </div>
      </div>

      {/* CONTAINER PRINCIPAL */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '25px 20px', boxSizing: 'border-box' }}>
        
        {/* Anúncios na Esquerda e Formulário Maior na Direita */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '260px 1fr', 
          gap: '25px',
          marginBottom: '35px' 
        }}>
          
          {/* LADO ESQUERDO - Seção de Anúncios */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ margin: '0', color: '#718096', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>
              📢 Patrocinados
            </h3>
            
            {/* Anúncio 1 */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #edf2f7', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <img src="https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?w=240&q=80" alt="Setup" style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
              <div style={{ padding: '10px' }}>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '0.85rem', color: '#2d3748' }}>Cadeiras Gamer Alpha</h4>
                <p style={{ margin: '0', fontSize:'0.75rem', color: '#a0aec0' }}>Conforto supremo para devs. Frete Grátis!</p>
              </div>
            </div>

            {/* Anúncio 2 */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #edf2f7', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=240&q=80" alt="Gaming" style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
              <div style={{ padding: '10px' }}>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '0.85rem', color: '#2d3748' }}>Componentes com Desconto</h4>
                <p style={{ margin: '0', fontSize: '0.75rem', color: '#a0aec0' }}>Placas de vídeo e memórias com até 20% OFF.</p>
              </div>
            </div>
          </div>

          {/* LADO DIREITO - Formulário de Cadastro */}
          <div>
            <FormularioProduto 
              atualizarLista={forcarAtualizacao} 
              produtoEmEdicao={produtoEmEdicao}
              cancelarEdicao={() => setProdutoEmEdicao(null)}
            />
          </div>

        </div>

        {/* 4. PARTE INFERIOR: Grade de Produtos Cadastrados */}
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '25px' }}>
          <ListaProdutos 
            key={chaveAtualizacao} 
            definirProdutoParaEditar={setProdutoEmEdicao}
          />
        </div>

      </div>
    </div>
  );
}

export default App;