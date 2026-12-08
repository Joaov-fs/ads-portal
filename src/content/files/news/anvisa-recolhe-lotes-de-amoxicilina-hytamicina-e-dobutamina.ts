import type { NewsDocument } from '../../types';

export const newsAnvisaLotesAmoxicilinaHytamicina = {
  kind: 'news',
  slug: 'anvisa-recolhe-lotes-de-amoxicilina-hytamicina-e-dobutamina',
  title:
    'Anvisa manda recolher lotes de amoxicilina com clavulanato e de dois injetáveis: veja os números',
  description:
    'Medida publicada em 7/12 atinge o lote DFF4088A de amoxicilina com clavulanato, quatro lotes de Hytamicina e um de dobutamina. Confira.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/anvisa-recolhe-lotes-de-amoxicilina-hytamicina-e-dobutamina.jpg',
    alt: 'Ficha com os lotes atingidos, caixa de remédio genérica, ampolas, cartela de comprimidos e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['anvisa', 'saude', 'medicamentos', 'recolhimento', 'consumidor'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: 'DFF4088A',
      label: 'Lote de amoxicilina com clavulanato',
      note: 'Fabricado pela Ranbaxy, 500 mg + 125 mg.',
    },
    {
      value: '4',
      label: 'Lotes de Hytamicina atingidos',
      note: 'Gentamicina injetável da Hypofarma.',
    },
    {
      value: '7/12',
      label: 'Publicação no Diário Oficial',
      note: 'As medidas valem desde a publicação.',
    },
  ],
  sections: [
    {
      heading: 'Quais lotes a Anvisa tirou do mercado',
      paragraphs: [
        'A Agência Nacional de Vigilância Sanitária (Anvisa) publicou no Diário Oficial da União de 7 de dezembro medidas contra lotes de três medicamentos por falhas de qualidade. Dois são antibióticos e o terceiro é um injetável usado para dar suporte ao funcionamento do coração.',
        'A medida vale apenas para os lotes listados. Outras caixas e ampolas dos mesmos princípios ativos, de lotes ou fabricantes diferentes, não foram atingidas por essa decisão. Por isso, o primeiro passo é olhar o número impresso na embalagem.',
      ],
      table: {
        caption: 'Lotes atingidos pelas medidas publicadas em 7/12',
        columns: ['Medicamento e fabricante', 'Lote', 'O que foi determinado'],
        rows: [
          [
            'Amoxicilina 500 mg + clavulanato de potássio 125 mg (Ranbaxy)',
            'DFF4088A',
            'Suspensão de venda, distribuição e uso, com recolhimento pela empresa',
          ],
          [
            'Hytamicina, sulfato de gentamicina 40 mg/mL, injetável (Hypofarma)',
            '25091503, 25101513, 25111514 e 25111737',
            'Suspensão de venda, distribuição e uso, com recolhimento',
          ],
          [
            'Cloridrato de dobutamina 12,5 mg/mL, injetável (Hypofarma)',
            '26081432',
            'Recolhimento',
          ],
        ],
      },
    },
    {
      heading: 'Qual foi o problema encontrado',
      image: {
        src: '/images/news/anvisa-recolhe-lotes-de-amoxicilina-hytamicina-e-dobutamina-detalhe.jpg',
        alt: 'Detalhe da ficha com os números dos lotes de amoxicilina, gentamicina e dobutamina.',
        caption:
          'O número do lote fica na caixa, na cartela ou no rótulo da ampola.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No caso da amoxicilina com clavulanato, foram relatados comprimidos com cor alterada, cartelas estufadas e resultados fora do padrão de teor, dissolução e uniformidade do clavulanato. O teor é a quantidade do ingrediente em cada comprimido, e a dissolução indica como ele se desfaz no organismo. O recolhimento desse lote partiu da própria fabricante.',
        'Na Hytamicina, o motivo foi a presença de partículas estranhas em unidades do produto. No lote de dobutamina, foram apontadas partículas suspensas dentro das ampolas.',
        'Os injetáveis são aplicados por profissionais de saúde, em geral em hospitais, clínicas e prontos atendimentos. Cabe a esses serviços e aos distribuidores separar os lotes e devolvê-los. A amoxicilina com clavulanato, por outro lado, é vendida em farmácias com receita e pode estar na casa do paciente.',
      ],
    },
    {
      heading: 'Tenho a caixa em casa: o que fazer',
      paragraphs: [
        'Compare o lote impresso na caixa e na cartela. Se for o DFF4088A, não tome novos comprimidos dessa embalagem e procure o médico ou o farmacêutico para trocar o produto. Não abandone o tratamento nem mude a dose por conta própria: interromper um antibiótico no meio pode prejudicar o resultado e favorecer bactérias resistentes.',
        'Leve a caixa, a cartela, a receita e o comprovante de compra. Fale primeiro com a farmácia onde o remédio foi comprado e com o atendimento ao consumidor do fabricante, que aparece na embalagem e na bula, para combinar troca ou devolução do dinheiro.',
        'Um exemplo: numa caixa de R$ 80 do lote recolhido, quem opta pela devolução do dinheiro pede de volta os R$ 80 pagos, com o comprovante em mãos. O Código de Defesa do Consumidor trata como impróprio o produto deteriorado ou fora das normas de fabricação e responsabiliza os fornecedores por esse tipo de defeito, com opções como a troca ou a restituição da quantia paga.',
        'Se você sentir algo diferente depois de usar um dos lotes, procure atendimento de saúde. O relato também pode ser feito à Anvisa pelos canais de notificação de problemas com medicamentos, o que ajuda a agência a acompanhar o caso.',
      ],
    },
    {
      heading: 'Como conferir um remédio antes de usar',
      paragraphs: [
        'Antes de abrir a caixa, veja se o lote, a data de fabricação e a validade aparecem de forma legível e se coincidem entre a embalagem externa e a cartela. Comprimido manchado ou com cor diferente do habitual, cartela estufada e líquido com partículas são sinais para não usar e consultar o farmacêutico.',
        'Guarde os medicamentos na embalagem original até o fim do tratamento. Sem a caixa ou a cartela, fica difícil saber se uma unidade pertence a um lote recolhido.',
        'Também vale fazer uma revisão na farmácia de casa: antibiótico que sobrou de tratamento antigo não deve ser reaproveitado sem nova avaliação e receita.',
      ],
    },
  ],
  faq: [
    {
      question: 'Toda amoxicilina com clavulanato está proibida?',
      answer:
        'Não. A medida cita o lote DFF4088A, de 500 mg + 125 mg, da Ranbaxy. Outros lotes e fabricantes não foram incluídos nessa decisão.',
    },
    {
      question: 'Devo parar o antibiótico se meu lote estiver na lista?',
      answer:
        'Não use mais a embalagem atingida e procure o médico ou o farmacêutico para substituir o remédio, sem interromper o tratamento por conta própria.',
    },
    {
      question: 'Quem usa Hytamicina e dobutamina precisa fazer algo?',
      answer:
        'São injetáveis aplicados por profissionais. Hospitais, clínicas e distribuidores devem separar e devolver os lotes. Em caso de dúvida, pergunte ao serviço onde o atendimento foi feito.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Anvisa suspende venda e distribuição de lotes de dois antibióticos',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/anvisa-suspende-venda-e-distribuicao-de-lotes-de-dois-antibioticos',
    },
    {
      label:
        'IstoÉ: Anvisa suspende lotes de antibióticos, veja os medicamentos afetados',
      url: 'https://istoe.com.br/anvisa-suspende-lotes-antibioticos-amoxicilina-gentamicina',
    },
    {
      label: 'Planalto: Código de Defesa do Consumidor, Lei 8.078/1990',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
  ],
} as const satisfies NewsDocument;
