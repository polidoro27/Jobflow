import React from "react";
import "./EmpresaVagaCard.css";

function EmpresaVagaCard({ vaga, onEdit, onDelete, onVerCandidatos }) {
  return (
    <div className="empresa-card">
      <div className="empresa-card-header">
        <h3 className="empresa-card-title">{vaga.titulo}</h3>
        <span className="empresa-card-date">{vaga.data_publicacao}</span>
      </div>

      <div className="empresa-card-info">
        <p>
          <strong>Local:</strong> {vaga.localizacao}
        </p>
        <p>
          <strong>Salário:</strong> {vaga.salario}
        </p>
      </div>

      <div className="empresa-card-actions">
        <button
          className="action-btn view-btn"
          onClick={() => onVerCandidatos(vaga)}
          style={{ backgroundColor: "#6366f1", color: "white" }}
        >
          Candidatos
        </button>

        <button className="action-btn edit-btn" onClick={() => onEdit(vaga)}>
          Editar
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(vaga.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default EmpresaVagaCard;
