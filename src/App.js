import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Inscricao from './pages/Inscricao';
import Supervisores from './pages/Supervisores';
import PlanoEstagio from './pages/PlanoEstagio';
import Entidades from './pages/Entidades';
import Vagas from './pages/Vagas';
import Candidatos from './pages/Candidatos';
import Agenda from './pages/Agenda';
import FolhaPonto from './pages/FolhaPonto';
import Downloads from './pages/Downloads';
import Painel from './pages/Painel';
import Permissoes from './pages/Permissoes';
import Administrativo from './pages/Administrativo';
import Selecao from './pages/Selecao';
import './index.css';
import './App.css';

function ProtectedRoute({ path, element }) {
  const { canAccess } = useAuth();
  return canAccess(path) ? element : <Navigate to="/" replace />;
}

function AppRoutes() {
  const { user } = useAuth();
  if (!user) return <Login />;

  return (
    <>
      <Navbar />
      <Sidebar />
      <Routes>
        <Route path="/"              element={<ProtectedRoute path="/"              element={<Home />}        />} />
        <Route path="/painel"        element={<ProtectedRoute path="/painel"        element={<Painel />}      />} />
        <Route path="/inscricao"     element={<ProtectedRoute path="/inscricao"     element={<Inscricao />}   />} />
        <Route path="/vagas"         element={<ProtectedRoute path="/vagas"         element={<Vagas />}       />} />
        <Route path="/candidatos"    element={<ProtectedRoute path="/candidatos"    element={<Candidatos />}  />} />
        <Route path="/agenda"        element={<ProtectedRoute path="/agenda"        element={<Agenda />}      />} />
        <Route path="/supervisores"  element={<ProtectedRoute path="/supervisores"  element={<Supervisores />}/>} />
        <Route path="/plano-estagio" element={<ProtectedRoute path="/plano-estagio" element={<PlanoEstagio />}/>} />
        <Route path="/entidades"     element={<ProtectedRoute path="/entidades"     element={<Entidades />}   />} />
        <Route path="/folha-ponto"   element={<ProtectedRoute path="/folha-ponto"   element={<FolhaPonto />}  />} />
        <Route path="/downloads"     element={<ProtectedRoute path="/downloads"     element={<Downloads />}   />} />
        <Route path="/selecao"        element={<ProtectedRoute path="/selecao"        element={<Selecao />}     />} />
        <Route path="/permissoes"      element={user?.tipo === 'master' ? <Permissoes />     : <Navigate to="/" replace />} />
        <Route path="/administrativo"  element={user?.tipo === 'master' ? <Administrativo /> : <Navigate to="/" replace />} />
        <Route path="*"              element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
