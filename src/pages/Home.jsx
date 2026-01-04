import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import VagaCard from "../components/VagaCard";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [vagas, setVagas] = useState([]);
  const [candidatoNome, setCandidatoNome] = useState("");

  //Guardar o texto que o utilizador escreve
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const dadosCandidato = localStorage.getItem("candidatoAtivo");

    if (!dadosCandidato) {
      navigate("/candidato/login");
      return;
    }

    const candidato = JSON.parse(dadosCandidato);
    setCandidatoNome(candidato.nome);

    fetch("http://localhost:3001/vagas")
      .then((res) => res.json())
      .then((data) => setVagas(data))
      .catch((err) => console.error(err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("candidatoAtivo");
    navigate("/");
  };

  //LÓGICA DE FILTRAGEM
  const vagasFiltradas = vagas.filter((vaga) => {
    const textoBusca = busca.toLowerCase();

    return (
      vaga.titulo.toLowerCase().includes(textoBusca) ||
      vaga.empresa.toLowerCase().includes(textoBusca) ||
      vaga.localizacao.toLowerCase().includes(textoBusca)
    );
  });

  return (
    <div className="home-container">
      <header className="home-header">
        <div style={{ alignItems: "center" }}>
          {/* LOGO */}
          <Link to="/" className="logo-small">
            JobFlow
          </Link>

          <div>
            <h2 style={{ margin: 0, color: "#1e293b", fontSize: "1.2rem" }}>
              Olá, {candidatoNome}
            </h2>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.8rem" }}>
              Encontra o teu emprego ideal.
            </p>
          </div>
        </div>

        {/* ZONA DE BOTÕES À DIREITA */}
        <div style={{ gap: "10px", alignItems: "center" }}>
          <Link
            to="/candidato/candidaturas"
            style={{
              textDecoration: "none",
              padding: "8px 16px",
              backgroundColor: "#2563eb", // Azul Principal
              color: "white",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "0.9rem",
            }}
          >
            Minhas Candidaturas
          </Link>

          <button onClick={handleLogout} className="logout-btn-outline">
            Sair
          </button>
        </div>
      </header>

      {/* 3. A BARRA DE PESQUISA VISUAL */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Pesquisar cargo, empresa ou cidade..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="vagas-list">
        {/* 4. Lista filtrada */}
        {vagasFiltradas.length > 0 ? (
          vagasFiltradas.map((vaga) => <VagaCard key={vaga.id} vaga={vaga} />)
        ) : (
          <p className="no-results">Nenhuma vaga encontrada para "{busca}"</p>
        )}
      </div>

      {vagas.length === 0 && !busca && (
        <p className="loading-text">A carregar oportunidades...</p>
      )}
    </div>
  );
}

export default Home;