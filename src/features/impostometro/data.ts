/**
 * Dados de apoio da página do Impostômetro. Cada bloco cita a fonte e a data da leitura.
 */

const BI = 1_000_000_000;

/** Arrecadação por estado em 2026, todos os tributos, leitura do painel da ACSP em 22/12/2026. */
export const statesSnapshot = {
  date: '22/12/2026',
  source: 'Impostômetro da Associação Comercial de São Paulo',
  rows: [
    ['SP', 'São Paulo', 1430],
    ['RJ', 'Rio de Janeiro', 546.0],
    ['MG', 'Minas Gerais', 295.9],
    ['DF', 'Distrito Federal', 249.4],
    ['RS', 'Rio Grande do Sul', 230.3],
    ['PR', 'Paraná', 223.4],
    ['SC', 'Santa Catarina', 167.6],
    ['BA', 'Bahia', 129.0],
    ['PE', 'Pernambuco', 93.8],
    ['GO', 'Goiás', 83.5],
    ['CE', 'Ceará', 75.1],
    ['ES', 'Espírito Santo', 63.4],
    ['PA', 'Pará', 61.2],
    ['MT', 'Mato Grosso', 58.5],
    ['AM', 'Amazonas', 49.5],
    ['MS', 'Mato Grosso do Sul', 42.9],
    ['MA', 'Maranhão', 38.0],
    ['PB', 'Paraíba', 29.8],
    ['RN', 'Rio Grande do Norte', 28.8],
    ['PI', 'Piauí', 22.2],
    ['AL', 'Alagoas', 20.9],
    ['SE', 'Sergipe', 19.0],
    ['RO', 'Rondônia', 17.2],
    ['TO', 'Tocantins', 14.3],
    ['AC', 'Acre', 6.5],
    ['AP', 'Amapá', 5.3],
    ['RR', 'Roraima', 5.1],
  ] as const,
};

const statesTotal = statesSnapshot.rows.reduce((sum, row) => sum + row[2], 0);

export type StateShare = Readonly<{
  uf: string;
  name: string;
  snapshot: number;
  share: number;
}>;

export const stateShares: readonly StateShare[] = statesSnapshot.rows.map(
  ([uf, name, billions]) => ({
    uf,
    name,
    snapshot: billions * BI,
    share: billions / statesTotal,
  }),
);

/** Municípios que mais arrecadaram tributos federais em 2024 (Receita Federal). */
export const citiesFederal2024 = [
  ['São Paulo', 'SP', 581.2],
  ['Rio de Janeiro', 'RJ', 306.9],
  ['Brasília', 'DF', 180.1],
  ['Belo Horizonte', 'MG', 54.7],
  ['Osasco', 'SP', 50.2],
  ['Curitiba', 'PR', 44.5],
  ['Barueri', 'SP', 36.5],
  ['Porto Alegre', 'RS', 33.7],
  ['Itajaí', 'SC', 27.1],
  ['Campinas', 'SP', 26.0],
] as const;

/** Dias trabalhados por ano só para pagar tributos, segundo o IBPT. */
export const daysWorked = [
  [2010, 148],
  [2011, 149],
  [2012, 150],
  [2013, 150],
  [2014, 151],
  [2015, 151],
  [2016, 153],
  [2017, 153],
  [2018, 153],
  [2019, 153],
  [2020, 151],
  [2021, 149],
  [2022, 149],
  [2023, 147],
  [2024, 149],
  [2025, 149],
  [2026, 150],
] as const;

/** Marcos antigos da mesma série do IBPT, para comparação. */
export const daysWorkedHistory = [
  [1986, 82],
  [1988, 73],
  [1990, 109],
  [2000, 121],
] as const;

/** Composição dos 150 dias de 2026 (IBPT), em dias e parcela da renda bruta. */
export const daysBreakdown2026 = [
  ['Tributos sobre o consumo', 84, '22,88%'],
  ['Tributos sobre a renda', 55, '15,16%'],
  ['Tributos sobre o patrimônio', 11, '3,06%'],
] as const;

/** Dias de 2026 por faixa de renda mensal (IBPT). */
export const daysByIncome2026 = [
  ['Até R$ 3 mil', 143, '39,18%'],
  ['De R$ 3 mil a R$ 10 mil', 157, '43,01%'],
  ['Acima de R$ 10 mil', 150, '41,10%'],
] as const;
