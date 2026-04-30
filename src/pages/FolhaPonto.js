import React, { useState, useMemo } from 'react';

// Dados simulados para o exemplo (em um cenário real, viriam do banco de dados)
const LOTACOES = ['Administração', 'Financeiro', 'Jurídico', 'Saúde', 'Educação', 'TI', 'Obras e Serviços', 'Comunicação', 'Recursos Humanos', 'Planejamento'];

const MOCK_ESTAGIARIOS = [
  { id: 1, nome: 'João Pedro Alves', matricula: 'E-00123', lotacao: 'Administração', supervisor: 'Carlos Henrique Silva', carga: '6h (08:00 - 14:00)', titulo: 'Estagiário em Administração' },
  { id: 2, nome: 'Maria Clara Souza', matricula: 'E-00124', lotacao: 'Administração', supervisor: 'Carlos Henrique Silva', carga: '4h (13:00 - 17:00)', titulo: 'Estagiário em Administração' },
  { id: 3, nome: 'Fernanda Lima', matricula: 'E-00125', lotacao: 'Financeiro', supervisor: 'Ana Paula Mendes', carga: '6h (09:00 - 15:00)', titulo: 'Estagiário em Ciências Contábeis' },
  { id: 4, nome: 'Rafael Costa', matricula: 'E-00126', lotacao: 'TI', supervisor: 'Roberto Alves Costa', carga: '6h (12:00 - 18:00)', titulo: 'Estagiário em TI / Suporte' },
  { id: 5, nome: 'Lucas Gomes', matricula: 'E-00127', lotacao: 'TI', supervisor: 'Roberto Alves Costa', carga: '6h (08:00 - 14:00)', titulo: 'Estagiário em TI / Suporte' },
];

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function FolhaPonto() {
  const hoje = new Date();
  const [mesSelecionado, setMesSelecionado] = useState(4); // 4 = Maio
  const [anoSelecionado, setAnoSelecionado] = useState(hoje.getFullYear());
  const [lotacaoSelecionada, setLotacaoSelecionada] = useState('');
  const [estagiarioSelecionado, setEstagiarioSelecionado] = useState('');

  // Filtra os estagiários com base na lotação selecionada
  const estagiariosFiltrados = useMemo(() => {
    if (!lotacaoSelecionada) return MOCK_ESTAGIARIOS;
    return MOCK_ESTAGIARIOS.filter(e => e.lotacao === lotacaoSelecionada);
  }, [lotacaoSelecionada]);

  // Define quais folhas serão geradas (um específico ou todos da lista filtrada)
  const folhasParaGerar = useMemo(() => {
    if (estagiarioSelecionado) {
      return estagiariosFiltrados.filter(e => e.id.toString() === estagiarioSelecionado);
    }
    return estagiariosFiltrados;
  }, [estagiariosFiltrados, estagiarioSelecionado]);

  // Quantidade de dias no mês
  const diasNoMes = useMemo(() => {
    return new Date(anoSelecionado, mesSelecionado + 1, 0).getDate();
  }, [mesSelecionado, anoSelecionado]);

  // Gera o array de dias do mês identificando os finais de semana
  const diasArray = useMemo(() => {
    const dias = [];
    for (let d = 1; d <= diasNoMes; d++) {
      const dataAtual = new Date(anoSelecionado, mesSelecionado, d);
      const diaSemana = dataAtual.getDay(); // 0 = Domingo, 6 = Sábado
      dias.push({
        dia: d,
        isFimDeSemana: diaSemana === 0 || diaSemana === 6,
        nomeDia: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][diaSemana]
      });
    }
    return dias;
  }, [diasNoMes, mesSelecionado, anoSelecionado]);

  const handleImprimir = () => {
    const originalTitle = document.title;
    document.title = `Folha_Frequencia_${MESES[mesSelecionado]}_${anoSelecionado}`;
    window.print();
    document.title = originalTitle;
  };

  return (
    <div className="page" style={{ maxWidth: 1200 }}>
      <style>
        {`
          /* Estilos específicos para a impressão */
          @media print {
            body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .no-print { display: none !important; }
            .page { padding: 0 !important; max-width: 100% !important; margin: 0 !important; border: none !important; box-shadow: none !important; }
            .print-area { display: block !important; }
            .page-break { page-break-after: always; }
            @page { margin: 1cm; size: A4 portrait; }
          }
          
          .folha-container {
            background: #fff;
            border: 1px solid #cbd5e1;
            padding: 2rem;
            margin-bottom: 2rem;
            color: #000;
            font-family: 'Arial', sans-serif;
          }
          .folha-header {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2rem;
            border: 2px solid #000;
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1rem;
            background-color: #f8fafc;
          }
          .folha-header-text {
            text-align: left;
            flex: 1;
          }
          .folha-info {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 0.85rem 1rem;
            border: 2px solid #000;
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
            background-color: #ffffff;
          }
          .folha-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 1.5rem;
            font-size: 0.85rem;
          }
          .folha-table th, .folha-table td {
            border: 1px solid #000;
            padding: 0.4rem;
            text-align: center;
          }
          .folha-table th { background-color: #f1f5f9; }
          .fim-de-semana { background-color: #e2e8f0; color: #64748b; font-style: italic; }
          
          .folha-summary {
            border: 1px solid #000;
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            font-weight: bold;
            margin-bottom: 2.5rem;
            font-size: 0.9rem;
          }
          .folha-signatures {
            display: flex;
            justify-content: space-around;
            margin-top: 3rem;
            margin-bottom: 1rem;
          }
          .sig-line {
            border-top: 1px solid #000;
            width: 300px;
            text-align: center;
            padding-top: 0.5rem;
            font-size: 0.9rem;
          }
        `}
      </style>

      {/* Interface de Controle (Não sai na impressão) */}
      <div className="no-print">
        <div className="page-header">
          <h1 className="page-title">🕒 Folha de Presença (Ponto)</h1>
          <p className="page-subtitle">Gere e imprima as folhas de ponto mensais dos estagiários.</p>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2.5fr 2.5fr', gap: '1rem', marginBottom: 0 }}>
            <div className="form-group">
              <label className="form-label">Mês</label>
              <select className="form-control" value={mesSelecionado} onChange={e => setMesSelecionado(Number(e.target.value))}>
                {MESES.map((m, i) => <option key={i} value={i}>{m}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Ano</label>
              <input type="number" className="form-control" value={anoSelecionado} onChange={e => setAnoSelecionado(Number(e.target.value))} />
            </div>
            <div className="form-group">
              <label className="form-label">Lotação (Setor)</label>
              <select className="form-control" value={lotacaoSelecionada} onChange={e => { setLotacaoSelecionada(e.target.value); setEstagiarioSelecionado(''); }}>
                <option value="">Todas as Lotações</option>
                {LOTACOES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Estagiário Específico</label>
              <select className="form-control" value={estagiarioSelecionado} onChange={e => setEstagiarioSelecionado(e.target.value)}>
                <option value="">Todos da Seleção</option>
                {estagiariosFiltrados.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>
              <strong>{folhasParaGerar.length}</strong> folha(s) pronta(s) para geração.
            </span>
            <button type="button" className="btn btn-primary" onClick={handleImprimir} disabled={folhasParaGerar.length === 0}>
              🖨️ Imprimir Folhas
            </button>
          </div>
        </div>
      </div>

      {/* Área de Impressão */}
      <div className="print-area">
        {folhasParaGerar.map((est, index) => (
          <div key={est.id} className={`folha-container ${index !== folhasParaGerar.length - 1 ? 'page-break' : ''}`}>
            <div className="folha-header">
              <img src="/imagens/logoheron (2).png" alt="Brasão de Betim" style={{ height: '65px', objectFit: 'contain' }} />
              <div className="folha-header-text">
                <h2 style={{ margin: '0 0 0.4rem 0', fontSize: '1.2rem' }}>PREFEITURA MUNICIPAL DE BETIM</h2>
                <h3 style={{ margin: 0, fontWeight: 'bold', fontSize: '1.05rem' }}>FOLHA DE PRESENÇA INDIVIDUAL DE ESTÁGIO</h3>
              </div>
            </div>

            <div className="folha-info">
              <div style={{ gridColumn: 'span 2', fontSize: '1.05rem' }}><strong>Estagiário(a):</strong> {est.nome}</div>
              <div><strong>Matrícula:</strong> {est.matricula}</div>
              <div style={{ gridColumn: 'span 2', color: 'var(--primary)' }}><strong>Função / Curso:</strong> {est.titulo}</div>
              <div><strong>Referência:</strong> {MESES[mesSelecionado]} / {anoSelecionado}</div>
              <div style={{ gridColumn: 'span 2' }}><strong>Lotação:</strong> {est.lotacao}</div>
              <div><strong>Carga Horária:</strong> {est.carga}</div>
              <div style={{ gridColumn: 'span 3' }}><strong>Supervisor(a):</strong> {est.supervisor}</div>
            </div>

            <table className="folha-table">
              <tbody>
                <tr style={{ backgroundColor: '#f1f5f9', fontWeight: 'bold' }}>
                  <td style={{ width: '60px' }}>Dia</td>
                  <td style={{ width: '120px' }}>Entrada</td>
                  <td style={{ width: '120px' }}>Saída</td>
                  <td>Assinatura</td>
                </tr>
                {diasArray.map((dia) => (
                  <tr key={dia.dia} className={dia.isFimDeSemana ? 'fim-de-semana' : ''}>
                    <td><strong>{String(dia.dia).padStart(2, '0')}</strong> <span style={{ fontSize: '0.75rem', display: 'block' }}>{dia.nomeDia}</span></td>
                    <td>{dia.isFimDeSemana ? '---' : ''}</td>
                    <td>{dia.isFimDeSemana ? '---' : ''}</td>
                    <td>{dia.isFimDeSemana ? 'SÁBADO/DOMINGO' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="folha-summary">
              <span>Total de Horas Trabalhadas: _______</span>
              <span>Total de Atrasos/Faltas: _______</span>
            </div>

            <div className="folha-signatures">
              <div className="sig-line">Assinatura do Estagiário</div>
              <div className="sig-line">
                Chefia Imediata (Carimbo e Assinatura)
              </div>
            </div>
          </div>
        ))}
        
        {folhasParaGerar.length === 0 && (
          <div className="no-print card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
            Nenhum estagiário encontrado para os filtros selecionados.
          </div>
        )}
      </div>
    </div>
  );
}