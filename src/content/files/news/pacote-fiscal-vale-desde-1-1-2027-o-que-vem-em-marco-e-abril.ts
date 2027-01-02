import type { NewsDocument } from '../../types';

export const newsPacoteFiscalVigencia2027 = {
  kind: 'news',
  slug: 'pacote-fiscal-vale-desde-1-1-2027-o-que-vem-em-marco-e-abril',
  title:
    'Pacote fiscal: o que vale desde 1º/1/2027 e o que só começa em março e abril',
  description:
    'Corte de benefícios fiscais e novo limite de gastos valem desde 1º/1/2027; CSLL dos bancos e Cide-Digital entram em abril. Veja o que muda para você.',
  category: 'economia',
  coverImage: {
    src: '/images/news/pacote-fiscal-vale-desde-1-1-2027-o-que-vem-em-marco-e-abril-foto.jpg',
    alt: 'Fachada de mármore do Ministério da Fazenda em Brasília, com carros em movimento na avenida.',
    caption: 'Prédio do Ministério da Fazenda, em Brasília.',
    credit: 'Foto: Pillar Pedreira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/34682038923/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['pacote-fiscal', 'lci', 'lca', 'impostos', 'orcamento', 'economia'],
  featuredCalculators: ['lci-lca', 'cdb-liquido'],
  inOneMinute: {
    whatHappened:
      'Parte do ajuste fiscal sancionado em novembro e dezembro de 2026 passou a valer na sexta-feira, 1º/1/2027, enquanto outras medidas têm início marcado para os meses seguintes.',
    whatChangesForYou:
      'Quem não investe em letras isentas nem tem empresa grande sente pouco agora: o maior efeito direto é o IR sobre novas LCI e LCA, e os serviços públicos não foram cortados por esta lei.',
    whatComesNext:
      'Em 1º/3/2027 entram os cortes de PIS, Cofins, CSLL e IPI, e em abril a CSLL maior dos bancos e a Cide-Digital. Quem tem título isento deve conferir a data de emissão.',
  },
  highlights: [
    {
      value: 'R$ 56 bi',
      label: 'Economia prevista em 2027',
      note: 'Estimativa do governo para a primeira etapa, a lei complementar.',
    },
    {
      value: '25%',
      label: 'Nova CSLL dos bancos',
      note: 'Hoje é 20%. A mudança vale a partir de abril.',
    },
    {
      value: 'R$ 300',
      label: 'IR sobre R$ 6.000 de rendimento',
      note: 'Exemplo de LCI nova com tributação de 5%.',
    },
  ],
  sections: [
    {
      heading: 'O que já vale desde 1º de janeiro de 2027',
      image: {
        src: '/images/news/pacote-fiscal-vale-desde-1-1-2027-o-que-vem-em-marco-e-abril-detalhe.jpg',
        alt: 'Entrada lateral do Ministério da Fazenda, com placa da Receita Federal e pedestres na calçada.',
        caption:
          'Órgãos regionais do Ministério da Fazenda e placa da Receita Federal, em Brasília.',
        credit: 'Foto: Pillar Pedreira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35452533366/',
      },
      paragraphs: [
        'A Lei Complementar 239/2026, originada do PLP 299/2026, foi sancionada sem vetos em 24/11/2026 e é a primeira etapa do pacote. O governo estima uma economia de até R$ 56 bilhões no Orçamento de 2027. A segunda etapa, o PL 6.155/2026 com a parte tributária, foi aprovada pelo Congresso em dezembro e sancionada em seguida.',
        'Desde 1º/1/2027, segundo a Agência Brasil, vale o corte linear adicional de 10 pontos percentuais nos benefícios fiscais, que soma 20% de redução. No Imposto de Renda a regra já está em vigor; o Simples Nacional e a Zona Franca de Manaus foram preservados.',
        'Também passam a valer em 2027 as regras de despesa: se a projeção de resultado primário ficar abaixo do limite inferior da meta, o crescimento real dos gastos cai de 2,5% para 2% ao ano. Os repasses da compensação da Lei Kandir aos estados caem de R$ 4 bilhões para R$ 2 bilhões por ano entre 2027 e 2030, e a compensação previdenciária entre o INSS e os regimes próprios fica limitada a R$ 3 bilhões por ano no mesmo período.',
        'No Fundeb, o mínimo destinado à ampliação de matrículas em tempo integral sobe de 4% para 8%.',
      ],
    },
    {
      heading: 'O que só começa em março e abril',
      paragraphs: [
        'Os cortes em benefícios de PIS, Cofins, CSLL e IPI seguem a anterioridade de 90 dias e passam a valer em 1º/3/2027. A CSLL dos bancos sobe de 20% para 25% e a Cide-Digital de 5% sobre a receita bruta de grandes empresas de tecnologia começa a ser cobrada, as duas, em abril de 2027.',
        'A Cide-Digital atinge grupos com receita global de pelo menos 750 milhões de euros no ano anterior e receita de R$ 100 milhões ou mais no Brasil. Ela não é cobrada do consumidor de forma direta, mas empresas podem repassar custos nos preços, o que depende de cada mercado.',
        'A retenção da Receita sobre as contribuições do Sistema S sobe de 3,5% para 7%, como taxa de administração, e o setor alerta para menos vagas gratuitas em cursos.',
      ],
      table: {
        caption: 'Calendário das principais medidas do pacote fiscal',
        columns: ['Medida', 'Quando', 'Quem sente'],
        rows: [
          [
            'Corte linear de benefícios fiscais (total de 20%)',
            'Desde 1º/1/2027, no IR',
            'Empresas e setores beneficiados',
          ],
          [
            'Corte em PIS, Cofins, CSLL e IPI',
            '1º/3/2027',
            'Empresas beneficiadas',
          ],
          ['CSLL dos bancos de 20% para 25%', 'Abril de 2027', 'Bancos'],
          [
            'Cide-Digital de 5%',
            'Abril de 2027',
            'Grandes empresas de tecnologia',
          ],
          [
            'IR de 5% sobre LCI, LCA e letras parecidas',
            'Títulos novos, sem isenção',
            'Investidor pessoa física',
          ],
        ],
      },
    },
    {
      heading: 'Investidor: o IR de 5% sobre LCI e LCA, com exemplo',
      paragraphs: [
        'A lei prevê imposto de renda de 5% sobre os rendimentos de pessoas físicas em LCI, LCA e letras semelhantes, hoje isentos. Os títulos emitidos e integralizados até 31/12/2026 continuam isentos, inclusive se forem vendidos depois no mercado secundário. Para emissões novas, a regra de 5% se aplica.',
        'Exemplo hipotético: uma LCI nova que renda R$ 6.000 em um ano paga R$ 300 de imposto (5%), e o investidor fica com R$ 5.700. No mesmo título emitido até 31/12/2026, os R$ 6.000 ficam integrais. Na calculadora do portal dá para comparar o resultado com um CDB.',
        'Quem pretende aplicar em letras em 2027 deve perguntar à instituição a data de emissão do título e como o imposto será retido antes de fechar a compra.',
      ],
    },
    {
      heading: 'O que depende de regras futuras',
      paragraphs: [
        'Segundo a Agência Brasil, parte do pacote depende de gatilhos ou de regulamentação e não entrou em vigor em janeiro. Entre os gatilhos da Emenda Constitucional 143/2026, corte de 30% no custeio administrativo, de 20% adicionais nos benefícios tributários e de 10% nas emendas parlamentares só valem se a dívida pública crescer em relação ao PIB. Saúde e educação são preservadas.',
        'O limite para os chamados penduricalhos, as verbas acima do teto constitucional, depende de lei específica, e o corte de 30% no fundo eleitoral está previsto para o Orçamento de 2028.',
      ],
    },
  ],
  faq: [
    {
      question: 'O pacote fiscal corta Bolsa Família, BPC ou aposentadoria?',
      answer:
        'Os textos oficiais do pacote não trazem corte nesses benefícios. O governo afirmou, ao sancionar a lei complementar, que não houve corte de direitos.',
    },
    {
      question: 'Minha LCI ou LCA atual passa a pagar imposto?',
      answer:
        'Não, se o título foi emitido e integralizado até 31/12/2026: ele segue isento, inclusive se vendido depois. O IR de 5% vale para títulos novos.',
    },
    {
      question: 'Quando a Cide-Digital e a CSLL maior dos bancos começam?',
      answer:
        'As duas estão previstas para abril de 2027. Já o corte em benefícios de PIS, Cofins, CSLL e IPI começa em 1º/3/2027.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: pacote fiscal, veja mudanças que começam a valer',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/pacote-fiscal-veja-mudancas-que-comecam-valer-nesta-sexta-feira',
    },
    {
      label:
        'Agência Gov: Lula sanciona lei de ajuste fiscal e medidas entram em vigor',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/governo-lula-sanciona-lei-que-combate-privilegios-tributarios-e-fortalece-o-equilibrio-das-contas-publicas',
    },
    {
      label: 'Agência Senado: ajuste fiscal que taxa big techs vai à sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/11/ajuste-fiscal-que-taxa-big-techs-vai-a-sancao',
    },
  ],
} as const satisfies NewsDocument;
