import React, { useState, useEffect } from 'react';

const candidatosReais = [
  { id: 106670, nome: 'SARAH NOEMI TEIXEIRA DE MIRANDA', curso: 'DIREITO', periodo: '5º', email: 'sarah.miranda@exemplo.com', telefone: '(31) 97255-5631' },
  { id: 106663, nome: 'ISABELA RODRIGUES COSTA', curso: 'PSICOLOGIA', periodo: '7º', email: 'isabela.costa@exemplo.com', telefone: '(31) 99974-0859' },
  { id: 106654, nome: 'DANUBIA LANA SOUZA GONÇALVES', curso: 'DIREITO', periodo: '9º', email: 'danubia.goncalves@exemplo.com', telefone: '(31) 99247-2545' },
  { id: 106653, nome: 'CARLA RAVENA GONDIM', curso: 'DIREITO', periodo: '10º', email: 'carla.gondim@exemplo.com', telefone: '(31) 97175-7386' },
  { id: 106641, nome: 'VICTORIA DA SILVA SANTANA', curso: 'DIREITO', periodo: '3º', email: 'victoria.santana@exemplo.com', telefone: '(31) 99507-5091' },
  { id: 106638, nome: 'ADASSA RAYSSA OLIVEIRA REIS', curso: 'DIREITO', periodo: '1º', email: 'adassa.reis@exemplo.com', telefone: '(31) 98364-6863' },
  { id: 106635, nome: 'MARIA EDUARDA VIANA', curso: 'ENSINO MÉDIO', periodo: '2º', email: 'maria.viana@exemplo.com', telefone: '(31) 99590-5450' },
  { id: 106634, nome: 'MARIA EDUARDA MENDES BRITO', curso: 'DIREITO', periodo: '4º', email: 'maria.brito@exemplo.com', telefone: '(31) 99467-3109' },
  { id: 106630, nome: 'BRUNA NATHALY DE CASTRO VILAÇA', curso: 'DIREITO', periodo: '8º', email: 'bruna.vilaca@exemplo.com', telefone: '(31) 99320-1340' },
  { id: 106615, nome: 'GABRIELLE VITORIA ALEXANDRE DA SILVA', curso: 'ENSINO MÉDIO', periodo: '1º', email: 'gabrielle.silva@exemplo.com', telefone: '(31) 98525-3020' },
  { id: 106613, nome: 'LARYSSA GABRIELLE FERREIRA', curso: 'DIREITO', periodo: 'Pós', email: 'laryssa.ferreira@exemplo.com', telefone: '(31) 99292-0809' },
  { id: 106611, nome: 'WALACE OLIVEIRA DE SOUZA', curso: 'ENSINO MÉDIO', periodo: '3º', email: 'walace.souza@exemplo.com', telefone: '(31) 9795-3200' },
  { id: 106610, nome: 'AMANDA VALETE KAIZER', curso: 'DIREITO', periodo: '5º', email: 'amanda.kaizer@exemplo.com', telefone: '(31) 97173-5422' },
  { id: 106609, nome: 'ANA LUIZA SANTOS', curso: 'ENSINO MÉDIO', periodo: '2º', email: 'ana.santos@exemplo.com', telefone: '(31) 99658-5817' },
  { id: 106608, nome: 'MARINA ELOA ALVES DE SOUZA', curso: 'ENSINO MÉDIO', periodo: '1º', email: 'marina.souza@exemplo.com', telefone: '(31) 99554-7509' },
  { id: 106592, nome: 'ANNY DE OLIVEIRA GONÇALVES', curso: 'MEDICINA VETERINÁRIA', periodo: '6º', email: 'anny.goncalves@exemplo.com', telefone: '(31) 97154-2777' },
  { id: 106585, nome: 'MILENA MELO BEATO', curso: 'ARQUITETURA E URBANISMO', periodo: '7º', email: 'milena.beato@exemplo.com', telefone: '(31) 99591-3107' },
  { id: 106583, nome: 'LUCAS EDUARDO MOREIRA SOARES', curso: 'CIÊNCIAS BIOLÓGICAS', periodo: '4º', email: 'lucas.soares@exemplo.com', telefone: '(31) 98328-5646' },
];

const carregarCandidatos = () => {
  const salvos = localStorage.getItem('candidatosMockData_v2');
  if (salvos) {
    return JSON.parse(salvos);
  }

  localStorage.setItem('candidatosMockData_v2', JSON.stringify(candidatosReais));
  return candidatosReais;
};

