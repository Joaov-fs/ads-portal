import type { NewsDocument } from '../../types';

export const newsGasDoPovoUltimoLote2026 = {
  kind: 'news',
  slug: 'gas-do-povo-dezembro-ultimo-lote-do-ano-sai-em-10-12',
  title:
    'Gás do Povo: último lote de 2026 sai em 10/12; veja quais famílias recebem o vale',
  description:
    'O último lote do Gás do Povo no ano sai em 10/12. Veja quem entra pelo tamanho da família, como retirar o botijão de 13 kg e quanto o vale economiza.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/gas-do-povo-dezembro-ultimo-lote-do-ano-sai-em-10-12.jpg',
    alt: 'Documento do Gás do Povo, calendário de dezembro com o dia 10 marcado, botijão de 13 kg e etiqueta de R$ 115,11.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: [
    'gas-do-povo',
    'gas-de-cozinha',
    'cadunico',
    'beneficios',
    'custo-de-vida',
  ],
  featuredCalculators: ['bolsa-familia', 'porcentagem'],
  highlights: [
    {
      value: '10/12',
      label: 'Liberação do último lote do ano',
      note: 'O vale é liberado no dia 10 de cada mês.',
    },
    {
      value: '13 kg',
      label: 'Botijão retirado sem custo',
      note: 'Em revenda credenciada ao programa.',
    },
    {
      value: 'R$ 115,11',
      label: 'Preço médio do botijão, ANP',
      note: 'Semana de 29/11 a 5/12.',
    },
    {
      value: 'R$ 810,50',
      label: 'Renda máxima por pessoa',
      note: 'Meio salário mínimo de R$ 1.621.',
    },
  ],
  sections: [
    {
      heading: 'Quem deve receber o vale em 10/12',
      paragraphs: [
        'O último lote de 2026 do Gás do Povo está previsto para quinta-feira, 10/12. O programa libera os vales no dia 10 de cada mês, mas nem toda família recebe todos os meses: o intervalo depende do número de pessoas registradas no Cadastro Único.',
        'Famílias de duas ou três pessoas recebem uma recarga a cada três meses. Famílias com quatro pessoas ou mais recebem uma a cada dois meses. Por essa regra, entram no lote de dezembro principalmente as famílias menores cujo último vale saiu em setembro e as maiores cujo último vale saiu em outubro. O lote também pode incluir famílias que estão entrando no programa.',
        'Quem recebeu o vale em novembro aguarda a próxima data do seu calendário. A entrada no programa não é automática para todos que cumprem as regras: há seleção, com prioridade neste momento para famílias do Bolsa Família com duas ou mais pessoas.',
      ],
      table: {
        caption: 'Intervalo entre os vales por tamanho de família',
        columns: [
          'Tamanho da família',
          'Intervalo',
          'Último vale que leva a dezembro',
        ],
        rows: [
          ['2 ou 3 pessoas', 'A cada 3 meses', 'Setembro'],
          ['4 pessoas ou mais', 'A cada 2 meses', 'Outubro'],
        ],
      },
    },
    {
      heading: 'Requisitos para participar',
      image: {
        src: '/images/news/gas-do-povo-dezembro-ultimo-lote-do-ano-sai-em-10-12-detalhe.jpg',
        alt: 'Calendário de dezembro de 2026 com o dia 10 marcado ao lado do documento do programa.',
        caption: 'O lote de 10/12 é o último de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelas regras divulgadas no lote de novembro, a família precisa estar inscrita no Cadastro Único, com dados atualizados há no máximo 24 meses, e ter renda mensal de até meio salário mínimo por pessoa. Com o salário mínimo de R$ 1.621, o limite é de R$ 810,50 por integrante.',
        'O CPF do responsável familiar precisa estar regular na Receita Federal. O cadastro também não pode ter pendências como averiguação cadastral ou indício de óbito do responsável familiar. Cumprir os requisitos não garante o vale no mesmo mês, porque a concessão segue critérios como menor renda e maior número de pessoas.',
        'Em um exemplo, uma família de quatro pessoas com renda total de R$ 3.000 tem R$ 750 por integrante e fica dentro do limite. Com renda total de R$ 3.400, a média sobe para R$ 850 e passa do teto de R$ 810,50.',
      ],
    },
    {
      heading: 'Quanto o botijão grátis representa no orçamento',
      paragraphs: [
        'Na semana de 29/11 a 5/12, o levantamento da ANP apontou preço médio de R$ 115,11 para o botijão de 13 kg no país, queda de 0,8%. O valor muda de região para região, e a maior cotação encontrada na pesquisa chegou a R$ 161.',
        'Usando a média como referência, uma família de quatro pessoas, com direito a seis recargas em um ano completo, deixa de gastar cerca de R$ 690,66 (6 x R$ 115,11). Isso equivale a R$ 57,56 por mês. Para uma família de duas ou três pessoas, com quatro recargas, são R$ 460,44 no ano, ou R$ 38,37 por mês. A diferença entre os dois grupos é de R$ 230,22.',
        'A conta serve para planejar o orçamento. O benefício é um vale de recarga do botijão, e não dinheiro depositado na conta da família.',
      ],
      table: {
        caption:
          'Economia estimada em um ano completo, com botijão a R$ 115,11',
        columns: ['Família', 'Recargas no ano', 'Valor de referência'],
        rows: [
          ['2 ou 3 pessoas', '4', 'R$ 460,44'],
          ['4 pessoas ou mais', '6', 'R$ 690,66'],
        ],
      },
    },
    {
      heading: 'Como consultar e retirar o gás',
      paragraphs: [
        'A consulta pode ser feita no aplicativo Meu Social, pelo responsável familiar com o próprio CPF, na página do Gás do Povo no site do Ministério do Desenvolvimento e Assistência Social, pelo Disque Social 121 ou pelos canais da Caixa. O aplicativo também mostra as revendas credenciadas.',
        'Para retirar, leve o botijão vazio de 13 kg a uma revenda credenciada. A validação é feita na maquininha da Caixa com o cartão do Bolsa Família e a senha, com o cartão de débito da Caixa e a senha, ou com o CPF e um código enviado por SMS ao celular cadastrado no banco.',
        'O vale tem prazo de validade, então vale conferir a data no aplicativo e não deixar a retirada para o fim do período. Desconfie de mensagens que pedem senha, código de SMS ou pagamento para liberar o benefício: o código só deve ser informado na hora da retirada, na própria revenda.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando sai o Gás do Povo de dezembro?',
      answer:
        'A liberação está prevista para 10/12, último lote de 2026. Recebe quem está no calendário do mês conforme o tamanho da família.',
    },
    {
      question: 'Preciso fazer inscrição no Gás do Povo?',
      answer:
        'Não há inscrição específica. É preciso estar no Cadastro Único com dados atualizados e cumprir as regras, e a seleção das famílias é feita pelo governo.',
    },
    {
      question: 'O dinheiro do gás cai na conta?',
      answer:
        'Não. O benefício é um vale que dá direito à recarga do botijão de 13 kg em revenda credenciada.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Governo Federal disponibiliza vales do Gás do Povo para 3,1 milhões de famílias',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/governo-federal-disponibiliza-vales-do-gas-do-povo-para-3-1-milhoes-de-familias-nesta-terca-feira-10',
    },
    {
      label:
        'Agência Brasil: Gás do Povo libera vale-recarga para 3,1 milhões de famílias',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/gas-do-povo-libera-vale-recarga-para-31-milhoes-de-familias',
    },
    {
      label: 'Terra: Gás do Povo libera último lote do ano em dezembro',
      url: 'https://www.terra.com.br/noticias/gas-do-povo-libera-ultimo-lote-do-ano-em-dezembro-veja-a-data-e-quem-recebe,cc66a6203d8a54ee9b7b0f55c492f3ff3ouotzis.html',
    },
    {
      label:
        'Tribuna do Sertão: diesel S-10 e gás de cozinha caem na 1ª semana de dezembro, mostra ANP',
      url: 'https://www.tribunadosertao.com.br/geral/2026/12/04/1037332-diesel-s-10-e-gas-de-cozinha-caem-e-gasolina-permanece-estavel-na-1a-semana-de-dezembro-mostra-anp',
    },
  ],
} as const satisfies NewsDocument;
