import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80',
    title: 'Oportunidades de Estágio',
    desc: 'Desenvolvendo talentos para o serviço público municipal',
  },
  {
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80',
    title: 'Estagiários em Ação',
    desc: 'Jovens contribuindo com a administração de Betim',
  },
  {
    img: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1200&q=80',
    title: 'Formação Profissional',
    desc: 'Unindo teoria e prática na gestão pública',
  },
  {
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80',
    title: 'Parceria com Instituições',
    desc: 'Ensino superior e técnico em parceria com a prefeitura',
  },
];

const features = [
  {
    icon: '📝',
    title: 'Inscrição de Estagiários',
    desc: 'Cadastre-se informando dados pessoais, acadêmicos e socioeconômicos para concorrer às vagas disponíveis.',
    to: '/inscricao',
    color: '#dbeafe',
  },
  {
    icon: '👨‍🏫',
    title: 'Cadastro de Supervisores',
    desc: 'Servidores podem se cadastrar como supervisores e acompanhar até 10 estagiários em sua área de atuação.',
    to: '/supervisores',
    color: '#dcfce7',
  },
  {
    icon: '📋',
    title: 'Plano de Estágio',
    desc: 'Elabore e acompanhe o plano de atividades do estagiário conforme a legislação vigente (Lei 11.788/2008).',
    to: '/plano-estagio',
    color: '#fef9c3',
  },
  {
    icon: '🏫',
    title: 'Entidades de Ensino',
    desc: 'Instituições de ensino podem se cadastrar para firmar convênios e encaminhar alunos para estágio.',
    to: '/entidades',
    color: '#f3e8ff',
  },
  {
    icon: '💼',
    title: 'Vagas Disponíveis',
    desc: 'Visualize e candidate-se às vagas ofertadas pelas instituições conveniadas com a prefeitura.',
    to: '/vagas',
    color: '#fce7f3',
  },
  {
    icon: '👨‍🎓',
    title: 'Candidatos a Estágio',
    desc: 'Visualize a lista de candidatos inscritos e marque os selecionados para a fase de entrevistas.',
    to: '/candidatos',
    color: '#ffedd5',
  },
  {
    icon: '📅',
    title: 'Agenda de Entrevistas',
    desc: 'Verifique o calendário completo com datas e horários de todos os candidatos agendados.',
    to: '/agenda',
    color: '#e0e7ff',
  },
  {
    icon: '�',
    title: 'Painel de Controle',
    desc: 'Acompanhe todo o programa de estágio com indicadores e relatórios de desempenho em tempo real.',
    to: '/painel',
    color: '#e0f2fe',
  },
];

