import type { NewsDocument } from '../../types';

export const newsMegaDaViradaResultado2027 = {
  kind: 'news',
  slug: 'mega-da-virada-sete-apostas-dividem-r-905-milhoes-sena-paga-r-129-3-milhoes',
  title:
    'Mega da Virada: sete apostas dividem R$ 905 milhões e cada uma leva R$ 129,3 milhões',
  description:
    'A Caixa sorteou 05, 15, 35, 49, 54 e 59 em 1º/1/2027. Veja quanto pagam a sena, a quina e a quadra, quem ganhou e o prazo para resgatar o prêmio.',
  category: 'financas',
  coverImage: {
    src: '/images/news/mega-da-virada-sete-apostas-dividem-r-905-milhoes-sena-paga-r-129-3-milhoes-foto.jpg',
    alt: 'Casa lotérica na Esplanada dos Ministérios, em Brasília, com apostadores em fila no balcão.',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37028780601/',
  },
  authorId: 'sara-souza',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['mega-da-virada', 'loterias', 'caixa', 'resultado', 'bolao'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'A Caixa sorteou o concurso especial às 11h de 1º/1/2027, e sete apostas acertaram as seis dezenas, com prêmio menor que a estimativa de R$ 1 bilhão.',
    whatChangesForYou:
      'Quem apostou deve conferir o volante, o recibo ou o bolão no aplicativo Loterias Caixa: a quina e a quadra também pagam, e o prêmio não acumula.',
    whatComesNext:
      'Quem acertou deve levar o recibo a uma lotérica ou a uma agência da Caixa até o início de abril, prazo de resgate contado a partir do sorteio.',
  },
  highlights: [
    {
      value: '1.927',
      label: 'Apostas acertaram a quina',
      note: 'Cada uma recebe a parte da faixa de cinco dezenas.',
    },
    {
      value: 'R$ 20.358,90',
      label: 'Prêmio de cada quina',
      note: 'Valor por aposta vencedora.',
    },
    {
      value: '137.101',
      label: 'Apostas acertaram a quadra',
      note: 'Quatro dezenas também pagam.',
    },
    {
      value: '9,5%',
      label: 'Abaixo da estimativa',
      note: 'A sena ficou menor que o R$ 1 bilhão estimado.',
    },
  ],
  sections: [
    {
      heading: 'Quais foram as dezenas e quem acertou a sena?',
      paragraphs: [
        'As dezenas sorteadas pela Caixa Econômica Federal na sexta-feira, 1º/1/2027, foram 05, 15, 35, 49, 54 e 59. Sete apostas acertaram as seis dezenas e dividem R$ 905 milhões, o que dá R$ 129.299.651 para cada uma, segundo a Agência Brasil.',
        'Seis dos sete vencedores jogaram em bolão, nas cidades de Fortaleza (CE), Colinas (MA), Nova Lima (MG), São João de Meriti (RJ), Biguaçu (SC) e São Bernardo do Campo (SP). A sétima é uma aposta simples feita em Maceió (AL). Nos bolões, o valor de R$ 129.299.651 é dividido entre os donos das cotas.',
        'O prêmio da sena ficou 9,5% abaixo dos R$ 1 bilhão que a Caixa havia estimado em novembro. A conta é simples: R$ 1.000.000.000 menos R$ 905.000.000 dá R$ 95.000.000, ou 9,5% da estimativa. A própria Caixa tinha avisado que o valor final dependeria do volume de apostas até o fim do prazo. Somadas as premiações da quina e da quadra, o total pago passa de R$ 1 bilhão.',
      ],
    },
    {
      heading: 'Quanto pagam a quina e a quadra?',
      image: {
        src: '/images/news/mega-da-virada-sete-apostas-dividem-r-905-milhoes-sena-paga-r-129-3-milhoes-detalhe.jpg',
        alt: 'Detalhe dos guichês de uma casa lotérica, com um apostador no balcão e cartazes de jogos.',
        caption:
          'Casa lotérica na Esplanada dos Ministérios, em Brasília, em foto de arquivo de 11/9/2017.',
        credit: 'Foto: Marcos Oliveira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37028780601/',
      },
      paragraphs: [
        'A Mega da Virada não acumula. Se ninguém tivesse acertado as seis dezenas, o prêmio iria para quem fez cinco pontos, e assim por diante. Desta vez houve vencedores em todas as faixas: 1.927 apostas na quina e 137.101 na quadra.',
        'Quem marcou cinco dezenas recebe R$ 20.358,90 por aposta. Quem marcou quatro recebe R$ 408,78. Em um bolão de 10 cotas iguais, por exemplo, uma quina rende R$ 2.035,89 para cada participante (R$ 20.358,90 divididos por 10) e uma quadra rende R$ 40,88 (R$ 408,78 divididos por 10). Na sena, a mesma divisão daria R$ 12.929.965,10 por cota.',
      ],
      table: {
        caption: 'Mega da Virada de 1º/1/2027: resultado por faixa',
        columns: ['Faixa', 'Apostas vencedoras', 'Prêmio por aposta'],
        rows: [
          ['Sena (6 dezenas)', '7 apostas', 'R$ 129.299.651'],
          ['Quina (5 dezenas)', '1.927 apostas', 'R$ 20.358,90 cada'],
          ['Quadra (4 dezenas)', '137.101 apostas', 'R$ 408,78 cada'],
        ],
      },
    },
    {
      heading: 'Como conferir e quanto tempo há para resgatar?',
      paragraphs: [
        'A conferência pode ser feita em qualquer lotérica, no portal e no aplicativo Loterias Caixa, ou com o recibo em mãos. Quem apostou em bolão deve procurar o organizador e o comprovante da cota: sem o recibo, não há como provar a participação.',
        'O prazo para resgate é de 90 dias. Contando a partir de 1º/1, o limite cai no início de abril; a calculadora de contador de dias do portal ajuda a marcar a data. Passado o prazo, o prêmio não é mais pago ao apostador. Guarde o recibo em local seguro e confirme o prazo exato na lotérica ou em uma agência da Caixa.',
        'Desconfie de mensagens que prometem liberar o prêmio mediante pagamento de taxa, PIX ou envio de senha. A conferência e o pagamento são feitos só pelos canais oficiais da Caixa, e o resultado oficial pode ser consultado pelo próprio endereço do portal, digitado no navegador.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quais foram as dezenas da Mega da Virada de 2026?',
      answer:
        'O sorteio de 1º/1/2027, feito pela Caixa às 11h, trouxe as dezenas 05, 15, 35, 49, 54 e 59.',
    },
    {
      question: 'Quantas apostas acertaram a sena e quanto cada uma recebe?',
      answer:
        'Foram sete apostas, e cada uma recebe R$ 129.299.651, segundo a Agência Brasil. Nos bolões, o valor é dividido entre os cotistas.',
    },
    {
      question: 'Qual é o prazo para resgatar o prêmio?',
      answer:
        'São 90 dias, contados a partir do sorteio. Quem acertou deve levar o recibo a uma lotérica ou a uma agência da Caixa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Sete apostas vão dividir R$ 905 milhões da Mega da Virada',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2027-01/sete-apostas-vao-dividir-r-905-milhoes-da-mega-da-virada',
    },
    {
      label: 'Agência Brasil: Mega da Virada, confira os números sorteados',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2027-01/mega-da-virada-confira-os-numeros-sorteados',
    },
    {
      label:
        'CAIXA Notícias: Mega da Virada 2026, prêmio saltou de R$ 144,9 milhões para R$ 1 bilhão desde 2009',
      url: 'https://caixanoticias.caixa.gov.br/Paginas/Not%C3%ADcias/2026/12-DEZEMBRO/Mega-da-Virada-2026-premio-saltou-de-R-1449-milhoes-para-R-1-bilhao-desde-2009.aspx',
    },
  ],
} as const satisfies NewsDocument;