// Horários de 30 em 30 min (09:00 às 17:00)
const HORARIOS_ENTREVISTA = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];

export default function Candidatos() {
  // Inicia o estado com a lista de candidatos mockados
  const [candidatos] = useState(carregarCandidatos);
  const [filtroCurso, setFiltroCurso] = useState('');
  
  // Variável de estado para monitorar a agenda e atualizar a tabela instantaneamente
  const [agendaAtual, setAgendaAtual] = useState(() => JSON.parse(localStorage.getItem('agendaEntrevistas') || '[]'));

  // Estados do Modal
  const [modalCandidato, setModalCandidato] = useState(null);
  const [agendamento, setAgendamento] = useState({ data: '', hora: '', entrevistador: '' });
  const [horariosOcupados, setHorariosOcupados] = useState([]);

  // Efeito para carregar os horários ocupados quando a data do agendamento muda
  useEffect(() => {
    if (agendamento.data) {
      const ocupados = agendaAtual.filter(a => a.data === agendamento.data);
      setHorariosOcupados(ocupados);
    } else {
      setHorariosOcupados([]);
    }
  }, [agendamento.data, agendaAtual]);

  const handleToggleSelecao = (candidato) => {
    // Como os checkboxes marcados agora somem, qualquer clique significa um novo agendamento
    setModalCandidato(candidato);
    setAgendamento({ data: '', hora: '', entrevistador: '' });
  };

  const confirmarAgendamento = () => {
    if (!agendamento.data || !agendamento.hora) {
      alert('Por favor, selecione uma data e um horário.');
      return;
    }

    // Validação: Verificar se já existe alguém neste dia e horário
    const conflito = agendaAtual.find(a => a.data === agendamento.data && a.hora === agendamento.hora);
    if (conflito) {
      alert('⚠️ Duplicidade de horário! Este horário já está reservado para outro candidato. Por favor, agende um novo horário.');
      return;
    }

    // Salvar na Agenda
    const novoAgendamento = {
      candidatoId: modalCandidato.id,
      nome: modalCandidato.nome,
      curso: modalCandidato.curso,
      telefone: modalCandidato.telefone,
      email: modalCandidato.email,
      data: agendamento.data,
      hora: agendamento.hora,
      entrevistador: agendamento.entrevistador
    };
    const novaAgenda = [...agendaAtual, novoAgendamento];
    localStorage.setItem('agendaEntrevistas', JSON.stringify(novaAgenda));
    setAgendaAtual(novaAgenda); // Atualiza a tabela em tempo real

    // Simular o envio de SMS/ZAP/Email
    const dataFormatada = agendamento.data.split('-').reverse().join('/');
    const msg = `✅ Agendamento Confirmado!\n\nMensagem enviada para o WhatsApp (${modalCandidato.telefone}) e E-mail (${modalCandidato.email}):\n\n"Olá ${modalCandidato.nome}, parabéns! Você foi selecionado(a) para a fase de entrevistas da Prefeitura de Betim. Sua entrevista está marcada para o dia ${dataFormatada} às ${agendamento.hora}. Esperamos você!"`;
    alert(msg);

    setModalCandidato(null);
  };

  // Contador de quantos estão marcados para entrevista
  const selecionadosCount = agendaAtual.length;

  // Extrai lista única de cursos para o filtro e filtra os candidatos
  const cursosUnicos = [...new Set(candidatos.map((c) => c.curso))].sort();
  const candidatosFiltrados = candidatos.filter((c) => filtroCurso === '' || c.curso === filtroCurso);

  return (
    <div className="page" style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem' }}>
      <div className="page-header">
        <h1 className="page-title">👨‍🎓 Candidatos a Estágio</h1>
        <p className="page-subtitle">Lista de candidatos inscritos. Marque os que avançarão para a fase de entrevistas.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{candidatos.length}</div>
          <div className="stat-label">Total de Inscritos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{cursosUnicos.length}</div>
          <div className="stat-label">Cursos Diferentes</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-value">{selecionadosCount}</div>
          <div className="stat-label">Entrevistas Agendadas</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-value">{candidatos.length - selecionadosCount}</div>
          <div className="stat-label">Aguardando Triagem</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <label style={{ fontWeight: 600, color: 'var(--text)' }}>Filtrar por Vaga/Curso:</label>
        <select
          className="form-control"
          style={{ maxWidth: '300px' }}
          value={filtroCurso}
          onChange={(e) => setFiltroCurso(e.target.value)}
        >
          <option value="">Todos as áreas</option>
          {cursosUnicos.map((curso) => (
            <option key={curso} value={curso}>{curso}</option>
          ))}
        </select>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', background: '#f8fafc' }}>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Entrevista</th>
              <th style={{ padding: '1rem' }}>Nome</th>
              <th style={{ padding: '1rem' }}>Curso</th>
              <th style={{ padding: '1rem' }}>Período</th>
              <th style={{ padding: '1rem' }}>E-mail</th>
            </tr>
          </thead>
          <tbody>
            {candidatosFiltrados.map((c) => {
              const agendamentoDoCandidato = agendaAtual.find(a => a.candidatoId === c.id);
              return (
              <tr key={c.id} style={{ borderBottom: '1px solid var(--border)', background: agendamentoDoCandidato ? '#f8fafc' : 'transparent', opacity: agendamentoDoCandidato ? 0.6 : 1, transition: 'all 0.2s' }}>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    style={{ transform: 'scale(1.5)', cursor: agendamentoDoCandidato ? 'not-allowed' : 'pointer' }}
                    checked={!!agendamentoDoCandidato}
                    disabled={!!agendamentoDoCandidato}
                    onChange={() => handleToggleSelecao(c)}
                  />
                </td>
                <td style={{ padding: '1rem', fontWeight: 600 }}>
                  {c.nome}
                  {agendamentoDoCandidato && (
                    <div style={{ color: '#e11d48', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      Agendado: {agendamentoDoCandidato.data.split('-').reverse().join('/')} às {agendamentoDoCandidato.hora}
                    </div>
                  )}
                </td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{c.curso}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{c.periodo}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{c.email}</td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>

      {/* Popup / Modal de Agendamento */}
      {modalCandidato && (
        <div className="modal-overlay" onClick={() => setModalCandidato(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div className="modal-header">
              <h3>Agendar Entrevista</h3>
              <button className="modal-close" onClick={() => setModalCandidato(null)}>✕</button>
            </div>
            
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 8, marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
              <p style={{ margin: '0 0 0.5rem 0' }}><strong>Candidato(a):</strong> {modalCandidato.nome}</p>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>Curso:</strong> {modalCandidato.curso} ({modalCandidato.periodo})</p>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>WhatsApp:</strong> {modalCandidato.telefone}</p>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}><strong>E-mail:</strong> {modalCandidato.email}</p>
            </div>

            <div className="form-group">
              <label className="form-label">Procurar por (Entrevistador)</label>
              <input 
                type="text" 
                className="form-control" 
                list="entrevistadores-list" 
                placeholder="Selecione ou digite um nome" 
                value={agendamento.entrevistador} 
                onChange={e => setAgendamento({...agendamento, entrevistador: e.target.value})} 
              />
              <datalist id="entrevistadores-list">
                <option value="Carlos Henrique Silva" />
                <option value="Ana Paula Mendes" />
                <option value="Roberto Alves Costa" />
                <option value="Fernanda Lima" />
              </datalist>
            </div>

            <div className="form-group">
              <label className="form-label">Data da Entrevista</label>
              <input type="date" className="form-control" value={agendamento.data} onChange={e => setAgendamento({...agendamento, data: e.target.value})} />
            </div>

            <div className="form-group">
              <label className="form-label">Horário</label>
              <select className="form-control" value={agendamento.hora} onChange={e => setAgendamento({...agendamento, hora: e.target.value})}>
                <option value="">Selecione um horário</option>
                {HORARIOS_ENTREVISTA.map(h => {
                  const agendamentoNoHorario = horariosOcupados.find(a => a.hora === h);
                  const isOcupado = !!agendamentoNoHorario;
                  return (
                    <option
                      key={h}
                      value={h}
                      disabled={isOcupado}
                      style={{ color: isOcupado ? '#dc3545' : 'inherit' }}
                    >
                      {h}{isOcupado ? ` (Agendado para ${agendamentoNoHorario.nome})` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            <button type="button" className="btn btn-success btn-block" style={{ marginTop: '1.5rem' }} onClick={confirmarAgendamento}>
              💬 Confirmar e Enviar Notificações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}