'use client';

import { useEffect, useState } from 'react';

import {
  baseCollected,
  formatBrl,
  readCounter,
} from '@/features/impostometro/estimate';

type TaxCounterProps = Readonly<{ className?: string; share?: number }>;

/**
 * Contador que sobe em tempo real. O servidor entrega a última leitura do painel;
 * o navegador passa a estimar o total de agora. `share` aplica a fatia de um estado.
 */
export function TaxCounter({ className, share = 1 }: TaxCounterProps) {
  const [value, setValue] = useState(baseCollected);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const tick = () => setValue(readCounter(Date.now()).value);

    tick();

    if (reduced) return;

    const timer = window.setInterval(tick, 100);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      aria-label="Estimativa de impostos pagos no Brasil neste ano"
      className={className}
    >
      {formatBrl(value * share)}
    </span>
  );
}
