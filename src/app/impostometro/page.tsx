import Link from 'next/link';

import { TaxCounter } from '@/components/home';
import { CityCounter } from '@/components/impostometro/city-counter';
import { DaysChart } from '@/components/impostometro/days-chart';
import { StateCounter } from '@/components/impostometro/state-counter';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Breadcrumb } from '@/components/navigation/breadcrumb';
import { Card } from '@/components/ui/card';
import { buildInstitutionalMetadata } from '@/content';
import {
  capitals,
  daysBreakdown2026,
  daysByIncome2026,
  daysWorked,
  daysWorkedHistory,
  panelReadDate,
  panelTotal,
  spheres,
  stateShares,
} from '@/features/impostometro/data';
import {
  estimateFacts,
  formatBig,
  formatBrl,
  milestones,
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

const dateFmt = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  timeZone: 'America/Sao_Paulo',
});

const days2026 = daysWorked.at(-1)![1];
const daysMin = Math.min(...daysWorked.map(([, d]) => d));
const daysMax = Math.max(...daysWorked.map(([, d]) => d));

const h2 = 'text-2xl font-bold text-ads-secondary';
const rowCls =
  'flex justify-between gap-4 border-b border-ads-border py-2 last:border-0';

export default function ImpostometroPage() {
  const marks = milestones.filter((m) => m.value > 0 && m.value % 1e12 === 0);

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
              Soma de tributos federais, estaduais e municipais, como no
              Impostômetro da Associação Comercial de São Paulo. Em 2026 o país
              passou de <strong>R$ 4 trilhões</strong> pela primeira vez, às
              5h02 de 22 de dezembro, e deve fechar o ano perto de{' '}
              <strong>{formatBig(projectedTotal)}</strong>.
            </p>
            <p className="max-w-2xl text-sm leading-6 text-white/70">
              <Link
                className="font-semibold text-emerald-200 underline"
                href="#como-funciona"
              >
                Como calculamos
              </Link>
            </p>
          </div>
        </Container>
      </header>

      <Section>
        <Container size="copy">
          <div className="grid gap-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Por segundo, agora', formatBrl(estimateFacts.perSecond)],
                ['Por dia, agora', formatBrl(estimateFacts.perDay)],
                ['Por brasileiro, em 2026', formatBrl(estimateFacts.perPerson)],
              ].map(([label, value]) => (
                <Card className="grid gap-1 p-5" key={label}>
                  <span className="text-sm text-ads-muted">{label}</span>
                  <strong className="text-xl text-ads-secondary">
                    {value}
                  </strong>
                </Card>
              ))}
            </div>

            <Card className="grid gap-4 p-6 sm:p-8">
              <h2 className={h2}>Os marcos de 2026</h2>
              <dl className="grid gap-2">
                {marks.map((m) => (
                  <div className={rowCls} key={m.note}>
                    <dt className="text-ads-muted">{m.note}</dt>
                    <dd className="shrink-0 whitespace-nowrap text-right font-semibold text-ads-secondary">
                      {dateFmt.format(m.at)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-ads-muted">
                O país levou 85 dias para ir de R$ 3 trilhões a R$ 4 trilhões.
                Em 2025, os R$ 3 trilhões só chegaram em 7 de outubro, nove dias
                depois.
              </p>
            </Card>

            <Card className="grid gap-5 p-6 sm:p-8" id="estados">
              <h2 className={h2}>Quanto cada estado pagou em 2026</h2>
              <StateCounter />
              <details className="group">
                <summary className="cursor-pointer font-semibold text-ads-primary-strong">
                  Ver o ranking dos 27 estados
                </summary>
                <ol className="mt-3 grid gap-1">
                  {stateShares.map((row, i) => (
                    <li className={rowCls} key={row.uf}>
                      <span className="text-ads-muted">
                        {i + 1}º {row.name}
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-right font-semibold tabular-nums text-ads-secondary">
                        {formatBig(row.total)}
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
              <p className="text-sm text-ads-muted">
                O ranking mostra o total previsto para o ano inteiro, somando
                tributos federais, estaduais e municipais pagos em cada estado.
                O contador aplica a fatia do estado ao total do país agora.
                Fonte: Impostômetro da Associação Comercial de São Paulo,
                leitura de {panelReadDate}.
              </p>
            </Card>

            <Card className="grid gap-5 p-6 sm:p-8" id="cidades">
              <h2 className={h2}>Quanto a sua cidade arrecada</h2>
              <p className="leading-7 text-ads-muted">
                Escolha entre as 5.566 cidades do painel. Aqui entram só os
                tributos cobrados pela prefeitura, como ISS, IPTU e ITBI. No
                Distrito Federal esses tributos são cobrados pelo governo
                distrital e entram na conta do estado.
              </p>
              <CityCounter />
            </Card>

            <Card className="grid gap-4 p-6 sm:p-8" id="capitais">
              <h2 className={h2}>Ranking das capitais em 2026</h2>
              <ol className="grid gap-1">
                {capitals.map((row, i) => (
                  <li className={rowCls} key={row.name}>
                    <span className="text-ads-muted">
                      {i + 1}º {row.name} ({row.uf})
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right font-semibold tabular-nums text-ads-secondary">
                      {formatBig(row.total)}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-ads-muted">
                Tributos municipais previstos para o ano inteiro. Fonte:
                Impostômetro da ACSP, leitura de {panelReadDate}.
              </p>
            </Card>

            <Card className="grid gap-5 p-6 sm:p-8" id="tributos">
              <h2 className={h2}>Quem arrecada e com quais impostos</h2>
              <div
                aria-hidden="true"
                className="flex h-4 gap-0.5 overflow-hidden rounded-full"
              >
                {spheres.map((sphere, i) => (
                  <span
                    className={
                      [
                        'bg-ads-primary-strong',
                        'bg-ads-primary',
                        'bg-ads-border-strong',
                      ][i]
                    }
                    key={sphere.key}
                    style={{ width: `${(sphere.total / panelTotal) * 100}%` }}
                  />
                ))}
              </div>
              <div className="grid gap-6">
                {spheres.map((sphere, i) => (
                  <div className="grid content-start gap-2" key={sphere.key}>
                    <h3 className="flex items-center gap-2 font-bold text-ads-secondary">
                      <span
                        aria-hidden="true"
                        className={`size-3 rounded-full ${
                          [
                            'bg-ads-primary-strong',
                            'bg-ads-primary',
                            'bg-ads-border-strong',
                          ][i]
                        }`}
                      />
                      {sphere.label}:{' '}
                      {((sphere.total / panelTotal) * 100).toLocaleString(
                        'pt-BR',
                        { maximumFractionDigits: 1 },
                      )}
                      %
                    </h3>
                    <p className="text-sm text-ads-muted">
                      {formatBig(sphere.total)} no ano
                    </p>
                    <dl className="grid gap-1">
                      {sphere.taxes.slice(0, 5).map(([name, value]) => (
                        <div className={rowCls} key={name}>
                          <dt className="text-ads-muted">{name}</dt>
                          <dd className="shrink-0 whitespace-nowrap text-right font-semibold tabular-nums text-ads-secondary">
                            {formatBig(value)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="text-sm text-ads-muted">
                Previsão do painel para 2026. Na União, Previdência inclui as
                contribuições ao INSS e IR é o Imposto de Renda de pessoas e
                empresas. Fonte: Impostômetro da ACSP.
              </p>
            </Card>

            <Card className="grid gap-5 p-6 sm:p-8" id="dias-trabalhados">
              <h2 className={h2}>Dias trabalhados para pagar impostos</h2>
              <p className="leading-7 text-ads-muted">
                Em 2026 o brasileiro trabalhou <strong>{days2026} dias</strong>{' '}
                só para pagar tributos, de 1º de janeiro a 30 de maio. São 41,1%
                da renda bruta e um dia a mais que em 2025. De cada 365 dias do
                ano, {days2026} ficaram com o governo e {365 - days2026} com
                você.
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
              <details>
                <summary className="cursor-pointer font-semibold text-ads-primary-strong">
                  Ver a tabela ano a ano
                </summary>
                <dl className="mt-3 grid gap-1 sm:grid-cols-2 sm:gap-x-8">
                  {[...daysWorked].reverse().map(([year, days]) => (
                    <div className={rowCls} key={year}>
                      <dt className="text-ads-muted">{year}</dt>
                      <dd className="shrink-0 whitespace-nowrap text-right font-semibold text-ads-secondary">
                        {days} dias
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
              <p className="text-sm text-ads-muted">
                Desde 2010 a conta variou entre {daysMin} e {daysMax} dias. Há
                40 anos era bem menos:{' '}
                {daysWorkedHistory
                  .map(([year, days]) => `${days} dias em ${year}`)
                  .join(', ')}
                .
              </p>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="grid gap-2">
                  <h3 className="font-bold text-ads-secondary">
                    De onde vêm os {days2026} dias
                  </h3>
                  <dl className="grid gap-1">
                    {daysBreakdown2026.map(([label, days, share]) => (
                      <div className={rowCls} key={label}>
                        <dt className="text-ads-muted">{label}</dt>
                        <dd className="shrink-0 whitespace-nowrap text-right font-semibold text-ads-secondary">
                          {days} dias ({share})
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="grid gap-2">
                  <h3 className="font-bold text-ads-secondary">
                    Por faixa de renda mensal
                  </h3>
                  <dl className="grid gap-1">
                    {daysByIncome2026.map(([label, days, share]) => (
                      <div className={rowCls} key={label}>
                        <dt className="text-ads-muted">{label}</dt>
                        <dd className="shrink-0 whitespace-nowrap text-right font-semibold text-ads-secondary">
                          {days} dias ({share})
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <p className="text-sm text-ads-muted">
                A classe média, de R$ 3 mil a R$ 10 mil por mês, é quem trabalha
                mais dias para o fisco. Fonte: Instituto Brasileiro de
                Planejamento e Tributação (IBPT), estudo de 2026.
              </p>
            </Card>

            <Card
              className="grid scroll-mt-8 gap-4 p-6 sm:p-8"
              id="como-funciona"
            >
              <h2 className={h2}>Como a estimativa é feita</h2>
              <p className="leading-7 text-ads-muted">
                O contador soma União, estados e municípios, o mesmo escopo do
                Impostômetro da ACSP. Partimos dos marcos que o painel registrou
                em 2026 (R$ 1, 2, 3 e 4 trilhões e a leitura mais recente) e
                ligamos um ao outro em linha reta. Depois da última leitura, o
                contador segue no ritmo informado pelo painel, de cerca de{' '}
                {formatBrl(estimateFacts.perSecond)} por segundo.
              </p>
              <p className="leading-7 text-ads-muted">
                É uma aproximação: entre um marco e outro a arrecadação real
                acelera e desacelera, com picos em abril, por causa do Imposto
                de Renda, e em dezembro. Estados e cidades usam a fatia de cada
                um no total previsto para o ano. A cada nova leitura atualizamos
                a base. Em 1º de janeiro o contador zera e passa a projetar 2027
                com o mesmo perfil de 2026, até o primeiro marco do novo ano.
              </p>
            </Card>

            <Card className="grid gap-4 p-6 sm:p-8">
              <h2 className={h2}>Quanto disso passa pelo seu bolso?</h2>
              <p className="leading-7 text-ads-muted">
                Parte do que você paga em INSS e Imposto de Renda entra nessa
                conta. Faça o cálculo com os seus números:
              </p>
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

            <p className="text-sm text-ads-muted">
              Fontes: Impostômetro da Associação Comercial de São Paulo (total,
              estados, capitais, cidades e tributos), IBPT (dias trabalhados
              para pagar tributos) e IBGE (população estimada).
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
