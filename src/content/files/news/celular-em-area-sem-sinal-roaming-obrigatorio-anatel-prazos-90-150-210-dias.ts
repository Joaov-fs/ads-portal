import type { NewsDocument } from '../../types';

export const newsRoamingObrigatorioAnatel = {
  kind: 'news',
  slug: 'celular-em-area-sem-sinal-roaming-obrigatorio-anatel-prazos-90-150-210-dias',
  title:
    'Celular sem sinal: nova regra de roaming começa em dezembro com prazos de até 210 dias',
  description:
    'Regra da Anatel manda operadoras compartilharem rede em cidades pequenas, localidades e rodovias. Implantação é gradual, em 90, 150 e 210 dias.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/celular-em-area-sem-sinal-roaming-obrigatorio-anatel-prazos-90-150-210-dias.jpg',
    alt: 'Celular com sinal, trecho de estrada, café e documento com os prazos de 90, 150 e 210 dias do roaming.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['celular', 'anatel', 'roaming', 'consumidor', 'rodovias'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '90 dias',
      label: 'Cidades com menos de 30 mil habitantes',
      note: 'Contados da entrada em vigor da regra.',
    },
    {
      value: '150 dias',
      label: 'Localidades fora da sede',
      note: 'Distritos e comunidades.',
    },
    {
      value: '210 dias',
      label: 'Rodovias federais e estaduais',
      note: 'Último prazo do cronograma.',
    },
  ],
  sections: [
    {
      heading: 'O que a regra de roaming determina',
      paragraphs: [
        'A Agência Nacional de Telecomunicações (Anatel) aprovou regras para que o celular de um cliente possa usar a rede de outra operadora em áreas onde a sua não tem cobertura. O Ministério das Comunicações informou que as novas regras passam a valer a partir de dezembro.',
        'A obrigação alcança municípios com menos de 30 mil habitantes, localidades que não são sede de município e rodovias federais e estaduais. Há uma condição importante: ela vale quando a rede nessas áreas resultou de compromissos regulatórios ou de financiamento do governo federal.',
        'Nas rodovias, entram os trechos cuja rede teve financiamento federal, total ou parcial. Ficam de fora trechos em área urbana da sede de municípios com mais de 30 mil habitantes. A regra usa a infraestrutura existente e não obriga a instalação de novas torres.',
        'O roaming é o uso da rede de uma operadora visitada quando a sua não está disponível. A decisão da Anatel foi aprovada pelo Conselho Diretor no início de novembro de 2026, por unanimidade. Para funcionar, depende de acordos entre as empresas, que são justamente o que os prazos cobram. Onde não existe rede de nenhuma operadora, a regra não cria sinal.',
      ],
    },
    {
      heading: 'Quando começa a funcionar em cada lugar',
      image: {
        src: '/images/news/celular-em-area-sem-sinal-roaming-obrigatorio-anatel-prazos-90-150-210-dias-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com os três prazos do roaming por tipo de área.',
        caption:
          'Os prazos contam a partir da entrada em vigor, não de uma data única para todo o país.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A resolução entra em vigor 30 dias depois da publicação no Diário Oficial da União. A partir daí, as operadoras têm prazos diferentes para fechar os acordos, conforme o tipo de área.',
        'Como a entrada em vigor é prevista para dezembro de 2026, a conta aproximada leva o primeiro prazo para março de 2027, o segundo para maio e o das rodovias para julho. O dia exato depende da data de vigência. Se a regra valesse a partir de 10 de dezembro, por exemplo, os limites cairiam em 10 de março, 9 de maio e 8 de julho de 2027.',
      ],
      table: {
        caption: 'Prazos contados da entrada em vigor',
        columns: ['Área', 'Prazo', 'Referência aproximada'],
        rows: [
          [
            'Municípios com menos de 30 mil habitantes',
            '90 dias',
            'Março de 2027',
          ],
          ['Localidades fora da sede', '150 dias', 'Maio de 2027'],
          ['Rodovias federais e estaduais', '210 dias', 'Julho de 2027'],
        ],
      },
    },
    {
      heading: 'Vai ter cobrança? Preciso trocar de chip?',
      paragraphs: [
        'O roaming deve ser automático para o visitante. A cobertura consultada não menciona troca de chip, cadastro ou pedido por parte do cliente.',
        'Sobre o preço, a orientação é que a cobrança siga as condições contratadas com a sua própria operadora, como se o atendimento ocorresse na rede dela. Em um exemplo hipotético, quem paga R$ 60 por mês em um plano continua com as condições desse plano: em 12 meses, R$ 720, e o que exceder franquia segue o que o contrato prevê. Vale conferir o contrato e acompanhar a fatura quando a mudança chegar à sua região.',
        'As operadoras podem pedir dispensa quando houver inviabilidade técnica, com análise da agência. Motivos econômicos ou financeiros não justificam a dispensa.',
      ],
    },
    {
      heading: 'O que fazer se continuar sem sinal',
      paragraphs: [
        'Antes de reclamar, verifique se a área está entre as alcançadas e se o prazo correspondente já venceu. Reiniciar o aparelho e conferir se a seleção de rede está no modo automático ajuda a descartar problema no telefone.',
        'Se a falha persistir, registre a reclamação primeiro na operadora e guarde o número do protocolo. Sem solução, o consumidor pode recorrer aos canais da Anatel e aos órgãos de defesa do consumidor.',
        'Para quem mora ou viaja por essas regiões, não é preciso contratar um segundo chip por causa do anúncio, mas também não convém contar com o novo sinal antes do prazo, principalmente em viagens por estrada.',
        'Enquanto isso, antes de pegar a estrada, baixe mapas para uso sem internet, avise alguém sobre o trajeto e anote telefones importantes. Pequenos negócios que dependem de maquininha ou de Pix em áreas afastadas também devem manter um plano alternativo de pagamento, porque a melhora não chega ao mesmo tempo em todos os lugares.',
      ],
    },
  ],
  faq: [
    {
      question: 'O roaming já funciona em qualquer lugar?',
      answer:
        'Não. A implantação é gradual e vale para as áreas previstas, com prazos de 90, 150 e 210 dias após a entrada em vigor.',
    },
    {
      question: 'Preciso pedir o serviço à operadora?',
      answer:
        'A cobertura sobre a regra diz que o roaming deve ser automático para o visitante.',
    },
  ],
  sources: [
    {
      label:
        'Ministério das Comunicações: celular poderá usar rede de outra operadora a partir de dezembro',
      url: 'https://www.gov.br/mcom/pt-br/noticias/2026/novembro/novas-regras-permitem-que-celular-use-rede-de-outra-operadora-em-areas-sem-cobertura-a-partir-de-dezembro',
    },
    {
      label: 'Anatel: regras de roaming para rodovias e pequenas localidades',
      url: 'https://www.gov.br/anatel/pt-br/assuntos/noticias/anatel-aprova-regras-de-roaming-para-ampliar-conectividade-em-rodovias-e-pequenas-localidades',
    },
    {
      label:
        'Teletime: Anatel estabelece roaming obrigatório em rodovias e pequenos municípios',
      url: 'https://teletime.com.br/04/11/2026/anatel-roaming-rodovias/',
    },
  ],
} as const satisfies NewsDocument;
