import { describe, expect, it } from 'vitest';

import { stateShares } from './data';
import {
  collectedPerSecond,
  estimateCollected,
  projectedTotal,
  readCounter,
} from './estimate';

const brt = (iso: string) => Date.parse(`${iso}-03:00`);

describe('impostômetro', () => {
  it('passa pelos marcos do painel da ACSP', () => {
    expect(Math.round(estimateCollected(brt('2026-12-22T05:02:00')))).toBe(
      4_000_000_000_000,
    );
    expect(Math.round(estimateCollected(brt('2026-12-28T08:59:00')))).toBe(
      4_077_068_605_000,
    );
  });

  it('cresce depois do último marco e fecha 2026 acima de R$ 4,1 tri', () => {
    const last = brt('2026-12-28T08:59:00');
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
    expect(total).toBeCloseTo(1, 6);
  });
});
