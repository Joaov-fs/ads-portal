import type { NewsDocument } from '../../types';

export const newsVentaniaSpSemLuzRessarcimento = {
  kind: 'news',
  slug: 'ventania-em-sp-imoveis-sem-luz-como-pedir-ressarcimento',
  title:
    'Ventania na Grande SP: 504 mil imóveis seguiam sem luz às 13h10; veja como pedir ressarcimento',
  description:
    'Apagão após ventania em 7/12 atinge a Grande São Paulo. Veja os prazos para pedir o conserto ou o valor de aparelho queimado e quem avisar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/ventania-em-sp-imoveis-sem-luz-como-pedir-ressarcimento.jpg',
    alt: 'Pedido de ressarcimento com os prazos, lâmpada apagada, tomada solta e calendário com o dia 7 de dezembro marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['energia', 'apagao', 'consumidor', 'defesa-civil', 'sao-paulo'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '504 mil',
      label: 'Imóveis sem luz às 13h10 de 7/12',
      note: 'Por volta das 7h, eram cerca de 840 mil.',
    },
    {
      value: '5 anos',
      label: 'Prazo para pedir ressarcimento',
      note: 'Contados da data provável do dano.',
    },
    {
      value: '90 dias',
      label: 'Janela do rito simplificado',
      note: 'Para danos de 7/12, vai até 7/3/2027.',
    },
    {
      value: '1 dia útil',
      label: 'Vistoria de geladeira e freezer',
      note: 'Para os demais aparelhos, até 10 dias.',
    },
  ],
  sections: [
    {
      heading: 'O que aconteceu na madrugada de 7/12',
      paragraphs: [
        'Uma ventania derrubou árvores e interrompeu o fornecimento de energia em boa parte da Grande São Paulo na madrugada de segunda-feira, 7 de dezembro. Por volta das 7h, cerca de 840 mil endereços atendidos pela Enel estavam sem luz. Às 13h10, a distribuidora ainda contava pelo menos 504 mil imóveis no escuro.',
        'No levantamento das 9h30, eram 729.837 clientes sem energia, dos quais 432.876 na capital. Em Ribeirão Pires, a interrupção alcançava todos os 44.480 clientes da cidade. Os números mudam ao longo do dia conforme as equipes religam trechos da rede.',
        'Entre a meia-noite e as 6h, foram registradas 184 quedas de árvores, sete desabamentos e uma inundação na Grande São Paulo. As maiores rajadas informadas chegaram a 76,7 km/h em Paranapanema e a 74,9 km/h na zona sul da capital. No interior, Rio das Pedras, Monte Mor e Sumaré tiveram 150 mm de chuva ou mais em 24 horas.',
      ],
      table: {
        caption: 'Imóveis sem energia ao longo de 7/12',
        columns: ['Horário', 'Quantidade aproximada'],
        rows: [
          ['Por volta das 7h', '840 mil'],
          ['9h30', '729.837'],
          ['13h10', '504 mil'],
        ],
      },
    },
    {
      heading: 'Aparelho queimou: como pedir o ressarcimento',
      image: {
        src: '/images/news/ventania-em-sp-imoveis-sem-luz-como-pedir-ressarcimento-detalhe.jpg',
        alt: 'Detalhe do pedido de ressarcimento com os prazos de vistoria, resposta e pagamento.',
        caption:
          'O número do protocolo é o comprovante de que o pedido foi feito à distribuidora.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Quando a oscilação ou a interrupção de energia danifica um equipamento, o consumidor pode pedir à distribuidora o conserto, a troca ou o valor correspondente. A regra é da Agência Nacional de Energia Elétrica (Aneel), na Resolução 1.000, e vale para casas, lojas e escritórios ligados em baixa tensão, em todo o país.',
        'O pedido pode ser feito em até 5 anos a partir da data provável do dano. Quem pede em até 90 dias segue um rito simplificado. O contato é com a própria distribuidora, por telefone, internet ou atendimento presencial. Na área da Enel em São Paulo, a cartilha da agência estadual Arsesp indica o telefone 0800 285 0196 para esse tipo de solicitação.',
        'Informe a data e o horário aproximado da falta de luz, liste os aparelhos atingidos e anote o protocolo. A distribuidora pode pedir informações e acesso ao imóvel e aos equipamentos. Segundo a cartilha, o consumidor pode consertar o aparelho por conta e risco antes do fim do prazo de vistoria sem perder o direito. Nesse caso, é prudente guardar o laudo, a nota do serviço e as peças trocadas.',
      ],
      table: {
        caption:
          'Prazos máximos para pedidos feitos em até 90 dias (cartilha da Arsesp)',
        columns: ['Etapa', 'Prazo'],
        rows: [
          ['Vistoria de geladeira ou freezer', '1 dia útil'],
          ['Vistoria dos demais aparelhos', 'até 10 dias'],
          ['Resposta ao consumidor', 'até 15 dias corridos após a vistoria'],
          [
            'Pagamento, conserto ou troca',
            'até 20 dias após a resposta positiva',
          ],
        ],
      },
    },
    {
      heading: 'Exemplo com datas e valores',
      paragraphs: [
        'Imagine uma família que perdeu uma televisão no apagão e recebeu orçamento de R$ 650 para o conserto, além de R$ 480 para reparar a placa da geladeira. O pedido soma R$ 1.130 (R$ 650 + R$ 480). Os valores são hipotéticos e dependem da análise da distribuidora.',
        'Se o pedido for aberto em 8/12, a vistoria da televisão precisa ocorrer até 18/12. Usando todo o prazo de cada etapa, a resposta sairia até 2/1/2027 e o pagamento até 22/1/2027. A geladeira tem fila mais curta, porque a vistoria deve ser feita em 1 dia útil.',
        'A distribuidora pode negar o pedido se um laudo mostrar que o defeito não tem relação com o fornecimento, ou se houver uso incorreto ou problema nas instalações do próprio imóvel. Se a resposta não satisfizer, cabe reclamar na ouvidoria da empresa, na Arsesp, em São Paulo, ou na Aneel, pelo telefone 167. A recusa também não impede procurar o Procon ou a Justiça.',
      ],
    },
    {
      heading: 'Pode haver desconto na conta de luz',
      paragraphs: [
        'Existe ainda uma compensação automática, que não exige pedido. Quando os limites de duração ou de frequência das interrupções de uma unidade são descumpridos, a distribuidora deve lançar o crédito na fatura em até dois meses depois do mês de apuração.',
        'Nem toda falta de luz entra nessa conta. Interrupções com menos de 3 minutos ficam de fora, e situações de emergência ou os chamados dias críticos têm tratamento próprio. Por isso, um temporal não garante crédito: confira as faturas dos próximos dois meses e questione a distribuidora se tiver dúvida.',
      ],
    },
    {
      heading: 'Cuidados e próximos dias',
      paragraphs: [
        'Ao faltar energia, desligue da tomada os aparelhos sensíveis para reduzir o risco quando a luz voltar. Não se aproxime de fios caídos e não se abrigue debaixo de árvores durante rajadas. Em emergência, ligue para a Defesa Civil no 199 ou para o Corpo de Bombeiros no 193. Para receber alertas por SMS, envie o CEP para o número 40199.',
        'Em 7/12, a previsão para a quarta-feira, 9/12, indicava alerta laranja de tempestade do Instituto Nacional de Meteorologia (Inmet), com vento de até 100 km/h, no Paraná, em Santa Catarina, no Rio Grande do Sul e em Mato Grosso do Sul. Os avisos podem mudar, então vale consultar a atualização do dia.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso de nota fiscal do aparelho para fazer o pedido?',
      answer:
        'O ponto de partida é registrar o pedido na distribuidora e anotar o protocolo. Ela informa o que precisa para a análise. Nota, fotos e laudo ajudam a comprovar o dano.',
    },
    {
      question: 'Posso mandar consertar antes da visita da distribuidora?',
      answer:
        'Segundo a cartilha da Arsesp, sim, por conta e risco do consumidor, sem perder o direito de pedir. Guarde o laudo, a nota do serviço e as peças trocadas.',
    },
    {
      question: 'O crédito por falta de luz precisa ser pedido?',
      answer:
        'Não. Quando há descumprimento dos limites individuais, a compensação é lançada na própria fatura. Nem toda interrupção entra no cálculo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: ventania provoca queda de árvores em São Paulo (7/12)',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/ventania-provoca-queda-de-arvores-em-sp-mulher-esta-desaparecida',
    },
    {
      label: 'Arsesp: cartilha de ressarcimento de danos elétricos',
      url: 'https://www.arsesp.sp.gov.br/Documentosgerais/Cartilha%20Ressarcimento%20de%20Danos%20Eletricos%2030-06-26.pdf',
    },
    {
      label: 'Arsesp: cartilha sobre continuidade no fornecimento de energia',
      url: 'https://www.arsesp.sp.gov.br/Documentosgerais/Cartilh%20Tem%C3%A1tica_Continuidade%20Fornecimento.pdf',
    },
    {
      label: 'O Antagonista: balanço de imóveis sem energia às 13h10 de 7/12',
      url: 'https://oantagonista.com.br/brasil/mais-de-500-mil-imoveis-seguem-sem-energia-em-sp/',
    },
    {
      label: 'O Tempo: avisos do Inmet para 7 a 9/12',
      url: 'https://www.otempo.com.br/tempo/2026/12/7/ate-100-mm-de-chuva-e-vento-de-100-km-h-tempestades-tem-data-para-castigar-17-estados-e-o-df-ate-quarta-9-12',
    },
  ],
} as const satisfies NewsDocument;
