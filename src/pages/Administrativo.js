import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const TIPO_LABEL = {
  master: { label: 'Master',        color: '#7c3aed' },
  adm:    { label: 'Administrador', color: '#1a56db' },
  user:   { label: 'Usuário',       color: '#16a34a' },
};

const STATUS_LABEL = {
  ativo:     { label: 'Ativo',     color: '#16a34a', bg: '#f0fdf4' },
  pendente:  { label: 'Pendente',  color: '#d97706', bg: '#fffbeb' },
  rejeitado: { label: 'Rejeitado', color: '#dc2626', bg: '#fef2f2' },
  inativo:   { label: 'Inativo',   color: '#64748b', bg: '#f1f5f9' },
};

const NOVO_FORM_VAZIO = { nome: '', email: '', usuario: '', senha: '', tipo: 'user' };

export default function Administrativo() {
  const { usuarios, aprovarUsuario, rejeitarUsuario, alterarTipoUsuario, alterarStatusUsuario, criarUsuario, excluirUsuario, user } = useAuth();
  const [aba, setAba] = useState('pendentes');
  const [busca, setBusca] = useState('');
  const [tipoEdicao, setTipoEdicao] = useState({});
  const [feedback, setFeedback] = useState('');
  const [modalUsuario, setModalUsuario] = useState(null);
  const [modalTipo, setModalTipo] = useState('user');
  const [novoForm, setNovoForm] = useState(NOVO_FORM_VAZIO);
  const [novoErros, setNovoErros] = useState({});

  const mostrarFeedback = (msg) => { setFeedback(msg); setTimeout(() => setFeedback(''), 3000); };

  const pendentes = usuarios.filter(u => u.status === 'pendente');
  const todos = usuarios.filter(u => {
    if (!busca.trim()) return true;
    const b = busca.toLowerCase();
    return u.nome?.toLowerCase().includes(b) || u.usuario?.toLowerCase().includes(b) || u.email?.toLowerCase().includes(b);
  });

  const handleAprovar = (u) => {
    const tipo = tipoEdicao[u.id] || 'user';
    aprovarUsuario(u.id, tipo);
    mostrarFeedback(`✅ Usuário "${u.nome}" aprovado como ${TIPO_LABEL[tipo]?.label}.`);
  };

  const abrirModal = (u) => { setModalUsuario(u); setModalTipo('user'); };
  const fecharModal = () => setModalUsuario(null);

  const confirmarAprovacao = () => {
    aprovarUsuario(modalUsuario.id, modalTipo);
    mostrarFeedback(`✅ Usuário "${modalUsuario.nome}" aprovado como ${TIPO_LABEL[modalTipo]?.label}.`);
    fecharModal();
  };

  const confirmarRejeicao = () => {
    rejeitarUsuario(modalUsuario.id);
    mostrarFeedback(`🚫 Cadastro de "${modalUsuario.nome}" rejeitado.`);
    fecharModal();
  };

  const setNovo = (campo, valor) => setNovoForm(prev => ({ ...prev, [campo]: valor }));

  const validarNovo = () => {
    const e = {};
    if (!novoForm.nome.trim())    e.nome    = 'Obrigatorio';
    if (!novoForm.email.trim())   e.email   = 'Obrigatorio';
    if (!novoForm.usuario.trim()) e.usuario = 'Obrigatorio';
    if (novoForm.senha.length < 6) e.senha  = 'Minimo 6 caracteres';
    if (usuarios.find(u => u.usuario === novoForm.usuario.trim())) e.usuario = 'Usuario ja existe';
    return e;
  };

  const handleCriarUsuario = (e) => {
    e.preventDefault();
    const erros = validarNovo();
    if (Object.keys(erros).length) { setNovoErros(erros); return; }
    criarUsuario({ nome: novoForm.nome.trim(), email: novoForm.email.trim(), usuario: novoForm.usuario.trim(), senha: novoForm.senha, tipo: novoForm.tipo });
    mostrarFeedback(`✅ Usuario "${novoForm.nome}" criado com sucesso!`);
    setNovoForm(NOVO_FORM_VAZIO);
    setNovoErros({});
  };

  const handleRejeitar = (u) => {
    rejeitarUsuario(u.id);
    mostrarFeedback(`🚫 Cadastro de "${u.nome}" rejeitado.`);
  };

  const handleAlterarTipo = (id, tipo) => {
    alterarTipoUsuario(id, tipo);
    mostrarFeedback('✅ Tipo de acesso atualizado.');
  };

  const handleAlterarStatus = (id, status) => {
    alterarStatusUsuario(id, status);
    mostrarFeedback('✅ Status do usuário atualizado.');
  };

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div className="page-header">
        <h1 className="page-title">⚙️ Administrativo</h1>
        <p className="page-subtitle">Gerencie usuários, aprove solicitações de acesso e configure os níveis de permissão.</p>
      </div>

      {feedback && (
        <div className="alert alert-success" style={{ marginBottom: '1.25rem' }}>{feedback}</div>
      )}

      {/* Cards de resumo */}
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{usuarios.length}</div>
          <div className="stat-label">Total de Usuários</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{usuarios.filter(u => u.status === 'ativo').length}</div>
          <div className="stat-label">Ativos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-value" style={{ color: '#d97706' }}>{pendentes.length}</div>
          <div className="stat-label">Aguardando Aprovação</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚫</div>
          <div className="stat-value">{usuarios.filter(u => u.status === 'rejeitado').length}</div>
          <div className="stat-label">Rejeitados</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${aba === 'pendentes' ? 'active' : ''}`} onClick={() => setAba('pendentes')}>
          ⏳ Solicitacoes Pendentes {pendentes.length > 0 && <span style={{ background: '#d97706', color: '#fff', borderRadius: 99, padding: '1px 7px', fontSize: '0.72rem', marginLeft: 6 }}>{pendentes.length}</span>}
        </button>
        <button className={`tab ${aba === 'todos' ? 'active' : ''}`} onClick={() => setAba('todos')}>👥 Todos os Usuarios</button>
        <button className={`tab ${aba === 'novo' ? 'active' : ''}`} onClick={() => setAba('novo')}>➕ Novo Usuario</button>
      </div>

      {/* ── MODAL DE APROVAÇÃO ── */}
      {modalUsuario && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', maxWidth: 480, width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#111827' }}>⏳ Avaliar Solicitação</h3>
              <button onClick={fecharModal} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#6b7280' }}>✕</button>
            </div>

            <div style={{ background: '#f8fafc', borderRadius: 10, padding: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.875rem' }}>
                <div><span style={{ color: '#6b7280', fontSize: '0.78rem', display: 'block' }}>Nome completo</span><strong>{modalUsuario.nome}</strong></div>
                <div><span style={{ color: '#6b7280', fontSize: '0.78rem', display: 'block' }}>Usuário</span><strong>{modalUsuario.usuario}</strong></div>
                <div style={{ gridColumn: '1/-1' }}><span style={{ color: '#6b7280', fontSize: '0.78rem', display: 'block' }}>E-mail</span><strong>{modalUsuario.email}</strong></div>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem', color: '#374151' }}>
                Nível de Acesso
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {[
                  { value: 'user',   label: 'Usuário',        desc: 'Acesso básico: inscrições, vagas e downloads',       cor: '#16a34a', bg: '#f0fdf4' },
                  { value: 'adm',    label: 'Administrador',  desc: 'Acesso intermediário: gerencia candidatos e agenda',  cor: '#1a56db', bg: '#eff6ff' },
                  { value: 'master', label: 'Master',         desc: 'Acesso total: configurações e permissões do sistema', cor: '#7c3aed', bg: '#f5f3ff' },
                ].map(op => (
                  <label key={op.value} onClick={() => setModalTipo(op.value)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', borderRadius: 10, cursor: 'pointer',
                      border: `2px solid ${modalTipo === op.value ? op.cor : '#e5e7eb'}`,
                      background: modalTipo === op.value ? op.bg : '#fff', transition: 'all 0.15s' }}>
                    <input type="radio" name="tipo" value={op.value} checked={modalTipo === op.value} onChange={() => setModalTipo(op.value)} style={{ accentColor: op.cor }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: modalTipo === op.value ? op.cor : '#111827' }}>{op.label}</div>
                      <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>{op.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={confirmarRejeicao} className="btn btn-danger" style={{ flex: 1 }}>🚫 Rejeitar</button>
              <button onClick={confirmarAprovacao} className="btn btn-success" style={{ flex: 2, fontWeight: 700 }}>✅ Aprovar Acesso</button>
            </div>
          </div>
        </div>
      )}

      {/* ── ABA PENDENTES ── */}
      {aba === 'pendentes' && (
        <div>
          {pendentes.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎉</div>
              Nenhuma solicitação pendente.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {pendentes.map(u => (
                <div key={u.id} onClick={() => abrirModal(u)}
                  style={{ background: '#fff', border: '1.5px solid #fde68a', borderRadius: 12, padding: '1rem 1.25rem',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)', transition: 'box-shadow 0.15s, border-color 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#fde68a'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>👤</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827' }}>{u.nome}</div>
                      <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>@{u.usuario} · {u.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                    <span style={{ background: '#fffbeb', color: '#d97706', borderRadius: 6, padding: '3px 10px', fontSize: '0.75rem', fontWeight: 700 }}>⏳ Pendente</span>
                    <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>Clique para avaliar →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── ABA TODOS OS USUÁRIOS ── */}
      {aba === 'todos' && (
        <div className="card" style={{ padding: 0 }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
            <input
              className="form-control"
              placeholder="🔍 Buscar por nome, usuário ou e-mail..."
              value={busca}
              onChange={e => setBusca(e.target.value)}
              style={{ maxWidth: 380 }}
            />
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  <th style={th}>Nome</th>
                  <th style={th}>Usuário</th>
                  <th style={th}>E-mail</th>
                  <th style={th}>Status</th>
                  <th style={th}>Tipo de Acesso</th>
                  <th style={th}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {todos.map((u, idx) => {
                  const st = STATUS_LABEL[u.status] || STATUS_LABEL.inativo;
                  const isMaster = u.tipo === 'master' && u.id === user?.id;
                  return (
                    <tr key={u.id} style={{ background: idx % 2 === 0 ? '#fff' : '#fafbfc' }}>
                      <td style={td}><strong>{u.nome}</strong></td>
                      <td style={td}>{u.usuario}</td>
                      <td style={td}>{u.email}</td>
                      <td style={td}>
                        <span style={{ background: st.bg, color: st.color, borderRadius: 6, padding: '2px 10px', fontSize: '0.78rem', fontWeight: 700 }}>
                          {st.label}
                        </span>
                      </td>
                      <td style={td}>
                        {isMaster ? (
                          <span style={{ background: '#f5f3ff', color: '#7c3aed', borderRadius: 6, padding: '2px 10px', fontSize: '0.78rem', fontWeight: 700 }}>Master</span>
                        ) : (
                          <select
                            className="form-control"
                            style={{ marginBottom: 0, minWidth: 150 }}
                            value={u.tipo || 'user'}
                            onChange={e => handleAlterarTipo(u.id, e.target.value)}
                          >
                            <option value="user">Usuário</option>
                            <option value="adm">Administrador</option>
                            <option value="master">Master</option>
                          </select>
                        )}
                      </td>
                      <td style={td}>
                        {isMaster ? (
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>—</span>
                        ) : (
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {u.status !== 'ativo' && (
                              <button className="btn btn-success btn-sm" onClick={() => handleAlterarStatus(u.id, 'ativo')}>Ativar</button>
                            )}
                            {u.status === 'ativo' && (
                              <button className="btn btn-gray btn-sm" onClick={() => handleAlterarStatus(u.id, 'inativo')}>Desativar</button>
                            )}
                            {u.status === 'pendente' && (
                              <button className="btn btn-danger btn-sm" onClick={() => handleRejeitar(u)}>Rejeitar</button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── ABA NOVO USUARIO ── */}
      {aba === 'novo' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>

          {/* Formulario de criacao */}
          <div className="card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '1.25rem', color: '#111827' }}>➕ Criar Usuario</h3>
            <form onSubmit={handleCriarUsuario} autoComplete="off">
              {[
                { campo: 'nome',    label: 'Nome completo',  placeholder: 'Nome do usuario',     type: 'text'     },
                { campo: 'email',   label: 'E-mail',         placeholder: 'email@exemplo.com',   type: 'email'    },
                { campo: 'usuario', label: 'Usuario (login)',placeholder: 'Nome de usuario',     type: 'text'     },
                { campo: 'senha',   label: 'Senha inicial',  placeholder: 'Minimo 6 caracteres', type: 'password' },
              ].map(({ campo, label, placeholder, type }) => (
                <div key={campo} style={{ marginBottom: '0.9rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4, color: '#374151' }}>
                    {label} <span style={{ color: '#dc2626' }}>*</span>
                  </label>
                  <input
                    className={`form-control${novoErros[campo] ? ' error-input' : ''}`}
                    type={type} placeholder={placeholder}
                    value={novoForm[campo]}
                    onChange={e => setNovo(campo, e.target.value)}
                    style={{ width: '100%' }}
                  />
                  {novoErros[campo] && <p style={{ color: '#dc2626', fontSize: '0.72rem', marginTop: 2 }}>{novoErros[campo]}</p>}
                </div>
              ))}

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4, color: '#374151' }}>Nivel de Acesso</label>
                <select className="form-control" value={novoForm.tipo} onChange={e => setNovo('tipo', e.target.value)} style={{ width: '100%' }}>
                  <option value="user">Usuario</option>
                  <option value="adm">Administrador</option>
                  <option value="master">Master</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-block" style={{ fontWeight: 700 }}>
                Criar Usuario
              </button>
            </form>
          </div>

          {/* Tabela de usuarios ja cadastrados */}
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: '0.95rem', color: '#111827' }}>
              👥 Usuarios Cadastrados ({usuarios.filter(u => u.status === 'ativo').length} ativos)
            </div>
            <div style={{ maxHeight: 420, overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', position: 'sticky', top: 0 }}>
                    <th style={th}>Nome</th>
                    <th style={th}>Usuario</th>
                    <th style={th}>Tipo</th>
                    <th style={th}></th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.filter(u => u.status === 'ativo').map((u, idx) => {
                    const t = TIPO_LABEL[u.tipo] || TIPO_LABEL.user;
                    const isEu = u.id === user?.id;
                    return (
                      <tr key={u.id} style={{ background: idx % 2 === 0 ? '#fff' : '#fafbfc' }}>
                        <td style={td}><strong>{u.nome}</strong><br /><span style={{ color: '#9ca3af', fontSize: '0.72rem' }}>{u.email}</span></td>
                        <td style={td}>{u.usuario}</td>
                        <td style={td}><span style={{ color: t.color, fontWeight: 700, fontSize: '0.78rem' }}>{t.label}</span></td>
                        <td style={td}>
                          {!isEu && (
                            <button className="btn btn-danger btn-sm" onClick={() => { excluirUsuario(u.id); mostrarFeedback(`Usuario "${u.nome}" removido.`); }}>
                              Excluir
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const th = { padding: '0.85rem 1rem', textAlign: 'left', borderBottom: '2px solid var(--border)', fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' };
const td = { padding: '0.75rem 1rem', borderBottom: '1px solid var(--border)', verticalAlign: 'middle' };
