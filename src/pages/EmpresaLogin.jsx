import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmpresaLogin() {
  const navigate = useNavigate();

  // Estado para alternar entre Login (true) e Registo (false)
  const [isLogin, setIsLogin] = useState(true);

  // Estados dos inputs
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    password: "",
  });

  // Atualiza os dados quando escrever os inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      fetch(
        `http://localhost:3001/empresas?email=${formData.email}&password=${formData.password}`
      )
        .then((res) => res.json())
        .then((users) => {
          if (users.length > 0) {
            const empresaLogada = users[0];
            localStorage.setItem("empresaAtiva", JSON.stringify(empresaLogada));

            alert(`Bem-vindo de volta, ${empresaLogada.nome}!`);
            navigate("/empresa/dashboard");
          } else {
            alert("Email ou password incorretos!");
          }
        });
    } else {
      //LÓGICA DE REGISTO
      const novaEmpresa = {
        nome: formData.nome,
        email: formData.email,
        password: formData.password,
      };

      fetch("http://localhost:3001/empresas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novaEmpresa),
      }).then(() => {
        alert("Conta criada com sucesso! Faça login.");
        setIsLogin(true); //Muda para o ecrã de login automaticamente
      });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>
          {isLogin ? "Login Empresa" : "Registar Nova Empresa"}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* O campo NOME só aparece se estiver no modo REGISTO (!isLogin) */}
          {!isLogin && (
            <input
              type="text"
              name="nome"
              placeholder="Nome da Empresa"
              value={formData.nome}
              onChange={handleChange}
              required
              style={styles.input}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Corporativo"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            {isLogin ? "Entrar" : "Criar Conta"}
          </button>
        </form>

        <p style={{ marginTop: "1.5rem", fontSize: "0.9rem" }}>
          {isLogin ? "Ainda não tem conta?" : "Já tem conta?"}
          <span onClick={() => setIsLogin(!isLogin)} style={styles.link}>
            {isLogin ? " Criar conta" : " Fazer Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

// Estilossimples para ficar bonito
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    backgroundColor: "#f5f7fa",
  },
  card: {
    background: "white",
    padding: "2.5rem",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "1rem",
  },
  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px",
  },
  link: {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "bold",
    marginLeft: "5px",
  },
};

export default EmpresaLogin;
