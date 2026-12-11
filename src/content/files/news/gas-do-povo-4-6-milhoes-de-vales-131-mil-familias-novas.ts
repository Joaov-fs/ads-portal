import type { NewsDocument } from '../../types';

export const newsGasDoPovo46MilhoesVales = {
  kind: 'news',
  slug: 'gas-do-povo-4-6-milhoes-de-vales-131-mil-familias-novas',
  title:
    'Gás do Povo libera 4,6 milhões de vales, com 131,6 mil famílias novas; veja a validade',
  description:
    'Vales do Gás do Povo foram liberados em 10/12. Veja quantas famílias entraram, por quanto tempo o vale vale e como consultar pelo CPF.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/gas-do-povo-4-6-milhoes-de-vales-131-mil-familias-novas.jpg',
    alt: 'Documento do Gás do Povo com 4,6 milhões de vales, botijão de 13 kg e calendário de dezembro com o dia 10 marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['gas-do-povo', 'gas-de-cozinha', 'cadunico', 'beneficios'],
  featuredCalculators: ['bolsa-familia', 'porcentagem'],
  highlights: [
    {
      value: '4,6 milhões',
      label: 'Vales liberados em 10/12',
      note: 'Para famílias novas e antigas.',
    },
    {
      value: '131,6 mil',
      label: 'Famílias novas no programa',
      note: 'Seleção automática pelo Cadastro Único.',
    },
    {
      value: '3 meses',
      label: 'Validade para famílias menores',
      note: '2 ou 3 pessoas com vale em setembro.',
    },
  ],
  sections: [
    {
      heading: 'O que foi liberado em 10/12',
      paragraphs: [
        'O Ministério do Desenvolvimento e Assistência Social liberou em 10 de dezembro 4,6 milhões de vales do Gás do Povo para a recarga gratuita do botijão de cozinha. Desse total, 131,6 mil são de famílias que estão entrando no programa e cerca de 4,5 milhões de famílias que já participavam.',
        'Desde a notícia anterior, que trazia o calendário do lote, o que mudou é que os números da liberação foram divulgados. Segundo o governo, o programa já soma 38,6 milhões de recargas gratuitas utilizadas, com cerca de R$ 6 bilhões investidos, e atende em torno de 15 milhões de famílias.',
      ],
    },
    {
      heading: 'Por quanto tempo o vale pode ser usado',
      image: {
        src: '/images/news/gas-do-povo-4-6-milhoes-de-vales-131-mil-familias-novas-detalhe.jpg',
        alt: 'Detalhe do documento do Gás do Povo com os números da liberação de dezembro.',
        caption: 'Números do lote, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O prazo depende do tamanho da família. Para quem tem duas ou três pessoas e tinha recebido um vale em setembro, a validade é de três meses. Para famílias de quatro pessoas ou mais que receberam em outubro, é de dois meses. As demais seguem a própria data programada.',
        'Não deixe para o último dia. A data limite do seu vale aparece na consulta pelo CPF do responsável familiar. Quem perde o prazo fica sem aquela recarga.',
        'Para dimensionar o valor, na semana de 29 de novembro a 5 de dezembro o preço médio do botijão de 13 kg no país era de R$ 115,11, segundo a pesquisa da ANP. Uma família de três pessoas que usa as quatro recargas de um ano deixa de gastar perto de R$ 460,44. Já uma de cinco pessoas, com seis recargas, poupa cerca de R$ 690,66.',
      ],
      table: {
        caption: 'Validade informada no lote de dezembro',
        columns: ['Família', 'Último vale', 'Validade'],
        rows: [
          ['2 ou 3 pessoas', 'Setembro', '3 meses'],
          ['4 pessoas ou mais', 'Outubro', '2 meses'],
        ],
      },
    },
    {
      heading: 'Quem pode entrar no programa',
      paragraphs: [
        'É preciso estar no Cadastro Único com os dados atualizados nos últimos 24 meses e ter renda de até meio salário mínimo por pessoa, o que dá R$ 810,50 com o salário mínimo de R$ 1.621. Em uma família de quatro pessoas, isso corresponde a até R$ 3.242 por mês.',
        'O CPF do responsável familiar não pode ter irregularidade na Receita Federal, e o cadastro não pode ter indicação de óbito do responsável nem estar em averiguação. Hoje há prioridade para famílias do Bolsa Família com duas ou mais pessoas.',
        'Não existe inscrição separada. A seleção é automática e mensal, e a entrada de novas famílias depende do orçamento disponível. Cumprir as regras, portanto, não garante o vale de imediato.',
      ],
    },
    {
      heading: 'Como consultar sem cair em golpe',
      paragraphs: [
        'A consulta pode ser feita no aplicativo Meu Social, que avisa por notificação quando há um vale novo, ou na página do Gás do Povo, informando o CPF do responsável familiar. Também atendem o Disque Social 121 e a Caixa, nos telefones 0800 726 0207 e 111.',
        'O benefício é um vale de recarga, não um depósito em dinheiro. Desconfie de mensagem que peça senha, código ou pagamento para liberar o gás, e use apenas os canais oficiais para conferir a sua situação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso me inscrever no Gás do Povo?',
      answer:
        'Não. A seleção é automática, com base no Cadastro Único e no orçamento do programa.',
    },
    {
      question: 'Como saber até quando vale o meu vale?',
      answer:
        'Consulte no aplicativo Meu Social ou na página do programa com o CPF do responsável familiar.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Gás do Povo disponibiliza 4,6 milhões de vales em 10/12',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/gas-do-povo-disponibiliza-4-6-milhoes-de-vales-nesta-quinta-feira-10',
    },
    {
      label: 'MDS: Gás do Povo disponibiliza 4,6 milhões de vales',
      url: 'https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/gas-do-povo-disponibiliza-4-6-milhoes-de-vales-nesta-quinta-feira-10-12',
    },
    {
      label:
        'Tribuna do Sertão: preços de gás de cozinha na 1ª semana de dezembro, mostra ANP',
      url: 'https://www.tribunadosertao.com.br/geral/2026/12/04/1037332-diesel-s-10-e-gas-de-cozinha-caem-e-gasolina-permanece-estavel-na-1a-semana-de-dezembro-mostra-anp',
    },
  ],
} as const satisfies NewsDocument;
