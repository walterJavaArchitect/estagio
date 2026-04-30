import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const VAGAS = [
  { id: 1, titulo: 'Estagiário em Administração', setor: 'Secretaria de Administração', area: 'Administração', carga: '20h', bolsa: 'R$ 750,00', vagas: 3, inscritos: 12, encerramento: '2025-05-30', nivel: 'Superior', status: 'Aberta' },
  { id: 2, titulo: 'Estagiário em TI / Suporte', setor: 'Setor de Tecnologia da Informação', area: 'Tecnologia da Informação', carga: '30h', bolsa: 'R$ 950,00', vagas: 2, inscritos: 8, encerramento: '2025-06-15', nivel: 'Superior', status: 'Aberta' },
  { id: 3, titulo: 'Estagiário em Contabilidade', setor: 'Secretaria de Finanças', area: 'Ciências Contábeis', carga: '20h', bolsa: 'R$ 750,00', vagas: 1, inscritos: 15, encerramento: '2025-05-20', nivel: 'Superior', status: 'Aberta' },
  { id: 4, titulo: 'Auxiliar Administrativo Técnico', setor: 'Secretaria de Educação', area: 'Administração', carga: '20h', bolsa: 'R$ 600,00', vagas: 4, inscritos: 6, encerramento: '2025-06-30', nivel: 'Técnico', status: 'Aberta' },
  { id: 5, titulo: 'Estagiário em Comunicação', setor: 'Assessoria de Comunicação', area: 'Comunicação / Jornalismo', carga: '20h', bolsa: 'R$ 750,00', vagas: 2, inscritos: 20, encerramento: '2025-05-10', nivel: 'Superior', status: 'Encerrada' },
  { id: 6, titulo: 'Estagiário em Engenharia Civil', setor: 'Secretaria de Obras', area: 'Engenharia', carga: '30h', bolsa: 'R$ 1.050,00', vagas: 2, inscritos: 5, encerramento: '2025-07-01', nivel: 'Superior', status: 'Aberta' },
];

