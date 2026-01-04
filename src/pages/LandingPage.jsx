import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-container">
      <nav className="landing-nav">
        <h1 className="logo">JobFlow</h1>
        <div className="nav-links"></div>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Encontra o teu próximo{" "}
            <span className="highlight">grande passo</span>.
          </h1>
          <p className="hero-subtitle">
            A plataforma simples que conecta candidatos talentosos às melhores
            empresas. Sem burocracias, apenas resultados.
          </p>

          <div className="cta-buttons">
            <Link to="/candidato/login" className="btn btn-primary">
              Ver Ofertas de Emprego
            </Link>

            {/* leva para a página de Login/Registo de Empresa */}
            <Link to="/empresa/login" className="btn btn-outline">
              Sou uma Empresa
            </Link>
          </div>
        </div>
      </header>

      <section className="features">
        <div className="feature-item">
          <h3>Várias Vagas</h3>
          <p>Atualizadas ao segundo</p>
        </div>
        <div className="feature-item">
          <h3>Fácil de Usar</h3>
          <p>Candidaturas em 1 clique</p>
        </div>
        <div className="feature-item">
          <h3>Transparente</h3>
          <p>Acompanha o estado real</p>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;