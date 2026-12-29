/**
 * Impostômetro: estimativa da arrecadação de impostos no Brasil (União, estados e municípios).
 *
 * Seguimos o mesmo escopo do Impostômetro da Associação Comercial de São Paulo (ACSP),
 * que soma tributos federais, estaduais e municipais. O contador interpola, em linha reta,
 * os marcos que o painel da ACSP registrou ao longo do ano e, depois da última leitura,
 * segue no ritmo informado pelo painel. Para atualizar, rode scripts/impostometro/atualizar.py.
 */

import painel from './painel.json';

type Milestone = Readonly<{ at: number; value: number; note: string }>;

const TRI = 1_000_000_000_000;
const brt = (iso: string) => Date.parse(`${iso}-03:00`);

export const currentYear = 2026;

/** Marcos de 2026 no painel da ACSP, em horário de Brasília. */
export const milestones: readonly Milestone[] = [
  { at: brt('2026-01-01T00:00:00'), value: 0, note: 'Início do ano' },
  { at: brt('2026-03-27T12:17:00'), value: 1 * TRI, note: 'R$ 1 trilhão' },
  { at: brt('2026-06-27T09:09:00'), value: 2 * TRI, note: 'R$ 2 trilhões' },
  { at: brt('2026-09-28T12:00:00'), value: 3 * TRI, note: 'R$ 3 trilhões' },
  { at: brt('2026-12-22T05:02:00'), value: 4 * TRI, note: 'R$ 4 trilhões' },
  {
    at: brt(painel.meiaNoite),
    value: painel.valorMeiaNoite,
    note: 'Última leitura do painel',
  },
];

const yearEnd = brt('2027-01-01T00:00:00');

/**
 * Crescimento usado em 2027 até o primeiro marco do ano: o mesmo perfil de 2026,
 * 3,5% maior, alta próxima da observada de 2025 para 2026.
 */
export const provisionalGrowth = 1.035;

const last = milestones.at(-1)!;

/** Ritmo atual do painel, em reais por segundo. */
export const collectedPerSecond = painel.porSegundo;

function estimate2026(now: number): number {
  if (now <= milestones[0].at) return 0;

  const capped = Math.min(now, yearEnd);

  for (let i = 1; i < milestones.length; i += 1) {
    const end = milestones[i];

    if (capped <= end.at) {
      const start = milestones[i - 1];
      const share = (capped - start.at) / (end.at - start.at);

      return start.value + share * (end.value - start.value);
    }
  }

  return last.value + collectedPerSecond * ((capped - last.at) / 1000);
}

/** Total estimado de 2026, fechado em 31/12. */
export const projectedTotal = estimate2026(yearEnd);

export type CounterReading = Readonly<{ year: number; value: number }>;

/** Leitura do contador no instante `now`. A partir de 2027 usa a estimativa provisória. */
export function readCounter(now: number): CounterReading {
  if (now < yearEnd) return { year: currentYear, value: estimate2026(now) };

  const offset = yearEnd - milestones[0].at;
  const shifted = Math.min(now - offset, yearEnd - 1);

  return {
    year: currentYear + 1,
    value: estimate2026(shifted) * provisionalGrowth,
  };
}

export function estimateCollected(now: number): number {
  return readCounter(now).value;
}

/** Valor entregue pelo servidor antes de o navegador assumir o contador. */
export const baseCollected = last.value;

/** População estimada do Brasil (IBGE), arredondada. */
export const population = 213_000_000;

export const estimateFacts = {
  perSecond: collectedPerSecond,
  perDay: collectedPerSecond * 86_400,
  perPerson: projectedTotal / population,
};

const brl = new Intl.NumberFormat('pt-BR', {
  currency: 'BRL',
  maximumFractionDigits: 0,
  style: 'currency',
});

export const formatBrl = (value: number) => brl.format(value);

const oneDecimal = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 1,
  minimumFractionDigits: 1,
});
const twoDecimals = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});
const integer = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

/** "R$ 1,43 trilhão", "R$ 546,0 bilhões", "R$ 940 milhões". */
export function formatBig(value: number): string {
  if (value >= TRI) {
    const n = value / TRI;
    return `R$ ${twoDecimals.format(n)} ${n < 2 ? 'trilhão' : 'trilhões'}`;
  }

  if (value >= 1e9) {
    const n = value / 1e9;
    return `R$ ${oneDecimal.format(n)} ${n < 2 ? 'bilhão' : 'bilhões'}`;
  }

  return `R$ ${integer.format(value / 1e6)} milhões`;
}