export default function Vagas() {
  const [filter, setFilter] = useState({ area: '', nivel: '', status: 'Aberta' });
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [candidaturas, setCandidaturas] = useState([]);
  const [tab, setTab] = useState('vagas');
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const filtradas = VAGAS.filter(v =>
    (!filter.area || v.area === filter.area) &&
    (!filter.nivel || v.nivel === filter.nivel) &&
    (!filter.status || v.status === filter.status)
  );

  const onCandidatar = (data) => {
    setCandidaturas(prev => [...prev, { ...data, vaga: selected.titulo, id: Date.now(), status: 'Em análise' }]);
    setShowModal(false);
    setSelected(null);
    reset();
    alert(`✅ Candidatura enviada para: ${selected.titulo}`);
  };

  const areas = [...new Set(VAGAS.map(v => v.area))];

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div className="page-header">
        <h1 className="page-title">💼 Vagas de Estágio</h1>
        <p className="page-subtitle">
          Confira as vagas disponíveis e candidate-se. As vagas são ofertadas pelas entidades conveniadas com a Prefeitura de Betim.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📌</div>
          <div className="stat-value">{VAGAS.filter(v => v.status === 'Aberta').length}</div>
          <div className="stat-label">Vagas Abertas</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{VAGAS.filter(v => v.status === 'Aberta').reduce((a, v) => a + v.vagas, 0)}</div>
          <div className="stat-label">Posições Disponíveis</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{VAGAS.reduce((a, v) => a + v.inscritos, 0)}</div>
          <div className="stat-label">Total de Inscritos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📂</div>
          <div className="stat-value">{candidaturas.length}</div>
          <div className="stat-label">Minhas Candidaturas</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'vagas' ? 'active' : ''}`} onClick={() => setTab('vagas')}>Vagas Disponíveis</button>
        <button className={`tab ${tab === 'candidaturas' ? 'active' : ''}`} onClick={() => setTab('candidaturas')}>
          Minhas Candidaturas {candidaturas.length > 0 && `(${candidaturas.length})`}
        </button>
        <button className={`tab ${tab === 'oferta' ? 'active' : ''}`} onClick={() => setTab('oferta')}>Ofertar Vaga</button>
      </div>

      {tab === 'vagas' && (
        <>
          {/* Filtros */}
          <div className="card" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-row col-3" style={{ marginBottom: 0 }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Área</label>
                <select className="form-control" value={filter.area}
                  onChange={e => setFilter(f => ({ ...f, area: e.target.value }))}>
                  <option value="">Todas as áreas</option>
                  {areas.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Nível</label>
                <select className="form-control" value={filter.nivel}
                  onChange={e => setFilter(f => ({ ...f, nivel: e.target.value }))}>
                  <option value="">Todos</option>
                  <option>Superior</option>
                  <option>Técnico</option>
                  <option>Médio</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Status</label>
                <select className="form-control" value={filter.status}
                  onChange={e => setFilter(f => ({ ...f, status: e.target.value }))}>
                  <option value="">Todas</option>
                  <option>Aberta</option>
                  <option>Encerrada</option>
                </select>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {filtradas.length === 0 && (
              <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
                Nenhuma vaga encontrada com os filtros selecionados.
              </div>
            )}
            {filtradas.map(v => (
              <div key={v.id} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{v.titulo}</h3>
                      <span className={`badge ${v.status === 'Aberta' ? 'badge-green' : 'badge-red'}`}>{v.status}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '0.75rem' }}>{v.setor}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--text)' }}>
                      <span>🎓 {v.nivel}</span>
                      <span>📚 {v.area}</span>
                      <span>⏰ {v.carga}</span>
                      <span>💰 {v.bolsa}</span>
                      <span>👥 {v.vagas} vaga{v.vagas > 1 ? 's' : ''}</span>
                      <span>📅 Inscrições até {v.encerramento}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end', minWidth: 140 }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                      {v.inscritos} candidato{v.inscritos !== 1 ? 's' : ''}
                    </div>
                    <div style={{ width: '100%', height: 6, background: '#e2e8f0', borderRadius: 3 }}>
                      <div style={{
                        height: '100%',
                        width: `${Math.min(100, (v.inscritos / (v.vagas * 5)) * 100)}%`,
                        background: 'var(--accent)', borderRadius: 3
                      }} />
                    </div>
                    {v.status === 'Aberta' && (
                      <button className="btn btn-primary btn-sm"
                        onClick={() => { setSelected(v); setShowModal(true); }}>
                        Candidatar-se
                      </button>
                    )}
                    {v.status === 'Encerrada' && (
                      <span className="badge badge-gray">Encerrada</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'candidaturas' && (
        <div className="card" style={{ padding: 0 }}>
          {candidaturas.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
              <p>Você ainda não se candidatou a nenhuma vaga.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Vaga</th>
                    <th>Nome</th>
                    <th>Data de Candidatura</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {candidaturas.map(c => (
                    <tr key={c.id}>
                      <td><strong>{c.vaga}</strong></td>
                      <td>{c.nome}</td>
                      <td style={{ fontSize: '0.82rem' }}>{new Date(c.id).toLocaleDateString('pt-BR')}</td>
                      <td><span className="badge badge-yellow">{c.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'oferta' && (
        <OfertarVaga />
      )}

      {/* Modal de candidatura */}
      {showModal && selected && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Candidatura: {selected.titulo}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div style={{ background: '#f0f6ff', borderRadius: 8, padding: '0.85rem', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
              <strong>{selected.setor}</strong> &bull; {selected.carga} &bull; {selected.bolsa}
            </div>

            <form onSubmit={handleSubmit(onCandidatar)}>
              <div className="form-group">
                <label className="form-label">Nome completo <span className="req">*</span></label>
                <input className={`form-control ${errors.nome ? 'error-input' : ''}`}
                  placeholder="Seu nome"
                  {...register('nome', { required: 'Obrigatório' })} />
                {errors.nome && <p className="error-msg">⚠ {errors.nome.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">CPF <span className="req">*</span></label>
                <input className={`form-control ${errors.cpf ? 'error-input' : ''}`}
                  placeholder="000.000.000-00"
                  {...register('cpf', { required: 'Obrigatório' })} />
                {errors.cpf && <p className="error-msg">⚠ {errors.cpf.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">E-mail <span className="req">*</span></label>
                <input type="email" className={`form-control ${errors.email ? 'error-input' : ''}`}
                  placeholder="seu@email.com"
                  {...register('email', { required: 'Obrigatório' })} />
                {errors.email && <p className="error-msg">⚠ {errors.email.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Instituição onde estuda</label>
                <input className="form-control" placeholder="Nome da faculdade/escola" {...register('instituicao')} />
              </div>
              <div className="form-group">
                <label className="form-label">Mensagem / Carta de intenção (opcional)</label>
                <textarea className="form-control" rows="3"
                  placeholder="Conte um pouco sobre sua motivação..."
                  {...register('mensagem')} />
              </div>
              <button type="submit" className="btn btn-success btn-block">
                ✅ Enviar Candidatura
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function OfertarVaga() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Nova vaga ofertada:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="card" style={{ maxWidth: 720 }}>
      {submitted && <div className="alert alert-success">✅ Vaga ofertada com sucesso! Aguardando aprovação.</div>}

      <div className="card-header">
        <h2>Ofertar Nova Vaga</h2>
        <p>Entidades conveniadas podem ofertar vagas de estágio para estudantes</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-row col-2">
          <div className="form-group">
            <label className="form-label">Título da vaga <span className="req">*</span></label>
            <input className={`form-control ${errors.titulo ? 'error-input' : ''}`}
              placeholder="Ex: Estagiário em Administração"
              {...register('titulo', { required: 'Título obrigatório' })} />
            {errors.titulo && <p className="error-msg">⚠ {errors.titulo.message}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Setor/Secretaria <span className="req">*</span></label>
            <input className="form-control" placeholder="Secretaria ou setor responsável"
              {...register('setor', { required: true })} />
          </div>
        </div>

        <div className="form-row col-3">
          <div className="form-group">
            <label className="form-label">Nível de ensino <span className="req">*</span></label>
            <select className="form-control" {...register('nivel', { required: true })}>
              <option value="">Selecione</option>
              <option>Superior</option>
              <option>Técnico</option>
              <option>Médio</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Carga horária</label>
            <select className="form-control" {...register('carga')}>
              <option>20h semanais</option>
              <option>30h semanais</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Nº de vagas <span className="req">*</span></label>
            <input type="number" min="1" max="50" className="form-control"
              {...register('qtd_vagas', { required: true, min: 1 })} />
          </div>
        </div>

        <div className="form-row col-2">
          <div className="form-group">
            <label className="form-label">Valor da bolsa (R$)</label>
            <input className="form-control" placeholder="Ex: 750,00" {...register('bolsa')} />
          </div>
          <div className="form-group">
            <label className="form-label">Data de encerramento das inscrições</label>
            <input type="date" className="form-control" {...register('encerramento')} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Área de formação requerida</label>
          <input className="form-control" placeholder="Ex: Administração, Contabilidade, TI..."
            {...register('area')} />
        </div>

        <div className="form-group">
          <label className="form-label">Descrição das atividades <span className="req">*</span></label>
          <textarea className="form-control" rows="4"
            placeholder="Descreva as atividades que o estagiário irá realizar..."
            {...register('descricao', { required: 'Descrição obrigatória' })} />
          {errors.descricao && <p className="error-msg">⚠ {errors.descricao.message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Requisitos e pré-requisitos</label>
          <textarea className="form-control" rows="2"
            placeholder="Ex: Cursando a partir do 3º semestre, conhecimento em Excel..."
            {...register('requisitos')} />
        </div>

        <button type="submit" className="btn btn-success btn-block" style={{ marginTop: '0.75rem' }}>
          📢 Publicar Vaga
        </button>
      </form>
    </div>
  );
}
