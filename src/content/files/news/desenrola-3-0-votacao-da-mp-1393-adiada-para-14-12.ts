import type { NewsDocument } from '../../types';

export const newsDesenrolaVotacaoAdiada14Dezembro = {
  kind: 'news',
  slug: 'desenrola-3-0-votacao-da-mp-1393-adiada-para-14-12',
  title:
    'Desenrola 3.0: votação da MP na comissão é adiada de novo e fica para 14/12',
  description:
    'Reunião de 9/12 foi suspensa e a MP 1.393 volta à pauta em 14/12. Veja o que o texto prevê para dívidas de até R$ 10 mil e o que ainda falta.',
  category: 'financas',
  coverImage: {
    src: '/images/news/desenrola-3-0-votacao-da-mp-1393-adiada-para-14-12.jpg',
    alt: 'Ficha do Desenrola 3.0 com a nova data de 14/12, calendário de dezembro, boleto em atraso de R$ 3.000 e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['desenrola', 'dividas', 'congresso', 'mp-1393', 'credito'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '14/12',
      label: 'Nova data da votação na comissão',
      note: 'Reunião marcada para as 14h30.',
    },
    {
      value: '90%',
      label: 'Desconto mínimo na compra da dívida',
      note: 'Percentual exigido do credor pela União.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Teto do valor original da dívida',
      note: 'Regra geral prevista no texto.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde a última data marcada',
      paragraphs: [
        'A comissão mista de deputados e senadores que analisa a Medida Provisória 1.393/2026, a do Desenrola Brasil 3.0, suspendeu mais uma vez a votação do parecer. A reunião de 9/12 não chegou ao resultado esperado e a retomada ficou marcada para 14/12, às 14h30.',
        'É mais um adiamento. O relator, senador Cid Gomes (PSB-CE), apresentou o parecer em 2/12, quando um pedido de vista coletiva suspendeu a reunião. A votação foi então remarcada, passou para 9/12 e agora ficou para 14/12.',
        'O adiamento não aprova nem rejeita nada. Enquanto o parecer não for votado na comissão, o texto não segue para os plenários da Câmara e do Senado, onde também precisa passar.',
      ],
    },
    {
      heading: 'O que o parecer prevê para quem tem dívida',
      image: {
        src: '/images/news/desenrola-3-0-votacao-da-mp-1393-adiada-para-14-12-detalhe.jpg',
        alt: 'Detalhe da ficha com a nova data, o valor máximo da dívida e o desconto mínimo, ao lado do calendário.',
        caption:
          'Os pontos principais do texto em análise, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A proposta autoriza a União a comprar carteiras de dívidas de pessoas físicas inadimplentes, em bancos e em outras empresas, com limite de R$ 15 bilhões. A compra depende de disponibilidade no orçamento.',
        'Pela regra geral, entram débitos de valor original inferior a R$ 10 mil, com atraso de mais de 720 e menos de 1.645 dias. O Ministério da Fazenda pode permitir outros valores e prazos. Os credores que oferecerem os maiores abatimentos têm prioridade, com desconto de pelo menos 90% do valor original.',
        'Um exemplo: numa dívida de R$ 3.000, a União pagaria no máximo R$ 300 ao credor. Se o abatimento de 90% fosse repassado por inteiro ao devedor, a quitação à vista sairia por R$ 300, uma diferença de R$ 2.700. O repasse integral não é garantido.',
        'No parcelamento haverá juros, que ainda serão definidos pelo Conselho Monetário Nacional. Numa simulação com taxa hipotética de 2% ao mês, os mesmos R$ 300 em 6 vezes dariam parcelas de R$ 53,56 e total de R$ 321,35.',
      ],
      table: {
        caption:
          'Quanto representa o desconto de 90%, se repassado por inteiro',
        columns: ['Dívida original', 'Abatimento', 'Valor restante'],
        rows: [
          ['R$ 800', 'R$ 720', 'R$ 80'],
          ['R$ 3.000', 'R$ 2.700', 'R$ 300'],
          ['R$ 7.500', 'R$ 6.750', 'R$ 750'],
        ],
      },
    },
    {
      heading: 'O que ainda falta e qual é o prazo',
      paragraphs: [
        'Depois da comissão, a medida precisa ser votada no plenário da Câmara e no do Senado. Como se trata de medida provisória, ela vale desde a edição, em 25 de setembro, mas depende da aprovação do Congresso até 4 de março de 2027 para continuar em vigor.',
        'O calendário aperta no fim do ano. O período normal de trabalho do Congresso vai até 22 de dezembro e recomeça em fevereiro. Entre 14 e 22 de dezembro são poucos dias para concluir as etapas que faltam, e o prazo da medida considera o recesso.',
        'Além das dívidas, o parecer reúne outros temas, como um trecho sobre multas no mercado de combustíveis, que gerou o impasse na reunião de 2/12, e regras sobre a portabilidade de benefícios do INSS e a extensão do Gás do Povo. Qualquer um desses pontos pode mudar na votação.',
      ],
    },
    {
      heading: 'O que fazer enquanto a votação não sai',
      paragraphs: [
        'Não existe taxa de adesão, cadastro por link recebido em mensagem nem depósito para garantir vaga. Pedidos desse tipo são sinal de golpe. A votação na comissão também não abre inscrição.',
        'Vale organizar as informações das dívidas atrasadas: o nome do credor, o valor original e a data do vencimento. O Registrato, do Banco Central, mostra as operações com instituições financeiras.',
        'Se o credor fizer uma proposta direta, compare o total a pagar com o seu orçamento antes de aceitar. Não há garantia de que uma dívida específica será comprada pela União nem de qual desconto chegará ao consumidor, então a decisão de fechar um acordo ou esperar é individual.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso aderir ao Desenrola 3.0?',
      answer:
        'O parecer ainda não foi votado na comissão. A reunião de 14/12 é uma etapa da análise da medida provisória e não abre adesão.',
    },
    {
      question: 'Toda dívida de até R$ 10 mil terá 90% de desconto?',
      answer:
        'Não há essa garantia. Os 90% são o desconto mínimo exigido na compra da carteira pela União.',
    },
    {
      question: 'Até quando a medida provisória vale sem aprovação?',
      answer:
        'Até 4 de março de 2027, segundo a ficha de tramitação no Congresso Nacional.',
    },
  ],
  sources: [
    {
      label:
        'Diário do Poder: Congresso adia novamente votação de MP que libera R$ 15 bilhões',
      url: 'https://diariodopoder.com.br/brasil-e-regioes/e10-brasil/congresso-adia-novamente-votacao-de-mp-que-libera-r15-bilhoes',
    },
    {
      label:
        'Congresso Nacional: tramitação da Medida Provisória 1.393 de 2026',
      url: 'https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/175870',
    },
    {
      label:
        'Agência Câmara: comissão pode votar a medida provisória do Desenrola Brasil 3.0',
      url: 'https://www.camara.leg.br/noticias/1326535-comissao-pode-votar-medida-provisoria-do-desenrola-brasil-3-0',
    },
  ],
} as const satisfies NewsDocument;
