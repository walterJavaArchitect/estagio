import React, { useState, useEffect } from 'react';

// Lista de setores para a combo de lotação
const SETORES = ['Administração', 'Financeiro', 'Jurídico', 'Saúde', 'Educação', 'TI', 'Obras e Serviços', 'Comunicação', 'Recursos Humanos', 'Planejamento'];

export default function Agenda() {
  const [agenda, setAgenda] = useState([]);

  useEffect(() => {
    const agendamentos = JSON.parse(localStorage.getItem('agendaEntrevistas') || '[]');
    
    // Ordenar primeiro por data, e depois por hora
    agendamentos.sort((a, b) => {
      if (a.data === b.data) return a.hora.localeCompare(b.hora);
      return a.data.localeCompare(b.data);
    });
    
    setAgenda(agendamentos);
  }, []);

  // Função para atualizar a lotação ou documentação do candidato e salvar
  const handleUpdateItem = (candidatoId, field, value) => {
    const novaAgenda = agenda.map(item => 
      item.candidatoId === candidatoId ? { ...item, [field]: value } : item
    );
    setAgenda(novaAgenda);
    localStorage.setItem('agendaEntrevistas', JSON.stringify(novaAgenda));
  };

  // Agrupa a agenda por Dia para facilitar a visualização
  const agendaAgrupada = agenda.reduce((acc, curr) => {
    if (!acc[curr.data]) acc[curr.data] = [];
    acc[curr.data].push(curr);
    return acc;
  }, {});

  // Função auxiliar para formatar a data (Ex: 15 de Março de 2025)
  const formatarData = (dataIso) => {
    const partes = dataIso.split('-');
    const data = new Date(partes[0], partes[1] - 1, partes[2]);
    return data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="page" style={{ maxWidth: 1200 }}>
      <div className="page-header">
        <h1 className="page-title">📅 Agenda de Entrevistas</h1>
        <p className="page-subtitle">Acompanhe os horários e datas dos candidatos selecionados para entrevistas.</p>
      </div>

      {Object.keys(agendaAgrupada).length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p>Nenhuma entrevista agendada ainda.</p>
          <p style={{ fontSize: '0.9rem' }}>Vá até a aba "Candidatos a Estágio" para selecionar candidatos e marcar horários.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '2rem' }}>
          {Object.keys(agendaAgrupada).map((data) => (
            <div key={data} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ background: 'var(--primary)', color: '#fff', padding: '1rem 1.5rem', fontWeight: 600 }}>
                🗓️ {formatarData(data)}
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr style={{ background: '#f8fafc' }}>
                      <th style={{ width: '120px' }}>Horário</th>
                      <th>Candidato</th>
                      <th>Curso / Vaga</th>
                      <th>Contato</th>
                      <th>Lotação</th>
                      <th style={{ textAlign: 'center' }}>Doc.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agendaAgrupada[data].map((item, index) => (
                      <tr key={index}>
                        <td><strong style={{ color: 'var(--accent)' }}>⏰ {item.hora}</strong></td>
                        <td style={{ fontWeight: 600 }}>{item.nome}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{item.curso}</td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.telefone}</td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '0.35rem', fontSize: '0.85rem' }}
                            value={item.lotacao || ''}
                            onChange={(e) => handleUpdateItem(item.candidatoId, 'lotacao', e.target.value)}
                          >
                            <option value="">Selecionar...</option>
                            {SETORES.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            style={{ transform: 'scale(1.4)', cursor: 'pointer' }}
                            checked={item.documentacao || false}
                            onChange={(e) => handleUpdateItem(item.candidatoId, 'documentacao', e.target.checked)}
                            title="Documentação Entregue"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}