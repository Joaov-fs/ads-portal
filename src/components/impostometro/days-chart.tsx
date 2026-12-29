import { daysWorked } from '@/features/impostometro/data';

const width = 360;
const height = 240;
const pad = { top: 28, right: 14, bottom: 32, left: 30 };
const min = 145;
const max = 155;

const x = (i: number) =>
  pad.left + (i * (width - pad.left - pad.right)) / (daysWorked.length - 1);
const y = (days: number) =>
  pad.top + ((max - days) * (height - pad.top - pad.bottom)) / (max - min);

const labeled = new Set([2010, 2016, 2023, 2026]);

/** Linha dos dias trabalhados para pagar tributos, 2010 a 2026 (IBPT). */
export function DaysChart() {
  const path = daysWorked
    .map(([, days], i) => `${i ? 'L' : 'M'}${x(i)},${y(days)}`)
    .join(' ');

  return (
    <figure className="grid gap-2">
      <svg
        aria-labelledby="dias-titulo"
        className="h-auto w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <title id="dias-titulo">
          Dias trabalhados para pagar tributos, de 2010 a 2026: mínimo de 147 em
          2023, máximo de 153 de 2016 a 2019 e 150 em 2026.
        </title>
        {[146, 148, 150, 152, 154].map((tick) => (
          <g key={tick}>
            <line
              stroke="var(--ads-color-border, #e2e8f0)"
              x1={pad.left}
              x2={width - pad.right}
              y1={y(tick)}
              y2={y(tick)}
            />
            <text
              className="fill-ads-muted text-[11px]"
              textAnchor="end"
              x={pad.left - 6}
              y={y(tick) + 4}
            >
              {tick}
            </text>
          </g>
        ))}
        <path
          d={path}
          fill="none"
          stroke="var(--ads-color-primary)"
          strokeLinejoin="round"
          strokeWidth={2}
        />
        {daysWorked.map(([year, days], i) => (
          <g key={year}>
            <circle
              cx={x(i)}
              cy={y(days)}
              fill="var(--ads-color-primary)"
              r={3.5}
              stroke="#fff"
              strokeWidth={2}
            >
              <title>{`${year}: ${days} dias`}</title>
            </circle>
            {labeled.has(year) ? (
              <text
                className="fill-ads-secondary text-[12px] font-bold"
                textAnchor="middle"
                x={x(i)}
                y={days === 147 ? y(days) + 18 : y(days) - 10}
              >
                {days}
              </text>
            ) : null}
            {i % 4 === 0 ? (
              <text
                className="fill-ads-muted text-[11px]"
                textAnchor="middle"
                x={x(i)}
                y={height - 10}
              >
                {year}
              </text>
            ) : null}
          </g>
        ))}
      </svg>
      <figcaption className="text-sm text-ads-muted">
        Dias do ano trabalhados só para pagar tributos. Fonte: IBPT.
      </figcaption>
    </figure>
  );
}
