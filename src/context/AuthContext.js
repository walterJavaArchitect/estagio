import React, { createContext, useContext, useState } from 'react';

export const ALL_PAGES = [
  { path: '/',              label: 'Página Inicial',       icon: '🏠' },
  { path: '/painel',        label: 'Painel de Controle',   icon: '📊' },
  { path: '/inscricao',     label: 'Inscrição de Estágio', icon: '📝' },
  { path: '/vagas',         label: 'Vagas Disponíveis',    icon: '💼' },
  { path: '/candidatos',    label: 'Candidatos',           icon: '👨‍🎓' },
  { path: '/agenda',        label: 'Agenda de Entrevistas',icon: '📅' },
  { path: '/supervisores',  label: 'Supervisores',         icon: '👨‍🏫' },
  { path: '/plano-estagio', label: 'Plano de Estágio',     icon: '📋' },
  { path: '/entidades',     label: 'Entidades de Ensino',  icon: '🏫' },
  { path: '/folha-ponto',   label: 'Folha de Ponto',       icon: '🕒' },
  { path: '/downloads',     label: 'Downloads',            icon: '📥' },
  { path: '/selecao',       label: 'Seleção de Estagiários', icon: '🏆' },
];

// /permissoes e /administrativo são exclusivos do master
export const PERMISSOES_PATH     = '/permissoes';
export const ADMINISTRATIVO_PATH = '/administrativo';

const ALL_PATHS = ALL_PAGES.map(p => p.path);

export const DEFAULT_PERMISSIONS = {
  master: [...ALL_PATHS, PERMISSOES_PATH, ADMINISTRATIVO_PATH],
  adm:    ['/', '/painel', '/inscricao', '/vagas', '/candidatos', '/selecao', '/agenda', '/supervisores', '/plano-estagio', '/entidades', '/folha-ponto', '/downloads'],
  user:   ['/', '/inscricao', '/vagas', '/downloads'],
};

// Usuários demo. Em produção substituir por chamada à API.
const USERS_INICIAIS = [
  { id: 1, nome: 'Administrador Master', usuario: 'master',      senha: 'master123', tipo: 'master', status: 'ativo', email: 'master@betim.mg.gov.br' },
  { id: 2, nome: 'Coordenador',          usuario: 'coordenador', senha: 'coord123',  tipo: 'adm',    status: 'ativo', email: 'coord@betim.mg.gov.br'  },
  { id: 3, nome: 'Estagiario',           usuario: 'estagiario',  senha: 'est123',    tipo: 'user',   status: 'ativo', email: 'est@betim.mg.gov.br'    },
  { id: 4, nome: 'Walter',               usuario: 'walter69',    senha: '691806',    tipo: 'master', status: 'ativo', email: 'walter@betim.mg.gov.br' },
];

const PERM_KEY  = 'portal_permissions';
const AUTH_KEY  = 'portal_auth';
const USERS_KEY = 'portal_users';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUTH_KEY));
      if (!saved) return null;
      // Verifica se o usuario salvo ainda existe e está ativo
      const stored = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
      const existe = stored.find(u => u.usuario === saved.usuario && u.status === 'ativo');
      if (!existe) { localStorage.removeItem(AUTH_KEY); return null; }
      return saved;
    } catch { return null; }
  });

  const [permissions, setPermissions] = useState(() => {
    try { return JSON.parse(localStorage.getItem(PERM_KEY)) || DEFAULT_PERMISSIONS; } catch { return DEFAULT_PERMISSIONS; }
  });

  const [usuarios, setUsuarios] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
      // Garante que os usuários iniciais sempre existem (merge por usuario)
      const mergedMap = {};
      USERS_INICIAIS.forEach(u => { mergedMap[u.usuario] = u; });
      stored.forEach(u => { mergedMap[u.usuario] = u; });
      // Garante que walter69 sempre está com os dados corretos
      mergedMap['walter69'] = USERS_INICIAIS.find(u => u.usuario === 'walter69');
      const merged = Object.values(mergedMap);
      localStorage.setItem(USERS_KEY, JSON.stringify(merged));
      return merged;
    } catch { return USERS_INICIAIS; }
  });

  const _saveUsuarios = (lista) => {
    setUsuarios(lista);
    localStorage.setItem(USERS_KEY, JSON.stringify(lista));
  };

  const login = (usuario, senha) => {
    // Lê sempre do localStorage para garantir dados atualizados
    let lista = usuarios;
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (raw) lista = JSON.parse(raw);
    } catch {}
    // Garante que walter69 sempre tem os dados corretos
    const walter = USERS_INICIAIS.find(u => u.usuario === 'walter69');
    lista = lista.map(u => u.usuario === 'walter69' ? walter : u);
    if (!lista.find(u => u.usuario === 'walter69')) lista = [...lista, walter];

    const found = lista.find(u => u.usuario === usuario && u.senha === senha && u.status === 'ativo');
    if (!found) return false;
    const { senha: _, ...userData } = found;
    setUser(userData);
    localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  const updatePermissions = (newPerms) => {
    setPermissions(newPerms);
    localStorage.setItem(PERM_KEY, JSON.stringify(newPerms));
  };

  const canAccess = (path) => {
    if (!user) return false;
    return permissions[user.tipo]?.includes(path) ?? false;
  };

  // Cadastros pendentes (vindos do formulário de solicitar acesso)
  const adicionarSolicitacao = (dados) => {
    const nova = { ...dados, id: Date.now(), status: 'pendente', tipo: 'user' };
    _saveUsuarios([...usuarios, nova]);
  };

  const aprovarUsuario = (id, tipo) => {
    _saveUsuarios(usuarios.map(u => u.id === id ? { ...u, status: 'ativo', tipo: tipo || u.tipo } : u));
  };

  const rejeitarUsuario = (id) => {
    _saveUsuarios(usuarios.map(u => u.id === id ? { ...u, status: 'rejeitado' } : u));
  };

  const alterarTipoUsuario = (id, tipo) => {
    _saveUsuarios(usuarios.map(u => u.id === id ? { ...u, tipo } : u));
  };

  const alterarStatusUsuario = (id, status) => {
    _saveUsuarios(usuarios.map(u => u.id === id ? { ...u, status } : u));
  };

  const criarUsuario = (dados) => {
    const novo = { ...dados, id: Date.now(), status: 'ativo' };
    _saveUsuarios([...usuarios, novo]);
  };

  const excluirUsuario = (id) => {
    _saveUsuarios(usuarios.filter(u => u.id !== id));
  };

  return (
    <AuthContext.Provider value={{
      user, login, logout, permissions, updatePermissions, canAccess,
      usuarios, adicionarSolicitacao, aprovarUsuario, rejeitarUsuario,
      alterarTipoUsuario, alterarStatusUsuario, criarUsuario, excluirUsuario,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
