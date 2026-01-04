import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CandidaturaForm.css"; // Vamos criar o CSS a seguir

function CandidaturaForm() {
  const { id } = useParams(); // Pega o ID da vaga do link (URL)
  const navigate = useNavigate();
  const [vagaTitulo, setVagaTitulo] = useState("");

  // Estado do formulário
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    idade: "",
    experiencia: "",
    formacao: "",
    observacoes: "",
  });

  useEffect(() => {
    //Carregar dados do candidato logado (Auto-preenchimento)
    const user = JSON.parse(localStorage.getItem("candidatoAtivo"));
    if (user) {
      setFormData((prev) => ({ ...prev, nome: user.nome, email: user.email }));
    } else {
      navigate("/candidato/login"); // Se não tiver logado, manda embora
    }

    //Buscar o nome da vaga para mostrar no título
    fetch(`http://localhost:3001/vagas/${id}`)
      .then((res) => res.json())
      .then((data) => setVagaTitulo(data.titulo));
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("candidatoAtivo"));

    //Criar o objeto final da candidatura
    const novaCandidatura = {
      vagaId: parseInt(id), // ID da vaga
      vagaTitulo: vagaTitulo, // Nome da vaga
      candidatoId: user.id, // ID de quem se candidata
      ...formData, // Todos os dados do formulário
      data: new Date().toLocaleDateString(), // Data de hoje
      estado: "Pendente", // Estado inicial
    };

    //Enviar para o servidor
    fetch("http://localhost:3001/candidaturas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaCandidatura),
    }).then(() => {
      alert("Candidatura enviada com sucesso! Boa sorte");
      navigate("/vagas"); // Volta para a lista de vagas
    });
  };

  return (
    <div className="form-container">
      <div className="form-card-apply">
        <h2>
          Candidatura para:{" "}
          <span className="highlight-title">{vagaTitulo}</span>
        </h2>
        <p className="subtitle">
          Preencha os dados abaixo para enviar o seu perfil à empresa.
        </p>

        <form onSubmit={handleSubmit} className="apply-form">
          <div className="row">
            <div className="field-group">
              <label>Nome Completo</label>
              <input
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field-group">
              <label>Idade</label>
              <input
                type="number"
                name="idade"
                value={formData.idade}
                onChange={handleChange}
                required
                style={{ width: "80px" }}
              />
            </div>
          </div>

          <div className="field-group">
            <label>Email de Contacto</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-group">
            <label>Formação Académica</label>
            <input
              name="formacao"
              placeholder="Ex: Licenciatura em Engenharia..."
              value={formData.formacao}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-group">
            <label>Experiência Profissional</label>
            <textarea
              name="experiencia"
              placeholder="Resuma a sua experiência relevante..."
              value={formData.experiencia}
              onChange={handleChange}
              required
              rows="4"
            />
          </div>

          <div className="field-group">
            <label>Observações / Carta de Motivação (Opcional)</label>
            <textarea
              name="observacoes"
              placeholder="Porque é que é o candidato ideal?"
              value={formData.observacoes}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="button-group">
            <button
              type="button"
              onClick={() => navigate("/vagas")}
              className="cancel-btn"
            >
              Cancelar
            </button>
            <button type="submit" className="submit-apply-btn">
              Enviar Candidatura
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CandidaturaForm;
