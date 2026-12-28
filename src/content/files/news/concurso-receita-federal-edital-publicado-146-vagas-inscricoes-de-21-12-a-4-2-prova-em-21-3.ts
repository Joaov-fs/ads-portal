import type { NewsDocument } from '../../types';

export const newsConcursoReceitaEditalPublicado = {
  kind: 'news',
  slug: 'concurso-receita-federal-edital-publicado-146-vagas-inscricoes-de-21-12-a-4-2-prova-em-21-3',
  title:
    'Concurso da Receita Federal: edital sai com 146 vagas, inscrições de 21/12 a 4/2 e prova em 21/03',
  description:
    'O edital da Receita saiu em 18/12 com 30 vagas de auditor e 116 de analista. Taxa de R$ 130 ou R$ 230, isenção até 5/1 e provas em 21/03/2027.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/concurso-receita-federal-edital-publicado-146-vagas-inscricoes-de-21-12-a-4-2-prova-em-21-3-foto.jpg',
    alt: 'Homem acessa o site da Receita Federal no computador.',
    caption: 'Site da Receita Federal.',
    credit: 'Foto: Jefferson Rudy/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/42852413302/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['concursos', 'receita-federal', 'fgv', 'edital', 'trabalho'],
  featuredCalculators: ['salario-liquido', 'porcentagem', 'contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'A Receita Federal publicou o edital do concurso para auditor-fiscal e analista-tributário, com a FGV como banca e exigência de diploma em qualquer área.',
    whatChangesForYou:
      'Quem tem curso superior pode disputar salários iniciais acima de R$ 12 mil. A taxa varia por cargo, e candidatos de baixa renda ou doadores de medula podem pedir isenção.',
    whatComesNext:
      'O pedido de isenção vai até 5/1/2027. As provas objetiva e discursiva são no mesmo dia, em todas as capitais, e os locais saem a partir de 15/03.',
  },
  highlights: [
    {
      value: 'R$ 22,9 mil',
      label: 'Inicial de auditor',
      note: 'Analista: R$ 12,7 mil. Valores brutos.',
    },
    {
      value: '140 questões',
      label: 'Na prova objetiva',
      note: '60 básicas e 80 específicas, com peso 2.',
    },
    {
      value: '24 meses',
      label: 'Validade do concurso',
      note: 'Prorrogável uma vez por igual período.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou: o edital saiu em 18/12',
      paragraphs: [
        'A Receita Federal publicou em 18/12 o edital do concurso da Carreira Tributária e Aduaneira. Na notícia anterior do portal, o edital ainda era uma previsão da FGV, a banca organizadora. Agora há datas, taxas e regras definidas.',
        'São 146 vagas: 30 para Auditor-Fiscal e 116 para Analista-Tributário. Os dois cargos exigem diploma de curso superior em qualquer área, reconhecido pelo MEC. O concurso vale por 24 meses a partir da homologação, prorrogável uma vez por igual período.',
        'As inscrições começam em 21/12, às 16h, e vão até 4/2/2027, às 16h, pelo site da FGV. O pagamento da taxa pode ser feito até 5/2/2027, por DARF ou Pix.',
      ],
      table: {
        caption: 'Calendário e valores do edital',
        columns: ['Item', 'Auditor-Fiscal', 'Analista-Tributário'],
        rows: [
          ['Vagas', '30', '116'],
          ['Remuneração inicial bruta', 'R$ 22.921,71', 'R$ 12.735,99'],
          ['Taxa de inscrição', 'R$ 230', 'R$ 130'],
          ['Inscrições', '21/12 a 4/2/2027', '21/12 a 4/2/2027'],
          ['Provas objetiva e discursiva', '21/03/2027', '21/03/2027'],
        ],
      },
    },
    {
      heading: 'Quanto custa se inscrever e como pedir isenção',
      image: {
        src: '/images/news/concurso-receita-federal-edital-publicado-146-vagas-inscricoes-de-21-12-a-4-2-prova-em-21-3-detalhe.jpg',
        alt: 'Estudantes em sala de comissão do Senado.',
        caption: 'Estudantes em atividade no Senado, em 2025.',
        credit: 'Foto: Carlos Moura/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/54734201068/',
      },
      paragraphs: [
        'A taxa é de R$ 130 para Analista-Tributário e R$ 230 para Auditor-Fiscal. Quem quiser disputar o cargo mais bem pago e ficar com a vaga de analista como segunda opção precisa conferir no edital se a inscrição nos dois é permitida, porque as provas caem no mesmo dia.',
        'O pedido de isenção da taxa vai até 5/1/2027, às 16h. Podem pedir candidatos de baixa renda, com renda familiar de até meio salário mínimo por pessoa, comprovada pelo CadÚnico ou por outros documentos, e doadores de medula óssea em entidades reconhecidas pelo Ministério da Saúde. O resultado definitivo dos pedidos sai em 1º/2/2027, antes do fim das inscrições.',
        'Conta prática: um candidato que se inscreve só em analista paga R$ 130. Se o pedido de isenção for negado e ele precisar pagar a taxa, ainda terá até 4/2 para se inscrever, com tempo para quitar o boleto até 5/2.',
      ],
    },
    {
      heading: 'Como são as provas e as etapas',
      paragraphs: [
        'A primeira etapa tem prova objetiva, prova discursiva e Pesquisa de Vida Pregressa. A segunda tem o curso de formação presencial em São Paulo, de 240 horas para auditor e 160 horas para analista, e a Investigação Social. Todas as fases eliminatórias precisam ser vencidas.',
        'A prova objetiva tem 140 questões de múltipla escolha: 60 de conhecimentos básicos, com peso 1, e 80 de conhecimentos específicos, com peso 2. O total é de 220 pontos (60 x 1 + 80 x 2). É preciso tirar pelo menos 50% em cada bloco e não zerar nenhuma disciplina. Fluência em Dados tem 10 questões nos dois cargos.',
        'A prova discursiva vale 30 pontos por questão, com respostas de 20 a 30 linhas. Auditor responde duas questões, de Direito Tributário e de Legislação Aduaneira. Analista responde uma, de Direito Tributário e Previdenciário. O candidato precisa de pelo menos 50% da nota.',
        'Só serão corrigidas as discursivas dos mais bem colocados na objetiva, até quatro vezes o número de vagas de cada cargo e modalidade. Na conta do edital, são 120 provas para auditor (30 x 4) e 464 para analista (116 x 4). Há ainda correções adicionais para candidatas mulheres: 45 para auditor e 174 para analista, sem reserva de vagas.',
        'As provas serão em 21/03/2027, em todas as capitais e no Distrito Federal. De manhã, das 8h às 12h, ficam os conhecimentos básicos e a discursiva. À tarde, das 15h às 19h, os conhecimentos específicos, no horário de Brasília. Os locais saem a partir de 15/03/2027.',
      ],
    },
    {
      heading: 'Quanto ganha cada cargo e como ficam as cotas',
      paragraphs: [
        'A remuneração inicial informada no edital é de R$ 22.921,71 para auditor e R$ 12.735,99 para analista, valores brutos, antes de Imposto de Renda e contribuição previdenciária. Em 12 meses, sem contar 13º, férias e auxílios, isso soma R$ 275.060,52 para auditor e R$ 152.831,88 para analista.',
        'Do total de vagas, 5% são reservadas a pessoas com deficiência e 30% a candidatos negros (25%), indígenas (3%) e quilombolas (2%). Para auditor, são 18 vagas de ampla concorrência, 2 para pessoas com deficiência, 1 para quilombolas, 1 para indígenas e 8 para negros. Para analista, são 76 de ampla concorrência, 6 para pessoas com deficiência, 2 para quilombolas, 3 para indígenas e 29 para negros.',
        'A lotação das vagas entre as unidades da Receita ainda depende de um quadro que será divulgado mais adiante. Por isso, antes de se inscrever, vale ler o edital completo no site da FGV e conferir cada requisito de posse, como nacionalidade, idade mínima de 18 anos, quitação eleitoral e militar e aptidão física e mental.',
        'Desconfie de mensagens que prometem vaga garantida ou cobram taxa por fora. A inscrição só vale pelo canal oficial da banca.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando são as inscrições do concurso da Receita Federal?',
      answer:
        'De 21/12/2026, às 16h, até 4/2/2027, às 16h, pelo site da FGV. A taxa pode ser paga até 5/2/2027.',
    },
    {
      question: 'Qual é a taxa e quem tem isenção?',
      answer:
        'R$ 130 para analista e R$ 230 para auditor. O pedido de isenção vai até 5/1/2027, para candidatos de baixa renda e doadores de medula óssea, conforme o edital.',
    },
    {
      question: 'Que formação é exigida?',
      answer:
        'Diploma de curso superior em qualquer área, reconhecido pelo MEC, para os dois cargos.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: comunicado de publicação do edital da Carreira Tributária e Aduaneira',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-receita-federal-publica-edital-de-concurso-para-a-carreira-tributaria-e-aduaneira',
    },
    {
      label: 'FGV Conhecimento: página do concurso da Receita Federal',
      url: 'https://conhecimento.fgv.br/concursos/rfb26',
    },
    {
      label:
        'O Tempo: edital da Receita abre inscrições na segunda para 146 vagas',
      url: 'https://www.otempo.com.br/economia/2026/12/18/edital-de-concurso-da-receita-federal-abre-inscricoes-na-segunda-para-146-vagas-de-ate-r-23-mil',
    },
    {
      label:
        'Direção Concursos: edital do concurso da Receita Federal publicado',
      url: 'https://www.direcaoconcursos.com.br/noticias/edital-concurso-receita-federal-publicado',
    },
  ],
} as const satisfies NewsDocument;
