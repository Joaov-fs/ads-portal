import type { NewsDocument } from '../../types';

export const newsInssMutirao2829Novembro2026 = {
  kind: 'news',
  slug: 'inss-mutirao-28-e-29-de-novembro-18-082-vagas-pericia-e-avaliacao-social',
  title:
    'INSS faz mutirão neste fim de semana, 28 e 29/11, com 18.082 vagas de perícia médica e avaliação social',
  description:
    'Mutirão do INSS em 28 e 29/11 abre 18.082 vagas em agências de 20 estados e do DF. Só atende com agendamento pelo Meu INSS ou pela Central 135. Veja onde há vagas.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-mutirao-28-e-29-de-novembro-18-082-vagas-pericia-e-avaliacao-social-foto.jpg',
    alt: 'Segurado é atendido em guichê da Previdência Social, em agência do INSS em Brasília.',
    caption: 'Atendimento em agência do INSS, em Brasília.',
    credit: 'Foto: Elza Fiúza/Agência Brasil',
    license: 'CC BY 3.0 BR',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Instituto_Nacional_do_Seguro_Social.JPG',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-11-28',
  updatedAt: '2026-11-28',
  tags: ['inss', 'mutirao', 'pericia-medica', 'avaliacao-social', 'meu-inss'],
  featuredCalculators: ['auxilio-incapacidade', 'bpc'],
  highlights: [
    {
      value: '18.082',
      label: 'Vagas no fim de semana',
      note: 'Sábado, 28/11, e domingo, 29/11.',
    },
    {
      value: '13.184',
      label: 'Vagas de perícia médica',
      note: 'Mais 4.898 de avaliação social.',
    },
    {
      value: '135',
      label: 'Central de agendamento',
      note: 'Ou pelo site e app Meu INSS.',
    },
  ],
  sections: [
    {
      heading: 'Quem pode ser atendido no mutirão de 28 e 29/11',
      paragraphs: [
        'O Instituto Nacional do Seguro Social (INSS) oferece 18.082 vagas de atendimento em Agências da Previdência Social de diferentes regiões do país no sábado, 28/11, e no domingo, 29/11. Desse total, 13.184 são de perícia médica e 4.898 de avaliação social, as duas etapas que mais costumam atrasar pedidos de benefícios por incapacidade e do BPC.',
        'O atendimento é só por agendamento. Segundo o INSS, o cidadão precisa marcar pelo site, pelo aplicativo Meu INSS ou pela Central 135. Quem chegar à agência sem horário marcado não entra nas vagas do mutirão.',
        'O número é mais que o dobro do mutirão anterior, de 14 e 15/11, que teve 7.959 vagas: 18.082 contra 7.959, ou 10.123 horários a mais. Isso não quer dizer que o benefício seja concedido: tem direito quem cumpre os requisitos de cada regra, e a perícia e a avaliação são apenas uma etapa da análise.',
      ],
    },
    {
      heading: 'Onde estão as vagas de perícia médica',
      image: {
        src: '/images/news/inss-mutirao-28-e-29-de-novembro-18-082-vagas-pericia-e-avaliacao-social-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento do mutirão do INSS com 13.184 vagas de perícia médica, 4.898 de avaliação social e total de 18.082.',
        caption:
          'A soma das duas modalidades fecha as 18.082 vagas do fim de semana.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A perícia médica é oferecida em 15 unidades da federação. O Ceará concentra a maior fatia, com 3.034 vagas, seguido por Pernambuco, com 1.730, Bahia, com 1.175, Minas Gerais, com 1.162, e Piauí, com 1.080. O Paraná tem 1.000 e o Distrito Federal, 780.',
        'Entre as agências com mais horários estão Feira de Santana (BA), com 1.050 vagas, Caruaru (PE), com 950, Fortaleza-Parquelândia (CE), com 754, Maceió-Jatiúca (AL), com 600, e Taguatinga (DF), com 528. Em Tocantins, o atendimento é por teleavaliação na Agência Conectada de Araguaína, com 320 vagas.',
      ],
      table: {
        caption: 'Vagas de perícia médica por estado, em 28 e 29/11',
        columns: ['Estado', 'Vagas', 'Maiores agências'],
        rows: [
          ['Ceará', '3.034', 'Fortaleza-Parquelândia (754) e Maracanaú (400)'],
          ['Pernambuco', '1.730', 'Caruaru (950) e Petrolina (260)'],
          ['Bahia', '1.175', 'Feira de Santana (1.050)'],
          [
            'Minas Gerais',
            '1.162',
            'Ubá e Governador Valadares (243 cada) e Janaúba (244)',
          ],
          ['Piauí', '1.080', 'Parnaíba (400) e Picos (280)'],
          ['Paraná', '1.000', 'Paranavaí (336) e Paranaguá (268)'],
          ['Distrito Federal', '780', 'Taguatinga (528) e Planaltina (252)'],
          ['Rio de Janeiro', '612', 'Duque de Caxias (306)'],
          ['Alagoas', '600', 'Maceió-Jatiúca (600)'],
          ['Rio Grande do Sul', '540', 'Alvorada (312)'],
          ['Paraíba', '430', 'Campina Grande (350)'],
          ['Sergipe', '360', 'Aracaju-Siqueira Campos (360)'],
          ['Tocantins', '320', 'Teleavaliação em Araguaína (320)'],
          ['Maranhão', '235', 'São Luís-Cohab (180)'],
          ['Goiás', '126', 'Formosa (126)'],
        ],
      },
    },
    {
      heading: 'Onde estão as vagas de avaliação social',
      paragraphs: [
        'A avaliação social analisa as condições de vida da pessoa com deficiência que pede o BPC. São 4.898 vagas, em 15 unidades da federação. O Ceará tem 1.048, a Paraíba 904, o Rio de Janeiro 612, o Rio Grande do Norte 400, a Bahia 423 e o Piauí 350.',
        'Também há vagas em São Paulo (274, nas agências de Santo André e da Penha, na capital), Pernambuco (220), Alagoas (201), Maranhão (155), Sergipe (120), Distrito Federal (96), Pará (60, em Santarém), Amapá (20, em Macapá) e Rondônia (15).',
        'Na Paraíba, as vagas se espalham por nove agências, entre elas João Pessoa, Guarabira, Itabaiana, Esperança, Mari e Santa Rita. No Rio Grande do Norte, as 400 vagas ficam em Mossoró.',
      ],
    },
    {
      heading: 'Como agendar e o que levar',
      paragraphs: [
        'O caminho mais rápido é o Meu INSS, no site ou no aplicativo: entre com a conta gov.br, abra o pedido de benefício e escolha a agência e o horário disponíveis. Pela Central 135, o atendente faz o agendamento. Se não aparecer vaga na agência que você quer, o horário do mutirão pode já ter sido preenchido.',
        'O texto divulgado pelo governo não lista horários nem documentos. Por precaução, leve documento oficial com foto e CPF e, no caso da perícia médica, laudos, exames e receitas que comprovem a condição de saúde. Quem pede o BPC deve levar também os documentos do grupo familiar usados no cadastro. Confirme os detalhes no Meu INSS ao agendar.',
        'Faltar ao horário marcado pode obrigar a remarcar em outra data. Para estimar o valor de um auxílio por incapacidade ou conferir as regras do BPC, use as calculadoras do portal antes de ir à agência.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso agendar para ir ao mutirão do INSS?',
      answer:
        'Sim. O atendimento é por agendamento, pelo Meu INSS (site ou aplicativo) ou pela Central 135. Sem horário marcado, não há atendimento nas vagas do mutirão.',
    },
    {
      question: 'Quais são os dias do mutirão?',
      answer:
        'Sábado, 28/11, e domingo, 29/11, nas agências listadas pelo INSS em 20 unidades da federação.',
    },
    {
      question: 'A perícia garante o benefício?',
      answer:
        'Não. A perícia médica e a avaliação social são etapas da análise. Tem direito ao benefício quem cumpre todos os requisitos da regra.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Mutirão de atendimentos do INSS oferece 18 mil vagas neste fim de semana',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/mutirao-de-atendimentos-do-inss-oferece-mais-de-18-mil-vagas-neste-fim-de-semana-28-e-29-de-novembro',
    },
    {
      label: 'INSS: Meu INSS e Central 135',
      url: 'https://www.gov.br/inss/pt-br',
    },
  ],
} as const satisfies NewsDocument;
