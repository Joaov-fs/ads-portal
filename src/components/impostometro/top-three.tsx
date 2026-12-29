import { formatBig } from '@/features/impostometro/estimate';

type TopThreeProps = Readonly<{
  title: string;
  rows: readonly (readonly [string, number])[];
  /** Texto do botão que abre o ranking completo. Sem ele, só o top 3. */
  allLabel?: string;
}>;

const medals = ['1º', '2º', '3º'];

/** Os três primeiros de um ranking, em cartões lado a lado. */
export function TopThree({ title, rows, allLabel }: TopThreeProps) {
  return (
    <div className="grid gap-2">
      <h3 className="text-sm font-bold uppercase tracking-wide text-ads-muted">
        {title}
      </h3>
      <ol className="grid grid-cols-3 gap-2">
        {rows.slice(0, 3).map(([name, value], i) => (
          <li
            className="grid gap-0.5 rounded-xl bg-ads-primary-soft p-3"
            key={name}
          >
            <span className="text-xs font-bold text-ads-primary-strong">
              {medals[i]}
            </span>
            <span className="text-sm font-semibold leading-tight text-ads-secondary">
              {name}
            </span>
            <span className="text-xs tabular-nums text-ads-muted">
              {formatBig(value)}
            </span>
          </li>
        ))}
      </ol>
      {allLabel && rows.length > 3 ? (
        <details>
          <summary className="cursor-pointer text-sm font-semibold text-ads-primary-strong">
            {allLabel}
          </summary>
          <ol className="mt-2 grid gap-1" start={4}>
            {rows.slice(3).map(([name, value], i) => (
              <li
                className="flex justify-between gap-4 border-b border-ads-border py-1.5 text-sm last:border-0"
                key={name}
              >
                <span className="text-ads-muted">
                  {i + 4}º {name}
                </span>
                <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-ads-secondary">
                  {formatBig(value)}
                </span>
              </li>
            ))}
          </ol>
        </details>
      ) : null}
    </div>
  );
}
