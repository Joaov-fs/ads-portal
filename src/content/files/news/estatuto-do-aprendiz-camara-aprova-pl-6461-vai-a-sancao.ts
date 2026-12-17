import type { NewsDocument } from '../../types';

export const newsEstatutoAprendizSancao = {
  kind: 'news',
  slug: 'estatuto-do-aprendiz-camara-aprova-pl-6461-vai-a-sancao',
  title:
    'Estatuto do Aprendiz passa na Câmara e vai à sanção: cota de 5% a 15%',
  description:
    'Câmara manteve em 16/12 as mudanças do Senado no PL 6.461/2019: contrato de até 2 anos, idade de 14 a 24 e novas multas.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/estatuto-do-aprendiz-camara-aprova-pl-6461-vai-a-sancao.jpg',
    alt: 'Ilustração com o resumo do Estatuto do Aprendiz, carteira de trabalho, curso e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['aprendiz', 'trabalho', 'jovens', 'primeiro-emprego', 'camara'],
  featuredCalculators: ['salario-por-hora', 'salario-liquido'],
  highlights: [
    {
      value: '5% a 15%',
      label: 'Cota de aprendizes',
      note: 'Para médias e grandes empresas.',
    },
    {
      value: '2 anos',
      label: 'Duração máxima do contrato',
      note: 'Há exceções.',
    },
    { value: '14 a 24', label: 'Faixa de idade, em anos' },
  ],
  sections: [
    {
      heading: 'O que mudou desde a votação no Senado',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 16/12 as mudanças feitas pelo Senado no Projeto de Lei 6.461/2019, o Estatuto do Aprendiz. Em 2/12, o texto tinha voltado aos deputados porque os senadores alteraram o cálculo da cota. Com a nova votação, ele segue para sanção do presidente Lula.',
        'A principal mudança mantida retira da base de cálculo da cota as funções incompatíveis com o trabalho de menores de 18 anos. A relatora na Câmara, deputada Flávia Morais, havia pedido a rejeição das alterações do Senado.',
        'Nada muda antes da sanção e da publicação no Diário Oficial da União. Até lá, continuam valendo as regras atuais da CLT. As notícias consultadas não informam a data em que a futura lei começará a valer, e o presidente ainda pode vetar partes.',
      ],
    },
    {
      heading: 'Quem pode ser aprendiz e como é o contrato',
      image: {
        src: '/images/news/estatuto-do-aprendiz-camara-aprova-pl-6461-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe do resumo do projeto com idade, duração do contrato e cota.',
        caption: 'Regras centrais do texto que aguarda sanção.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Podem ser aprendizes jovens a partir de 14 anos e com até 24 anos incompletos. Para pessoas com deficiência não há limite de idade. Na administração direta com regime estatutário, a idade máxima é de 18 anos incompletos, exceto para pessoas com deficiência.',
        'O contrato dura no máximo dois anos. Pode passar disso para pessoa com deficiência, quando houver justificativa ligada à deficiência, e chegar a três anos em curso técnico de nível médio cujas diretrizes exijam esse tempo. São permitidos até dois contratos sucessivos no mesmo estabelecimento, em programa distinto ou curso mais complexo.',
        'A parte teórica deve ter 20% da carga total ou pelo menos 400 horas, o que for maior. Em contratos de 4 a 6 horas por dia, o intervalo pode ser de até 1 hora, desde que haja vale-alimentação ou refeição e o aprendiz concorde expressamente.',
      ],
      table: {
        caption: 'Principais pontos do texto aprovado',
        columns: ['Tema', 'Regra'],
        rows: [
          ['Idade', '14 a 24 anos incompletos'],
          ['Contrato', 'Até 2 anos, com exceções'],
          ['Cota', '5% a 15% em médias e grandes empresas'],
          ['Empresas com menos de 7 empregados', 'Contratação facultativa'],
          ['Próximo passo', 'Sanção presidencial'],
        ],
      },
    },
    {
      heading: 'Cota e multas para as empresas',
      paragraphs: [
        'As médias e grandes empresas terão de manter de 5% a 15% de aprendizes. Em uma empresa com 200 vagas que entrem na base de cálculo, isso dá de 10 a 30 aprendizes.',
        'As multas ficam na CLT, com reajuste anual pelo IPCA e valor em dobro em caso de reincidência ou de obstrução à fiscalização. Deixar de cumprir a cota custa R$ 1,5 mil por aprendiz que faltou e por mês de descumprimento, limitado a cinco meses no mesmo auto de infração.',
        'Exemplo calculado: uma empresa que deveria ter 10 aprendizes e tem 7 deixou de contratar 3. Com quatro meses de descumprimento, a multa é de 3 x 4 x R$ 1.500, ou R$ 18 mil. Se o período for de oito meses, o teto de cinco meses limita a conta a R$ 22,5 mil no mesmo auto. O trabalho de criança ou adolescente fora das regras tem multa de R$ 3 mil.',
      ],
    },
    {
      heading: 'Salário e o que o jovem deve conferir',
      paragraphs: [
        'As notícias sobre a votação não detalham mudança no salário. Pela CLT em vigor, o aprendiz tem direito ao salário mínimo por hora, salvo condição mais favorável. Com o mínimo de 2026, de R$ 1.621, a hora fica em cerca de R$ 7,37. Uma jornada de cerca de 150 horas por mês dá aproximadamente R$ 1.105 brutos.',
        'O texto ainda prevê que o contrato não pode ser encerrado antes do prazo por redução de quadro, inclusive por dificuldade financeira da empresa. O encerramento por desempenho insuficiente ou inadaptação exige pelo menos 90 dias de contrato e laudo da entidade formadora.',
        'Antes de assinar, confira no contrato a jornada, o curso, a entidade formadora e a data de término, e mantenha a matrícula escolar em dia quando for exigida.',
        'Sobre o exemplo de R$ 1.105 por mês, o FGTS do contrato de aprendizagem, na lei atual, é de 2%, ou cerca de R$ 22 depositados pelo empregador, sem desconto no salário. Quem procura a primeira vaga pode consultar entidades formadoras da cidade e os programas de aprendizagem registrados no Ministério do Trabalho e Emprego.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Estatuto do Aprendiz já está valendo?',
      answer:
        'Não. A Câmara concluiu a votação em 16/12 e o texto depende de sanção e publicação.',
    },
    {
      question: 'Micro e pequenas empresas são obrigadas a contratar?',
      answer:
        'A cota do texto é voltada às médias e grandes. Empresas com menos de sete empregados têm contratação facultativa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Câmara aprova Estatuto do Aprendiz, texto vai à sanção',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-estatuto-do-aprendiz-texto-vai-sancao-presidencial',
    },
    {
      label: 'Agência Câmara: texto aprovado prevê contratos de até dois anos',
      url: 'https://www.camara.leg.br/noticias/1330538-texto-aprovado-do-estatuto-do-aprendiz-preve-duracao-maxima-de-dois-anos-para-maioria-dos-contratos',
    },
    {
      label: 'Agência Câmara: regras de jornada e rescisão dos contratos',
      url: 'https://www.camara.leg.br/noticias/1330574-estatuto-do-aprendiz-define-regras-sobre-jornada-dos-contratos-para-preservar-carater-de-aprendizagem',
    },
    {
      label: 'Planalto: Consolidação das Leis do Trabalho (art. 428)',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    },
  ],
} as const satisfies NewsDocument;
