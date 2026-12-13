import type { NewsDocument } from '../../types';

export const newsBrinquedosNatalSeloInmetro = {
  kind: 'news',
  slug: 'brinquedos-no-natal-2026-selo-do-inmetro-e-troca',
  title:
    'Brinquedo no Natal: confira o selo do Inmetro e saiba o prazo para devolver',
  description:
    'Brinquedos para crianças de até 14 anos precisam do selo do Inmetro. Veja os riscos a evitar e os prazos para devolver ou reclamar de defeito.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/brinquedos-no-natal-2026-selo-do-inmetro-e-troca.jpg',
    alt: 'Ilustração com lista do que conferir antes de comprar um brinquedo, cercada de presentes, blocos de montar e enfeites de Natal.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['natal', 'brinquedos', 'consumidor', 'inmetro', 'criancas'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '14 anos',
      label: 'Idade coberta pela certificação',
      note: 'Brinquedo precisa ter o selo do Inmetro.',
    },
    {
      value: '7 dias',
      label: 'Arrependimento na compra online',
      note: 'Contados do recebimento do produto.',
    },
    {
      value: '90 dias',
      label: 'Reclamação de defeito aparente',
      note: 'Prazo legal para produto durável.',
    },
  ],
  sections: [
    {
      heading: 'O que olhar antes de comprar',
      paragraphs: [
        'Com o Natal chegando, o primeiro item a conferir em um brinquedo é o selo do Inmetro. No Brasil, os produtos destinados a crianças de até 14 anos precisam passar por certificação. O selo indica que o item atende a requisitos de segurança, como controle de substâncias tóxicas e de inflamabilidade, e que é adequado à idade informada.',
        'Procure o selo na embalagem ou no próprio produto, junto com a faixa etária, a identificação do fabricante ou importador e as instruções em português. Um brinquedo indicado para maiores de 3 anos, por exemplo, pode ter peças que uma criança menor consegue engolir.',
        'A falta do selo está entre as principais irregularidades encontradas pela fiscalização. Em novembro de 2025, a Operação Natal Seguro do Inmetro apreendeu mais de 90 mil produtos fora das regras.',
      ],
    },
    {
      heading: 'Os riscos que pedem mais atenção',
      image: {
        src: '/images/news/brinquedos-no-natal-2026-selo-do-inmetro-e-troca-detalhe.jpg',
        alt: 'Detalhe da lista com selo do Inmetro, faixa etária, peças pequenas, pilha botão e nota fiscal.',
        caption:
          'Selo, idade indicada e peças soltas são os primeiros pontos a conferir.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Sociedade Brasileira de Pediatria alerta para peças pequenas que se soltam e podem causar engasgo, pilhas do tipo botão fáceis de alcançar, ímãs pequenos e fortes, cordões compridos, tintas e plásticos tóxicos e sons muito altos, que podem prejudicar a audição.',
        'Pilhas botão e ímãs merecem cuidado especial porque a ingestão pode causar lesões graves. Se houver suspeita de que a criança engoliu um deles, procure atendimento de urgência sem esperar sintomas e ligue 192 se precisar de socorro.',
        'A recomendação vale também depois do presente aberto: descarte sacos e lacres, supervisione a brincadeira, guarde os itens das crianças maiores longe das menores e confira de tempos em tempos se há partes quebradas ou soltas.',
      ],
    },
    {
      heading: 'Compra pela internet exige cuidado extra',
      paragraphs: [
        'Antes de fechar o pedido, confira quem é o vendedor, se ele acumula reclamações e se as fotos correspondem ao que está sendo oferecido. Preço muito abaixo do mercado é um sinal de alerta, embora não prove fraude sozinho. Em plataformas com várias lojas, o nome de quem vende costuma aparecer perto do botão de compra.',
        'Guarde nota fiscal, comprovante de pagamento, anúncio e conversas com a loja. Esses registros ajudam a reclamar no atendimento da empresa, no Procon ou na plataforma consumidor.gov.br.',
        'Desconfie também de links recebidos por mensagem com promoções relâmpago. Digite o endereço da loja no navegador e confira o nome do recebedor antes de confirmar um Pix.',
      ],
    },
    {
      heading: 'Prazos para devolver e para reclamar',
      paragraphs: [
        'Na compra feita fora da loja física, como pela internet ou por telefone, o Código de Defesa do Consumidor dá 7 dias para desistir, contados do recebimento, sem precisar justificar. O dinheiro deve voltar integralmente. Se o brinquedo custou R$ 150 e o frete R$ 25, a devolução é de R$ 175.',
        'Quem receber o pedido em 18/12 tem os 7 dias contados a partir de 19/12, com fim em 25/12. Como a data cai no feriado de Natal, o mais seguro é registrar o pedido de cancelamento antes, por escrito, e guardar o protocolo.',
        'Na loja física, a troca por cor, tamanho ou gosto depende da política do estabelecimento, então pergunte antes de pagar e peça que o prazo conste na nota ou em etiqueta. Já o defeito dá direito a reclamar mesmo sem promessa da loja: o prazo é de 90 dias para produtos duráveis, caso dos brinquedos. Em regra, o fornecedor tem até 30 dias para resolver o problema, e depois disso o consumidor pode pedir outro produto, o dinheiro de volta ou desconto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Brinquedo sem selo do Inmetro pode ser vendido?',
      answer:
        'Não, se for destinado a criança de até 14 anos. Evite a compra e denuncie pela ouvidoria do Inmetro ou ao Procon.',
    },
    {
      question: 'A loja é obrigada a trocar presente que a criança não gostou?',
      answer:
        'Na loja física, não, salvo se ela tiver prometido a troca. Na compra online, há 7 dias para desistir.',
    },
    {
      question: 'Quanto tempo tenho para reclamar de defeito?',
      answer:
        'São 90 dias para produto durável, contados da entrega quando o defeito é aparente e da descoberta quando é oculto.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: como escolher brinquedos seguros neste Natal',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/saiba-como-escolher-brinquedos-seguros-para-as-criancas-neste-natal',
    },
    {
      label: 'Inmetro: alerta para as compras de fim de ano',
      url: 'https://www.gov.br/inmetro/pt-br/centrais-de-conteudo/noticias/vai-as-compras-de-fim-de-ano-confira-o-alerta-do-inmetro',
    },
    {
      label: 'Planalto: Código de Defesa do Consumidor, Lei 8.078/1990',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
  ],
} as const satisfies NewsDocument;
