import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const initialSupervisores = [
  { id: 1, nome: 'Carlos Henrique Silva', matricula: '12345', setor: 'Administração', area: 'Administração', estagiarios: 3, max: 10, status: 'Ativo' },
  { id: 2, nome: 'Ana Paula Mendes', matricula: '67890', setor: 'Financeiro', area: 'Ciências Contábeis', estagiarios: 7, max: 10, status: 'Ativo' },
  { id: 3, nome: 'Roberto Alves Costa', matricula: '11223', setor: 'TI', area: 'Tecnologia da Informação', estagiarios: 10, max: 10, status: 'Lotado' },
];

const mockEstagiarios = [
  // Supervisor 1 (3 estagiários)
  { id: 1, supervisorId: 1, nome: 'João Pedro Alves', inicio: '01/03/2025', fim: '31/08/2025' },
  { id: 2, supervisorId: 1, nome: 'Maria Clara Souza', inicio: '15/02/2025', fim: '14/08/2025' },
  { id: 3, supervisorId: 1, nome: 'Lucas Gomes', inicio: '10/01/2025', fim: '09/07/2025' },
  
  // Supervisor 2 (7 estagiários)
  { id: 4, supervisorId: 2, nome: 'Fernanda Lima', inicio: '01/02/2025', fim: '31/07/2025' },
  { id: 6, supervisorId: 2, nome: 'Camila Ribeiro', inicio: '05/03/2025', fim: '04/09/2025' },
  { id: 7, supervisorId: 2, nome: 'Pedro Almeida', inicio: '10/02/2025', fim: '09/08/2025' },
  { id: 8, supervisorId: 2, nome: 'Juliana Castro', inicio: '20/01/2025', fim: '19/07/2025' },
  { id: 9, supervisorId: 2, nome: 'Marcos Paulo', inicio: '01/03/2025', fim: '31/08/2025' },
  { id: 10, supervisorId: 2, nome: 'Beatriz Martins', inicio: '15/03/2025', fim: '14/09/2025' },
  { id: 11, supervisorId: 2, nome: 'Gustavo Silva', inicio: '01/04/2025', fim: '30/09/2025' },

  // Supervisor 3 (10 estagiários)
  { id: 5, supervisorId: 3, nome: 'Rafael Costa', inicio: '20/03/2025', fim: '19/09/2025' },
  { id: 12, supervisorId: 3, nome: 'Thiago Ferreira', inicio: '01/02/2025', fim: '31/07/2025' },
  { id: 13, supervisorId: 3, nome: 'Letícia Souza', inicio: '10/02/2025', fim: '09/08/2025' },
  { id: 14, supervisorId: 3, nome: 'Bruno Gomes', inicio: '15/02/2025', fim: '14/08/2025' },
  { id: 15, supervisorId: 3, nome: 'Vitória Rocha', inicio: '01/03/2025', fim: '31/08/2025' },
  { id: 16, supervisorId: 3, nome: 'Eduardo Nunes', inicio: '05/03/2025', fim: '04/09/2025' },
  { id: 17, supervisorId: 3, nome: 'Amanda Lima', inicio: '10/03/2025', fim: '09/09/2025' },
  { id: 18, supervisorId: 3, nome: 'Felipe Carvalho', inicio: '15/03/2025', fim: '14/09/2025' },
  { id: 19, supervisorId: 3, nome: 'Isabela Dias', inicio: '20/03/2025', fim: '19/09/2025' },
  { id: 20, supervisorId: 3, nome: 'Henrique Alves', inicio: '01/04/2025', fim: '30/09/2025' },
];

