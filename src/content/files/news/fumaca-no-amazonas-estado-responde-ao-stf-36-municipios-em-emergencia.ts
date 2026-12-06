import type { NewsDocument } from '../../types';

export const newsFumacaAmazonasRespostaStf = {
  kind: 'news',
  slug: 'fumaca-no-amazonas-estado-responde-ao-stf-36-municipios-em-emergencia',
  title:
    'Fumaça no Amazonas: estado responde ao STF e informa 36 municípios em emergência',
  description:
    'Governo do Amazonas contesta no STF a responsabilidade pela crise de fumaça e pede apoio federal. Veja os números e o que a Corte já determinou.',
  category: 'politica',
  coverImage: {
    src: '/images/news/fumaca-no-amazonas-estado-responde-ao-stf-36-municipios-em-emergencia.jpg',
    alt: 'Documento com os números enviados pelo Amazonas ao STF, gráfico comparando focos de calor, calendário de dezembro e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['stf', 'queimadas', 'amazonas', 'fumaca', 'meio-ambiente'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '36',
      label: 'Municípios em emergência',
      note: 'Número informado pelo governo do Amazonas.',
    },
    {
      value: '12.075',
      label: 'Focos de calor no Pará',
      note: 'De 1º a 25/11, segundo o governo do Amazonas.',
    },
    {
      value: '709',
      label: 'Focos de calor no Amazonas',
      note: 'No mesmo período e na mesma comparação.',
    },
    {
      value: '15 dias úteis',
      label: 'Prazo do STF para relatórios',
      note: 'Decisão de 1º/12, para União e dez estados.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo do Amazonas disse ao STF',
      paragraphs: [
        'O governo do Amazonas enviou ao ministro Flávio Dino, do Supremo Tribunal Federal (STF), uma manifestação em que contesta a atribuição ao estado da responsabilidade pela persistência da crise de fumaça. A resposta foi apresentada pela Procuradoria Geral do Estado e divulgada em 5 de dezembro.',
        'O argumento central é que a qualidade do ar em Manaus não pode servir, sozinha, como medida da efetividade das políticas estaduais. Segundo o governo, o ar da capital sofre influência de fenômenos atmosféricos e de fontes de emissão que estão fora do território e das competências do Amazonas.',
        'A manifestação pede que o ministro acolha os esclarecimentos, considere a continuidade da cooperação entre os estados e do apoio federal e que a prevenção e o combate sejam intensificados nos territórios onde se concentram as fontes da poluição que atinge a população amazonense. Trata-se da posição de uma das partes no processo, que cabe ao STF avaliar.',
      ],
    },
    {
      heading: 'Os números apresentados na resposta',
      image: {
        src: '/images/news/fumaca-no-amazonas-estado-responde-ao-stf-36-municipios-em-emergencia-detalhe.jpg',
        alt: 'Detalhe da ilustração com os focos de calor no Pará e no Amazonas e o gráfico comparativo.',
        caption:
          'Comparação de focos de calor citada pelo governo do Amazonas, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'De acordo com nota da Secretaria de Estado do Meio Ambiente, 9 de 12 trajetórias de massas de ar analisadas entre 22 e 25 de novembro passaram pelo território do Pará. Isso representa 75% das trajetórias do levantamento.',
        'O governo também comparou os focos de calor de 1º a 25 de novembro: 12.075 no Pará e 709 no Amazonas. A conta mostra uma relação de cerca de 17 para 1. Em média diária, são 483 focos no Pará e cerca de 28 no Amazonas durante os 25 dias.',
        'Foco de calor é um registro de temperatura elevada detectado por satélite. Ele indica onde há provável fogo, mas não mede sozinho o tamanho da área queimada nem a quantidade de fumaça que chega a cada cidade.',
      ],
      table: {
        caption: 'Focos de calor de 1º a 25/11, conforme o governo do Amazonas',
        columns: ['Estado', 'Total no período', 'Média por dia'],
        rows: [
          ['Pará', '12.075', '483'],
          ['Amazonas', '709', 'cerca de 28'],
        ],
      },
    },
    {
      heading: 'O que o STF já determinou sobre os incêndios',
      paragraphs: [
        'Em 1º de dezembro, Flávio Dino deu prazo de 15 dias úteis para a União e dez estados informarem as medidas adotadas para responsabilizar autores de incêndios dolosos, ou seja, provocados de propósito. A lista inclui Acre, Amapá, Amazonas, Maranhão, Mato Grosso, Mato Grosso do Sul, Pará, Rondônia, Roraima e Tocantins.',
        'Os relatórios devem tratar de desapropriações, ações de indenização, multas aplicadas e efetivamente pagas e suspensões de atividades, entre outras providências. As corregedorias do Conselho Nacional de Justiça e do Conselho Nacional do Ministério Público receberam o mesmo prazo para informar a atuação do Judiciário e do Ministério Público.',
        'A decisão foi tomada na ADPF 743, ação que acompanha medidas de prevenção e combate a incêndios na Amazônia e no Pantanal. O ministro reconheceu avanços, mas apontou que ainda há lacunas na responsabilização das pessoas envolvidas.',
      ],
    },
    {
      heading: 'O que muda para quem vive nas cidades com fumaça',
      paragraphs: [
        'A manifestação não cria regra nova nem altera, por si só, o atendimento à população. O efeito prático depende das próximas decisões do STF e das ações dos governos. O Amazonas informa manter resposta operacional nos 36 municípios em situação de emergência.',
        'O estado também afirma que o Plano de Manejo Integrado do Fogo está em fase final de elaboração e que um centro de coordenação com vários órgãos será criado por decreto, com operações a partir de 2027.',
        'Enquanto houver fumaça intensa, o cuidado é ficar em ambiente fechado sempre que possível e, se for preciso sair, usar máscara do tipo N95 ou PFF2 bem ajustada ao rosto. Crianças, idosos, gestantes e pessoas com doenças respiratórias ou do coração precisam de atenção maior. Falta de ar, dor no peito ou confusão mental exigem atendimento rápido, pelo Samu no 192.',
        'Quem quiser acompanhar o caso pode procurar pela ADPF 743 no portal do STF e seguir os avisos da Defesa Civil do município. Para denunciar um incêndio em andamento, o Corpo de Bombeiros atende no 193.',
      ],
    },
  ],
  faq: [
    {
      question: 'O STF já julgou a resposta do Amazonas?',
      answer:
        'Até a publicação desta notícia, o que se sabe é a manifestação enviada pelo estado ao ministro Flávio Dino. Não há decisão informada sobre ela.',
    },
    {
      question: 'Quais estados precisam enviar relatórios ao STF?',
      answer:
        'Acre, Amapá, Amazonas, Maranhão, Mato Grosso, Mato Grosso do Sul, Pará, Rondônia, Roraima e Tocantins, além da União.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: governo do Amazonas contesta responsabilidade por crise de fumaça',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/stf-governo-do-amazonas-contesta-responsabilidade-por-crise-de-fumaca',
    },
    {
      label:
        'STF: União e estados devem informar medidas contra responsáveis por incêndios',
      url: 'https://noticias.stf.jus.br/postsnoticias/stf-determina-que-uniao-e-estados-informem-medidas-contra-responsaveis-por-incendios-florestais/',
    },
    {
      label:
        'Agência Brasil: Dino cobra que governos punam responsáveis por incêndios',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/dino-cobra-que-governos-punam-responsaveis-por-incendios-florestais',
    },
  ],
} as const satisfies NewsDocument;
