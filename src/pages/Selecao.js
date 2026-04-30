import React, { useState, useMemo } from 'react';

// ── Dados simulados com critérios socioeconômicos e acadêmicos ──────────────
const CANDIDATOS_MOCK = [
  { id: 106670, nome: 'Sarah Noemi Teixeira de Miranda',      curso: 'Direito',                  periodo: 5,  renda: 1.5, membros: 3, pcd: false, etnia: 'Parda',   entrevista: 'Realizada', nota_entrevista: 8.5 },
  { id: 106663, nome: 'Isabela Rodrigues Costa',              curso: 'Psicologia',                periodo: 7,  renda: 2.0, membros: 4, pcd: false, etnia: 'Branca',  entrevista: 'Realizada', nota_entrevista: 7.8 },
  { id: 106654, nome: 'Danubia Lana Souza Gonçalves',         curso: 'Direito',                  periodo: 9,  renda: 1.0, membros: 5, pcd: false, etnia: 'Preta',   entrevista: 'Realizada', nota_entrevista: 9.2 },
  { id: 106653, nome: 'Carla Ravena Gondim',                  curso: 'Direito',                  periodo: 10, renda: 1.8, membros: 2, pcd: true,  etnia: 'Parda',   entrevista: 'Realizada', nota_entrevista: 8.0 },
  { id: 106641, nome: 'Victoria da Silva Santana',            curso: 'Direito',                  periodo: 3,  renda: 0.8, membros: 6, pcd: false, etnia: 'Preta',   entrevista: 'Realizada', nota_entrevista: 8.8 },
  { id: 106638, nome: 'Adassa Rayssa Oliveira Reis',          curso: 'Direito',                  periodo: 1,  renda: 1.2, membros: 4, pcd: false, etnia: 'Parda',   entrevista: 'Realizada', nota_entrevista: 7.5 },
  { id: 106635, nome: 'Maria Eduarda Viana',                  curso: 'Ensino Médio',             periodo: 2,  renda: 0.6, membros: 7, pcd: false, etnia: 'Preta',   entrevista: 'Realizada', nota_entrevista: 9.0 },
  { id: 106634, nome: 'Maria Eduarda Mendes Brito',           curso: 'Direito',                  periodo: 4,  renda: 2.5, membros: 2, pcd: false, etnia: 'Branca',  entrevista: 'Realizada', nota_entrevista: 7.2 },
  { id: 106630, nome: 'Bruna Nathaly de Castro Vilaça',       curso: 'Direito',                  periodo: 8,  renda: 1.4, membros: 3, pcd: false, etnia: 'Parda',   entrevista: 'Realizada', nota_entrevista: 8.3 },
  { id: 106615, nome: 'Gabrielle Vitoria Alexandre da Silva', curso: 'Ensino Médio',             periodo: 1,  renda: 0.9, membros: 5, pcd: true,  etnia: 'Preta',   entrevista: 'Realizada', nota_entrevista: 8.6 },
  { id: 106613, nome: 'Laryssa Gabrielle Ferreira',           curso: 'Direito',                  periodo: 10, renda: 3.0, membros: 2, pcd: false, etnia: 'Branca',  entrevista: 'Realizada', nota_entrevista: 6.9 },
  { id: 106611, nome: 'Walace Oliveira de Souza',             curso: 'Ensino Médio',             periodo: 3,  renda: 1.1, membros: 6, pcd: false, etnia: 'Pardo',   entrevista: 'Aguardando', nota_entrevista: null },
  { id: 106592, nome: 'Anny de Oliveira Gonçalves',           curso: 'Medicina Veterinária',     periodo: 6,  renda: 1.6, membros: 3, pcd: false, etnia: 'Branca',  entrevista: 'Realizada', nota_entrevista: 7.7 },
  { id: 106585, nome: 'Milena Melo Beato',                    curso: 'Arquitetura e Urbanismo',  periodo: 7,  renda: 2.2, membros: 3, pcd: false, etnia: 'Parda',   entrevista: 'Realizada', nota_entrevista: 7.4 },
  { id: 106583, nome: 'Lucas Eduardo Moreira Soares',         curso: 'Ciências Biológicas',      periodo: 4,  renda: 1.3, membros: 4, pcd: false, etnia: 'Pardo',   entrevista: 'Realizada', nota_entrevista: 8.1 },
];

