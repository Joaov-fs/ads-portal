import type { NewsDocument } from '../../types';

export const newsDecreto13210FimDosLixoes = {
  kind: 'news',
  slug: 'decreto-13210-fim-dos-lixoes-catadores-r-274-8-milhoes',
  title:
    'Decreto cria programa para fechar lixões e governo anuncia R$ 274,8 milhões para catadores',
  description:
    'Decreto 13.210, de 18/12, institui o Programa Nacional de Encerramento Humanizado de Lixões. Governo também anunciou R$ 274,8 milhões para catadores.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/decreto-13210-fim-dos-lixoes-catadores-r-274-8-milhoes-foto.jpg',
    alt: 'Catadores trabalham sobre o lixo no antigo Lixão da Estrutural, no DF.',
    caption: 'O Lixão da Estrutural, no DF, em 2017, antes de ser fechado.',
    credit: 'Foto: Leopoldo Silva/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35359813941/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-20',
  tags: [
    'lixoes',
    'catadores',
    'reciclagem',
    'decreto',
    'residuos-solidos',
    'cataforte',
  ],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'Um decreto federal criou um programa para ajudar estados e municípios a fechar lixões a céu aberto sem tirar a renda de quem trabalha neles.',
    whatChangesForYou:
      'Nada muda de imediato na sua cidade. O efeito vem se a prefeitura aderir: menos risco à saúde e à água perto dos lixões. Separar o reciclável ajuda os catadores.',
    whatComesNext:
      'Um grupo técnico tem 30 dias para propor o pagamento por serviço ambiental aos catadores. O acesso a cada linha de dinheiro depende de editais ainda não publicados.',
  },
  highlights: [
    {
      value: 'R$ 50 mi',
      label: 'Novo Cataforte',
      note: 'BNDES R$ 20 mi, Caixa R$ 18 mi e Fundação BB R$ 12 mi.',
    },
    {
      value: 'R$ 1 a 5 mi',
      label: 'Por projeto no edital MCTI/Finep',
      note: 'O edital soma R$ 50 milhões.',
    },
  ],
  sections: [
    {
      heading: 'O que o decreto institui',
      paragraphs: [
        'O Decreto 13.210, de 18/12/2026, institui o Programa Nacional de Encerramento Humanizado de Lixões. Segundo a Agência Gov, o objetivo é apoiar estados e municípios no fechamento definitivo dos lixões, com inclusão socioeconômica das trabalhadoras e dos trabalhadores da reciclagem.',
        'O anúncio foi feito na sexta-feira, 18/12, no encerramento da 13ª ExpoCatadores, em São Paulo. A página oficial não traz meta de lixões a fechar nem prazo para o programa, e esses pontos dependem de regulamentação posterior.',
        'Lixão é o local de descarte de lixo a céu aberto, sem os controles ambientais de um aterro sanitário. A Política Nacional de Resíduos Sólidos (Lei 12.305/2010) já prevê a destinação adequada dos rejeitos, e o novo decreto trata do apoio federal para que as cidades que ainda mantêm lixões consigam encerrá-los.',
        'O ponto de atenção é a renda de quem trabalha nesses locais. O ministro Guilherme Boulos disse que é preciso garantir a renda do catador e da catadora, e é por isso que o decreto e os anúncios financeiros saíram juntos.',
      ],
    },
    {
      heading: 'Os R$ 274,8 milhões anunciados',
      image: {
        src: '/images/news/decreto-13210-fim-dos-lixoes-catadores-r-274-8-milhoes-detalhe.jpg',
        alt: 'Catador carrega um saco de recicláveis no Lixão da Estrutural.',
        caption: 'Catador no antigo Lixão da Estrutural, no DF.',
        credit: 'Foto: Leopoldo Silva/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35450942466/',
      },
      paragraphs: [
        'O governo informou R$ 274,8 milhões em investimentos para catadores, vindos de bancos públicos, empresas e ministérios. A Agência Gov detalha as parcelas por instituição, e o portal não refaz a soma: a tabela abaixo mostra os maiores valores citados, não o total.',
        'Um exemplo de conta que o leitor pode conferir: o Novo Cataforte soma R$ 50 milhões, sendo R$ 20 milhões do BNDES, R$ 18 milhões da Caixa e R$ 12 milhões da Fundação Banco do Brasil. Já os R$ 60 milhões atribuídos ao BNDES no total juntam os R$ 20 milhões do Cataforte e R$ 40 milhões do programa Tudo na Circularidade.',
        'A página não informa, para todas as linhas, se o dinheiro é empréstimo ou repasse sem devolução, nem juros e carência. Quem quiser acessar uma linha deve esperar os editais e as regras de cada instituição.',
      ],
      table: {
        caption: 'Principais valores citados na Agência Gov',
        columns: ['Instituição ou programa', 'Valor'],
        rows: [
          ['Novo Cataforte (BNDES, Caixa e Fundação BB)', 'R$ 50 milhões'],
          [
            'Edital MCTI/Finep (R$ 1 mi a R$ 5 mi por projeto)',
            'R$ 50 milhões',
          ],
          ['Petrobras', 'R$ 50,1 milhões'],
          ['Caixa (total de ações)', 'R$ 41,65 milhões'],
          ['Itaipu', 'R$ 28,6 milhões'],
          ['Fundação Banco do Brasil (total)', 'R$ 14,48 milhões'],
        ],
      },
    },
    {
      heading: 'Incentivo fiscal e pagamento por serviço',
      paragraphs: [
        'O governo também anunciou a sanção do PLP 321/2026, que adapta o IBS e a CBS à reciclagem. Segundo a Agência Gov, a medida retira os impostos dos catadores e oferece crédito integral sobre os novos tributos às empresas que comprarem materiais recicláveis desses trabalhadores. A página não traz alíquotas nem data de vigência.',
        'Uma portaria cria um grupo técnico, com duração de 30 dias, para definir regras de pagamento por serviços ambientais urbanos prestados por catadores. Ou seja, o pagamento ainda não existe e o prazo é para a proposta, não para o primeiro depósito.',
        'Outras ações citadas: o programa Imóvel da Gente, que permite o cadastro de associações e cooperativas para uso de imóveis da União, e carrinhos e triciclos elétricos para catadores, com prioridade às mulheres nas bicicletas e triciclos da Caixa.',
      ],
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'Não há regra nova que mude a vida do morador de imediato. O efeito esperado é indireto: cidades com lixão a céu aberto podem receber apoio para fechá-lo, o que reduz riscos de saúde e de contaminação do solo e da água no entorno.',
        'Na prática, o morador pode ajudar separando o material reciclável e entregando a cooperativas ou a catadores do bairro. A campanha da Itaipu citada na página usa a ideia de que o resíduo separado vira renda para quem o recebe.',
        'A prefeitura é quem decide como aderir ao programa. Vale acompanhar a coleta seletiva da sua cidade e perguntar ao município se ele tem lixão ativo e plano de encerramento.',
      ],
    },
  ],
  faq: [
    {
      question: 'O decreto fecha todos os lixões do país?',
      answer:
        'Não de imediato. Ele institui um programa de apoio a estados e municípios. A página oficial não traz meta nem prazo de fechamento.',
    },
    {
      question: 'O catador individual pode pedir esse dinheiro?',
      answer:
        'Cada linha tem regras próprias, e a Agência Gov não detalha condições de acesso. É preciso aguardar editais e regulamentos das instituições.',
    },
    {
      question: 'Os R$ 274,8 milhões já foram pagos?',
      answer:
        'São investimentos anunciados em 18/12. A liberação depende de cada programa, edital ou projeto.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Lula anuncia linhas de R$ 274,8 mi para catadores e incentivo fiscal à reciclagem',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/lula-anuncia-linhas-de-r-274-8-mi-para-catadores-e-incentivo-fiscal-a-reciclagem',
    },
    {
      label:
        'Presidência da República: Decreto 13.210, de 18/12/2026, Programa Nacional de Encerramento Humanizado de Lixões',
      url: 'https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13210.htm',
    },
    {
      label: 'Planalto: Lei 12.305/2010, Política Nacional de Resíduos Sólidos',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm',
    },
  ],
} as const satisfies NewsDocument;
