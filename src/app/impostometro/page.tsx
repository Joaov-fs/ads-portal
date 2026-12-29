import Link from 'next/link';

import { TaxCounter } from '@/components/home';
import { CityCounter } from '@/components/impostometro/city-counter';
import { DaysChart } from '@/components/impostometro/days-chart';
import { StateCounter } from '@/components/impostometro/state-counter';
import { TopThree } from '@/components/impostometro/top-three';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Breadcrumb } from '@/components/navigation/breadcrumb';
import { Card } from '@/components/ui/card';
import { buildInstitutionalMetadata } from '@/content';
import {
  capitals,
  daysWorked,
  panelReadDate,
  panelTotal,
  spheres,
  stateShares,
} from '@/features/impostometro/data';
import {
  estimateFacts,
  formatBig,
  formatBrl,
  projectedTotal,
} from '@/features/impostometro/estimate';

const description =
  'Impostômetro ao vivo: o Brasil passou de R$ 4 trilhões em impostos em 2026. Veja quanto cada estado pagou, as cidades que mais arrecadam e quantos dias você trabalha só para pagar tributos.';

export const metadata = buildInstitutionalMetadata(
  'Impostômetro 2026 ao vivo: R$ 4 trilhões, estados e dias trabalhados',
  description,
  '/impostometro',
);

const tools = [
  ['/calculadoras/salario-liquido', 'Quanto de imposto sai do seu salário'],
  ['/calculadoras/irrf', 'Calcule o seu Imposto de Renda retido'],
  ['/calculadoras/inss', 'Veja a contribuição ao INSS por faixa'],
  ['/calculadoras/das-limite-mei', 'Imposto e limite do MEI'],
] as const;

const days2026 = daysWorked.at(-1)![1];

const h2 = 'text-xl font-bold text-ads-secondary sm:text-2xl';

const sphereColors = [
  'bg-ads-primary-strong',
  'bg-ads-primary',
  'bg-ads-border-strong',
];

const taxTotals = new Map<string, number>();
for (const sphere of spheres) {
  for (const [name, value] of sphere.taxes) {
    if (name === 'Outros') continue;
    const label = name === 'IR' ? 'Imposto de Renda' : name;
    taxTotals.set(label, (taxTotals.get(label) ?? 0) + value);
  }
}
const topTaxes = [...taxTotals].sort((a, b) => b[1] - a[1]);

