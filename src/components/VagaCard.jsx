import React from "react";
import { useNavigate } from "react-router-dom";
import "./VagaCard.css";

function VagaCard({ vaga }) {
  const navigate = useNavigate(); //Ativar o hook de navegação

  //Função que leva para a página do formulário usando o ID da vaga
  const handleCandidatura = () => {
    navigate(`/candidatar/${vaga.id}`);
  };

  return (
    <div className="vaga-card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{vaga.titulo}</h3>
          <span className="company-name">{vaga.empresa}</span>
        </div>
        <span className="publish-date">{vaga.data_publicacao}</span>
      </div>

      <div className="tags-container">
        <span className="tag">📍 {vaga.localizacao}</span>
        <span className="tag">💰 {vaga.salario}</span>
        <span className="tag">⏳ {vaga.carga_horaria}</span>
      </div>

      <div className="card-body">
        <strong>Requisitos:</strong>
        <p className="card-description">{vaga.requisitos}</p>
      </div>
      <button className="apply-btn" onClick={handleCandidatura}>
        Enviar Currículo
      </button>
    </div>
  );
}

export default VagaCard;
