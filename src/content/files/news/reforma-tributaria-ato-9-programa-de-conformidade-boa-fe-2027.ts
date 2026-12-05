import type { NewsDocument } from '../../types';

export const newsReformaTributariaProgramaConformidade2027 = {
  kind: 'news',
  slug: 'reforma-tributaria-ato-9-programa-de-conformidade-boa-fe-2027',
  title:
    'Reforma tributária: regra de boa-fé afasta multa por dúvida de interpretação em 2027',
  description:
    'Ato da Receita e do Comitê Gestor do IBS cria programa com adesão automática para 2027. Veja os requisitos para não ser multado e o que fica de fora.',
  category: 'economia',
  coverImage: {
    src: '/images/news/reforma-tributaria-ato-9-programa-de-conformidade-boa-fe-2027.jpg',
    alt: 'Documento do programa de conformidade com cinco itens marcados, nota fiscal, carimbo de boa-fé, calculadora e caneta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: [
    'reforma-tributaria',
    'cbs',
    'ibs',
    'receita-federal',
    'nota-fiscal',
    'mei',
    'simples-nacional',
  ],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '31/12/2027',
      label: 'Validade do programa',
      note: 'Inclui manifestações protocoladas até essa data.',
    },
    {
      value: '5',
      label: 'Requisitos cumulativos',
      note: 'Todos precisam ser atendidos juntos.',
    },
    {
      value: '11,3%',
      label: 'Alíquota de referência da CBS',
      note: 'Cálculo aprovado pelo TCU em outubro.',
    },
  ],
  sections: [
    {
      heading: 'O que saiu no papel',
      paragraphs: [
        'A Receita Federal e o Comitê Gestor do IBS publicaram o Ato Conjunto RFB/CGIBS nº 9, de 1º de dezembro de 2026, que regulamenta o Programa Nacional de Conformidade Tributária para 2027. A notícia oficial da Receita saiu em 2/12.',
        'A regra vale para o Imposto sobre Bens e Serviços (IBS), de estados e municípios, e para a Contribuição sobre Bens e Serviços (CBS), federal. A cobrança efetiva começa em 2027, e o ato produz efeitos até 31 de dezembro desse ano.',
        'O que muda em relação a novembro: em 17/11, o secretário da Receita havia dito no Senado que erros de boa-fé não deveriam ser punidos. Agora há um ato normativo que diz quem entra no programa e em que condições a penalidade é afastada.',
      ],
    },
    {
      heading: 'Quem entra e como continuar no programa',
      image: {
        src: '/images/news/reforma-tributaria-ato-9-programa-de-conformidade-boa-fe-2027-detalhe.jpg',
        alt: 'Detalhe da ilustração: lista de requisitos do programa de conformidade e carimbo de boa-fé.',
        caption: 'São cinco requisitos cumulativos para afastar a penalidade.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A adesão é automática para todos os contribuintes e responsáveis sujeitos ao IBS e à CBS. Quem não quiser participar precisa se manifestar em sentido contrário.',
        'Para permanecer, é preciso agir de boa-fé, com transparência, cooperação e coerência, responder no prazo às comunicações do fisco e corrigir no prazo as inconsistências apontadas.',
        'As mensagens enviadas a partir de monitoramento ou cruzamento de dados não caracterizam início de procedimento fiscal. Assim, o contribuinte pode ajustar a informação de forma espontânea.',
      ],
      table: {
        caption: 'Os cinco requisitos para afastar a penalidade',
        columns: ['Requisito', 'Em palavras simples'],
        rows: [
          [
            'Dúvida relevante',
            'Não havia regulamento ou orientação na data do fato gerador',
          ],
          [
            'Fundamento técnico',
            'A interpretação adotada é razoável e justificada',
          ],
          [
            'Sem intenção indevida',
            'Não busca reduzir ou suprimir informação ou tributo',
          ],
          ['Sem omissão', 'Fatos relevantes não são escondidos'],
          ['Sem obstáculo', 'A conduta não dificulta o conhecimento do fisco'],
        ],
      },
    },
    {
      heading: 'O que a proteção não faz',
      paragraphs: [
        'O ato trata da penalidade ligada às obrigações acessórias do IBS e da CBS, como informações em documentos e declarações, quando há divergência de interpretação. O texto não prevê dispensa do tributo nem dos juros.',
        'A relevância da dúvida pode ser demonstrada por manifestação técnica, apresentada por entidades setoriais, pelo Conselho Federal de Contabilidade ou pelo próprio contribuinte, ou por uma harmonização posterior do entendimento. Manifestações com dados inexatos, descrição incompleta ou intenção protelatória não são aceitas.',
        'Também é possível indicar um contador registrado no Conselho Regional de Contabilidade para dar assistência técnica, desde que ele concorde. A indicação não transfere ao profissional a responsabilidade pelo imposto.',
      ],
    },
    {
      heading: 'Exemplo em reais para a pequena empresa',
      paragraphs: [
        'Pense em um serviço de R$ 10.000 sem nenhum benefício. Usando a alíquota de referência de 11,3% da CBS apenas como régua, o tributo federal seria de R$ 1.130. Se a empresa aplicasse por engano uma redução de 60%, destacaria R$ 452, uma diferença de R$ 678.',
        'A garantia do ato trata da penalidade por divergência de interpretação, e só se os cinco requisitos forem cumpridos. Ela não promete que os R$ 678 deixem de ser cobrados. O exemplo é hipotético, e a alíquota efetiva varia conforme o regime, as reduções e os créditos.',
        'Antes de janeiro, vale revisar com o contador o cadastro de produtos e serviços, o sistema emissor de notas e a rotina de leitura das mensagens do fisco. Guarde por escrito os motivos de cada interpretação adotada: é esse registro que mostra a boa-fé.',
      ],
      table: {
        caption: 'Simulação sobre um serviço de R$ 10.000',
        columns: ['Situação', 'CBS calculada'],
        rows: [
          ['Alíquota de referência de 11,3%', 'R$ 1.130'],
          ['Com redução de 60% aplicada por engano', 'R$ 452'],
          ['Diferença', 'R$ 678'],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'Preciso me inscrever no programa de conformidade?',
      answer:
        'Não. O enquadramento é automático para quem está sujeito ao IBS e à CBS, salvo manifestação em contrário.',
    },
    {
      question: 'O programa perdoa imposto atrasado?',
      answer:
        'Não há essa previsão no ato. A proteção descrita é contra penalidade por divergência de interpretação em obrigações acessórias, quando cumpridos os requisitos.',
    },
    {
      question: 'Até quando vale?',
      answer: 'O ato produz efeitos até 31 de dezembro de 2027.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: programa de conformidade reconhece boa-fé do contribuinte na transição',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/programa-de-conformidade-reconhece-boa-fe-do-contribuinte-na-transicao-da-reforma-tributaria',
    },
    {
      label: 'CGIBS: Ato Conjunto RFB/CGIBS nº 9, de 1º de dezembro de 2026',
      url: 'https://cgibs.gov.br/upload/arquivos/202612/01174348-ato-conjunto-rfb-cgibs-9-01-12-docx.pdf',
    },
    {
      label:
        'Agência Brasil: TCU aprova cálculo da alíquota de referência da CBS em 11,3%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-10/tcu-aprova-calculo-da-aliquota-de-referencia-da-cbs-em-113',
    },
  ],
} as const satisfies NewsDocument;
