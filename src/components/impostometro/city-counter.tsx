'use client';

import { useEffect, useState } from 'react';

import { TaxCounter } from '@/components/home';
import {
  capitals,
  citiesUrl,
  panelTotal,
  ufOptions,
} from '@/features/impostometro/data';

type City = readonly [string, number];

/** Contador ao vivo dos tributos municipais de qualquer cidade, carregado por estado. */
export function CityCounter() {
  const [uf, setUf] = useState('SP');
  const [cities, setCities] = useState<readonly City[] | null>(null);
  const [city, setCity] = useState('São Paulo');

  useEffect(() => {
    let active = true;

    fetch(citiesUrl(uf))
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: City[]) => {
        if (active) setCities(rows);
      })
      .catch(() => {
        if (active) setCities([]);
      });

    return () => {
      active = false;
    };
  }, [uf]);

  const capital = capitals.find((row) => row.uf === uf);
  const selected =
    cities?.find(([name]) => name === city) ??
    cities?.find(([name]) => name === capital?.name) ??
    cities?.[0];

  return (
    <div className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-ads-secondary">
          Estado
          <select
            className="rounded-lg border border-ads-border bg-white px-3 py-2 text-base font-normal"
            onChange={(event) => {
              const next = event.target.value;
              setCities(null);
              setUf(next);
              setCity(capitals.find((row) => row.uf === next)?.name ?? '');
            }}
            value={uf}
          >
            {ufOptions.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold text-ads-secondary">
          Cidade
          <select
            className="rounded-lg border border-ads-border bg-white px-3 py-2 text-base font-normal"
            disabled={!cities?.length}
            onChange={(event) => setCity(event.target.value)}
            value={selected?.[0] ?? ''}
          >
            {(cities ?? []).map(([name]) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="text-[clamp(1.4rem,6vw,2.5rem)] font-extrabold tabular-nums text-ads-secondary">
        {selected ? (
          <TaxCounter share={selected[1] / panelTotal} />
        ) : (
          'Carregando…'
        )}
      </p>
      <p className="text-sm text-ads-muted">
        Tributos municipais (ISS, IPTU, ITBI e taxas) pagos em{' '}
        {selected?.[0] ?? 'sua cidade'} em 2026, até agora.
      </p>
    </div>
  );
}
