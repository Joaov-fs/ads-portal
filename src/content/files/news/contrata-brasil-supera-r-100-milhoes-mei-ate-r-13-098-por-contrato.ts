import type { NewsDocument } from '../../types';

export const newsContrataBrasil100Milhoes = {
  kind: 'news',
  slug: 'contrata-brasil-supera-r-100-milhoes-mei-ate-r-13-098-por-contrato',
  title:
    'Contrata+Brasil passa de R$ 100 milhões: MEI pode vender serviço de até R$ 13.098 ao governo',
  description:
    'Plataforma que liga MEIs e agricultores a compras públicas passou de R$ 100 milhões em contratos. Cada serviço de MEI vai até R$ 13.098,41.',
  category: 'financas',
  coverImage: {
    src: '/images/news/contrata-brasil-supera-r-100-milhoes-mei-ate-r-13-098-por-contrato.jpg',
    alt: 'Documento com os números do Contrata+Brasil, celular com o limite por contrato, caderno de pequenos reparos, caneta e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['mei', 'contrata-brasil', 'compras-publicas', 'negocios', 'financas'],
  featuredCalculators: ['excesso-limite-mei', 'das-limite-mei'],
  highlights: [
    {
      value: 'R$ 100 mi',
      label: 'Contratações já superadas',
      note: 'Dados até outubro de 2026.',
    },
    {
      value: 'R$ 13.098,41',
      label: 'Limite por contrato de MEI',
      note: 'Para contratação de serviços.',
    },
    {
      value: '45 mil',
      label: 'Fornecedores cadastrados',
      note: 'Número aproximado.',
    },
    {
      value: '272',
      label: 'Ocupações contempladas',
      note: 'Eram 47 no lançamento.',
    },
  ],
  sections: [
    {
      heading: 'O balanço divulgado em 3/12',
      paragraphs: [
        'O Contrata+Brasil, plataforma do governo federal que aproxima pequenos fornecedores dos compradores públicos, ultrapassou R$ 100 milhões em contratações. O balanço, com dados até outubro de 2026, foi divulgado em 3 de dezembro pelo Ministério da Gestão e da Inovação em Serviços Públicos (MGI).',
        'Desde o lançamento, em fevereiro de 2025, foram divulgadas cerca de 98 mil oportunidades. A plataforma reúne aproximadamente 45 mil fornecedores e 3 mil órgãos e entidades públicas, entre prefeituras, governos estaduais, órgãos federais e estatais.',
        'Dentro do total, os serviços respondem por R$ 48,6 milhões e as compras de alimentos da agricultura familiar chegaram a R$ 50,5 milhões em 2026, ante R$ 815 mil em 2025. Outro R$ 1 milhão corresponde a serviços para eventos e ações institucionais.',
      ],
      table: {
        caption: 'Contrata+Brasil em números, até outubro de 2026',
        columns: ['Indicador', 'Valor'],
        rows: [
          ['Total em contratações', 'mais de R$ 100 milhões'],
          ['Serviços', 'R$ 48,6 milhões'],
          ['Agricultura familiar em 2026', 'R$ 50,5 milhões'],
          ['Eventos e ações institucionais', 'R$ 1 milhão'],
          ['Oportunidades divulgadas', 'cerca de 98 mil'],
        ],
      },
    },
    {
      heading: 'Quem pode participar e como funciona',
      image: {
        src: '/images/news/contrata-brasil-supera-r-100-milhoes-mei-ate-r-13-098-por-contrato-detalhe.jpg',
        alt: 'Detalhe do documento com o total contratado, os serviços, a agricultura familiar e o limite por contrato.',
        caption: 'Os principais números da plataforma.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Microempreendedores individuais e fornecedores da agricultura familiar de todo o país podem acessar a plataforma de graça e consultar as oportunidades, no endereço oficial gov.br/contratamaisbrasil.',
        'O funcionamento é simples: o órgão público publica a necessidade, como um pequeno reparo em um prédio; o fornecedor consulta as condições e envia a proposta pela própria plataforma. Quem é selecionado executa o serviço e recebe por ele. Os cadastrados também recebem avisos de novas oportunidades pelo WhatsApp.',
        'O catálogo cresceu em etapas. Começou com 47 ocupações, passou a 107 em maio de 2026, ganhou mais 34 em junho e chegou a 272 em agosto. Desde dezembro de 2025, a plataforma também atende pequenos reparos em escolas pelo Programa Dinheiro Direto na Escola, com cerca de 138 mil escolas elegíveis.',
      ],
    },
    {
      heading: 'A conta que o MEI precisa fazer antes',
      paragraphs: [
        'Cada contrato de serviço destinado a MEI tem limite de R$ 13.098,41. Esse teto vale por contratação e não substitui o limite anual de faturamento do MEI, que em 2026 é de R$ 81 mil e soma todas as vendas, para o governo e para clientes particulares.',
        'Exemplo: seis contratos no valor máximo somam R$ 78.590,46 e deixam apenas R$ 2.409,54 de folga no ano. Um sétimo contrato do mesmo tamanho levaria o total a R$ 91.688,87, R$ 10.688,87 acima do limite de 2026. Para 2027, o governo informou teto de R$ 110 mil, com regras próprias de aplicação.',
        'Para quem abriu o MEI no meio do ano, o limite é proporcional aos meses de atividade. Vale simular na calculadora de excesso de limite antes de aceitar um serviço grande, porque ultrapassar o teto muda a tributação e pode levar ao desenquadramento.',
      ],
    },
    {
      heading: 'Cuidados para quem vai se cadastrar',
      paragraphs: [
        'O acesso é gratuito, por isso desconfie de qualquer pessoa que cobre para cadastrar a empresa ou prometa contrato garantido. Use sempre o endereço oficial do gov.br e não envie senhas por mensagem.',
        'Antes de mandar uma proposta, calcule material, deslocamento, horas de trabalho e a contribuição mensal do DAS. Um serviço de R$ 2.000 com R$ 700 de material e R$ 100 de transporte deixa R$ 1.200 para pagar o seu trabalho e os impostos. Preço abaixo do custo pode ganhar a disputa e ainda assim dar prejuízo.',
        'Confira também o prazo de execução e as condições de pagamento descritos em cada oportunidade, porque o balanço do governo não fixa um prazo único.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto custa participar do Contrata+Brasil?',
      answer:
        'O acesso é gratuito para microempreendedores individuais e fornecedores da agricultura familiar.',
    },
    {
      question: 'Qual o valor máximo de um serviço contratado de MEI?',
      answer:
        'R$ 13.098,41 por contrato. O total do ano continua sujeito ao limite de faturamento do MEI, de R$ 81 mil em 2026.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Contrata+Brasil supera R$ 100 milhões em contratações',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/o-governo-tambem-e-cliente-do-pequeno-negocio-contrata-brasil-supera-r-100-milhoes-em-contratacoes',
    },
    {
      label:
        'Ministério da Gestão e da Inovação: balanço do Contrata+Brasil, dezembro de 2026',
      url: 'https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/o-governo-tambem-e-cliente-do-pequeno-negocio-contrata-brasil-supera-r-100-milhoes-em-contratacoes',
    },
    {
      label: 'Contrata+Brasil: página oficial da plataforma',
      url: 'https://www.gov.br/contratamaisbrasil',
    },
  ],
} as const satisfies NewsDocument;
