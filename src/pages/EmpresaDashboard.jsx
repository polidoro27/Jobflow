import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import EmpresaVagaCard from "../components/EmpresaVagaCard";
import "./EmpresaDashboard.css";

function EmpresaDashboard() {
  const navigate = useNavigate();
  const [nomeEmpresa, setNomeEmpresa] = useState("");

  //Estados para gerir a lista e o formulário
  const [minhasVagas, setMinhasVagas] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [modoEdicao, setModoEdicao] = useState(null);

  //NOVOS ESTADOS PARA OS CANDIDATOS - já deu
  const [candidatosVisiveis, setCandidatosVisiveis] = useState(false);
  const [listaCandidatos, setListaCandidatos] = useState([]);
  const [vagaSelecionadaNome, setVagaSelecionadaNome] = useState("");

  const [formData, setFormData] = useState({
    titulo: "",
    salario: "",
    localizacao: "",
    carga_horaria: "",
    requisitos: "",
  });

  //CARREGAR DADOS AO INICIAR
  useEffect(() => {
    const dadosGuardados = localStorage.getItem("empresaAtiva");
    if (dadosGuardados) {
      const empresaObj = JSON.parse(dadosGuardados);
      setNomeEmpresa(empresaObj.nome);
      carregarVagas(empresaObj.nome);
    } else {
      navigate("/empresa/login");
    }
  }, [navigate]);

  //Função auxiliar para buscar vagas da API
  const carregarVagas = (nome) => {
    fetch(`http://localhost:3001/vagas?empresa=${nome}`)
      .then((res) => res.json())
      .then((data) => setMinhasVagas(data));
  };

  //CARREGAR CANDIDATOS
  const handleVerCandidatos = (vaga) => {
    setVagaSelecionadaNome(vaga.titulo);
    //Busca as candidaturas que têm o ID desta vaga
    fetch(`http://localhost:3001/candidaturas?vagaId=${vaga.id}`)
      .then((res) => res.json())
      .then((data) => {
        setListaCandidatos(data);
        setCandidatosVisiveis(true);
      });
  };

  //MUDAR O ESTADO
  const handleUpdateEstado = (candidaturaId, novoEstado) => {
    fetch(`http://localhost:3001/candidaturas/${candidaturaId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: novoEstado }),
    }).then(() => {
      //Atualiza a lista visualmente
      setListaCandidatos(
        listaCandidatos.map((c) =>
          c.id === candidaturaId ? { ...c, estado: novoEstado } : c
        )
      );
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //FUNÇÃO DE ELIMINAR
  const handleDelete = (id) => {
    if (window.confirm("Tem a certeza que quer apagar esta oferta?")) {
      fetch(`http://localhost:3001/vagas/${id}`, {
        method: "DELETE",
      }).then(() => {
        setMinhasVagas(minhasVagas.filter((vaga) => vaga.id !== id));
      });
    }
  };

  //PREPARAR EDIÇÃO
  const handleEdit = (vaga) => {
    setModoEdicao(vaga.id);
    setFormData({
      titulo: vaga.titulo,
      salario: vaga.salario,
      localizacao: vaga.localizacao,
      carga_horaria: vaga.carga_horaria,
      requisitos: vaga.requisitos,
    });
    setMostrarForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  //SUBMETER
  const handleSubmit = (e) => {
    e.preventDefault();

    const dadosFinais = {
      ...formData,
      empresa: nomeEmpresa,
      data_publicacao: new Date().toISOString().split("T")[0],
    };

    if (modoEdicao) {
      //ATUALIZAR
      fetch(`http://localhost:3001/vagas/${modoEdicao}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosFinais),
      }).then(() => {
        alert("Vaga atualizada!");
        fecharFormulario();
        carregarVagas(nomeEmpresa);
      });
    } else {
      //CRIAR
      fetch("http://localhost:3001/vagas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosFinais),
      }).then(() => {
        alert("Vaga publicada!");
        fecharFormulario();
        carregarVagas(nomeEmpresa);
      });
    }
  };

  const fecharFormulario = () => {
    setMostrarForm(false);
    setModoEdicao(null);
    setFormData({
      titulo: "",
      salario: "",
      localizacao: "",
      carga_horaria: "",
      requisitos: "",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("empresaAtiva");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div style={{ alignItems: "center" }}>
          <Link to="/" className="logo-small">
            JobFlow
          </Link>
          <h1 style={{ fontSize: "1.2rem", margin: 0, color: "#333" }}>
            | Gestão da Empresa: {nomeEmpresa}
          </h1>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Sair
        </button>
      </header>

      <div className="dashboard-content">
        {candidatosVisiveis && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div
                style={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <h2>Candidatos para: {vagaSelecionadaNome}</h2>
                <button
                  onClick={() => setCandidatosVisiveis(false)}
                  style={{
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                    fontSize: "1.5rem",
                  }}
                >
                  X
                </button>
              </div>

              {listaCandidatos.length === 0 ? (
                <p>Ainda ninguém se candidatou a esta vaga.</p>
              ) : (
                <div className="candidatos-list">
                  {listaCandidatos.map((candidato) => (
                    <div
                      key={candidato.id}
                      className="candidato-item"
                      style={{
                        border: "1px solid #eee",
                        padding: "1rem",
                        borderRadius: "8px",
                        marginBottom: "10px",
                      }}
                    >
                      <div style={{ justifyContent: "space-between" }}>
                        <div>
                          <h4 style={{ margin: "0 0 5px 0" }}>
                            {candidato.nome} ({candidato.idade} anos)
                          </h4>
                          <p
                            style={{
                              margin: "0",
                              color: "#666",
                              fontSize: "0.9rem",
                            }}
                          >
                            {candidato.email}
                          </p>
                          <p style={{ margin: "5px 0", fontSize: "0.9rem" }}>
                            🎓 {candidato.formacao}
                          </p>
                          <div
                            style={{
                              marginTop: "10px",
                              background: "#f9f9f9",
                              padding: "5px",
                              borderRadius: "4px",
                              fontSize: "0.85rem",
                            }}
                          >
                            <strong>Experiência:</strong>{" "}
                            {candidato.experiencia}
                          </div>
                        </div>

                        <div style={{ textAlign: "right" }}>
                          <span
                            style={{
                              padding: "4px 8px",
                              borderRadius: "4px",
                              fontSize: "0.8rem",
                              fontWeight: "bold",
                              backgroundColor:
                                candidato.estado === "Aceite"
                                  ? "#dcfce7"
                                  : candidato.estado === "Recusado"
                                  ? "#fee2e2"
                                  : "#fef9c3",
                              color:
                                candidato.estado === "Aceite"
                                  ? "#166534"
                                  : candidato.estado === "Recusado"
                                  ? "#991b1b"
                                  : "#854d0e",
                            }}
                          >
                            {candidato.estado}
                          </span>
                        </div>
                      </div>

                      <div
                        style={{
                          marginTop: "1rem",
                          gap: "10px",
                          borderTop: "1px solid #eee",
                          paddingTop: "10px",
                        }}
                      >
                        <button
                          onClick={() =>
                            handleUpdateEstado(candidato.id, "Entrevista")
                          }
                          style={{
                            flex: 1,
                            padding: "8px",
                            cursor: "pointer",
                            background: "#e0f2fe",
                            border: "none",
                            borderRadius: "4px",
                            color: "#0369a1",
                            fontWeight: "bold",
                          }}
                        >
                          Entrevista
                        </button>
                        <button
                          onClick={() =>
                            handleUpdateEstado(candidato.id, "Aceite")
                          }
                          style={{
                            flex: 1,
                            padding: "8px",
                            cursor: "pointer",
                            background: "#dcfce7",
                            border: "none",
                            borderRadius: "4px",
                            color: "#15803d",
                            fontWeight: "bold",
                          }}
                        >
                          Aceitar
                        </button>
                        <button
                          onClick={() =>
                            handleUpdateEstado(candidato.id, "Recusado")
                          }
                          style={{
                            flex: 1,
                            padding: "8px",
                            cursor: "pointer",
                            background: "#fee2e2",
                            border: "none",
                            borderRadius: "4px",
                            color: "#b91c1c",
                            fontWeight: "bold",
                          }}
                        >
                          Recusar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* BOTÃO DE CRIAR / CANCELAR */}
        <div
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <h2>Gestão de Ofertas</h2>
          <button
            className="submit-btn"
            style={{
              margin: 0,
              width: "auto",
              background: mostrarForm ? "#666" : "#2563eb",
            }}
            onClick={() => {
              if (mostrarForm) fecharFormulario();
              else setMostrarForm(true);
            }}
          >
            {mostrarForm ? "Cancelar" : "Criar Nova Oferta"}
          </button>
        </div>

        {/* FORMULÁRIO */}
        {mostrarForm && (
          <div className="form-card" style={{ marginBottom: "2rem" }}>
            <h3 style={{ color: modoEdicao ? "#f59e0b" : "#2563eb" }}>
              {modoEdicao ? "Editar Oferta" : "Nova Oferta"}
            </h3>

            <form onSubmit={handleSubmit} className="dashboard-form">
              <div className="form-row">
                <input
                  className="form-input"
                  name="titulo"
                  placeholder="Cargo"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
                <input
                  className="form-input"
                  name="localizacao"
                  placeholder="Localização"
                  value={formData.localizacao}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <input
                  className="form-input"
                  name="salario"
                  placeholder="Salário"
                  value={formData.salario}
                  onChange={handleChange}
                  required
                />
                <input
                  className="form-input"
                  name="carga_horaria"
                  placeholder="Carga Horária"
                  value={formData.carga_horaria}
                  onChange={handleChange}
                  required
                />
              </div>

              <textarea
                className="form-input form-textarea"
                name="requisitos"
                placeholder="Requisitos..."
                value={formData.requisitos}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="submit-btn"
                style={{ background: modoEdicao ? "#f59e0b" : "#2563eb" }}
              >
                {modoEdicao ? "Guardar Alterações" : "Publicar Oferta"}
              </button>
            </form>
          </div>
        )}

        {/* LISTA DE VAGAS */}
        <div className="minhas-vagas-list">
          {minhasVagas.length === 0 ? (
            <p style={{ color: "#888", textAlign: "center" }}>
              Ainda não criou nenhuma oferta de emprego.
            </p>
          ) : (
            minhasVagas.map((vaga) => (
              <EmpresaVagaCard
                key={vaga.id}
                vaga={vaga}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onVerCandidatos={handleVerCandidatos}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default EmpresaDashboard;