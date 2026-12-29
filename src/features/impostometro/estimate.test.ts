import { describe, expect, it } from 'vitest';

import { capitals, spheres, stateShares } from './data';
import painel from './painel.json';
import {
  collectedPerSecond,
  estimateCollected,
  formatBig,
  projectedTotal,
  readCounter,
} from './estimate';

const brt = (iso: string) => Date.parse(`${iso}-03:00`);

describe('impostômetro', () => {
  it('passa pelos marcos do painel da ACSP', () => {
    expect(Math.round(estimateCollected(brt('2026-12-22T05:02:00')))).toBe(
      4_000_000_000_000,
    );
    expect(Math.round(estimateCollected(brt(painel.meiaNoite)))).toBe(
      painel.valorMeiaNoite,
    );
  });

  it('cresce depois do último marco e fecha 2026 acima de R$ 4,1 tri', () => {
    const last = brt(painel.meiaNoite);
    expect(estimateCollected(last + 1000)).toBeGreaterThan(
      estimateCollected(last),
    );
    expect(collectedPerSecond).toBeGreaterThan(130_000);
    expect(collectedPerSecond).toBeLessThan(160_000);
    expect(projectedTotal).toBeGreaterThan(4.1e12);
    expect(projectedTotal).toBeLessThan(4.15e12);
  });

  it('zera em 2027 e segue projetando o novo ano', () => {
    const reading = readCounter(brt('2027-01-02T00:00:00'));
    expect(reading.year).toBe(2027);
    expect(reading.value).toBeGreaterThan(0);
    expect(reading.value).toBeLessThan(20e9);
  });

  it('não é negativo antes do início do ano', () => {
    expect(estimateCollected(brt('2025-12-01T00:00:00'))).toBe(0);
  });

  it('as fatias dos estados somam 100%', () => {
    const total = stateShares.reduce((sum, row) => sum + row.share, 0);
    expect(total).toBeCloseTo(1, 2);
  });

  it('as esferas somam o total do painel e as capitais vêm em ordem', () => {
    const total = spheres.reduce((sum, sphere) => sum + sphere.total, 0);
    expect(total / painel.total).toBeCloseTo(1, 2);
    expect(capitals[0].name).toBe('São Paulo');
  });

  it('fecha o ano no total previsto pelo painel', () => {
    expect(projectedTotal / painel.total).toBeCloseTo(1, 3);
  });
});

describe('formatBig', () => {
  it('usa a unidade e o plural certos', () => {
    expect(formatBig(1.43e12)).toBe('R$ 1,43 trilhão');
    expect(formatBig(546e9)).toBe('R$ 546,0 bilhões');
    expect(formatBig(1.03e9)).toBe('R$ 1,0 bilhão');
    expect(formatBig(940e6)).toBe('R$ 940 milhões');
  });
});