// ── Algoritmo de ranking ──────────────────────────────────────────────────────
// Pontuação máxima: 100
// - Nota da entrevista:   peso 40%  (0–10 → 0–40 pts)
// - Renda familiar:       peso 30%  (≤1 SM = 30, ≤2 SM = 22, ≤3 SM = 14, >3 SM = 6)
// - Membros na família:   peso 10%  (≥6 = 10, 4-5 = 7, 3 = 4, ≤2 = 2)
// - Progresso no curso:   peso 10%  (período/10 × 10)
// - Bônus PCD:            +5 pts
// - Bônus Preta/Parda:    +3 pts

function calcularPontuacao(c) {
  if (c.nota_entrevista === null) return null;
  let pts = 0;

  // Entrevista
  pts += (c.nota_entrevista / 10) * 40;

  // Renda
  if (c.renda <= 1)      pts += 30;
  else if (c.renda <= 2) pts += 22;
  else if (c.renda <= 3) pts += 14;
  else                   pts += 6;

  // Membros
  if (c.membros >= 6)      pts += 10;
  else if (c.membros >= 4) pts += 7;
  else if (c.membros >= 3) pts += 4;
  else                     pts += 2;

  // Progresso no curso
  const periodoMax = c.curso === 'Ensino Médio' ? 3 : 10;
  pts += Math.min((c.periodo / periodoMax) * 10, 10);

  // Bônus PCD
  if (c.pcd) pts += 5;

  // Bônus racial (cotas)
  const etnia = (c.etnia || '').toLowerCase();
  if (etnia === 'preta' || etnia === 'pardo' || etnia === 'parda') pts += 3;

  return Math.min(Math.round(pts * 10) / 10, 100);
}

function classificarStatus(pontuacao, idx, vagas) {
  if (pontuacao === null) return 'Aguardando';
  if (idx < vagas) return 'Aprovado';
  return 'Em espera';
}

function badgeStatus(s) {
  const map = {
    'Aprovado':   { bg: '#dcfce7', color: '#16a34a', label: '✅ Aprovado' },
    'Em espera':  { bg: '#fef9c3', color: '#b45309', label: '⏳ Em espera' },
    'Aguardando': { bg: '#e0e7ff', color: '#4338ca', label: '📋 Aguardando' },
    'Reprovado':  { bg: '#fee2e2', color: '#dc2626', label: '❌ Reprovado' },
  };
  return map[s] || map['Aguardando'];
}

const VAGAS_DISPONIVEIS = 5;

