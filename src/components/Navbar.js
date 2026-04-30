import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Início' },
  { to: '/painel', label: 'Painel' },
  { to: '/inscricao', label: 'Inscrição' },
  { to: '/vagas', label: 'Vagas' },
  { to: '/candidatos', label: 'Candidatos' },
  { to: '/selecao', label: '🏆 Seleção' },
  { to: '/supervisores', label: 'Supervisores' },
  { to: '/entidades', label: 'Entidades' },
  { to: '/downloads', label: 'Downloads' },
];

const TIPO_LABEL = { master: 'Master', adm: 'Coordenador', user: 'Usuário' };
const TIPO_COLOR = { master: '#7c3aed', adm: '#1a56db', user: '#16a34a' };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner" style={{ padding: '0.5rem 1rem' }}>
        <div className="navbar-brand">
          <img
            src="/imagens/logoheron (2).png"
            alt="Brasão de Betim"
            style={{ height: '38px', marginRight: '1rem', objectFit: 'contain' }}
          />
          <div>
            <h4 style={{ margin: 0, fontWeight: 800, color: 'var(--primary)', lineHeight: 1.2 }}>Sistema de Estágio</h4>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Prefeitura de Betim</span>
          </div>
        </div>

        <button
          onClick={() => setOpen(!open)}
          style={{ display: 'none', background: 'none', border: 'none', fontSize: '1.6rem', cursor: 'pointer', color: 'var(--primary)' }}
          className="menu-toggle"
          aria-label="Menu"
        >
          {open ? '✕' : '☰'}
        </button>

        <div className={`navbar-links ${open ? 'nav-open' : ''}`}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '1rem', flexShrink: 0 }}>
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>
                {user.nome}
              </span>
              <span style={{
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.05em',
                color: '#fff', background: TIPO_COLOR[user.tipo] || '#64748b',
                borderRadius: '999px', padding: '1px 8px', whiteSpace: 'nowrap'
              }}>
                {TIPO_LABEL[user.tipo] || user.tipo}
              </span>
            </div>
            <button
              onClick={logout}
              title="Sair"
              style={{
                background: 'none', border: '1.5px solid var(--border)', borderRadius: '8px',
                padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600,
                cursor: 'pointer', color: 'var(--text-muted)', whiteSpace: 'nowrap',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = '#dc2626'; e.target.style.color = '#dc2626'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-muted)'; }}
            >
              Sair ↩
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media(max-width: 768px) {
          .menu-toggle { display: block !important; }
          .navbar-links { display: none; flex-direction: column; width: 100%; padding: 0.5rem 1rem 1rem; }
          .navbar-links.nav-open { display: flex; }
        }
      `}</style>
    </nav>
  );
}
