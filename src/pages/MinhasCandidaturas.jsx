import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './MinhasCandidaturas.css';

function MinhasCandidaturas() {
  const navigate = useNavigate();
  const [candidaturas, setCandidaturas] = useState([]);

  useEffect(() => {
    //Verificar quem está logado
    const user = JSON.parse(localStorage.getItem('candidatoAtivo'));
    if (!user) {
      navigate('/candidato/login');
      return;
    }

    //Buscar candidaturas SÓ deste utilizador
    fetch(`http://localhost:3001/candidaturas?candidatoId=${user.id}`)
      .then(res => res.json())
      .then(data => setCandidaturas(data));
  }, [navigate]);

  //Função auxiliar para escolher a cor do estado
  const getStatusColor = (estado) => {
    if (estado.includes('Aceite')) return 'status-aceite';
    if (estado.includes('Recusado')) return 'status-recusado';
    if (estado.includes('Entrevista')) return 'status-entrevista';
    return 'status-pendente';
  };

  return (
    <div className="minhas-container">
      <header className="minhas-header">
        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
          <Link to="/" className="logo-small">JobFlow</Link>
          <h1 style={{fontSize: '1.5rem', margin: 0}}>As Minhas Candidaturas</h1>
        </div>
        <Link to="/vagas" className="back-btn">Voltar às Vagas</Link>
      </header>

      <div className="minhas-content">
        {candidaturas.length === 0 ? (
          <div className="empty-state">
            <p>Ainda não enviaste nenhuma candidatura.</p>
            <Link to="/vagas" className="cta-link">Ver Ofertas Disponíveis</Link>
          </div>
        ) : (
          <div className="cards-grid">
            {candidaturas.map(candidatura => (
              <div key={candidatura.id} className="status-card">
                <div className="card-top">
                  <h3>{candidatura.vagaTitulo}</h3>
                  <span className={`status-badge ${getStatusColor(candidatura.estado)}`}>
                    {candidatura.estado}
                  </span>
                </div>
                
                <p className="data-envio">Enviado a: {candidatura.data}</p>
                
                <div className="resumo-candidatura">
                  <small>A tua mensagem:</small>
                  <p>{candidatura.observacoes || "Sem observações."}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MinhasCandidaturas;