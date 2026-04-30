import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>
        <strong>Prefeitura Municipal de Betim</strong> — Setor de Estágios
      </p>
      <p style={{ marginTop: '0.4rem' }}>
        Rua Pará de Minas, 640 — Centro, Betim/MG &nbsp;|&nbsp;
        estagio@betim.mg.gov.br &nbsp;|&nbsp; (31) 3519-6000
      </p>
      <p style={{ marginTop: '0.4rem', fontSize: '0.9rem' }}>
        <strong>Ouvidoria Municipal:</strong> ouvidoria@betim.mg.gov.br &nbsp;|&nbsp; (31) 3512-3453 ou 162
      </p>
      <p style={{ marginTop: '0.6rem', fontSize: '0.78rem', opacity: 0.6 }}>
        © {year} — Todos os direitos reservados
        <span style={{ display: 'block', marginTop: '0.3rem', fontWeight: 600, color: 'var(--primary)' }}>by Fundação BETA</span>
      </p>
    </footer>
  );
}
