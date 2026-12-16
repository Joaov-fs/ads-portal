import type { NewsDocument } from '../../types';

export const newsAlertaCelularDesaparecidos = {
  kind: 'news',
  slug: 'alerta-por-celular-para-desaparecidos-pl-3543-vai-a-sancao',
  title:
    'Desaparecidos: Senado aprova alerta gratuito por celular e texto vai à sanção',
  description:
    'PL 3.543/2025 torna obrigatório o alerta por celular no desaparecimento de crianças, idosos e pessoas com deficiência. Veja como agir.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/alerta-por-celular-para-desaparecidos-pl-3543-vai-a-sancao.jpg',
    alt: 'Ilustração com celular mostrando um alerta de busca, ficha do projeto de lei e mapa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['desaparecidos', 'senado', 'celular', 'seguranca', 'brasil'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: 'R$ 0',
      label: 'Custo do alerta para o usuário',
      note: 'O envio é gratuito.',
    },
    {
      value: 'PL 3.543',
      label: 'Projeto que vai à sanção',
      note: 'Aprovado pelo Senado em 15/12.',
    },
    {
      value: '3 grupos',
      label: 'Público que ativa o alerta obrigatório',
      note: 'Menores, idosos e pessoas com deficiência.',
    },
  ],
  sections: [
    {
      heading: 'O que foi aprovado',
      paragraphs: [
        'O Senado aprovou em 15/12, em votação simbólica, o Projeto de Lei 3.543/2025, que torna obrigatório o alerta imediato em casos de desaparecimento de crianças, adolescentes, idosos e pessoas com deficiência. Como o texto já havia passado pela Câmara, agora segue para a sanção do presidente da República.',
        'Pela proposta, as operadoras de telefonia deverão enviar o aviso de graça aos usuários das regiões onde a pessoa desapareceu. A ideia é que quem circula por perto receba a informação nas primeiras horas, quando as chances de localização costumam ser maiores.',
        'O sistema é chamado de Alerta Pri, em homenagem a Priscila Belfort, desaparecida no centro do Rio de Janeiro em 2004. O estado do Rio já usa um alerta com esse nome desde 2022.',
      ],
    },
    {
      heading: 'Como o alerta deve funcionar',
      image: {
        src: '/images/news/alerta-por-celular-para-desaparecidos-pl-3543-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com o celular exibindo o alerta.',
        caption:
          'O aviso deve chegar aos celulares da região do desaparecimento.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto prevê que a investigação comece imediatamente depois que o desaparecimento for comunicado aos órgãos competentes. Esses órgãos também deverão informar portos, aeroportos, polícias rodoviárias e empresas de transporte interestadual e internacional.',
        'Para evitar boato e uso indevido, os avisos terão de ser coordenados, validados e autorizados por uma autoridade indicada pelo Poder Executivo. Ou seja, a família não dispara o alerta por conta própria.',
        'O poder público também poderá fazer convênios com operadoras e provedores de internet, como serviços de mensagem e redes sociais. Hoje essa previsão legal alcança apenas emissoras de rádio e televisão.',
      ],
      table: {
        caption: 'O que muda com o projeto',
        columns: ['Ponto', 'Previsão no texto'],
        rows: [
          [
            'Quem ativa o alerta',
            'Desaparecimento de menores, idosos e pessoas com deficiência',
          ],
          ['Quem envia', 'Operadoras de telefonia móvel'],
          ['Quanto custa ao usuário', 'Nada'],
          ['Quem autoriza o aviso', 'Autoridade designada pelo Executivo'],
          ['Outros canais', 'Convênios com aplicativos e redes sociais'],
        ],
      },
    },
    {
      heading: 'O que fazer se alguém desaparecer',
      paragraphs: [
        'Não é preciso esperar 24 horas. A família pode registrar o desaparecimento assim que perceber a ausência, em qualquer delegacia, e em muitos estados também pela delegacia virtual.',
        'Leve uma foto recente, documentos, a descrição da roupa, o último local conhecido e informações de saúde, como o uso de remédios. Esses dados ajudam a polícia e, quando o sistema estiver funcionando, a montar o aviso.',
        'Em situação de perigo imediato, ligue 190. Se a pessoa voltar ou for encontrada, comunique a delegacia para que as buscas sejam encerradas.',
        'Quem receber um alerta deve ler a descrição com atenção, avisar a polícia se tiver informação e evitar repassar versões antigas ou montagens. Também desconfie de quem pedir dinheiro em troca de notícia sobre o desaparecido.',
      ],
    },
    {
      heading: 'Quando começa a valer',
      paragraphs: [
        'O alerta ainda não é obrigatório em todo o país. O texto precisa ser sancionado e publicado, e a operação depende de definições do Poder Executivo, como a autoridade responsável por validar os avisos. A Agência Senado não informa um prazo para o envio das primeiras mensagens.',
        'Iniciativas parecidas já existem. Em 2023, um acordo entre o Ministério da Justiça e a empresa Meta passou a divulgar avisos de crianças desaparecidas em redes sociais. O projeto amplia o alcance e coloca a obrigação em lei.',
      ],
    },
  ],
  faq: [
    {
      question: 'Vou pagar para receber o alerta?',
      answer:
        'Não. O texto aprovado diz que o envio pelas operadoras é gratuito.',
    },
    {
      question: 'O alerta já está funcionando em todo o Brasil?',
      answer:
        'Não. O projeto aguarda sanção e depende de definições do Poder Executivo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Brasil terá alerta por celular para casos de desaparecidos',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/brasil-tera-alerta-por-celular-para-casos-de-desaparecidos-aprova-senado',
    },
    {
      label:
        'Agência Câmara: Câmara aprova projeto que aperfeiçoa alerta sobre desaparecimentos',
      url: 'https://www.camara.leg.br/noticias/1180508-camara-aprova-projeto-que-aperfeicoa-sistema-de-alerta-sobre-desaparecimento-de-crianca-idoso-ou-pessoa-com-deficiencia',
    },
  ],
} as const satisfies NewsDocument;
