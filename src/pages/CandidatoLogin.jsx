import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CandidatoLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      //LOGIN
      fetch(
        `http://localhost:3001/candidatos?email=${formData.email}&password=${formData.password}`
      )
        .then((res) => res.json())
        .then((users) => {
          if (users.length > 0) {
            // Guardar candidato na memória
            localStorage.setItem("candidatoAtivo", JSON.stringify(users[0]));
            alert(`Bem-vindo, ${users[0].nome}!`);
            navigate("/vagas"); // Redireciona para as ofertas
          } else {
            alert("Email ou password incorretos!");
          }
        });
    } else {
      //REGISTO
      fetch("http://localhost:3001/candidatos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }).then(() => {
        alert("Conta de candidato criada! Faça login.");
        setIsLogin(true); // Mudar para login
      });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>
          {isLogin ? "Login Candidato" : "Registar Candidato"}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {!isLogin && (
            <input
              type="text"
              name="nome"
              placeholder="O teu Nome"
              value={formData.nome}
              onChange={handleChange}
              required
              style={styles.input}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="O teu Email"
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
          {isLogin ? "Ainda não tens conta?" : "Já tens conta?"}
          <span onClick={() => setIsLogin(!isLogin)} style={styles.link}>
            {isLogin ? " Criar conta" : " Fazer Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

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
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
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

export default CandidatoLogin;
