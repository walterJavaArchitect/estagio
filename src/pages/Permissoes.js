import React, { useState } from 'react';
import { useAuth, ALL_PAGES, DEFAULT_PERMISSIONS } from '../context/AuthContext';

const ROLES = [
  { key: 'adm',  label: 'Administrador', color: '#1a56db', bg: '#eff6ff' },
  { key: 'user', label: 'Usuário',        color: '#16a34a', bg: '#f0fdf4' },
];

export default function Permissoes() {
  const { permissions, updatePermissions } = useAuth();
  const [local, setLocal] = useState(() => ({
    adm:  [...(permissions.adm  || DEFAULT_PERMISSIONS.adm)],
    user: [...(permissions.user || DEFAULT_PERMISSIONS.user)],
  }));
  const [saved, setSaved] = useState(false);

  const toggle = (role, path) => {
    setLocal(prev => {
      const has = prev[role].includes(path);
      return {
        ...prev,
        [role]: has ? prev[role].filter(p => p !== path) : [...prev[role], path],
      };
    });
    setSaved(false);
  };

  const handleSave = () => {
    updatePermissions({ ...permissions, adm: local.adm, user: local.user });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setLocal({ adm: [...DEFAULT_PERMISSIONS.adm], user: [...DEFAULT_PERMISSIONS.user] });
    setSaved(false);
  };

  return (
    <div className="page" style={{ maxWidth: 860 }}>
      <div className="page-header">
        <h1 className="page-title">🔐 Gerenciar Permissões</h1>
        <p className="page-subtitle">
          Configure quais páginas cada nível de acesso pode visualizar. O perfil <strong>Master</strong> sempre tem acesso total.
        </p>
      </div>

      {saved && (
        <div className="alert alert-success" style={{ marginBottom: '1.5rem' }}>
          ✅ Permissões salvas com sucesso!
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                <th style={{ padding: '1rem 1.25rem', textAlign: 'left', borderBottom: '2px solid var(--border)', minWidth: 220 }}>
                  Página / Funcionalidade
                </th>
                {/* Master sempre marcado, somente leitura */}
                <th style={{ padding: '1rem', textAlign: 'center', borderBottom: '2px solid var(--border)', minWidth: 130 }}>
                  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <span style={{ background: '#7c3aed', color: '#fff', borderRadius: 6, padding: '2px 10px', fontSize: '0.75rem', fontWeight: 700 }}>Master</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Acesso total</span>
                  </div>
                </th>
                {ROLES.map(r => (
                  <th key={r.key} style={{ padding: '1rem', textAlign: 'center', borderBottom: '2px solid var(--border)', minWidth: 130 }}>
                    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <span style={{ background: r.color, color: '#fff', borderRadius: 6, padding: '2px 10px', fontSize: '0.75rem', fontWeight: 700 }}>{r.label}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {local[r.key].length}/{ALL_PAGES.length} páginas
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ALL_PAGES.map((page, idx) => (
                <tr key={page.path} style={{ background: idx % 2 === 0 ? '#fff' : '#fafbfc' }}>
                  <td style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ marginRight: 8 }}>{page.icon}</span>
                    <strong style={{ fontSize: '0.875rem' }}>{page.label}</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{page.path}</span>
                  </td>
                  {/* Master — sempre ativo, não editável */}
                  <td style={{ padding: '0.85rem', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '1.3rem' }}>✅</span>
                  </td>
                  {ROLES.map(r => {
                    const checked = local[r.key].includes(page.path);
                    return (
                      <td key={r.key} style={{ padding: '0.85rem', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                        <label style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(r.key, page.path)}
                            style={{ width: 18, height: 18, accentColor: r.color, cursor: 'pointer' }}
                          />
                        </label>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border)', background: '#f8fafc', gap: '1rem', flexWrap: 'wrap',
        }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            ℹ️ As alterações são aplicadas imediatamente após salvar. O perfil <strong>Master</strong> não pode ser restrito.
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-gray" onClick={handleReset}>
              🔄 Restaurar Padrão
            </button>
            <button className="btn btn-success" onClick={handleSave}>
              💾 Salvar Permissões
            </button>
          </div>
        </div>
      </div>

      {/* Resumo por perfil */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        {ROLES.map(r => (
          <div key={r.key} className="card" style={{ padding: '1.25rem', borderTop: `4px solid ${r.color}` }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem', color: r.color }}>
              {r.label} — Acessos habilitados ({local[r.key].length})
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {ALL_PAGES.map(page => (
                <li key={page.path} style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6,
                  color: local[r.key].includes(page.path) ? 'var(--text)' : 'var(--text-muted)',
                  opacity: local[r.key].includes(page.path) ? 1 : 0.45,
                }}>
                  <span>{local[r.key].includes(page.path) ? '✅' : '🚫'}</span>
                  {page.icon} {page.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
