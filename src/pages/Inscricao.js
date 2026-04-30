import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

// ── helpers ───────────────────────────────────────────────────────────────────

function maskCPF(v) {
  return v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function maskPhone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 10)
    return d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3').replace(/-$/, '');
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3').replace(/-$/, '');
}

function maskCEP(v) {
  return v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d{0,3})/, '$1-$2').replace(/-$/, '');
}

function validateCPF(cpf) {
  const c = cpf.replace(/\D/g, '');
  if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(c[i]) * (10 - i);
  let r = (sum * 10) % 11; if (r === 10 || r === 11) r = 0;
  if (r !== parseInt(c[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(c[i]) * (11 - i);
  r = (sum * 10) % 11; if (r === 10 || r === 11) r = 0;
  return r === parseInt(c[10]);
}

function calcAge(dob) {
  if (!dob) return 0;
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

const DRAFT_KEY = 'inscricao_estagio_draft';
const STEP_ICONS = ['👤', '🎓', '💰', '✅'];
const STEPS = ['Dados Pessoais', 'Dados Acadêmicos', 'Dados Socioeconômicos', 'Revisão'];

const STEP_FIELDS = [
  ['nome', 'nome_mae', 'cpf', 'nascimento', 'email', 'telefone', 'cep', 'endereco', 'numero', 'bairro', 'raca_cor'],
  ['entidade', 'tipo_ensino', 'curso', 'periodo', 'matricula', 'previsao_conclusao'],
  ['renda_familiar', 'membros_familia', 'tipo_moradia'],
];

// ── component ─────────────────────────────────────────────────────────────────

export default function Inscricao() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(() => {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {}; } catch { return {}; }
  });
  const [submitted, setSubmitted] = useState(false);
  const [protocol, setProtocol] = useState('');
  const [cepLoading, setCepLoading] = useState(false);
  const [cepError, setCepError] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const [pcd, setPcd] = useState(formData.pcd === 'sim');

  const {
    register, handleSubmit, formState: { errors },
    trigger, getValues, setValue, watch, reset,
  } = useForm({ mode: 'onChange', defaultValues: formData });

  const saveDraft = useCallback(() => {
    const values = getValues();
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...formData, ...values }));
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  }, [formData, getValues]);

  const handleCEP = useCallback(async (e) => {
    const raw = e.target.value.replace(/\D/g, '');
    setValue('cep', maskCEP(e.target.value));
    if (raw.length !== 8) return;
    setCepLoading(true);
    setCepError('');
    try {
      const { data } = await axios.get(`https://viacep.com.br/ws/${raw}/json/`);
      if (data.erro) { setCepError('CEP não encontrado.'); return; }
      setValue('endereco', data.logradouro);
      setValue('bairro', data.bairro);
      setValue('cidade', data.localidade);
      setValue('estado', data.uf);
    } catch {
      setCepError('Erro ao buscar CEP. Preencha manualmente.');
    } finally {
      setCepLoading(false);
    }
  }, [setValue]);

  const next = async () => {
    const ok = step < 3 ? await trigger(STEP_FIELDS[step]) : true;
    if (!ok) return;
    const current = getValues();
    const merged = { ...formData, ...current };
    setFormData(merged);
    localStorage.setItem(DRAFT_KEY, JSON.stringify(merged));
    setStep(s => s + 1);
  };

  const back = () => setStep(s => s - 1);

  const goToStep = (i) => { if (i < step) setStep(i); };

  // ── funções provisórias de demonstração (pula validação) ──
  const nextDemo = () => {
    const current = getValues();
    const merged = { ...formData, ...current };
    setFormData(merged);
    localStorage.setItem(DRAFT_KEY, JSON.stringify(merged));
    setStep(s => s + 1);
  };

  const submitDemo = () => {
    onSubmit(getValues());
  };

  const onSubmit = (values) => {
    const final = { ...formData, ...values };
    console.log('Inscrição enviada:', final);
    
    // Pega as duas primeiras letras do curso, removendo acentos e passando para maiúsculo
    const cleanCurso = (final.curso || 'XX').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const prefix = cleanCurso.substring(0, 2).toUpperCase();
    
    // Simula a contagem no banco de dados usando o localStorage
    const seqs = JSON.parse(localStorage.getItem('inscricao_seqs') || '{}');
    seqs[prefix] = (seqs[prefix] || 0) + 1;
    localStorage.setItem('inscricao_seqs', JSON.stringify(seqs));
    
    const p = prefix + String(seqs[prefix]).padStart(4, '0');
    setProtocol(p);
    setSubmitted(true);
    localStorage.removeItem(DRAFT_KEY);
  };

  // ── tela de sucesso ──
  if (submitted) {
    return (
      <div className="page" style={{ maxWidth: 620, margin: '3rem auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ fontSize: '5rem', marginBottom: '1rem', lineHeight: 1 }}>🎉</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '0.75rem' }}>
            Inscrição Realizada com Sucesso!
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
            Sua inscrição foi registrada. Um e-mail e um SMS de confirmação serão enviados em breve.
            Guarde o número do protocolo para acompanhamento.
          </p>
          <div style={{ background: '#f0fdf4', border: '2px dashed var(--secondary)', borderRadius: 12, padding: '1.5rem', marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Número do Protocolo</p>
            <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', letterSpacing: 2 }}>{protocol}</p>
          </div>
          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: '1.5rem' }}
            onClick={() => { setSubmitted(false); setStep(0); setFormData({}); reset({}); }}
          >
            Nova Inscrição
          </button>
        </div>
      </div>
    );
  }

  const allData = { ...formData, ...getValues() };
  const watchedAreas = watch('areas_interesse');
  const selectedAreas = Array.isArray(watchedAreas) ? watchedAreas : (watchedAreas ? [watchedAreas] : []);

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
          .check-group {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 0.75rem;
            margin-top: 0.5rem;
          }
          .check-item {
            background: #ffffff;
            border: 1px solid #cbd5e1 !important;
            padding: 0.85rem 1rem !important;
            border-radius: 8px !important;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            cursor: pointer;
            transition: all 0.2s ease;
            margin: 0 !important;
          }
          .check-item:hover {
            border-color: var(--primary, #3b82f6) !important;
            background: #f0f6ff !important;
          }
          .check-item input[type="radio"], .check-item input[type="checkbox"] {
            transform: scale(1.2);
            margin: 0;
            accent-color: var(--primary, #3b82f6);
          }
        `}
      </style>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h1 className="page-title">📝 Inscrição de Estagiário</h1>
            <p className="page-subtitle">Preencha todos os campos para participar do processo seletivo.</p>
          </div>
          <button type="button" className="btn btn-gray btn-sm" onClick={saveDraft} title="Salvar rascunho">
            {draftSaved ? '✅ Salvo!' : '💾 Salvar rascunho'}
          </button>
        </div>
      </div>

      {/* barra de passos */}
      <div className="steps-bar" style={{ marginBottom: '2rem' }}>
        {STEPS.map((s, i) => (
          <div
            key={i}
            className={`step-item ${i === step ? 'active' : i < step ? 'done' : ''}`}
            onClick={() => goToStep(i)}
            style={{ cursor: i < step ? 'pointer' : 'default' }}
            title={i < step ? `Voltar a: ${s}` : ''}
          >
            <div className="step-circle">
              {i < step ? '✓' : <span>{STEP_ICONS[i]}</span>}
            </div>
            <span className="step-label">{s}</span>
          </div>
        ))}
      </div>

      {/* barra de progresso */}
      <div style={{ height: 4, background: 'var(--border)', borderRadius: 4, marginBottom: '1.5rem' }}>
        <div style={{
          height: '100%',
          width: `${(step / (STEPS.length - 1)) * 100}%`,
          background: 'var(--primary)',
          borderRadius: 4,
          transition: 'width 0.4s ease',
        }} />
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          {/* ── ETAPA 0 – Dados Pessoais ── */}
          {step === 0 && (
            <>
              <div className="card-header" style={{ marginBottom: '1.5rem' }}>
                <h2>👤 Dados Pessoais</h2>
                <p>Informe seus dados de identificação e contato</p>
              </div>

              <div className="fieldset-card">
                <p className="section-label">📋 Identificação</p>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Nome completo <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.nome ? 'error-input' : ''}`}
                    placeholder="Como consta no documento oficial"
                    {...register('nome', {
                      required: 'Nome obrigatório',
                      minLength: { value: 5, message: 'Nome muito curto' },
                    })}
                  />
                  {errors.nome && <p className="error-msg">⚠️ {errors.nome.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Nome social</label>
                  <input
                    className="form-control"
                    placeholder="Se diferente do nome civil (opcional)"
                    {...register('nome_social')}
                  />
                  <p className="form-hint">Deixe em branco se não utilizar nome social.</p>
                </div>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Nome da mãe <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.nome_mae ? 'error-input' : ''}`}
                    placeholder="Nome completo da mãe"
                    {...register('nome_mae', { required: 'Nome da mãe obrigatório' })}
                  />
                  {errors.nome_mae && <p className="error-msg">⚠️ {errors.nome_mae.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Nacionalidade</label>
                  <input className="form-control" defaultValue="Brasileira" placeholder="Ex: Brasileira" {...register('nacionalidade')} />
                </div>
              </div>

              <div className="form-row col-3">
                <div className="form-group">
                  <label className="form-label">CPF <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.cpf ? 'error-input' : ''}`}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    {...register('cpf', {
                      required: 'CPF obrigatório',
                      validate: v => validateCPF(v) || 'CPF inválido',
                    onChange: e => setValue('cpf', maskCPF(e.target.value), { shouldValidate: true })
                    })}
                  />
                  {errors.cpf && <p className="error-msg">⚠️ {errors.cpf.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">RG / CNH</label>
                  <input className="form-control" placeholder="MG-12.345.678" {...register('rg')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Órgão emissor / UF</label>
                  <input className="form-control" placeholder="SSP/MG" {...register('rg_orgao')} />
                </div>
              </div>

              <div className="form-row col-3">
                <div className="form-group">
                  <label className="form-label">Data de Nascimento <span className="req">*</span></label>
                  <input
                    type="date"
                    className={`form-control ${errors.nascimento ? 'error-input' : ''}`}
                    {...register('nascimento', {
                      required: 'Data obrigatória',
                      validate: v => calcAge(v) >= 16 || 'Idade mínima: 16 anos (Lei 11.788/2008)',
                    })}
                  />
                  {errors.nascimento && <p className="error-msg">⚠️ {errors.nascimento.message}</p>}
                  {watch('nascimento') && calcAge(watch('nascimento')) >= 16 && (
                    <p className="form-hint">Idade: {calcAge(watch('nascimento'))} anos</p>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Gênero</label>
                  <select className="form-control" {...register('genero')}>
                    <option value="">Selecione</option>
                    <option>Masculino</option>
                    <option>Feminino</option>
                    <option>Não-binário</option>
                    <option>Prefiro não informar</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Estado civil</label>
                  <select className="form-control" {...register('estado_civil')}>
                    <option value="">Selecione</option>
                    <option>Solteiro(a)</option>
                    <option>Casado(a)</option>
                    <option>União estável</option>
                    <option>Divorciado(a)</option>
                    <option>Viúvo(a)</option>
                  </select>
                </div>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Raça / Cor (autodeclaração) <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.raca_cor ? 'error-input' : ''}`}
                    {...register('raca_cor', { required: 'Campo obrigatório' })}
                  >
                    <option value="">Selecione</option>
                    <option>Branca</option>
                    <option>Preta</option>
                    <option>Parda</option>
                    <option>Amarela</option>
                    <option>Indígena</option>
                    <option>Prefiro não declarar</option>
                  </select>
                  {errors.raca_cor && <p className="error-msg">⚠️ {errors.raca_cor.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Naturalidade (município/UF)</label>
                  <input className="form-control" placeholder="Ex: Betim/MG" {...register('naturalidade')} />
                </div>
              </div>
              </div>

              <div className="fieldset-card">
                <p className="section-label">📞 Contato</p>

              <div className="form-row col-3">
                <div className="form-group">
                  <label className="form-label">E-mail <span className="req">*</span></label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'error-input' : ''}`}
                    placeholder="seu@email.com"
                    {...register('email', {
                      required: 'E-mail obrigatório',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'E-mail inválido' },
                    })}
                  />
                  {errors.email && <p className="error-msg">⚠️ {errors.email.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Celular / WhatsApp <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.telefone ? 'error-input' : ''}`}
                    placeholder="(31) 99999-0000"
                    maxLength={15}
                {...register('telefone', { 
                  required: 'Telefone obrigatório',
                  onChange: e => setValue('telefone', maskPhone(e.target.value), { shouldValidate: true })
                })}
                  />
                  {errors.telefone && <p className="error-msg">⚠️ {errors.telefone.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Telefone para Recados</label>
                  <input
                    className="form-control"
                    placeholder="(31) 3333-0000"
                    maxLength={15}
                    {...register('telefone_recado', { 
                      onChange: e => setValue('telefone_recado', maskPhone(e.target.value))
                    })}
                  />
                </div>
              </div>
              </div>

              <div className="fieldset-card">
                <p className="section-label">📍 Endereço</p>

              <div className="form-row col-3">
                <div className="form-group">
                  <label className="form-label">CEP <span className="req">*</span></label>
                  <div style={{ position: 'relative' }}>
                    <input
                      className={`form-control ${errors.cep ? 'error-input' : ''}`}
                      placeholder="00000-000"
                      maxLength={9}
                  {...register('cep', { 
                    required: 'CEP obrigatório',
                    onChange: handleCEP 
                  })}
                    />
                    {cepLoading && (
                      <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        🔍
                      </span>
                    )}
                  </div>
                  {cepError && <p className="error-msg">⚠️ {cepError}</p>}
                  {errors.cep && <p className="error-msg">⚠️ {errors.cep.message}</p>}
                  <p className="form-hint">O endereço será preenchido automaticamente.</p>
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Logradouro <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.endereco ? 'error-input' : ''}`}
                    placeholder="Rua, Avenida, Travessa..."
                    {...register('endereco', { required: 'Endereço obrigatório' })}
                  />
                  {errors.endereco && <p className="error-msg">⚠️ {errors.endereco.message}</p>}
                </div>
              </div>

              <div className="form-row col-3" style={{ gridTemplateColumns: '100px 1fr 1fr' }}>
                <div className="form-group">
                  <label className="form-label">Nº <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.numero ? 'error-input' : ''}`}
                    placeholder="123 / S/N"
                    {...register('numero', { required: 'Obrigatório' })}
                  />
                  {errors.numero && <p className="error-msg">⚠️ {errors.numero.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Complemento</label>
                  <input className="form-control" placeholder="Apto 101, Bloco B..." {...register('complemento')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Bairro <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.bairro ? 'error-input' : ''}`}
                    placeholder="Bairro"
                    {...register('bairro', { required: 'Bairro obrigatório' })}
                  />
                  {errors.bairro && <p className="error-msg">⚠️ {errors.bairro.message}</p>}
                </div>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Cidade</label>
                  <input className="form-control" {...register('cidade')} readOnly style={{ background: '#f8fafc' }} />
                </div>
                <div className="form-group">
                  <label className="form-label">Estado</label>
                  <input className="form-control" {...register('estado')} readOnly style={{ background: '#f8fafc' }} />
                </div>
              </div>
              </div>
            </>
          )}

          {/* ── ETAPA 1 – Dados Acadêmicos ── */}
          {step === 1 && (
            <>
              <div className="card-header" style={{ marginBottom: '1.5rem' }}>
                <h2>🎓 Dados Acadêmicos</h2>
                <p>Informe os dados da sua instituição de ensino e curso</p>
              </div>

              <div className="fieldset-card">
                <p className="section-label">🏫 Instituição de Ensino</p>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Nome da Instituição <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.entidade ? 'error-input' : ''}`}
                    placeholder="Ex: UFMG, SENAC, CEFET-MG"
                    {...register('entidade', { required: 'Instituição obrigatória' })}
                  />
                  {errors.entidade && <p className="error-msg">⚠️ {errors.entidade.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Tipo / Nível de Ensino <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.tipo_ensino ? 'error-input' : ''}`}
                    {...register('tipo_ensino', { required: 'Selecione o tipo' })}
                  >
                    <option value="">Selecione</option>
                    <option>Ensino Superior – Graduação</option>
                    <option>Ensino Superior – Pós-graduação</option>
                    <option>Ensino Técnico</option>
                    <option>Ensino Médio Regular</option>
                  </select>
                  {errors.tipo_ensino && <p className="error-msg">⚠️ {errors.tipo_ensino.message}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Curso <span className="req">*</span></label>
                <select
                  className={`form-control ${errors.curso ? 'error-input' : ''}`}
                  {...register('curso', { required: 'Curso obrigatório' })}
                >
                  <option value="">Selecione</option>
                  {['Administração', 'Ciências Contábeis', 'Direito', 'Economia',
                    'Engenharia', 'Tecnologia da Informação', 'Saúde', 'Educação',
                    'Comunicação / Jornalismo', 'Serviço Social', 'Outro'].map(a => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
                {errors.curso && <p className="error-msg">⚠️ {errors.curso.message}</p>}
              </div>

              <div className="form-row col-3">
                <div className="form-group">
                  <label className="form-label">Período / Semestre <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.periodo ? 'error-input' : ''}`}
                    {...register('periodo', { required: 'Obrigatório' })}
                  >
                    <option value="">Selecione</option>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n}>{n}º</option>)}
                  </select>
                  {errors.periodo && <p className="error-msg">⚠️ {errors.periodo.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Nº de Matrícula <span className="req">*</span></label>
                  <input
                    className={`form-control ${errors.matricula ? 'error-input' : ''}`}
                    placeholder="Número de matrícula"
                    {...register('matricula', { required: 'Obrigatório' })}
                  />
                  {errors.matricula && <p className="error-msg">⚠️ {errors.matricula.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Previsão de Conclusão <span className="req">*</span></label>
                  <input
                    type="month"
                    className={`form-control ${errors.previsao_conclusao ? 'error-input' : ''}`}
                    {...register('previsao_conclusao', { required: 'Obrigatório' })}
                  />
                  {errors.previsao_conclusao && <p className="error-msg">⚠️ {errors.previsao_conclusao.message}</p>}
                </div>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Turno</label>
                  <select className="form-control" {...register('turno')}>
                    <option value="">Selecione</option>
                    <option>Matutino</option>
                    <option>Vespertino</option>
                    <option>Noturno</option>
                    <option>Integral</option>
                    <option>EAD</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">CR / IRA (Coeficiente de Rendimento)</label>
                  <input
                    className="form-control"
                    placeholder="Ex: 7,8 – ou deixe em branco"
                    {...register('cr', {
                      pattern: { value: /^(\d{1,2}[.,]?\d{0,2})$/, message: 'Formato inválido (ex: 8.5)' },
                    })}
                  />
                  {errors.cr && <p className="error-msg">⚠️ {errors.cr.message}</p>}
                </div>
              </div>
              </div>

              <div className="fieldset-card">
                <p className="section-label">⭐ Preferências de Estágio</p>

              <div className="form-group">
                <label className="form-label">Áreas de interesse <span className="req">*</span></label>
                <div className="check-group">
                  {['Administrativa', 'Financeira / Contábil', 'Jurídica', 'Saúde', 'Educação',
                    'Tecnologia da Informação', 'Obras / Engenharia', 'Comunicação', 'Recursos Humanos', 'Planejamento'].map(a => (
                    <label key={a} className="check-item">
                      <input 
                        type="checkbox" 
                        value={a} 
                        disabled={selectedAreas.length >= 3 && !selectedAreas.includes(a)}
                        {...register('areas_interesse', { required: 'Selecione pelo menos uma área' })} 
                      />
                      {a}
                    </label>
                  ))}
                </div>
                {errors.areas_interesse && <p className="error-msg" style={{ marginTop: '0.5rem' }}>⚠️ {errors.areas_interesse.message}</p>}
                <p className="form-hint" style={{ marginTop: '0.4rem' }}>Selecione no máximo 3 opções.</p>
              </div>

              <div className="form-group">
                <label className="form-label">Disponibilidade de horário <span className="req">*</span></label>
                <div className="check-group">
                  {['Manhã (6h–12h)', 'Tarde (12h–18h)'].map(h => (
                    <label key={h} className="check-item">
                      <input type="radio" value={h} {...register('disponibilidade', { required: 'Selecione uma disponibilidade' })} />
                      {h}
                    </label>
                  ))}
                </div>
                {errors.disponibilidade && <p className="error-msg" style={{ marginTop: '0.5rem' }}>⚠️ {errors.disponibilidade.message}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Habilidades e conhecimentos relevantes</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Ex: Pacote Office, sistemas de gestão, idiomas, cursos extracurriculares..."
                  {...register('habilidades')}
                />
              </div>
              </div>
            </>
          )}

          {/* ── ETAPA 2 – Dados Socioeconômicos ── */}
          {step === 2 && (
            <>
              <div className="card-header" style={{ marginBottom: '1.5rem' }}>
                <h2>💰 Dados Socioeconômicos</h2>
                <p>Utilizados para critérios de prioridade no processo seletivo (LGPD – dados sensíveis tratados com sigilo)</p>
              </div>

              <div className="alert alert-info">
                🔒 Estas informações são confidenciais e utilizadas exclusivamente para análise socioeconômica e definição de prioridades conforme a política do programa.
              </div>

              <div className="fieldset-card">
                <p className="section-label">👨‍👩‍👧‍👦 Situação Familiar</p>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Renda familiar bruta mensal <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.renda_familiar ? 'error-input' : ''}`}
                    {...register('renda_familiar', { required: 'Campo obrigatório' })}
                  >
                    <option value="">Selecione</option>
                    <option>Até R$ 700 (½ salário mínimo)</option>
                    <option>De R$ 700 a R$ 1.412 (1 salário mínimo)</option>
                    <option>De R$ 1.412 a R$ 2.824 (1 a 2 SM)</option>
                    <option>De R$ 2.824 a R$ 4.236 (2 a 3 SM)</option>
                    <option>De R$ 4.236 a R$ 7.060 (3 a 5 SM)</option>
                    <option>Acima de R$ 7.060 (acima de 5 SM)</option>
                  </select>
                  {errors.renda_familiar && <p className="error-msg">⚠️ {errors.renda_familiar.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Número de pessoas que vivem da renda <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.membros_familia ? 'error-input' : ''}`}
                    {...register('membros_familia', { required: 'Campo obrigatório' })}
                  >
                    <option value="">Selecione</option>
                    {[1,2,3,4,5,'6 ou mais'].map(n => <option key={n}>{n}</option>)}
                  </select>
                  {errors.membros_familia && <p className="error-msg">⚠️ {errors.membros_familia.message}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Membros do grupo familiar</label>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-light, #f5f5f5)' }}>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'left', width: '2rem' }}>#</th>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'left' }}>Nome</th>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'left', width: '200px' }}>Grau de Parentesco</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <tr key={i}>
                        <td style={{ padding: '0.4rem', border: '1px solid #ddd', textAlign: 'center', color: 'var(--text-muted)' }}>{i}</td>
                        <td style={{ padding: '0.4rem', border: '1px solid #ddd' }}>
                          <input
                            className="form-control"
                            style={{ marginBottom: 0 }}
                            placeholder="Nome completo"
                            {...register(`membro_nome_${i}`)}
                          />
                        </td>
                        <td style={{ padding: '0.4rem', border: '1px solid #ddd' }}>
                          <select className="form-control" style={{ marginBottom: 0 }} {...register(`membro_parentesco_${i}`)}>
                            <option value="">Selecione</option>
                            <option>Pai / Mãe</option>
                            <option>Cônjuge / Companheiro(a)</option>
                            <option>Filho(a)</option>
                            <option>Irmão / Irmã</option>
                            <option>Avô / Avó</option>
                            <option>Tio / Tia</option>
                            <option>Outro</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Situação de emprego na família</label>
                  <select className="form-control" {...register('emprego_familia')}>
                    <option value="">Selecione</option>
                    <option>Todos os membros empregados formalmente</option>
                    <option>Algum membro desempregado</option>
                    <option>Principal responsável desempregado</option>
                    <option>Renda de aposentadoria / pensão</option>
                    <option>Trabalho autônomo / informal</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Tipo de moradia <span className="req">*</span></label>
                  <select
                    className={`form-control ${errors.tipo_moradia ? 'error-input' : ''}`}
                    {...register('tipo_moradia', { required: 'Campo obrigatório' })}
                  >
                    <option value="">Selecione</option>
                    <option>Própria – quitada</option>
                    <option>Própria – financiada</option>
                    <option>Alugada</option>
                    <option>Cedida por familiar</option>
                    <option>Cedida por terceiros / invasão</option>
                    <option>Outro</option>
                  </select>
                  {errors.tipo_moradia && <p className="error-msg">⚠️ {errors.tipo_moradia.message}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Programas sociais / benefícios recebidos pela família</label>
                <div className="check-group">
                  {['Bolsa Família / CadÚnico', 'BPC / LOAS', 'Minha Casa Minha Vida', 'Passe Livre Estudantil', 'Isenção de tarifas', 'Nenhum'].map(b => (
                    <label key={b} className="check-item">
                      <input type="checkbox" value={b} {...register('beneficios')} />
                      {b}
                    </label>
                  ))}
                </div>
              </div>
              </div>

              <div className="fieldset-card">
                <p className="section-label">🧑 Situação do Candidato</p>

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Portador de deficiência (PCD)?</label>
                  <select
                    className="form-control"
                {...register('pcd', {
                  onChange: e => { setValue('pcd', e.target.value); setPcd(e.target.value === 'sim'); }
                })}
                  >
                    <option value="nao">Não</option>
                    <option value="sim">Sim</option>
                  </select>
                </div>
                {pcd && (
                  <div className="form-group">
                    <label className="form-label">Tipo de deficiência <span className="req">*</span></label>
                    <select
                      className={`form-control ${errors.pcd_tipo ? 'error-input' : ''}`}
                      {...register('pcd_tipo', { required: 'Informe o tipo de deficiência' })}
                    >
                      <option value="">Selecione</option>
                      <option>Física</option>
                      <option>Auditiva</option>
                      <option>Visual</option>
                      <option>Intelectual / Mental</option>
                      <option>Transtorno do Espectro Autista (TEA)</option>
                      <option>Múltipla</option>
                      <option>Outra</option>
                    </select>
                    {errors.pcd_tipo && <p className="error-msg">⚠️ {errors.pcd_tipo.message}</p>}
                  </div>
                )}
              </div>

              {pcd && (
                <div className="form-group">
                  <label className="form-label">Necessita de adaptação no local de trabalho?</label>
                  <div className="check-group">
                    {['Rampas / acessibilidade', 'Equipamento especial', 'Intérprete de Libras', 'Flexibilidade de horário', 'Outros'].map(a => (
                      <label key={a} className="check-item">
                        <input type="checkbox" value={a} {...register('pcd_adaptacao')} />
                        {a}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="form-row col-2">
                <div className="form-group">
                  <label className="form-label">Possui outro vínculo empregatício ou estágio?</label>
                  <select className="form-control" {...register('outro_emprego')}>
                    <option value="nao">Não</option>
                    <option value="sim">Sim (será necessário rescisão prévia)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Já realizou estágio anteriormente?</label>
                  <select className="form-control" {...register('estagio_anterior')}>
                    <option value="nao">Não</option>
                    <option value="sim">Sim</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Observações adicionais</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Informe qualquer situação especial que julgue relevante para a análise..."
                  {...register('observacoes')}
                />
              </div>
              </div>
            </>
          )}

          {/* ── ETAPA 3 – Revisão ── */}
          {step === 3 && (
            <>
              <div className="card-header">
                <h2>✅ Revisão da Inscrição</h2>
                <p>Verifique todas as informações antes de enviar. Clique no bloco para editar.</p>
              </div>

              <div className="alert alert-info">
                ℹ️ Revise os dados abaixo. Se precisar corrigir alguma seção, clique em “Editar” ou use o botão “Voltar”.
              </div>

              {[
                {
                  title: '👤 Dados Pessoais', step: 0,
                  fields: [
                    ['Nome', allData.nome],
                    ['Nome social', allData.nome_social],
                    ['Nome da mãe', allData.nome_mae],
                    ['Nacionalidade', allData.nacionalidade],
                    ['CPF', allData.cpf],
                    ['RG', allData.rg],
                    ['Data de Nascimento', allData.nascimento],
                    ['Gênero', allData.genero],
                    ['Estado civil', allData.estado_civil],
                    ['Raça / Cor', allData.raca_cor],
                    ['E-mail', allData.email],
                    ['Celular', allData.telefone],
                    ['Tel. Recado', allData.telefone_recado],
                    ['Endereço', [allData.endereco, allData.numero, allData.complemento, allData.bairro, allData.cidade, allData.estado].filter(Boolean).join(', ')],
                  ],
                },
                {
                  title: '🎓 Dados Acadêmicos', step: 1,
                  fields: [
                    ['Instituição', allData.entidade],
                    ['Tipo de ensino', allData.tipo_ensino],
                    ['Curso', allData.curso],
                    ['Período', allData.periodo],
                    ['Matrícula', allData.matricula],
                    ['Previsão conclusão', allData.previsao_conclusao],
                    ['Turno', allData.turno],
                  ],
                },
                {
                  title: '💰 Dados Socioeconômicos', step: 2,
                  fields: [
                    ['Renda familiar', allData.renda_familiar],
                    ['Pessoas na família', allData.membros_familia],
                    ['Responsável Familiar', allData.nome_familiar],
                    ['Grau de Parentesco', allData.parentesco_familiar],
                    ...([1,2,3,4,5,6].flatMap(i => allData[`membro_nome_${i}`] ? [[`Membro ${i}`, `${allData[`membro_nome_${i}`]}${allData[`membro_parentesco_${i}`] ? ` (${allData[`membro_parentesco_${i}`]})` : ''}`]] : [])),
                    ['Tipo de moradia', allData.tipo_moradia],
                    ['PCD', allData.pcd === 'sim' ? `Sim${allData.pcd_tipo ? ` – ${allData.pcd_tipo}` : ''}` : 'Não'],
                  ],
                },
              ].map((block) => (
                <div
                  key={block.title}
                  style={{ marginBottom: '1.25rem', background: '#f8fafc', borderRadius: 10, border: '1px solid var(--border)', overflow: 'hidden' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 1.25rem', background: '#f0f6ff', borderBottom: '1px solid var(--border)' }}>
                    <strong style={{ color: 'var(--primary)', fontSize: '0.95rem' }}>{block.title}</strong>
                    <button type="button" className="btn btn-gray btn-sm" onClick={() => setStep(block.step)}>
                      ✏️ Editar
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem', padding: '1rem 1.25rem' }}>
                    {block.fields.filter(([, v]) => v).map(([k, v]) => (
                      <div key={k}>
                        <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 2 }}>{k}</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)' }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ background: '#fefce8', border: '1.5px solid #fde047', borderRadius: 10, padding: '1.25rem', marginBottom: '1rem' }}>
                <p style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem' }}>📄 Declaração e Aceite</p>
                <label className="check-item" style={{ fontWeight: 500, gap: '0.6rem', alignItems: 'flex-start', lineHeight: 1.6 }}>
                  <input
                    type="checkbox"
                    style={{ marginTop: '3px', flexShrink: 0 }}
                    {...register('aceite', { required: 'Você deve aceitar os termos para prosseguir' })}
                  />
                  <span>
                    Declaro, sob as penas da lei, que todas as informações prestadas neste formulário são verdadeiras e corretas.
                    Autorizo o uso dos dados fornecidos para fins do Programa de Estágios da Prefeitura de Betim,
                    em conformidade com a <strong>Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018)</strong>.
                  </span>
                </label>
                {errors.aceite && <p className="error-msg" style={{ marginTop: '0.5rem' }}>⚠️ {errors.aceite.message}</p>}
              </div>
            </>
          )}

          {/* ── Navegação ── */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            <div>
              {step > 0 && (
                <button type="button" className="btn btn-gray" onClick={back}>
                  ← Voltar
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Etapa {step + 1} de {STEPS.length}
              </span>
              {step < STEPS.length - 1 && (
                <>
                  {/* BOTAO PROVISORIO DE DEMONSTRACAO */}
                  <button type="button" onClick={nextDemo} style={{ padding: '0.55rem 1rem', background: '#fef3c7', border: '1px dashed #eab308', color: '#a16207', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                    Avançar sem validar (Demo) ⏭️
                  </button>

                  <button type="button" className="btn btn-primary" onClick={next}>
                    Próximo →
                  </button>
                </>
              )}
              {step === STEPS.length - 1 && (
                <>
                  {/* BOTAO PROVISORIO DE DEMONSTRACAO */}
                  <button type="button" onClick={submitDemo} style={{ padding: '0.55rem 1rem', background: '#fef3c7', border: '1px dashed #eab308', color: '#a16207', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                    Enviar sem validar (Demo) ✅
                  </button>
                  
                  <button type="submit" className="btn btn-success" style={{ padding: '0.75rem 2rem' }}>
                    ✅ Enviar Inscrição
                  </button>
                </>
              )}
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
