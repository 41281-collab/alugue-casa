import React from 'react';
import './App.css';

function App() {
  return (
    <div className="corpo-site">
      <div className="imagem-fundo"></div>

      <div className="barra-topo">
        <button className="botao-voltar">←</button>
        <p className="texto-voltar">Voltar</p>
      </div>

      <div className="card-detalhes">
        <h1 className="nome-apartamento">Casa<br />Luxuosa</h1>
        <p className="cidade">Campinas São Paulo</p>

        <p className="texto-descricao">
          Você terá tudo por perto: Supermercados, Ônibus, Estações, 
          Cinemas, Teatros, Bairro Carmen, etc.
        </p>

        <div className="grade-icones">
          <button className="btn-item">
            <div className="bola-icone">🛏<span className="numero">3</span></div>
            <p>Quartos</p>
          </button>
          <button className="btn-item">
            <div className="bola-icone">💧<span className="numero">2</span></div>
            <p>Banheiros</p>
          </button>
          <button className="btn-item">
            <div className="bola-icone">🚗</div>
            <p>Vagas</p>
          </button>
          <button className="btn-item">
            <div className="bola-icone">🏋️</div>
            <p>Academia</p>
          </button>
        </div>

        <div className="area-compra">
          <div className="valores">
            <span className="preco-grande">R$ 5.690</span>
            <span className="tempo">Por Mês</span>
          </div>
          <button className="botao-reservar">Reservar Agora</button>
        </div>
      </div>
    </div>
  );
}

export default App;