const stats = [
  { value: '420+', label: 'Estagiários Ativos', icon: '🎓' },
  { value: '58', label: 'Setores Conveniados', icon: '🏢' },
  { value: '32', label: 'Entidades de Ensino', icon: '🏫' },
  { value: '96%', label: 'Taxa de Aprovação', icon: '✅' },
];

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatData, setChatData] = useState({ nome: '', mensagem: '' });
  const [chatEnviado, setChatEnviado] = useState(false);

  return (
    <>
      {/* Hero */}
      <div className="hero" style={{ paddingTop: '2rem', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', letterSpacing: '0.05em' }}>Portal do Estágio</h1>
        <p>
          Conectando estudantes ao serviço público municipal. Inscreva-se, desenvolva
          competências e contribua com a cidade.
        </p>
        <div className="hero-btns">
          <Link to="/inscricao" className="btn btn-outline-white" style={{ background: '#fff', color: 'var(--primary)' }}>
            📝 Fazer Inscrição
          </Link>
          <Link to="/vagas" className="btn btn-outline-white">
            💼 Ver Vagas
          </Link>
        </div>
      </div>

      {/* Carrossel */}
      <div className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <h2 className="section-title">Nossos Estagiários</h2>
          <p className="section-sub">Conheça o programa de estágios da Prefeitura de Betim</p>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}
          >
            {slides.map((s, i) => (
              <SwiperSlide key={i}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={s.img}
                    alt={s.title}
                    style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    padding: '2rem 2.5rem',
                    color: '#fff',
                  }}>
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem' }}>{s.title}</h3>
                    <p style={{ opacity: 0.9, fontSize: '1rem' }}>{s.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Stats */}
      <div className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div className="stat-card" key={i} style={{ border: '1px solid #cbd5e1', boxShadow: 'none', backgroundColor: '#fff', borderRadius: '12px' }}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="section">
        <div className="container">
          <h2 className="section-title">O que você pode fazer</h2>
          <p className="section-sub">Acesse os módulos do sistema de estágio municipal</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i} style={{ background: f.color }}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <Link to={f.to} className="btn btn-primary btn-sm" style={{ marginTop: '1.1rem' }}>
                  Acessar →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="section" style={{ background: 'linear-gradient(135deg,#1a56db,#0f3fa8)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Pronto para começar?
          </h2>
          <p style={{ opacity: 0.9, fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '560px', margin: '0 auto 2rem' }}>
            Faça sua inscrição agora e concorra a uma das vagas de estágio na Prefeitura de Betim.
          </p>
          <Link to="/inscricao" className="btn" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 700, fontSize: '1rem', padding: '0.9rem 2.5rem' }}>
            📝 Iniciar Inscrição
          </Link>
        </div>
      </div>

      {/* Botão Flutuante do Chat */}
      <button
        onClick={() => setIsChatOpen(true)}
        title="Falar com o Assessor"
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999,
          background: 'var(--accent, #10b981)', color: '#fff', border: 'none',
          borderRadius: '50%', width: '60px', height: '60px', fontSize: '1.8rem',
          cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          display: isChatOpen ? 'none' : 'flex', justifyContent: 'center', alignItems: 'center',
          transition: 'transform 0.2s'
        }}
      >
        💬
      </button>

      {/* Janela do Chat */}
      {isChatOpen && (
        <div style={{
          position: 'fixed', bottom: '2rem', right: '2rem', width: '320px',
          background: '#fff', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          zIndex: 1000, overflow: 'hidden', display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ background: 'var(--primary, #1a56db)', color: '#fff', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>👨‍💼 Assessor de Estágio</strong>
            <button onClick={() => {setIsChatOpen(false); setChatEnviado(false); setChatData({nome:'', mensagem:''});}} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
          </div>
          
          <div style={{ padding: '1.25rem', background: '#f8fafc' }}>
            {chatEnviado ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✅</div>
                <strong style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>Mensagem enviada!</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
                  O Assessor responsável recebeu sua mensagem e entrará em contato em breve.
                </p>
                <button onClick={() => {setIsChatOpen(false); setChatEnviado(false); setChatData({nome:'', mensagem:''});}} className="btn btn-gray btn-sm" style={{ marginTop: '1rem', width: '100%' }}>Fechar</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if(chatData.nome && chatData.mensagem) setChatEnviado(true); }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.4 }}>
                  Tire suas dúvidas ou deixe um elogio diretamente para a nossa assessoria.
                </p>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <input className="form-control" placeholder="Seu nome completo" required value={chatData.nome} onChange={e => setChatData({...chatData, nome: e.target.value})} style={{ fontSize: '0.85rem', padding: '0.6rem' }} />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <textarea className="form-control" placeholder="Escreva sua mensagem..." required rows="3" value={chatData.mensagem} onChange={e => setChatData({...chatData, mensagem: e.target.value})} style={{ fontSize: '0.85rem', padding: '0.6rem', resize: 'none' }} />
                </div>
                <button type="submit" className="btn btn-primary btn-block" style={{ fontSize: '0.9rem', padding: '0.6rem' }}>Enviar Mensagem</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
