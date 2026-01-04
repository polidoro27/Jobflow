import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home.jsx';
import EmpresaLogin from './pages/EmpresaLogin';
import EmpresaDashboard from './pages/EmpresaDashboard'; 
import CandidatoLogin from './pages/CandidatoLogin';
import CandidaturaForm from './pages/CandidaturaForm';
import MinhasCandidaturas from './pages/MinhasCandidaturas';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/vagas" element={<Home />} />
        <Route path="/empresa/login" element={<EmpresaLogin />} />
        <Route path="/empresa/dashboard" element={<EmpresaDashboard />} />
        <Route path="/candidato/login" element={<CandidatoLogin />} />
        <Route path="/candidatar/:id" element={<CandidaturaForm />} />
        <Route path="/candidato/candidaturas" element={<MinhasCandidaturas />} />
      </Routes>
    </Router>
  );
}

export default App;