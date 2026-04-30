import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const initialEntidades = [
  { id: 1, razao_social: 'UFMG — Universidade Federal de Minas Gerais', tipo: 'Ensino Superior', cnpj: '17.217.985/0001-04', cidade: 'Belo Horizonte', convenio_inicio: '2024-01-15', convenio_fim: '2026-01-15', status: 'Ativo', vagas: 45 },
  { id: 2, razao_social: 'SENAC Betim', tipo: 'Ensino Técnico', cnpj: '03.709.991/0001-45', cidade: 'Betim', convenio_inicio: '2023-06-01', convenio_fim: '2025-06-01', status: 'Ativo', vagas: 20 },
  { id: 3, razao_social: 'UNITRI Centro Universitário', tipo: 'Ensino Superior', cnpj: '00.615.583/0001-27', cidade: 'Betim', convenio_inicio: '2024-03-10', convenio_fim: '2026-03-10', status: 'Ativo', vagas: 30 },
];

export default function Entidades() {
  const [tab, setTab] = useState('lista');
  const [entidades, setEntidades] = useState(initialEntidades);
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    setEntidades(prev => [...prev, {
      id: prev.length + 1,
      razao_social: data.razao_social,
      tipo: data.tipo_ensino,
      cnpj: data.cnpj,
      cidade: data.cidade,
      convenio_inicio: data.convenio_inicio,
      convenio_fim: data.convenio_fim,
      status: 'Pendente',
      vagas: 0,
    }]);
    setSubmitted(true);
    reset();
    setTimeout(() => { setSubmitted(false); setTab('lista'); }, 2500);
  };

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div className="page-header">
        <h1 className="page-title">🏫 Entidades de Ensino</h1>
        <p className="page-subtitle">
          Instituições de ensino conveniadas para encaminhamento de alunos ao Programa de Estágios da Prefeitura de Betim.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏫</div>
          <div className="stat-value">{entidades.length}</div>
          <div className="stat-label">Entidades Cadastradas</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{entidades.filter(e => e.status === 'Ativo').length}</div>
          <div className="stat-label">Convênios Ativos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-value">{entidades.reduce((a, e) => a + e.vagas, 0)}</div>
          <div className="stat-label">Vagas Ofertadas</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'lista' ? 'active' : ''}`} onClick={() => setTab('lista')}>Entidades Conveniadas</button>
        <button className={`tab ${tab === 'cadastro' ? 'active' : ''}`} onClick={() => setTab('cadastro')}>Cadastrar Entidade</button>
      </div>

      {tab === 'lista' && (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Razão Social</th>
                  <th>Tipo</th>
                  <th>CNPJ</th>
                  <th>Cidade</th>
                  <th>Início do Convênio</th>
                  <th>Fim do Convênio</th>
                  <th>Vagas</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {entidades.map(e => (
                  <tr key={e.id}>
                    <td><strong>{e.razao_social}</strong></td>
                    <td>
                      <span className={`badge ${e.tipo === 'Ensino Superior' ? 'badge-blue' : e.tipo === 'Ensino Técnico' ? 'badge-green' : 'badge-yellow'}`}>
                        {e.tipo}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.82rem' }}>{e.cnpj}</td>
                    <td>{e.cidade}</td>
                    <td style={{ fontSize: '0.82rem' }}>{e.convenio_inicio}</td>
                    <td style={{ fontSize: '0.82rem' }}>{e.convenio_fim}</td>
                    <td><strong>{e.vagas}</strong></td>
                    <td>
                      <span className={`badge ${e.status === 'Ativo' ? 'badge-green' : e.status === 'Pendente' ? 'badge-yellow' : 'badge-red'}`}>
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'cadastro' && (
        <div className="card" style={{ maxWidth: 760 }}>
          {submitted && <div className="alert alert-success">✅ Entidade cadastrada! Aguardando análise para assinatura do convênio.</div>}

          <div className="card-header">
            <h2>Cadastro de Entidade de Ensino</h2>
            <p>Após o cadastro, a entidade passará por análise para formalização do convênio.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <p className="section-label">Dados Institucionais</p>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Razão Social <span className="req">*</span></label>
                <input className={`form-control ${errors.razao_social ? 'error-input' : ''}`}
                  placeholder="Nome oficial da instituição"
                  {...register('razao_social', { required: 'Campo obrigatório' })} />
                {errors.razao_social && <p className="error-msg">⚠ {errors.razao_social.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Nome fantasia</label>
                <input className="form-control" placeholder="Como é conhecida" {...register('nome_fantasia')} />
              </div>
            </div>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">CNPJ <span className="req">*</span></label>
                <input className={`form-control ${errors.cnpj ? 'error-input' : ''}`}
                  placeholder="00.000.000/0000-00"
                  {...register('cnpj', {
                    required: 'CNPJ obrigatório',
                    pattern: { value: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, message: 'Formato: 00.000.000/0000-00' }
                  })} />
                {errors.cnpj && <p className="error-msg">⚠ {errors.cnpj.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Tipo de Ensino <span className="req">*</span></label>
                <select className="form-control" {...register('tipo_ensino', { required: true })}>
                  <option value="">Selecione</option>
                  <option>Ensino Superior</option>
                  <option>Ensino Técnico</option>
                  <option>Ensino Médio</option>
                  <option>Ensino Superior e Técnico</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Cursos oferecidos (relevantes para estágio)</label>
              <textarea className="form-control" rows="2"
                placeholder="Ex: Administração, Direito, Ciências Contábeis, TI..."
                {...register('cursos')} />
            </div>

            <p className="section-label">Endereço</p>

            <div className="form-row col-3">
              <div className="form-group">
                <label className="form-label">CEP <span className="req">*</span></label>
                <input className={`form-control ${errors.cep ? 'error-input' : ''}`}
                  placeholder="00000-000"
                  {...register('cep', { required: 'CEP obrigatório' })} />
                {errors.cep && <p className="error-msg">⚠ {errors.cep.message}</p>}
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Logradouro <span className="req">*</span></label>
                <input className="form-control" placeholder="Rua, Avenida..."
                  {...register('logradouro', { required: true })} />
              </div>
            </div>

            <div className="form-row col-3">
              <div className="form-group">
                <label className="form-label">Número</label>
                <input className="form-control" placeholder="S/N" {...register('numero')} />
              </div>
              <div className="form-group">
                <label className="form-label">Cidade <span className="req">*</span></label>
                <input className={`form-control ${errors.cidade ? 'error-input' : ''}`}
                  placeholder="Betim"
                  {...register('cidade', { required: 'Cidade obrigatória' })} />
                {errors.cidade && <p className="error-msg">⚠ {errors.cidade.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Estado</label>
                <input className="form-control" defaultValue="MG" {...register('estado')} />
              </div>
            </div>

            <p className="section-label">Responsável pelo Convênio</p>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Nome do responsável <span className="req">*</span></label>
                <input className={`form-control ${errors.responsavel_nome ? 'error-input' : ''}`}
                  placeholder="Nome completo"
                  {...register('responsavel_nome', { required: 'Nome obrigatório' })} />
                {errors.responsavel_nome && <p className="error-msg">⚠ {errors.responsavel_nome.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Cargo / Função</label>
                <input className="form-control" placeholder="Diretor, Coordenador..." {...register('responsavel_cargo')} />
              </div>
            </div>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">E-mail institucional <span className="req">*</span></label>
                <input type="email" className={`form-control ${errors.responsavel_email ? 'error-input' : ''}`}
                  placeholder="coordenacao@instituicao.edu.br"
                  {...register('responsavel_email', { required: 'E-mail obrigatório' })} />
                {errors.responsavel_email && <p className="error-msg">⚠ {errors.responsavel_email.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Telefone <span className="req">*</span></label>
                <input className={`form-control ${errors.responsavel_tel ? 'error-input' : ''}`}
                  placeholder="(31) 99999-0000"
                  {...register('responsavel_tel', { required: 'Telefone obrigatório' })} />
                {errors.responsavel_tel && <p className="error-msg">⚠ {errors.responsavel_tel.message}</p>}
              </div>
            </div>

            <p className="section-label">Vigência do Convênio</p>

            <div className="form-row col-2">
              <div className="form-group">
                <label className="form-label">Início do Convênio <span className="req">*</span></label>
                <input type="date" className={`form-control ${errors.convenio_inicio ? 'error-input' : ''}`}
                  {...register('convenio_inicio', { required: 'Data de início obrigatória' })} />
                {errors.convenio_inicio && <p className="error-msg">⚠ {errors.convenio_inicio.message}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Fim do Convênio <span className="req">*</span></label>
                <input type="date" className={`form-control ${errors.convenio_fim ? 'error-input' : ''}`}
                  {...register('convenio_fim', {
                    required: 'Data de fim obrigatória',
                    validate: (val) => {
                      const inicio = document.querySelector('[name="convenio_inicio"]')?.value;
                      return !inicio || val > inicio || 'A data de fim deve ser posterior ao início';
                    }
                  })} />
                {errors.convenio_fim && <p className="error-msg">⚠ {errors.convenio_fim.message}</p>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Observações sobre a parceria</label>
              <textarea className="form-control" rows="3"
                placeholder="Informações sobre número de alunos aptos, modalidades de estágio desejadas..."
                {...register('observacoes')} />
            </div>

            <div className="alert alert-info">
              ℹ Após o cadastro, nossa equipe entrará em contato para formalização do Termo de Compromisso de Estágio (TCE).
            </div>

            <button type="submit" className="btn btn-success btn-block" style={{ marginTop: '1rem' }}>
              ✅ Cadastrar Entidade
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