export default function Selecao() {
  const [vagasAbertas] = useState(VAGAS_DISPONIVEIS);
  const [overrides, setOverrides] = useState({}); // { [id]: 'Aprovado'|'Reprovado' }
  const [filtroStatus, setFiltroStatus] = useState('');
  const [filtroCurso, setFiltroCurso] = useState('');

  const ranking = useMemo(() => {
    const comPts = CANDIDATOS_MOCK.map(c => ({ ...c, pontuacao: calcularPontuacao(c) }));
    const comPtsOrdenado = [...comPts].sort((a, b) => {
      if (b.pontuacao === null && a.pontuacao === null) return 0;
      if (b.pontuacao === null) return -1;
      if (a.pontuacao === null) return 1;
      return b.pontuacao - a.pontuacao;
    });
    return comPtsOrdenado.map((c, idx) => ({
      ...c,
      posicao: idx + 1,
      statusAuto: classificarStatus(c.pontuacao, idx, vagasAbertas),
      statusFinal: overrides[c.id] || classificarStatus(c.pontuacao, idx, vagasAbertas),
    }));
  }, [overrides, vagasAbertas]);

  const aprovados  = ranking.filter(c => c.statusFinal === 'Aprovado').length;
  const emEspera   = ranking.filter(c => c.statusFinal === 'Em espera').length;
  const aguardando = ranking.filter(c => c.statusFinal === 'Aguardando').length;
  const reprovados = ranking.filter(c => c.statusFinal === 'Reprovado').length;

  const cursos = [...new Set(CANDIDATOS_MOCK.map(c => c.curso))].sort();

  const lista = ranking.filter(c =>
    (!filtroStatus || c.statusFinal === filtroStatus) &&
    (!filtroCurso  || c.curso === filtroCurso)
  );

  const toggleStatus = (id, novoStatus) => {
    setOverrides(prev => {
      const atual = prev[id] || ranking.find(c => c.id === id)?.statusAuto;
      if (atual === novoStatus) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: novoStatus };
    });
  };

  const barColor = (pts) => {
    if (pts === null) return '#cbd5e1';
    if (pts >= 80) return '#16a34a';
    if (pts >= 60) return '#1a56db';
    if (pts >= 40) return '#f59e0b';
    return '#dc2626';
  };

  return (
    <div className="page" style={{ maxWidth: 1100 }}>
      <div className="page-header">
        <h1 className="page-title">🏆 Seleção de Estagiários</h1>
        <p className="page-subtitle">
          Ranking automático gerado a partir de critérios socioeconômicos, acadêmicos e resultado de entrevista.
          Os {vagasAbertas} primeiros colocados são aprovados automaticamente.
        </p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-value">{aprovados}</div>
          <div className="stat-label">Aprovados</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="stat-icon">⏳</div>
          <div className="stat-value">{emEspera}</div>
          <div className="stat-label">Em Espera</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #4338ca' }}>
          <div className="stat-icon">📋</div>
          <div className="stat-value">{aguardando}</div>
          <div className="stat-label">Aguardando Entrevista</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <div className="stat-icon">❌</div>
          <div className="stat-value">{reprovados}</div>
          <div className="stat-label">Reprovados</div>
        </div>
      </div>

      {/* Critérios */}
      <div className="card" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem', background: '#f0f9ff', border: '1px solid #bae6fd' }}>
        <p style={{ fontWeight: 600, color: '#0369a1', marginBottom: '0.5rem' }}>📐 Critérios de Pontuação (máx. 100 pts)</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', fontSize: '0.82rem', color: '#0c4a6e' }}>
          <span>🎤 Nota da entrevista — <b>40%</b></span>
          <span>💰 Renda familiar — <b>30%</b></span>
          <span>👨‍👩‍👧‍👦 Nº membros da família — <b>10%</b></span>
          <span>🎓 Progresso no curso — <b>10%</b></span>
          <span>♿ Bônus PCD — <b>+5 pts</b></span>
          <span>🤝 Bônus cotas raciais — <b>+3 pts</b></span>
        </div>
      </div>

      {/* Filtros */}
      <div className="card" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '3px' }}>Status</label>
            <select className="form-control" style={{ minWidth: 160 }} value={filtroStatus} onChange={e => setFiltroStatus(e.target.value)}>
              <option value="">Todos</option>
              <option>Aprovado</option>
              <option>Em espera</option>
              <option>Aguardando</option>
              <option>Reprovado</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '3px' }}>Curso</label>
            <select className="form-control" style={{ minWidth: 200 }} value={filtroCurso} onChange={e => setFiltroCurso(e.target.value)}>
              <option value="">Todos</option>
              {cursos.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ marginLeft: 'auto', fontSize: '0.82rem', color: 'var(--text-muted)', alignSelf: 'flex-end' }}>
            Vagas disponíveis: <b style={{ color: 'var(--primary)' }}>{vagasAbertas}</b>
          </div>
        </div>
      </div>

      {/* Tabela de Ranking */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.87rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border)' }}>
                <th style={th}>Pos.</th>
                <th style={th}>Candidato</th>
                <th style={th}>Curso / Período</th>
                <th style={th}>Renda / Membros</th>
                <th style={th}>Entrevista</th>
                <th style={th}>Pontuação</th>
                <th style={th}>Status</th>
                <th style={th}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((c, i) => {
                const badge = badgeStatus(c.statusFinal);
                const isAprovado = c.statusFinal === 'Aprovado';
                return (
                  <tr
                    key={c.id}
                    style={{
                      borderBottom: '1px solid var(--border)',
                      background: isAprovado ? '#f0fdf4' : i % 2 === 0 ? '#fff' : '#f8fafc',
                    }}
                  >
                    {/* Posição */}
                    <td style={{ ...td, textAlign: 'center', width: 50 }}>
                      <span style={{
                        fontWeight: 800,
                        fontSize: c.posicao <= 3 ? '1.1rem' : '0.95rem',
                        color: c.posicao === 1 ? '#f59e0b' : c.posicao === 2 ? '#94a3b8' : c.posicao === 3 ? '#b45309' : 'var(--text-muted)'
                      }}>
                        {c.posicao <= 3 ? ['🥇','🥈','🥉'][c.posicao - 1] : `#${c.posicao}`}
                      </span>
                    </td>

                    {/* Nome */}
                    <td style={td}>
                      <div style={{ fontWeight: 600, color: 'var(--text)' }}>{c.nome}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        ID {c.id}
                        {c.pcd && <span style={{ marginLeft: 6, background: '#ddd6fe', color: '#5b21b6', borderRadius: 4, padding: '1px 5px', fontSize: '0.68rem', fontWeight: 700 }}>PCD</span>}
                        {(c.etnia?.toLowerCase() === 'preta' || c.etnia?.toLowerCase() === 'pardo' || c.etnia?.toLowerCase() === 'parda') &&
                          <span style={{ marginLeft: 4, background: '#fef3c7', color: '#92400e', borderRadius: 4, padding: '1px 5px', fontSize: '0.68rem', fontWeight: 700 }}>Cota</span>}
                      </div>
                    </td>

                    {/* Curso */}
                    <td style={td}>
                      <div>{c.curso}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.periodo}º período</div>
                    </td>

                    {/* Renda */}
                    <td style={{ ...td, textAlign: 'center' }}>
                      <div style={{ fontSize: '0.8rem' }}>{c.renda} SM</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.membros} membros</div>
                    </td>

                    {/* Nota */}
                    <td style={{ ...td, textAlign: 'center' }}>
                      {c.nota_entrevista !== null
                        ? <span style={{ fontWeight: 700, color: c.nota_entrevista >= 8 ? '#16a34a' : c.nota_entrevista >= 6 ? '#1a56db' : '#dc2626' }}>{c.nota_entrevista}</span>
                        : <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Pendente</span>
                      }
                    </td>

                    {/* Pontuação com barra */}
                    <td style={{ ...td, width: 140 }}>
                      {c.pontuacao !== null ? (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                            <span style={{ fontWeight: 800, fontSize: '0.95rem', color: barColor(c.pontuacao) }}>{c.pontuacao}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/ 100</span>
                          </div>
                          <div style={{ height: 6, background: '#e2e8f0', borderRadius: 99, overflow: 'hidden' }}>
                            <div style={{ width: `${c.pontuacao}%`, height: '100%', background: barColor(c.pontuacao), borderRadius: 99, transition: 'width 0.4s' }} />
                          </div>
                        </>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>—</span>
                      )}
                    </td>

                    {/* Status badge */}
                    <td style={{ ...td, textAlign: 'center' }}>
                      <span style={{ background: badge.bg, color: badge.color, borderRadius: 6, padding: '3px 10px', fontSize: '0.78rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {badge.label}
                      </span>
                    </td>

                    {/* Ação */}
                    <td style={{ ...td, textAlign: 'center', whiteSpace: 'nowrap' }}>
                      {c.pontuacao !== null && (
                        <>
                          <button
                            onClick={() => toggleStatus(c.id, 'Aprovado')}
                            style={{ ...btnSm, background: c.statusFinal === 'Aprovado' ? '#16a34a' : '#e2e8f0', color: c.statusFinal === 'Aprovado' ? '#fff' : '#64748b', marginRight: 4 }}
                          >✓</button>
                          <button
                            onClick={() => toggleStatus(c.id, 'Reprovado')}
                            style={{ ...btnSm, background: c.statusFinal === 'Reprovado' ? '#dc2626' : '#e2e8f0', color: c.statusFinal === 'Reprovado' ? '#fff' : '#64748b' }}
                          >✗</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {lista.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2.5rem' }}>🔍</div>
            <p>Nenhum candidato encontrado para os filtros aplicados.</p>
          </div>
        )}
      </div>

      {/* Legenda */}
      <div style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        ✓ = Aprovar manualmente &nbsp;|&nbsp; ✗ = Reprovar manualmente &nbsp;|&nbsp;
        Clique novamente para desfazer a ação manual
      </div>
    </div>
  );
}

const th = { padding: '0.75rem 1rem', fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'left' };
const td = { padding: '0.75rem 1rem', verticalAlign: 'middle' };
const btnSm = { border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 700, fontSize: '0.82rem', transition: 'all 0.15s' };