export default function Supervisores() {
  const [tab, setTab] = useState('lista');
  const [supervisores, setSupervisores] = useState(initialSupervisores);
  const [submitted, setSubmitted] = useState(false);
  const [selectedSupervisor, setSelectedSupervisor] = useState(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    setSupervisores(prev => [...prev, {
      id: prev.length + 1,
      ...data,
      estagiarios: 0,
      max: 10,
      status: 'Ativo',
    }]);
    setSubmitted(true);
    reset();
    setTimeout(() => { setSubmitted(false); setTab('lista'); }, 2500);
  };

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <style>
        {`
          .form-control {
            background-color: #ffffff !important;
            border: 1px solid #cbd5e1 !important;
            border-radius: 8px !important;
            padding: 0.75rem 1rem !important;
            font-size: 0.95rem !important;
            box-shadow: 0 1px 2px rgba(0,0,0,0.03) !important;
            transition: all 0.2s ease;
          }
          .form-control:hover {
            border-color: #94a3b8 !important;
          }
          .form-control:focus {
            border-color: var(--primary, #3b82f6) !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15) !important;
            outline: none;
          }
          .form-control.error-input {
            border-color: #ef4444 !important;
            background-color: #fef2f2 !important;
          }
          .form-label {
            font-weight: 600;
            color: #334155;
            margin-bottom: 0.4rem;
            display: block;
          }
          .fieldset-card {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-left: 4px solid var(--primary, #3b82f6);
            border-radius: 8px;
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 2px 4px rgba(0,0,0,0.02);
          }
          .fieldset-card .section-label {
            margin-top: 0;
            margin-bottom: 1.25rem;
            color: var(--primary, #1d4ed8);
            font-size: 1.15rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            border-bottom: none;
            padding-bottom: 0;
          }
          .hover-row:hover {
            background-color: #f1f5f9;
          }
        `}
      </style>
      <div className="page-header">
        <h1 className="page-title">👨‍🏫 Supervisores de Estágio</h1>
        <p className="page-subtitle">
          Servidores públicos cadastrados como supervisores podem acompanhar até <strong>10 estagiários</strong> dentro de sua área de formação.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{supervisores.length}</div>
          <div className="stat-label">Supervisores Cadastrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{supervisores.filter(s => s.status === 'Ativo').length}</div>
          <div className="stat-label">Supervisores Ativos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎓</div>
          <div className="stat-value">{supervisores.reduce((a, s) => a + Number(s.estagiarios), 0)}</div>
          <div className="stat-label">Estagiários Supervisionados</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📌</div>
          <div className="stat-value">
            {supervisores.reduce((a, s) => a + (s.max - Number(s.estagiarios)), 0)}
          </div>
          <div className="stat-label">Vagas Disponíveis</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'lista' ? 'active' : ''}`} onClick={() => setTab('lista')}>Lista de Supervisores</button>
        <button className={`tab ${tab === 'cadastro' ? 'active' : ''}`} onClick={() => setTab('cadastro')}>Cadastrar Supervisor</button>
      </div>

      {tab === 'lista' && (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Supervisor</th>
                  <th>Matrícula</th>
                  <th>Setor</th>
                  <th>Área de Formação</th>
                  <th>Estagiários</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {supervisores.map(s => (
                  <tr 
                    key={s.id} 
                    className="hover-row" 
                    style={{ cursor: 'pointer' }} 
                    onClick={() => setSelectedSupervisor(s)} 
                    title="Clique para ver os estagiários"
                  >
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="trainee-avatar" style={{ width: 36, height: 36, fontSize: '1rem' }}>
                          {s.nome.charAt(0)}
                        </div>
                        <strong>{s.nome}</strong>
                      </div>
                    </td>
                    <td>{s.matricula}</td>
                    <td>{s.setor}</td>
                    <td>{s.area}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                          width: 80, height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden'
                        }}>
                          <div style={{
                            height: '100%',
                            width: `${(s.estagiarios / s.max) * 100}%`,
                            background: s.estagiarios >= s.max ? 'var(--danger)' : s.estagiarios >= 7 ? 'var(--accent)' : 'var(--secondary)',
                            borderRadius: 4,
                          }} />
                        </div>
                        <span style={{ fontSize: '0.82rem' }}>{s.estagiarios}/{s.max}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${s.status === 'Ativo' ? 'badge-green' : 'badge-red'}`}>{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'cadastro' && (
        <div className="card" style={{ maxWidth: 860, margin: '0 auto' }}>
          {submitted && <div className="alert alert-success">✅ Supervisor cadastrado com sucesso!</div>}

          <div className="card-header" style={{ marginBottom: '1.5rem' }}>
            <h2>Cadastro de Supervisor</h2>
            <p>O servidor deve possuir formação compatível com a área de supervisão</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="fieldset-card">
              <p className="section-label">📋 Identificação e Lotação</p>
              
              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Nome completo <span className="req">*</span></label>
                  <input className={`form-control ${errors.nome ? 'error-input' : ''}`}
                    placeholder="Nome do servidor"
                    {...register('nome', { required: 'Nome obrigatório' })} />
                  {errors.nome && <p className="error-msg">⚠ {errors.nome.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Matrícula funcional <span className="req">*</span></label>
                  <input className={`form-control ${errors.matricula ? 'error-input' : ''}`}
                    placeholder="00000"
                    {...register('matricula', { required: 'Matrícula obrigatória' })} />
                  {errors.matricula && <p className="error-msg">⚠ {errors.matricula.message}</p>}
                </div>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Cargo / Função <span className="req">*</span></label>
                  <input className={`form-control ${errors.cargo ? 'error-input' : ''}`}
                    placeholder="Ex: Analista Administrativo"
                    {...register('cargo', { required: 'Cargo obrigatório' })} />
                  {errors.cargo && <p className="error-msg">⚠ {errors.cargo.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Setor / Secretaria <span className="req">*</span></label>
                  <select className={`form-control ${errors.setor ? 'error-input' : ''}`}
                    {...register('setor', { required: 'Setor obrigatório' })}>
                    <option value="">Selecione</option>
                    {['Administração','Financeiro','Jurídico','Saúde','Educação','TI',
                      'Obras e Serviços','Comunicação','Recursos Humanos','Planejamento'].map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  {errors.setor && <p className="error-msg">⚠ {errors.setor.message}</p>}
                </div>
              </div>
            </div>

            <div className="fieldset-card">
              <p className="section-label">🎓 Formação Acadêmica</p>
              
              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Área de formação / Curso <span className="req">*</span></label>
                  <select className={`form-control ${errors.area ? 'error-input' : ''}`}
                    {...register('area', { required: 'Área obrigatória' })}>
                    <option value="">Selecione</option>
                    {['Administração', 'Ciências Contábeis', 'Direito', 'Economia',
                      'Engenharia', 'Tecnologia da Informação', 'Saúde', 'Educação',
                      'Comunicação / Jornalismo', 'Serviço Social', 'Outro'].map(a => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                  {errors.area && <p className="error-msg">⚠ {errors.area.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Nível de formação</label>
                  <select className="form-control" {...register('nivel_formacao')}>
                    <option value="">Selecione</option>
                    <option>Técnico</option>
                    <option>Superior — Graduação</option>
                    <option>Especialização (lato sensu)</option>
                    <option>Mestrado</option>
                    <option>Doutorado</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="fieldset-card">
              <p className="section-label">📞 Contato e Observações</p>
              
              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">E-mail funcional <span className="req">*</span></label>
                  <input type="email" className={`form-control ${errors.email ? 'error-input' : ''}`}
                    placeholder="servidor@betim.mg.gov.br"
                    {...register('email', { required: 'E-mail obrigatório' })} />
                  {errors.email && <p className="error-msg">⚠ {errors.email.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Telefone ramal</label>
                  <input className="form-control" placeholder="(31) 3519-XXXX" {...register('telefone')} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Observações</label>
                <textarea className="form-control" rows="3"
                  placeholder="Informações adicionais sobre disponibilidade, especialidades..."
                  {...register('observacoes')} />
              </div>
            </div>

            <div className="alert alert-info" style={{ marginTop: '0.5rem' }}>
              ℹ O supervisor poderá acompanhar no máximo <strong>10 estagiários</strong> dentro da sua área de formação.
            </div>

            <button type="submit" className="btn btn-success btn-block" style={{ marginTop: '1.5rem', padding: '0.85rem' }}>
              ✅ Cadastrar Supervisor
            </button>
          </form>
        </div>
      )}

      {/* Popup / Modal de Supervisionados */}
      {selectedSupervisor && (
        <div className="modal-overlay" onClick={() => setSelectedSupervisor(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 650 }}>
            <div className="modal-header">
              <h3>Supervisionados por {selectedSupervisor.nome}</h3>
              <button className="modal-close" onClick={() => setSelectedSupervisor(null)}>✕</button>
            </div>
            
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 8, marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
              <p style={{ margin: '0 0 0.5rem 0' }}><strong>Lotação:</strong> {selectedSupervisor.setor} ({selectedSupervisor.area})</p>
              <p style={{ margin: 0 }}><strong>Vagas preenchidas:</strong> {selectedSupervisor.estagiarios} de {selectedSupervisor.max}</p>
            </div>

            <div className="table-wrap">
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)', background: '#f0f6ff' }}>
                    <th style={{ padding: '0.75rem 1rem' }}>Nome do Estagiário</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Data Início</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Data Fim</th>
                  </tr>
                </thead>
                <tbody>
                  {mockEstagiarios.filter(e => e.supervisorId === selectedSupervisor.id).length > 0 ? (
                    mockEstagiarios.filter(e => e.supervisorId === selectedSupervisor.id).map(est => (
                      <tr key={est.id} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{est.nome}</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{est.inicio}</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{est.fim}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        Nenhum estagiário vinculado no momento.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <button type="button" className="btn btn-gray btn-block" style={{ marginTop: '1.5rem' }} onClick={() => setSelectedSupervisor(null)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
