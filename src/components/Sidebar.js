import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth, ALL_PAGES, PERMISSOES_PATH } from '../context/AuthContext';

const TIPO_BADGE = {
  master: { label: 'Master',       color: '#7c3aed', bg: '#f5f3ff' },
  adm:    { label: 'Administrador',color: '#1a56db', bg: '#eff6ff' },
  user:   { label: 'Usuário',      color: '#16a34a', bg: '#f0fdf4' },
};

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout, canAccess } = useAuth();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = ALL_PAGES.filter(item => canAccess(item.path));
  const showPermissoes     = user?.tipo === 'master';
  const showAdministrativo = user?.tipo === 'master';

  const badge = user ? TIPO_BADGE[user.tipo] : null;

  return (
    <>
      {/* Botão flutuante para abrir o menu */}
      <button 
        onClick={toggleSidebar}
        style={{
          position: 'fixed',
          top: '50%',
          left: '0',
          transform: 'translateY(-50%)',
          zIndex: 999,
          background: 'var(--primary, #1a56db)',
          color: '#ffffff',
          border: 'none',
          borderRadius: '0 8px 8px 0',
          padding: '1rem 0.6rem',
          cursor: 'pointer',
          boxShadow: '3px 0 10px rgba(0,0,0,0.2)',
          fontSize: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title="Abrir menu"
      >
        ☰
      </button>

      {/* Fundo escurecido quando o menu está aberto */}
      {isOpen && (
        <div 
          onClick={toggleSidebar}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            background: 'rgba(0,0,0,0.5)', zIndex: 1000
          }}
        />
      )}

      {/* Painel do Menu Lateral */}
      <div 
        style={{
          position: 'fixed', top: 0, left: isOpen ? '0' : '-300px',
          width: '280px', height: '100vh', background: '#ffffff',
          boxShadow: '4px 0 15px rgba(0,0,0,0.1)', transition: 'left 0.3s ease',
          zIndex: 1001, display: 'flex', flexDirection: 'column'
        }}
      >
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border, #e2e8f0)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--primary, #1a56db)' }}>Menu BETA</h2>
          <button onClick={toggleSidebar} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}>✕</button>
        </div>
        
        <div style={{ padding: '1rem 0', overflowY: 'auto', flex: 1 }}>
          {showAdministrativo && (
            <Link to="/administrativo" onClick={toggleSidebar}
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1.5rem', textDecoration: 'none',
                color: location.pathname === '/administrativo' ? 'var(--primary, #1a56db)' : 'var(--text, #333)',
                background: location.pathname === '/administrativo' ? '#eff6ff' : 'transparent',
                fontWeight: location.pathname === '/administrativo' ? 600 : 400, borderBottom: '1px solid #f1f5f9' }}
            >
              <span style={{ fontSize: '1.25rem' }}>⚙️</span> Administrativo
            </Link>
          )}
          {menuItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} to={item.path} onClick={toggleSidebar}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.8rem 1.5rem', textDecoration: 'none',
                  color: isActive ? 'var(--primary, #1a56db)' : 'var(--text, #333)',
                  background: isActive ? '#eff6ff' : 'transparent',
                  fontWeight: isActive ? 600 : 400, transition: 'background 0.2s'
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>{item.icon}</span> {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </>
  );
}