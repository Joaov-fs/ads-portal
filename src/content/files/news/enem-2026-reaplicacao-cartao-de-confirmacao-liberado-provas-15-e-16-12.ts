import type { NewsDocument } from '../../types';

export const newsEnemReaplicacaoCartaoLiberado = {
  kind: 'news',
  slug: 'enem-2026-reaplicacao-cartao-de-confirmacao-liberado-provas-15-e-16-12',
  title:
    'Enem 2026: Inep libera cartão com local de prova da reaplicação de 15 e 16/12',
  description:
    'Cartão de Confirmação saiu em 7/12 na Página do Participante e mostra local, data e horário da reaplicação do Enem. Veja como consultar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/enem-2026-reaplicacao-cartao-de-confirmacao-liberado-provas-15-e-16-12.jpg',
    alt: 'Cartão de confirmação da reaplicação do Enem, calendário de dezembro com os dias 15 e 16 marcados, folha de respostas e caneta preta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['enem', 'inep', 'reaplicacao', 'educacao', 'prazos'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '15 e 16/12',
      label: 'Provas da reaplicação',
      note: 'Terça e quarta-feira.',
    },
    {
      value: '7/12',
      label: 'Cartão de Confirmação liberado',
      note: 'Na Página do Participante, com login gov.br.',
    },
    {
      value: '18/1',
      label: 'Resultado do Enem 2026',
      note: 'Data de 2027 informada pelo Inep.',
    },
  ],
  sections: [
    {
      heading: 'O que o Inep liberou em 7/12',
      paragraphs: [
        'O Inep colocou no ar, na segunda-feira, 7 de dezembro, o Cartão de Confirmação de Inscrição da reaplicação do Enem 2026. O documento informa a data, o horário e o local em que o participante fará a nova prova.',
        'A reaplicação está marcada para 15 e 16 de dezembro, uma terça e uma quarta-feira. São dias úteis, e não domingos como na aplicação de novembro. Quem trabalha ou tem aula precisa se organizar com antecedência.',
        'O cartão vale para quem teve o pedido de reaplicação analisado e aceito. O resultado desses pedidos está disponível na Página do Participante desde o fim de novembro. Quem não pediu no prazo, de 16 a 20 de novembro, não ganha uma nova chance com a liberação do cartão.',
      ],
    },
    {
      heading: 'Como consultar e imprimir o cartão',
      image: {
        src: '/images/news/enem-2026-reaplicacao-cartao-de-confirmacao-liberado-provas-15-e-16-12-detalhe.jpg',
        alt: 'Detalhe do cartão de confirmação com as linhas de data, local e acesso pela conta gov.br.',
        caption: 'O local de prova aparece só no cartão de cada participante.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A consulta é feita na Página do Participante do Enem, com o mesmo login e senha da conta gov.br. Quem esqueceu a senha pode recuperá-la no próprio sistema. Faça isso antes da véspera, para não depender de um e-mail ou de uma mensagem de confirmação em cima da hora.',
        'Depois de entrar, abra o cartão, confira nome, endereço do local, sala e horário, e salve uma cópia no celular. Imprimir também é recomendável. O endereço pode não ser o mesmo de novembro, então não vá ao local antigo sem conferir.',
        'Desconfie de ligações, mensagens ou links que ofereçam o cartão, cobrem taxa ou peçam a sua senha. A consulta é gratuita e feita pelo próprio participante.',
      ],
      table: {
        caption: 'Passo a passo da consulta',
        columns: ['Etapa', 'O que fazer'],
        rows: [
          ['1', 'Abrir a Página do Participante do Enem'],
          ['2', 'Entrar com a conta gov.br'],
          ['3', 'Abrir o Cartão de Confirmação'],
          ['4', 'Conferir local, data e horário'],
          ['5', 'Salvar e, se possível, imprimir'],
        ],
      },
    },
    {
      heading: 'Quem tem direito à reaplicação',
      paragraphs: [
        'A reaplicação atende participantes prejudicados por problemas previstos no edital. Entre os problemas logísticos estão desastres naturais que comprometam o local de prova, falta de energia elétrica que atrapalhe a visibilidade e erros de aplicação que causem prejuízo comprovado. O edital também previu pedidos por doenças infectocontagiosas listadas, com documento que comprove o caso.',
        'O pedido vale para o dia de prova em que o participante foi afetado. Quem perdeu o primeiro dia deve revisar Linguagens, Ciências Humanas e redação. Quem perdeu o segundo, Ciências da Natureza e Matemática, com 45 questões objetivas em cada área. Confira no cartão qual data corresponde ao seu caso antes de montar o plano de estudo da última semana.',
        'Nos mesmos dias, 15 e 16 de dezembro, o Inep aplica o Enem para Pessoas Privadas de Liberdade ou sob medida socioeducativa com privação de liberdade, dentro das próprias unidades indicadas pelos estados.',
      ],
    },
    {
      heading: 'O que levar e como se programar',
      paragraphs: [
        'Siga o que estiver escrito no cartão. Na aplicação de novembro, os portões abriram às 12h e fecharam às 13h, com início da prova às 13h30, no horário de Brasília. Era obrigatório apresentar documento original oficial com foto e usar caneta esferográfica de tinta preta, de material transparente.',
        'Para calcular a hora de sair, trabalhe de trás para frente. Se o seu cartão mantiver o fechamento dos portões às 13h, o trajeto levar 50 minutos e você reservar 40 minutos de folga, o horário de saída é 11h30. Em dia útil o trânsito e o transporte costumam se comportar de forma diferente do domingo, por isso vale testar o caminho antes.',
        'Quem precisa faltar ao trabalho deve avisar o empregador o quanto antes e levar o cartão. A lei trabalhista permite faltar sem desconto nos dias de prova de vestibular para ingresso em curso superior. A aplicação dessa regra ao Enem pode depender de acordo ou convenção coletiva, então confirme com o setor de pessoal.',
        'Os resultados do Enem 2026 serão divulgados em 18 de janeiro de 2027. As notas podem ser usadas em processos como Sisu, Prouni e Fies, cada um com regras e calendário próprios.',
      ],
    },
  ],
  faq: [
    {
      question: 'Onde vejo o local de prova da reaplicação do Enem 2026?',
      answer:
        'No Cartão de Confirmação de Inscrição, na Página do Participante, com login da conta gov.br. O cartão foi liberado em 7 de dezembro.',
    },
    {
      question: 'Quem faltou sem pedir reaplicação pode fazer a prova?',
      answer:
        'Não. A reaplicação é para quem fez o pedido no prazo, de 16 a 20 de novembro, e teve a solicitação aceita, além das situações definidas pelo próprio Inep.',
    },
    {
      question: 'Quando sai a nota de quem fizer a reaplicação?',
      answer:
        'O Inep informou 18 de janeiro de 2027 como a data de divulgação dos resultados do Enem 2026.',
    },
  ],
  sources: [
    {
      label: 'Inep: locais de prova da reaplicação do Enem 2026',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/inep-divulga-locais-de-prova-da-reaplicacao-do-enem-2026',
    },
    {
      label: 'Inep: resultados dos pedidos de reaplicação',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-2026-resultados-dos-pedidos-de-reaplicacao-estao-disponiveis',
    },
    {
      label: 'Inep: orientações para o segundo dia de provas',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-2026-confira-as-orientacoes-para-o-segundo-dia-de-provas',
    },
    {
      label: 'Inep: resultados do Enem serão divulgados em 18 de janeiro',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/resultados-do-enem-serao-divulgados-em-18-de-janeiro',
    },
  ],
} as const satisfies NewsDocument;
