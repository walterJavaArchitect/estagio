import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function FormCadastro({ onVoltar }) {
  const { adicionarSolicitacao } = useAuth();
  const [form, setForm] = useState({ nome: '', email: '', usuario: '', senha: '', confirmar: '' });
  const [erros, setErros] = useState({});
  const [sucesso, setSucesso] = useState(false);

  const set = (campo, valor) => setForm(prev => ({ ...prev, [campo]: valor }));

  const validar = () => {
    const e = {};
    if (!form.nome.trim())     e.nome     = 'Nome obrigatorio';
    if (!form.email.trim())    e.email    = 'E-mail obrigatorio';
    if (!form.usuario.trim())  e.usuario  = 'Usuario obrigatorio';
    if (form.senha.length < 6) e.senha    = 'Minimo 6 caracteres';
    if (form.senha !== form.confirmar) e.confirmar = 'Senhas nao coincidem';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errosVal = validar();
    if (Object.keys(errosVal).length) { setErros(errosVal); return; }
    setErros({});
    adicionarSolicitacao({ nome: form.nome, email: form.email, usuario: form.usuario, senha: form.senha });
    setSucesso(true);
  };

  if (sucesso) return (
    <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
      <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 0.75rem' }}>&#10003;</div>
      <h3 style={{ fontWeight: 700, marginBottom: '0.4rem', color: '#111827', fontSize: '1rem' }}>Solicitacao enviada!</h3>
      <p style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: '1.5rem', lineHeight: 1.6 }}>
        Seu cadastro foi registrado e passara por aprovacao.<br />Voce recebera um e-mail quando o acesso for liberado.
      </p>
      <button className="btn btn-primary btn-block" onClick={onVoltar}>Voltar ao Login</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} autoComplete="off">
      <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.2rem', color: '#111827' }}>Solicitar Acesso</h2>
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '1.25rem' }}>
        Preencha os dados. O acesso sera liberado apos aprovacao.
      </p>

      {[
        { campo: 'nome',      label: 'Nome completo',   placeholder: 'Seu nome completo',   type: 'text'     },
        { campo: 'email',     label: 'E-mail',          placeholder: 'seu@email.com',       type: 'email'    },
        { campo: 'usuario',   label: 'Usuario',         placeholder: 'Nome de usuario',     type: 'text'     },
        { campo: 'senha',     label: 'Senha',           placeholder: 'Minimo 6 caracteres', type: 'password' },
        { campo: 'confirmar', label: 'Confirmar senha', placeholder: 'Repita a senha',      type: 'password' },
      ].map(({ campo, label, placeholder, type }) => (
        <div key={campo} style={{ marginBottom: '0.7rem' }}>
          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 3, color: '#374151' }}>
            {label} <span style={{ color: '#dc2626' }}>*</span>
          </label>
          <input
            className={`form-control${erros[campo] ? ' error-input' : ''}`}
            type={type} placeholder={placeholder} value={form[campo]}
            onChange={e => set(campo, e.target.value)}
            style={{ width: '100%', padding: '0.55rem 0.75rem', fontSize: '0.85rem' }}
          />
          {erros[campo] && <p style={{ color: '#dc2626', fontSize: '0.72rem', marginTop: 2 }}>{erros[campo]}</p>}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
        <button type="button" className="btn btn-gray" style={{ flex: 1, fontSize: '0.85rem' }} onClick={onVoltar}>Voltar</button>
        <button type="submit" className="btn btn-success" style={{ flex: 2, fontWeight: 700, fontSize: '0.85rem' }}>Enviar Solicitacao</button>
      </div>
    </form>
  );
}

export default function Login() {
  const { login } = useAuth();
  const [tela, setTela]           = useState('login');
  const [usuario, setUsuario]     = useState('');
  const [senha, setSenha]         = useState('');
  const [erro, setErro]           = useState('');
  const [loading, setLoading]     = useState(false);
  const [showSenha, setShowSenha] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');
    if (!usuario.trim() || !senha.trim()) { setErro('Preencha usuario e senha.'); return; }
    setLoading(true);
    setTimeout(() => {
      const ok = login(usuario.trim(), senha);
      if (!ok) setErro('Usuario ou senha invalidos.');
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0d3a9e 0%, #1a56db 60%, #2563eb 100%)',
      padding: '1.5rem', fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        {/* Tarja branca com logo */}
        <div style={{
          background: '#fff', borderRadius: 12, padding: '0.75rem 1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
          marginBottom: '1.25rem', boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}>
          <img
            src="/imagens/logoheron (2).png"
            alt="Logo"
            style={{ height: 40, objectFit: 'contain' }}
            onError={e => { e.target.style.display = 'none'; }}
          />
          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#1a56db', lineHeight: 1.2 }}>
            Sistema de Estagio
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '2rem 1.75rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}>
          {tela === 'cadastro' ? (
            <FormCadastro onVoltar={() => setTela('login')} />
          ) : (
            <>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111827', margin: '0 0 0.2rem', textAlign: 'center' }}>Bem-vindo!</h2>
              <p style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: '1.5rem', textAlign: 'center' }}>
                Faca login para acessar o portal.
              </p>

              {erro && (
                <div style={{
                  background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8,
                  padding: '0.6rem 0.9rem', marginBottom: '1rem', color: '#dc2626', fontSize: '0.82rem',
                }}>
                  {erro}
                </div>
              )}

              <form onSubmit={handleSubmit} autoComplete="off">
                <div style={{ marginBottom: '0.85rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4, color: '#374151' }}>Usuario</label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Digite seu usuario"
                    value={usuario}
                    onChange={e => setUsuario(e.target.value)}
                    autoComplete="username"
                    style={{ width: '100%', padding: '0.6rem 0.9rem', fontSize: '0.9rem' }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4, color: '#374151' }}>Senha</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      className="form-control"
                      type={showSenha ? 'text' : 'password'}
                      placeholder="Digite sua senha"
                      value={senha}
                      onChange={e => setSenha(e.target.value)}
                      autoComplete="current-password"
                      style={{ width: '100%', padding: '0.6rem 2.8rem 0.6rem 0.9rem', fontSize: '0.9rem' }}
                    />
                    <button type="button" onClick={() => setShowSenha(v => !v)}
                      style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', color: '#9ca3af' }}
                    >
                      {showSenha ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  style={{
                    width: '100%', padding: '0.75rem', borderRadius: 10, border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    background: loading ? '#93c5fd' : 'linear-gradient(90deg, #1a56db, #2563eb)',
                    color: '#fff', fontWeight: 700, fontSize: '0.95rem',
                    boxShadow: '0 4px 14px rgba(26,86,219,0.4)',
                  }}
                >
                  {loading ? 'Entrando...' : 'Entrar'}
                </button>
              </form>

              <div style={{ marginTop: '1.25rem', textAlign: 'center', borderTop: '1px solid #f3f4f6', paddingTop: '1.1rem' }}>
                <span style={{ fontSize: '0.82rem', color: '#6b7280' }}>Nao tem acesso? </span>
                <button type="button" onClick={() => { setTela('cadastro'); setErro(''); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1a56db', fontWeight: 700, fontSize: '0.82rem', textDecoration: 'underline' }}
                >
                  Solicitar cadastro
                </button>
              </div>
            </>
          )}
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem', marginTop: '1.25rem' }}>
          &reg; {new Date().getFullYear()} By Fundacao BETA
        </p>
      </div>
    </div>
  );
}