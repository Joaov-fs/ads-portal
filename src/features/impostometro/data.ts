/**
 * Dados de apoio da página do Impostômetro. Valores do painel da ACSP vêm de painel.json,
 * gerado por scripts/impostometro/atualizar.py.
 */

import painel from './painel.json';

const ufNames: Record<string, string> = {
  AC: 'Acre',
  AL: 'Alagoas',
  AM: 'Amazonas',
  AP: 'Amapá',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  ES: 'Espírito Santo',
  GO: 'Goiás',
  MA: 'Maranhão',
  MG: 'Minas Gerais',
  MS: 'Mato Grosso do Sul',
  MT: 'Mato Grosso',
  PA: 'Pará',
  PB: 'Paraíba',
  PE: 'Pernambuco',
  PI: 'Piauí',
  PR: 'Paraná',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RO: 'Rondônia',
  RR: 'Roraima',
  RS: 'Rio Grande do Sul',
  SC: 'Santa Catarina',
  SE: 'Sergipe',
  SP: 'São Paulo',
  TO: 'Tocantins',
};

/** Total de 2026 previsto pelo painel da ACSP, base das fatias abaixo. */
export const panelTotal = painel.total;

/** Data da leitura do painel, como "28/12/2026". */
export const panelReadDate = painel.lidoEm
  .slice(0, 10)
  .split('-')
  .reverse()
  .join('/');

export type StateShare = Readonly<{
  uf: string;
  name: string;
  total: number;
  share: number;
}>;

/** Estados: tributos federais, estaduais e municipais pagos no estado em 2026. */
export const stateShares: readonly StateShare[] = painel.estados.map(
  ([uf, total]) => ({
    uf: String(uf),
    name: ufNames[String(uf)] ?? String(uf),
    total: Number(total),
    share: Number(total) / panelTotal,
  }),
);

export type Capital = Readonly<{
  name: string;
  uf: string;
  total: number;
  share: number;
}>;

/** Capitais: só tributos municipais (ISS, IPTU, ITBI e taxas). Brasília fica de fora. */
export const capitals: readonly Capital[] = painel.capitais.map(
  ([name, uf, total]) => ({
    name: String(name),
    uf: String(uf),
    total: Number(total),
    share: Number(total) / panelTotal,
  }),
);

export const ufOptions = Object.entries(ufNames)
  .filter(([uf]) => uf !== 'DF')
  .sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));

/** Arquivo com as cidades de um estado: [nome, total de 2026 em reais]. */
export const citiesUrl = (uf: string) =>
  `/impostometro/cidades/${uf.toLowerCase()}.json`;

export type Sphere = Readonly<{
  key: 'federal' | 'estadual' | 'municipal';
  label: string;
  total: number;
  taxes: readonly (readonly [string, number])[];
}>;

const sphereLabels = {
  federal: 'União',
  estadual: 'Estados',
  municipal: 'Municípios',
} as const;

/** Arrecadação prevista para 2026 por esfera e por tributo. */
export const spheres: readonly Sphere[] = (
  ['federal', 'estadual', 'municipal'] as const
).map((key) => {
  const taxes = painel.tributos[key].map(
    ([name, value]) => [String(name), Number(value)] as const,
  );
  return {
    key,
    label: sphereLabels[key],
    taxes,
    total: taxes.reduce((sum, [, value]) => sum + value, 0),
  };
});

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
