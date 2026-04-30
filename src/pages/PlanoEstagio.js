import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';

const initialPlanos = [
  { id: 1, estagiario: 'Fernanda Lima', setor: 'Administrativo', supervisor: 'Carlos Henrique Silva', inicio: '2025-02-01', fim: '2025-07-31', status: 'Em andamento' },
  { id: 2, estagiario: 'João Pedro Alves', setor: 'TI', supervisor: 'Roberto Alves Costa', inicio: '2025-03-01', fim: '2025-08-31', status: 'Em andamento' },
];

export default function PlanoEstagio() {
  const [tab, setTab] = useState('lista');
  const [planos, setPlanos] = useState(initialPlanos);
  const [submitted, setSubmitted] = useState(false);
  const [loggedSupervisor, setLoggedSupervisor] = useState('');

  const { register, handleSubmit, control, formState: { errors }, reset, setValue } = useForm({
    defaultValues: {
      atividades: [
        { descricao: '', responsavel: '', prazo: '' },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'atividades' });

  // Preenche o nome do supervisor automaticamente ao mudar de "usuário logado"
  useEffect(() => {
    if (loggedSupervisor) {
      setValue('supervisor', loggedSupervisor);
    } else {
      setValue('supervisor', '');
    }
  }, [loggedSupervisor, setValue]);

  const onSubmit = (data) => {
    setPlanos(prev => [...prev, {
      id: prev.length + 1,
      estagiario: data.nome_estagiario,
      setor: data.setor,
      supervisor: data.supervisor,
      inicio: data.data_inicio,
      fim: data.data_fim,
      status: 'Pendente aprovação',
    }]);
    setSubmitted(true);
    reset();
    setTimeout(() => { setSubmitted(false); setTab('lista'); }, 2500);
  };

  const statusBadge = (s) => {
    const map = {
      'Em andamento': 'badge-blue',
      'Pendente aprovação': 'badge-yellow',
      'Concluído': 'badge-green',
      'Cancelado': 'badge-red',
    };
    return map[s] || 'badge-gray';
  };

  const planosFiltrados = loggedSupervisor
    ? planos.filter(p => p.supervisor === loggedSupervisor)
    : planos;

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div className="page-header">
        <h1 className="page-title">📋 Plano de Estágio</h1>
        <p className="page-subtitle">
          Elaboração e acompanhamento do plano de atividades conforme a <strong>Lei nº 11.788/2008</strong>.
        </p>
      </div>

      {/* SIMULADOR DE LOGIN / ACESSO */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#f0f9ff', border: '1px solid #bae6fd' }}>
        <label style={{ fontWeight: 600, color: '#0369a1' }}>👤 Simular acesso como:</label>
        <select
          className="form-control"
          style={{ maxWidth: '300px', borderColor: '#bae6fd' }}
          value={loggedSupervisor}
          onChange={(e) => setLoggedSupervisor(e.target.value)}
        >
          <option value="">(Administrador - Ver Todos)</option>
          <option value="Carlos Henrique Silva">Carlos Henrique Silva</option>
          <option value="Ana Paula Mendes">Ana Paula Mendes</option>
          <option value="Roberto Alves Costa">Roberto Alves Costa</option>
        </select>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'lista' ? 'active' : ''}`} onClick={() => setTab('lista')}>Planos Cadastrados</button>
        <button className={`tab ${tab === 'novo' ? 'active' : ''}`} onClick={() => setTab('novo')}>Novo Plano</button>
        <button className={`tab ${tab === 'modelo' ? 'active' : ''}`} onClick={() => setTab('modelo')}>Modelo / Referência</button>
      </div>

      {tab === 'lista' && (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Estagiário</th>
                  <th>Setor</th>
                  <th>Supervisor</th>
                  <th>Período</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {planosFiltrados.length > 0 ? (
                  planosFiltrados.map(p => (
                    <tr key={p.id}>
                      <td><strong>{p.estagiario}</strong></td>
                      <td>{p.setor}</td>
                      <td>{p.supervisor}</td>
                      <td style={{ fontSize: '0.82rem' }}>
                        {p.inicio.split('-').reverse().join('/')} → {p.fim.split('-').reverse().join('/')}
                      </td>
                      <td><span className={`badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                      <td>
                        <button className="btn btn-primary btn-sm">Ver</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      Nenhum plano de estágio encontrado para este supervisor.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'novo' && (
        <div className="card" style={{ maxWidth: 800 }}>
          {submitted && <div className="alert alert-success">✅ Plano de estágio registrado com sucesso!</div>}

          <div className="card-header">
            <h2>Novo Plano de Estágio</h2>
            <p>Preencha os dados do estagiário e defina as atividades a serem desenvolvidas</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <p className="section-label">Identificação</p>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Nome do Estagiário <span className="req">*</span></label>
                <input className={`form-control ${errors.nome_estagiario ? 'error-input' : ''}`}
                  placeholder="Nome completo"
                  {...register('nome_estagiario', { required: 'Campo obrigatório' })} />
                {errors.nome_estagiario && <p className="error-msg">⚠ {errors.nome_estagiario.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Supervisor Responsável <span className="req">*</span></label>
                <input className={`form-control ${errors.supervisor ? 'error-input' : ''}`}
                  placeholder="Nome do supervisor"
                  readOnly={!!loggedSupervisor}
                  style={{ background: loggedSupervisor ? '#f8fafc' : '#fff' }}
                  {...register('supervisor', { required: 'Campo obrigatório' })} />
                {errors.supervisor && <p className="error-msg">⚠ {errors.supervisor.message}</p>}
              </div>
            </div>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Setor / Secretaria <span className="req">*</span></label>
                <select className="form-control" {...register('setor', { required: true })}>
                  <option value="">Selecione</option>
                  {['Administração','Financeiro','Jurídico','Saúde','Educação','TI',
                    'Obras e Serviços','Comunicação','RH','Planejamento'].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Instituição de Ensino <span className="req">*</span></label>
                <input className="form-control" placeholder="Nome da faculdade/escola"
                  {...register('instituicao', { required: true })} />
              </div>
            </div>

            <div className="form-row col-3">
              <div className="form-group">
                <label className="form-label">Curso</label>
                <input className="form-control" placeholder="Ex: Direito" {...register('curso')} />
              </div>
              <div className="form-group">
                <label className="form-label">Data de Início <span className="req">*</span></label>
                <input type="date" className={`form-control ${errors.data_inicio ? 'error-input' : ''}`}
                  {...register('data_inicio', { required: 'Data obrigatória' })} />
                {errors.data_inicio && <p className="error-msg">⚠ {errors.data_inicio.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Data de Fim <span className="req">*</span></label>
                <input type="date" className={`form-control ${errors.data_fim ? 'error-input' : ''}`}
                  {...register('data_fim', { required: 'Data obrigatória' })} />
                {errors.data_fim && <p className="error-msg">⚠ {errors.data_fim.message}</p>}
              </div>
            </div>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Carga horária semanal</label>
                <select className="form-control" {...register('carga_horaria')}>
                  <option>20h semanais</option>
                  <option>30h semanais</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Valor da bolsa (R$)</label>
                <input className="form-control" placeholder="Ex: 800,00" {...register('bolsa')} />
              </div>
            </div>

            <p className="section-label">Objetivos do Estágio</p>

            <div className="form-group">
              <label className="form-label">Objetivo geral <span className="req">*</span></label>
              <textarea className="form-control" rows="3"
                placeholder="Descreva o objetivo geral do estágio..."
                {...register('objetivo_geral', { required: 'Descreva o objetivo geral' })} />
              {errors.objetivo_geral && <p className="error-msg">⚠ {errors.objetivo_geral.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Competências a desenvolver</label>
              <textarea className="form-control" rows="2"
                placeholder="Liste as competências e habilidades que serão desenvolvidas..."
                {...register('competencias')} />
            </div>

            <p className="section-label">Atividades Planejadas</p>

            {fields.map((field, index) => (
              <div key={field.id} style={{
                background: '#f8fafc', borderRadius: 8, padding: '1rem', marginBottom: '0.75rem',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Atividade {index + 1}</strong>
                  {fields.length > 1 && (
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(index)}>Remover</button>
                  )}
                </div>
                <div className="form-row col-2">
                  <div className="form-group">
                    <label className="form-label">Descrição da atividade</label>
                    <input className="form-control" placeholder="Descreva a atividade"
                      {...register(`atividades.${index}.descricao`)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Responsável</label>
                    <input className="form-control" placeholder="Quem acompanha" {...register(`atividades.${index}.responsavel`)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Prazo / Período</label>
                  <input className="form-control" placeholder="Ex: Março-Abril 2025" {...register(`atividades.${index}.prazo`)} />
                </div>
              </div>
            ))}

            <button type="button" className="btn btn-gray btn-sm"
              onClick={() => append({ descricao: '', responsavel: '', prazo: '' })}>
              + Adicionar Atividade
            </button>

            <p className="section-label">Avaliação</p>

            <div className="form-group">
              <label className="form-label">Critérios de avaliação do estagiário</label>
              <textarea className="form-control" rows="3"
                placeholder="Ex: Pontualidade, comprometimento, qualidade das entregas, iniciativa..."
                {...register('criterios_avaliacao')} />
            </div>

            <button type="submit" className="btn btn-success btn-block" style={{ marginTop: '1.5rem' }}>
              💾 Salvar Plano de Estágio
            </button>
          </form>
        </div>
      )}

      {tab === 'modelo' && (
        <div className="card" style={{ maxWidth: 800 }}>
          <div className="card-header">
            <h2>Modelo de Plano de Estágio</h2>
            <p>Referência conforme Lei nº 11.788/2008 — Lei do Estágio</p>
          </div>

          {[
            { title: '1. Identificação', items: ['Nome do estagiário', 'CPF e RG', 'Endereço completo', 'Contato (telefone e e-mail)', 'Instituição de ensino', 'Curso e período'] },
            { title: '2. Dados do Estágio', items: ['Secretaria/Setor de realização', 'Nome do supervisor', 'Período de vigência', 'Carga horária semanal (20h ou 30h)', 'Valor da bolsa e auxílio-transporte'] },
            { title: '3. Objetivos', items: ['Objetivo geral do estágio', 'Objetivos específicos', 'Competências a serem desenvolvidas'] },
            { title: '4. Atividades', items: ['Descrição detalhada das atividades', 'Cronograma de execução', 'Responsável por cada atividade'] },
            { title: '5. Acompanhamento', items: ['Frequência das reuniões de orientação', 'Instrumentos de acompanhamento', 'Frequência dos relatórios do estagiário'] },
            { title: '6. Avaliação', items: ['Critérios de avaliação', 'Periodicidade (semestral obrigatória)', 'Instrumento de avaliação', 'Condições para desligamento'] },
          ].map((block) => (
            <div key={block.title} style={{ marginBottom: '1.5rem' }}>
              <p className="section-label">{block.title}</p>
              <ul style={{ paddingLeft: '1.25rem', lineHeight: 2, color: 'var(--text)', fontSize: '0.9rem' }}>
                {block.items.map(i => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}

          <div className="alert alert-info">
            ℹ Conforme o Art. 7º da Lei 11.788/2008, o plano de atividades deve ser elaborado em acordo com o estagiário, a instituição de ensino e o concedente.
          </div>
        </div>
      )}
    </div>
  );
}