export default function ImpostometroPage() {
  return (
    <main>
      <header className="bg-ads-secondary-strong py-8 text-white sm:py-14">
        <Container>
          <Breadcrumb
            items={[{ href: '/', label: 'Início' }, { label: 'Impostômetro' }]}
          />
          <div className="mt-5 grid gap-4 sm:mt-8 sm:gap-5">
            <h1 className="max-w-3xl text-ads-title font-extrabold tracking-tight">
              Impostômetro em tempo real
            </h1>
            <p className="text-ads-eyebrow font-bold uppercase tracking-[0.16em] text-emerald-200">
              Quanto os brasileiros já pagaram em impostos neste ano
            </p>
            <p
              aria-live="off"
              className="text-[clamp(1.5rem,8vw,3.75rem)] font-extrabold leading-tight tabular-nums"
            >
              <TaxCounter />
            </p>
            <p className="max-w-2xl leading-7 text-white/85">
              União, estados e municípios somados. O país passou de{' '}
              <strong>R$ 4 trilhões</strong> pela primeira vez em 22 de dezembro
              e deve fechar 2026 perto de{' '}
              <strong>{formatBig(projectedTotal)}</strong>.
            </p>
          </div>
        </Container>
      </header>

      <Section>
        <Container size="copy">
          <div className="grid gap-6">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {[
                ['Por segundo', formatBrl(estimateFacts.perSecond)],
                ['Por dia', formatBig(estimateFacts.perDay)],
                ['Por pessoa no ano', formatBrl(estimateFacts.perPerson)],
              ].map(([label, value]) => (
                <Card className="grid gap-1 p-3 sm:p-5" key={label}>
                  <span className="text-xs text-ads-muted sm:text-sm">
                    {label}
                  </span>
                  <strong className="text-sm text-ads-secondary sm:text-xl">
                    {value}
                  </strong>
                </Card>
              ))}
            </div>

            <Card className="grid gap-5 p-5 sm:p-8" id="estados">
              <h2 className={h2}>Quanto o seu estado pagou</h2>
              <StateCounter />
              <TopThree
                rows={stateShares.map((row) => [row.name, row.total] as const)}
                allLabel="Ver os 27 estados"
                title="Estados que mais pagam em 2026"
              />
            </Card>

            <Card className="grid gap-5 p-5 sm:p-8" id="cidades">
              <h2 className={h2}>E a sua cidade?</h2>
              <CityCounter />
              <TopThree
                rows={capitals.map((row) => [row.name, row.total] as const)}
                allLabel="Ver todas as capitais"
                title="Capitais que mais arrecadam"
              />
            </Card>

            <Card className="grid gap-4 p-5 sm:p-8" id="dias-trabalhados">
              <h2 className={h2}>Dias trabalhados para pagar impostos</h2>
              <p className="leading-7 text-ads-muted">
                Em 2026 foram <strong>{days2026} dias</strong>, de 1º de janeiro
                a 30 de maio: um dia a mais que em 2025. De cada 365 dias,{' '}
                {days2026} ficaram com o governo.
              </p>
              <div
                aria-hidden="true"
                className="flex h-3 overflow-hidden rounded-full bg-ads-primary-soft"
              >
                <span
                  className="bg-ads-primary"
                  style={{ width: `${(days2026 / 365) * 100}%` }}
                />
              </div>
              <DaysChart />
            </Card>

            <Card className="grid gap-4 p-5 sm:p-8" id="tributos">
              <h2 className={h2}>Quem fica com o dinheiro</h2>
              <div
                aria-hidden="true"
                className="flex h-4 gap-0.5 overflow-hidden rounded-full"
              >
                {spheres.map((sphere, i) => (
                  <span
                    className={sphereColors[i]}
                    key={sphere.key}
                    style={{ width: `${(sphere.total / panelTotal) * 100}%` }}
                  />
                ))}
              </div>
              <ul className="grid grid-cols-3 gap-2 text-sm">
                {spheres.map((sphere, i) => (
                  <li className="grid gap-0.5" key={sphere.key}>
                    <span className="flex items-center gap-1.5 font-semibold text-ads-secondary">
                      <span
                        aria-hidden="true"
                        className={`size-2.5 shrink-0 rounded-full ${sphereColors[i]}`}
                      />
                      {sphere.label}
                    </span>
                    <span className="tabular-nums text-ads-muted">
                      {((sphere.total / panelTotal) * 100).toLocaleString(
                        'pt-BR',
                        { maximumFractionDigits: 0 },
                      )}
                      %
                    </span>
                  </li>
                ))}
              </ul>
              <TopThree
                allLabel="Ver todos os impostos"
                rows={topTaxes}
                title="Impostos que mais arrecadam"
              />
            </Card>

            <details
              className="scroll-mt-8 rounded-2xl border border-ads-border bg-white p-5 sm:p-6"
              id="como-funciona"
            >
              <summary className="cursor-pointer font-semibold text-ads-secondary">
                Como calculamos e fontes
              </summary>
              <p className="mt-3 text-sm leading-6 text-ads-muted">
                Somamos União, estados e municípios, como o Impostômetro da
                Associação Comercial de São Paulo. O contador liga os marcos do
                painel em 2026 e segue no ritmo informado por ele, de cerca de{' '}
                {formatBrl(estimateFacts.perSecond)} por segundo. Estados usam a
                fatia de cada um no total do ano; cidades e capitais mostram só
                tributos municipais (ISS, IPTU, ITBI e taxas). Dias trabalhados:
                IBPT. Leitura do painel em {panelReadDate}.
              </p>
            </details>

            <Card className="grid gap-3 p-5 sm:p-8">
              <h2 className={h2}>Quanto sai do seu bolso?</h2>
              <ul className="grid gap-2">
                {tools.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      className="font-semibold text-ads-primary-strong hover:underline"
                      href={href}
                    >
                      {label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  );
}
