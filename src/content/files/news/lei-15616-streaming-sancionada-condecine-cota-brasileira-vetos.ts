import type { NewsDocument } from '../../types';

export const newsLei15616StreamingSancionada = {
  kind: 'news',
  slug: 'lei-15616-streaming-sancionada-condecine-cota-brasileira-vetos',
  title:
    'Lei 15.616 sanciona o streaming com Condecine de até 3% e cota de 10%, com cinco vetos',
  description:
    'O presidente sancionou a lei do streaming: Condecine sobre a receita das plataformas e cota de obras brasileiras. A lei vale um ano após a publicação, com vetos.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lei-15616-streaming-sancionada-condecine-cota-brasileira-vetos-foto.jpg',
    alt: 'Vista de cima do Plenário do Senado Federal, com a mesa diretora, as bancadas de madeira e o painel de votação.',
    caption:
      'Plenário do Senado em sessão de 10/12/2026, um dia depois de os senadores aprovarem o projeto do streaming.',
    credit: 'Foto: Ton Molina/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55701516768/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['streaming', 'condecine', 'ancine', 'lei', 'vetos', 'audiovisual'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O presidente sancionou em 29/12, com cinco vetos parciais, a lei que cobra Condecine do streaming e cria cota de obras brasileiras nos catálogos. O texto saiu em edição extra do Diário Oficial.',
    whatChangesForYou:
      'Na sua assinatura e no catálogo, nada muda agora: a lei só vale um ano após a publicação, e a taxa é cobrada das empresas. A lei não fixa o preço das mensalidades.',
    whatComesNext:
      'O Congresso ainda pode analisar os vetos em sessão conjunta, e as regras de provedor de pequeno porte dependem de regulamento. A cota começa em dezembro de 2027.',
  },
  highlights: [
    {
      value: 'R$ 4,8 mi',
      label: 'Receita anual isenta de Condecine',
      note: 'Vale para as plataformas de compartilhamento de vídeos.',
    },
    {
      value: '1 ano',
      label: 'Prazo para a lei entrar em vigor',
      note: 'Contado da publicação em 29/12/2026.',
    },
    {
      value: '1,6 p.p.',
      label: 'Alta anual da cota depois do início',
      note: 'A cota sobe a cada ano até chegar ao teto.',
    },
    {
      value: 'R$ 171.200',
      label: 'Condecine de quem fatura R$ 100 mi',
      note: 'Exemplo para compartilhamento de vídeos, pela tabela da lei.',
    },
  ],
  sections: [
    {
      heading: 'O que a Lei 15.616 estabelece',
      image: {
        src: '/images/news/lei-15616-streaming-sancionada-condecine-cota-brasileira-vetos-detalhe.jpg',
        alt: 'Bancadas do Plenário do Senado vistas de cima, com senadores sentados e um fotógrafo ao lado da mesa dos taquígrafos.',
        caption:
          'Bancadas do Plenário do Senado em sessão de 10/12/2026, na semana em que o projeto foi aprovado.',
        credit: 'Foto: Ton Molina/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55701516768/',
      },
      paragraphs: [
        'A Lei 15.616, de 29 de dezembro de 2026, dispõe sobre a oferta de serviços de vídeo sob demanda e cria uma nova modalidade de Condecine, a contribuição que financia o audiovisual brasileiro. Ela nasceu do PL 2.331/2022, aprovado pelo Senado em 9/12, e foi publicada em edição extra do Diário Oficial da União. Segundo o artigo 18, a lei só entra em vigor depois de um ano da publicação, ou seja, perto do fim de 2027.',
        'A base de cálculo da Condecine é a receita bruta anual com os serviços, e a publicidade entra na conta. Para o vídeo sob demanda e a TV por aplicação de internet, o teto é de 3%, e as empresas com receita abaixo do limite da Lei Complementar 123 (R$ 4,8 milhões por ano) ficam com alíquota zero. Para as plataformas de compartilhamento de vídeos, a tabela vai de 0,1% a 0,8%.',
        'Os catálogos passam a ter de reservar ao menos 10% para conteúdos brasileiros, e metade desse percentual precisa vir de obras independentes. A Agência Nacional do Cinema (Ancine) pode dispensar o cumprimento total quando ficar comprovada a impossibilidade, segundo o artigo 10.',
      ],
    },
    {
      heading: 'Quanto as plataformas de compartilhamento pagam',
      paragraphs: [
        'Pela tabela do anexo da lei, a Condecine das plataformas de compartilhamento de vídeos usa faixas de receita bruta anual, cada uma com uma alíquota e uma parcela a deduzir. A conta é a receita vezes a alíquota, menos a parcela a deduzir.',
        'Um exemplo do portal: uma plataforma com receita de R$ 100 milhões por ano está na faixa de 0,2%. São R$ 200.000 de alíquota, menos R$ 28.800 de parcela a deduzir, o que dá R$ 171.200 de Condecine. O número é só uma ilustração: o valor real depende da receita de cada empresa e do regulamento.',
        'Para streaming e TV por aplicativo, o texto da lei usa como referência o limite da Lei Complementar 123 e múltiplos dele, com alíquotas de 0%, 1,5% e 3%. Como a tabela depende de regulamentação para ser aplicada em reais a cada empresa, o portal não faz esse cálculo aqui.',
      ],
      table: {
        caption:
          'Condecine do compartilhamento de vídeos, por receita bruta anual',
        columns: ['Receita bruta anual', 'Alíquota', 'Parcela a deduzir'],
        rows: [
          ['Até R$ 4.800.000', 'Isento', 'Não há'],
          ['De R$ 4.800.000,01 a R$ 24.000.000', '0,1%', 'R$ 4.800'],
          ['De R$ 24.000.000,01 a R$ 100.000.000', '0,2%', 'R$ 28.800'],
          ['De R$ 100.000.000,01 a R$ 250.000.000', '0,4%', 'R$ 228.800'],
          ['De R$ 250.000.000,01 a R$ 350.000.000', '0,6%', 'R$ 728.800'],
          ['Acima de R$ 350.000.000', '0,8%', 'R$ 1.428.800'],
        ],
      },
    },
    {
      heading: 'Como a cota de conteúdo brasileiro vai crescer',
      paragraphs: [
        'O artigo 11 prevê que a cota comece em 2%, um ano depois da publicação da lei, e suba 1,6 ponto percentual a cada ano, até chegar ao teto de 10%. Na prática, o primeiro percentual vale a partir de dezembro de 2027, e o teto só é alcançado cinco anos depois.',
        'A conta abaixo foi feita pelo portal a partir da regra do artigo 11. Metade de cada percentual precisa corresponder a obras brasileiras independentes.',
      ],
      table: {
        caption: 'Cota mínima de conteúdo brasileiro no catálogo',
        columns: ['Ano de aplicação', 'Cota mínima'],
        rows: [
          ['2027 (a partir de dezembro)', '2%'],
          ['2028', '3,6%'],
          ['2029', '5,2%'],
          ['2030', '6,8%'],
          ['2031', '8,4%'],
          ['2032', '10%'],
        ],
      },
    },
    {
      heading: 'O que foi vetado e o que mudou desde a aprovação',
      paragraphs: [
        'A Mensagem de veto nº 1.023, de 29/12, derrubou cinco trechos do projeto. O primeiro está no artigo 10 (parágrafos 2, 3, 6, 7 e 8), que trazia exceções à cota, como a dispensa de quem tivesse mais de 700 obras brasileiras no catálogo e de provedores com menos de 200 mil usuários. A justificativa foi que esses pontos enfraqueceriam a política de ampliar a oferta de obras nacionais e independentes.',
        'O segundo é o inciso que permitia abater de 1% a 3% da Condecine em formação de mão de obra, porque deixaria o próprio contribuinte definir a aplicação de recursos. O terceiro tira permissões a agentes ligados a programadoras e empacotadoras, por descaracterizarem o requisito de independência.',
        'Os dois últimos vetos, apoiados pelo Ministério da Fazenda, retiram da Ancine o poder de arbitrar a receita das empresas e de lançar créditos tributários e multas, por sobreposição com a Receita Federal. O que mudou em relação à notícia de 10/12: a dispensa da cota por número de obras ou de usuários, que estava no texto aprovado, ficou de fora da lei, e a definição de provedor de pequeno porte passa a depender de regulamento.',
        'Os vetos voltam ao Congresso, que pode derrubá-los em sessão conjunta com votos de pelo menos 257 deputados e 41 senadores.',
      ],
    },
  ],
  faq: [
    {
      question: 'A lei do streaming já está valendo?',
      answer:
        'Não. Ela foi publicada em 29/12/2026, mas só entra em vigor depois de um ano, segundo o artigo 18.',
    },
    {
      question: 'A mensalidade do streaming vai subir?',
      answer:
        'A lei não fixa preço de assinatura. A Condecine é cobrada das empresas, e cada uma decide se repassa o custo.',
    },
    {
      question: 'O que foi vetado na lei do streaming?',
      answer:
        'Cinco pontos: exceções à cota, o abatimento por formação de mão de obra, permissões a agentes ligados a programadoras e dois poderes da Ancine sobre a Receita.',
    },
  ],
  sources: [
    {
      label: 'Presidência da República: Lei 15.616, de 29 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15616.htm',
    },
    {
      label:
        'Presidência da República: Mensagem de veto nº 1.023, de 29 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/msg/vep/vep-1023-26.htm',
    },
    {
      label:
        'Tela Viva: Lula sanciona Lei do Streaming, com vetos significativos',
      url: 'https://telaviva.com.br/30/12/2026/lula-sanciona-lei-do-streaming-com-vetos-significativos/',
    },
    {
      label:
        'Agência Brasil: Senado aprova regulação do streaming, que vai à sanção presidencial',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/senado-aprova-regulacao-do-streaming-que-vai-sancao-presidencial',
    },
  ],
} as const satisfies NewsDocument;
