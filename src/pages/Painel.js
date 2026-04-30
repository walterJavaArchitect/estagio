import React from 'react';

// Dados agregados baseados na tabela real enviada
const indicadores = {
  totalEstagiarios: 742,
  folhaMensal: 'R$ 785.430,00',
  totalSecretarias: 24,
  totalCursos: 38,
};

const dadosPorNivel = [
  { nome: 'Nível Superior', valor: 412, cor: '#3b82f6' }, // Azul
  { nome: 'Nível Médio', valor: 250, cor: '#10b981' },    // Verde
  { nome: 'Pós-Graduação', valor: 80, cor: '#8b5cf6' },   // Roxo
];

const topCursos = [
  { nome: 'Direito', valor: 215 },
  { nome: 'Ensino Médio', valor: 250 },
  { nome: 'Psicologia', valor: 68 },
  { nome: 'Medicina Veterinária', valor: 45 },
  { nome: 'Sist. de Informação / TI', valor: 32 },
];

const topSecretarias = [
  { nome: 'Procuradoria Geral (PROGEM)', valor: 185 },
  { nome: 'Administração', valor: 142 },
  { nome: 'Assistência Social', valor: 115 },
  { nome: 'Meio Ambiente', valor: 64 },
  { nome: 'Tecnologia da Informação', valor: 48 },
];

// Função auxiliar para calcular a porcentagem da maior barra
const calcularPorcentagem = (valor, maximo) => (valor / maximo) * 100;

export default function Painel() {
  const maxNivel = Math.max(...dadosPorNivel.map(d => d.valor));
  const maxCurso = Math.max(...topCursos.map(d => d.valor));
  const maxSec = Math.max(...topSecretarias.map(d => d.valor));

  return (
    <div className="page" style={{ maxWidth: 1200 }}>
      <style>
        {`
          .stat-label, .stat-value {
            white-space: nowrap;
          }
          .nowrap {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          table th, table td {
            white-space: nowrap;
          }
          .scrollable-x {
            overflow-x: auto;
          }
        `}
      </style>
      <div className="page-header">
        <h1 className="page-title">📊 Painel de Controle</h1>
        <p className="page-subtitle">Visão geral e indicadores do programa municipal de estágio.</p>
      </div>

      {/* Cards Superiores */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="stat-icon">🎓</div>
          <div className="stat-value">{indicadores.totalEstagiarios}</div>
          <div className="stat-label">Estagiários Ativos</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #10b981' }}>
          <div className="stat-icon">💰</div>
          <div className="stat-value" style={{ fontSize: '1.6rem' }}>{indicadores.folhaMensal}</div>
          <div className="stat-label">Folha de Pagamento Mensal</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="stat-icon">🏢</div>
          <div className="stat-value">{indicadores.totalSecretarias}</div>
          <div className="stat-label">Secretarias / Lotações</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className="stat-icon">📚</div>
          <div className="stat-value">{indicadores.totalCursos}</div>
          <div className="stat-label">Cursos Diferentes</div>
        </div>
      </div>

      {/* Área dos Gráficos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        
        {/* Gráfico 1: Nível de Ensino */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 className="nowrap" title="Distribuição por Nível de Ensino" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--secondary)', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
            Distribuição por Nível de Ensino
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.25rem' }}>
            {dadosPorNivel.map((item) => (
              <div key={item.nome}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 600 }}>
                  <span className="nowrap" title={item.nome} style={{ marginRight: '1rem', flex: 1 }}>{item.nome}</span>
                  <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{item.valor} alunos</span>
                </div>
                <div style={{ width: '100%', height: '12px', background: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      height: '100%', 
                      width: `${calcularPorcentagem(item.valor, maxNivel)}%`, 
                      background: item.cor, 
                      borderRadius: '6px',
                      transition: 'width 1s ease-out'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico 2: Top Cursos */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 className="nowrap" title="Cursos com Mais Estagiários (Top 5)" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--secondary)', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
            Cursos com Mais Estagiários (Top 5)
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topCursos.map((item, index) => (
              <div key={item.nome}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.85rem' }}>
                  <span className="nowrap" title={item.nome} style={{ fontWeight: 500, color: '#334155', marginRight: '1rem', flex: 1 }}>{index + 1}. {item.nome}</span>
                  <strong style={{ color: 'var(--primary)' }}>{item.valor}</strong>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px' }}>
                  <div 
                    style={{ 
                      height: '100%', 
                      width: `${calcularPorcentagem(item.valor, maxCurso)}%`, 
                      background: 'var(--primary)', 
                      borderRadius: '4px' 
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico 3: Top Secretarias */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gridColumn: '1 / -1' }}>
          <h3 className="nowrap" title="Lotações com Mais Estagiários (Top 5)" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--secondary)', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>
            Lotações com Mais Estagiários (Top 5)
          </h3>
          <div className="scrollable-x" style={{ paddingBottom: '0.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(180px, 1fr))', gap: '1.5rem', alignItems: 'flex-end', height: '200px', padding: '1rem 0' }}>
              {topSecretarias.map((item) => (
                <div key={item.nome} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                  
                  {/* Valor acima da barra */}
                  <span style={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>{item.valor}</span>
                  
                  {/* Barra Vertical */}
                  <div style={{ 
                    width: '60px', 
                    height: `${calcularPorcentagem(item.valor, maxSec)}%`, 
                    background: 'linear-gradient(to top, var(--primary), #60a5fa)',
                    borderRadius: '6px 6px 0 0',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }} />
                  
                  {/* Legenda abaixo da barra */}
                  <span className="nowrap" title={item.nome} style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '0.75rem', color: '#475569', fontWeight: 500, maxWidth: '100%' }}>
                    {item.nome}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Tabela de Resumo Salarial */}
      <div className="card" style={{ marginTop: '1.5rem', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.5rem', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--secondary)' }}>Estrutura de Bolsas (Lei Vigente)</h3>
        </div>
        <div className="scrollable-x">
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #cbd5e1' }}>
                <th style={{ padding: '1rem 1.5rem' }}>Nível de Ensino</th>
                <th style={{ padding: '1rem 1.5rem' }}>Carga Horária</th>
                <th style={{ padding: '1rem 1.5rem' }}>Valor da Bolsa</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}><td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Ensino Médio / Técnico</td><td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>20h semanais</td><td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#10b981' }}>R$ 810,50</td></tr>
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}><td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Ensino Superior</td><td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>20h semanais</td><td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#10b981' }}>R$ 1.079,59</td></tr>
              <tr><td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>Pós-Graduação</td><td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>30h semanais</td><td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#10b981' }}>R$ 1.621,00</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}