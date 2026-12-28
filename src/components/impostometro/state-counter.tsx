'use client';

import { useState } from 'react';

import { TaxCounter } from '@/components/home';
import { stateShares } from '@/features/impostometro/data';

/** Contador ao vivo de um estado, pela fatia dele no total do país. */
export function StateCounter() {
  const [uf, setUf] = useState('SP');
  const state = stateShares.find((row) => row.uf === uf) ?? stateShares[0];

  return (
    <div className="grid gap-3">
      <label className="grid gap-1 text-sm font-semibold text-ads-secondary">
        Escolha o estado
        <select
          className="rounded-lg border border-ads-border bg-white px-3 py-2 text-base font-normal"
          onChange={(event) => setUf(event.target.value)}
          value={uf}
        >
          {[...stateShares]
            .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
            .map((row) => (
              <option key={row.uf} value={row.uf}>
                {row.name}
              </option>
            ))}
        </select>
      </label>
      <p className="text-[clamp(1.4rem,6vw,2.5rem)] font-extrabold tabular-nums text-ads-secondary">
        <TaxCounter share={state.share} />
      </p>
      <p className="text-sm text-ads-muted">
        {state.name} responde por{' '}
        <strong>
          {(state.share * 100).toLocaleString('pt-BR', {
            maximumFractionDigits: 2,
          })}
          %
        </strong>{' '}
        de tudo o que o país pagou em impostos em 2026.
      </p>
    </div>
  );
}
