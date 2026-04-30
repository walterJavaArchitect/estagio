import React from 'react';

const MOCK_DOCUMENTS = [
  { id: 1, title: 'Lista de Documentos para Admissão', desc: 'Relação completa de documentos (cópias e originais) necessários para a assinatura do contrato.', type: 'PDF', size: '120 KB', category: 'Manuais e Cartilhas' },
  { id: 2, title: 'Cartilha do Estagiário', desc: 'Guia prático contendo direitos, deveres, benefícios e regras de conduta no ambiente de estágio.', type: 'PDF', size: '2.5 MB', category: 'Manuais e Cartilhas' },
  { id: 3, title: 'Modelo de Plano de Estágio', desc: 'Formulário padrão obrigatório para elaboração do plano de atividades do estudante.', type: 'DOCX', size: '45 KB', category: 'Formulários e Modelos' },
  { id: 4, title: 'Termo de Compromisso de Estágio (TCE)', desc: 'Modelo padrão de contrato utilizado pela Prefeitura de Betim e instituições de ensino.', type: 'DOCX', size: '60 KB', category: 'Formulários e Modelos' },
  { id: 5, title: 'Folha de Frequência Manual', desc: 'Modelo em branco caso haja necessidade de controle manual de carga horária.', type: 'PDF', size: '80 KB', category: 'Formulários e Modelos' },
  { id: 6, title: 'Lei do Estágio (Lei nº 11.788/2008)', desc: 'Legislação federal que dispõe sobre o estágio de estudantes.', type: 'PDF', size: '1.2 MB', category: 'Legislação' },
];

export default function Downloads() {
  const categories = [...new Set(MOCK_DOCUMENTS.map(d => d.category))];

  const handleDownload = (doc) => {
    // Como não há backend real no momento, simulamos a ação com um alerta
    alert(`Iniciando o download do arquivo: ${doc.title} (${doc.type})`);
  };

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div className="page-header">
        <h1 className="page-title">📥 Downloads e Documentos</h1>
        <p className="page-subtitle">Baixe cartilhas, formulários de adesão e modelos de documentos pertinentes ao programa de estágio.</p>
      </div>

      {categories.map(cat => (
        <div key={cat} className="card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '2px solid #e2e8f0' }}>
            {cat}
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {MOCK_DOCUMENTS.filter(d => d.category === cat).map(doc => (
              <div key={doc.id} style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '1.25rem', background: '#f8fafc', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.2s', cursor: 'default' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
                    <strong style={{ fontSize: '1rem', color: 'var(--text)', lineHeight: 1.3 }}>{doc.title}</strong>
                    <span className={`badge ${doc.type === 'PDF' ? 'badge-red' : 'badge-blue'}`} style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>{doc.type}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.4 }}>{doc.desc}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px dashed #cbd5e1', paddingTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{doc.size}</span>
                  <button className="btn btn-primary btn-sm" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => handleDownload(doc)}>⬇️ Baixar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}