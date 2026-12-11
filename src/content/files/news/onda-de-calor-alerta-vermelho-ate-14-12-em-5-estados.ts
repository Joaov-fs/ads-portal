import type { NewsDocument } from '../../types';

export const newsOndaDeCalorAlertaVermelho1412 = {
  kind: 'news',
  slug: 'onda-de-calor-alerta-vermelho-ate-14-12-em-5-estados',
  title:
    'Onda de calor: alerta vermelho do Inmet vai até pelo menos 14/12 em áreas de 5 estados',
  description:
    'Aviso de grande perigo atinge partes de BA, MG, GO, PI e TO. Veja as regiões, os sinais de insolação, o que fazer e quando ligar para o SAMU 192.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/onda-de-calor-alerta-vermelho-ate-14-12-em-5-estados.jpg',
    alt: 'Quadro do alerta de calor, sol, termômetro, garrafa de água, óculos e calendário com os dias 9 a 14 de dezembro marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['calor', 'inmet', 'saude', 'defesa-civil', 'nordeste'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '14/12',
      label: 'Alerta vale pelo menos até',
      note: 'O aviso começou em 9 de dezembro.',
    },
    {
      value: '+5 °C',
      label: 'Calor acima da média',
      note: 'Por cinco dias seguidos ou mais.',
    },
    {
      value: '41 °C',
      label: 'Previsão para Teresina',
    },
    {
      value: '192',
      label: 'SAMU, em caso de emergência',
    },
  ],
  sections: [
    {
      heading: 'Onde vale o aviso de grande perigo',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) mantém em 11 de dezembro o aviso vermelho para onda de calor, o nível de grande perigo. Ele começou na quarta-feira, 9, e prevê temperaturas 5 °C acima da média por cinco dias ou mais, pelo menos até segunda-feira, 14.',
        'O aviso não cobre os estados inteiros. Na Bahia, alcança o centro-sul, o centro-norte, o extremo oeste e o Vale São-Franciscano. Em Minas Gerais, as regiões Norte e Noroeste. Também entram sete municípios do leste do Tocantins, oito do sudoeste do Piauí e oito do leste e do norte de Goiás.',
        'Entre as cidades citadas estão Luís Eduardo Magalhães, São Desidério, Correntina, Irecê, Bom Jesus da Lapa e Xique-Xique, na Bahia, e Chapada Gaúcha, Itacarambi e Montalvânia, em Minas. A lista completa de municípios fica no site de avisos do Inmet, que é atualizado ao longo do dia.',
      ],
    },
    {
      heading: 'Calor também aperta no restante do Nordeste',
      image: {
        src: '/images/news/onda-de-calor-alerta-vermelho-ate-14-12-em-5-estados-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com nível vermelho, início em 9/12, validade até 14/12 e 5 °C acima da média.',
        caption:
          'O aviso vermelho é o mais alto da escala de alertas do Inmet.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Mesmo fora da área do aviso, o calor é forte. Em 9 de dezembro, estações do Piauí, Ceará, Bahia, Paraíba, Sergipe e Rio Grande do Norte registraram 40 °C ou mais, com destaque para São João do Piauí, com 41,5 °C.',
        'Na previsão do Inmet até domingo, 13, Teresina pode chegar a 41 °C, São Luís a 35 °C e Salvador e Maceió a 34 °C. Nas capitais do litoral, a umidade alta pode fazer a sensação térmica passar de 40 °C. O instituto também alerta para o risco de queimadas.',
        'No Sul, o problema é outro. Em 11 de dezembro há aviso laranja para tempestades em áreas do Paraná, Santa Catarina, Rio Grande do Sul, Mato Grosso do Sul e na região de Presidente Prudente (SP), com chuva de 50 a 100 mm no dia, ventos de 60 a 100 km/h e granizo.',
      ],
      table: {
        caption: 'Alertas e previsões do Inmet citados nesta notícia',
        columns: ['Local', 'Situação'],
        rows: [
          [
            'Partes de BA, MG, GO, PI e TO',
            'Aviso vermelho de calor até 14/12',
          ],
          ['Teresina', 'Até 41 °C na previsão até 13/12'],
          ['São Luís', 'Até 35 °C'],
          ['Salvador e Maceió', 'Até 34 °C'],
          [
            'Áreas do Sul, MS e oeste de SP',
            'Aviso laranja de tempestade em 11/12',
          ],
        ],
      },
    },
    {
      heading: 'Como se proteger nos próximos dias',
      paragraphs: [
        'O Ministério da Saúde recomenda beber água com frequência, mesmo sem sede, e evitar álcool e cafeína. Use roupas leves e claras, prefira refeições leves, com frutas e saladas, e deixe atividades ao ar livre para o começo da manhã ou o fim da tarde. Evite o sol entre 10h e 16h e use protetor solar com fator 30 ou maior.',
        'O cuidado deve ser maior com idosos, crianças, gestantes, pessoas em situação de rua e quem tem doença do coração, dos rins, respiratória ou diabetes. Quem usa remédios como diuréticos ou para pressão deve observar os sintomas e não mudar a dose sem orientação médica.',
        'No trabalho ao ar livre, faça pausas à sombra e mantenha água por perto. Nunca deixe criança, idoso ou animal dentro de carro parado, nem por poucos minutos.',
      ],
    },
    {
      heading: 'Sinais de insolação e o que fazer',
      paragraphs: [
        'Dor de cabeça, tontura, náusea, fraqueza, cãibras, pele quente e seca e pulso acelerado são sinais de atenção. Confusão mental, desmaio, respiração difícil ou convulsão indicam emergência: ligue para o SAMU, no 192.',
        'Enquanto o socorro não chega, leve a pessoa para um local fresco e ventilado, retire o excesso de roupa e aplique compressas frias na testa, no pescoço, nas axilas e nas virilhas. Se ela estiver consciente, mantenha a cabeça elevada e ofereça água fresca.',
        'Em caso de incêndio em vegetação, acione os Bombeiros, no 193. Para ocorrências ligadas a temporais, como alagamento ou risco de desabamento, o contato é a Defesa Civil, no 199.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vale o alerta vermelho de calor?',
      answer:
        'Pelo menos até 14 de dezembro, segundo o Inmet. O aviso pode ser alterado, então vale acompanhar as atualizações.',
    },
    {
      question:
        'A empresa é obrigada a liberar o trabalhador por causa do alerta?',
      answer:
        'O aviso meteorológico, sozinho, não suspende o expediente. Quem trabalha exposto ao calor deve procurar a empresa, o sindicato ou a área de segurança do trabalho para saber quais medidas de proteção se aplicam.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Inmet mantém aviso de grande perigo de onda de calor no Nordeste',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/inmet-mantem-aviso-de-grande-perigo-de-onda-de-calor-no-nordeste',
    },
    {
      label: 'Inmet: Nordeste registra temperaturas de até 41 °C',
      url: 'https://portal.inmet.gov.br/noticias/em-meio-%C3%A0-onda-de-calor-nordeste-registra-temperaturas-de-at%C3%A9-41-c-nos-pr%C3%B3ximos-dias',
    },
    {
      label: 'Ministério da Saúde: ondas de calor',
      url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/o/ondas-de-calor',
    },
    {
      label: 'Ministério da Saúde: insolação',
      url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/i/insolacao',
    },
  ],
} as const satisfies NewsDocument;
