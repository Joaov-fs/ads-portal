"""Atualiza os dados do Impostômetro a partir do painel público da ACSP (impostometro.com.br).

Uso:
  python3 scripts/impostometro/atualizar.py baixar CACHE   # baixa tudo (cerca de 5.600 consultas)
  python3 scripts/impostometro/atualizar.py gerar CACHE    # grava os arquivos do portal

Escreve src/features/impostometro/painel.json e public/impostometro/cidades/<uf>.json.
Os nomes acentuados das cidades vêm da tabela do IBGE em github.com/kelvins/municipios-brasileiros.
"""

import concurrent.futures as cf
import csv
import datetime as dt
import io
import json
import re
import sys
import time
import unicodedata
import urllib.request
from pathlib import Path

BASE = 'https://impostometro.com.br'
HEADERS = {
    'Accept': 'application/json',
    'User-Agent': 'Mozilla/5.0',
    'X-Requested-With': 'XMLHttpRequest',
}
MUNICIPIOS_CSV = 'https://raw.githubusercontent.com/kelvins/municipios-brasileiros/main/csv/municipios.csv'
ROOT = Path(__file__).resolve().parents[2]


def get(path, raw=False):
    for attempt in range(4):
        try:
            req = urllib.request.Request(BASE + path, headers=HEADERS)
            body = urllib.request.urlopen(req, timeout=30).read().decode('utf-8')
            return body if raw else json.loads(body)
        except Exception:
            time.sleep(2 * (attempt + 1))
    raise RuntimeError(f'falhou: {path}')


def baixar(cache: Path):
    cache.mkdir(parents=True, exist_ok=True)
    year = dt.date.today().year
    today = dt.date.today().strftime('%d/%m/%Y')
    full = f'dataInicial=01/01/{year}&dataFinal=31/12/{year}'
    home = get('/', raw=True)
    ufs = sorted(set(re.findall(r'<option value="([a-z]{2})" data-uf="(\d+)"', home)))
    capitais = re.findall(
        r'<option[^>]*data-uf="([a-z]{2})"[^>]*value="([a-z-]+)"[^>]*>([^<]+)', home
    )
    dados = {
        'ano': year,
        'lidoEm': dt.datetime.now().isoformat(timespec='minutes'),
        'agora': get(f'/Contador/Brasil?dataInicial=01/01/{year}&dataFinal={today}'),
        'brasil': get(f'/Contador/Brasil?{full}'),
        'ufs': dict(ufs),
        'estados': {uf: get(f'/Contador/Estado?estado={uf}&{full}') for uf, _ in ufs},
        'capitais': [
            [uf, slug, nome.split('/')[0].strip(),
             get(f'/Contador/Municipios?estado={uf}&municipio={slug}&{full}')['Valor']]
            for uf, slug, nome in capitais
        ],
        'tributos': {},
    }
    for esfera in ('federal', 'estadual', 'municipal'):
        dados['tributos'][esfera] = [
            [t['Nome'], get(f"/Contador/Tributo?esfera={esfera}&tributo={t['Parametro']}&{full}")['Valor']]
            for t in get(f'/Contador/ObterTributoEsfera?esfera={esfera}')
        ]
    jobs = [
        (uf, c['Parametro'], c['Nome'])
        for uf, _ in ufs
        for c in get(f'/Contador/ObterNomeCidades?estado={uf}')
    ]

    def cidade(job):
        uf, slug, nome = job
        valor = get(f'/Contador/Municipios?estado={uf}&municipio={slug}&{full}')['Valor']
        return [uf, slug, nome, valor]

    with cf.ThreadPoolExecutor(4) as pool:
        dados['cidades'] = list(pool.map(cidade, jobs))
    (cache / 'painel-bruto.json').write_text(json.dumps(dados, ensure_ascii=False))


def chave(nome: str) -> str:
    sem = unicodedata.normalize('NFKD', nome).encode('ascii', 'ignore').decode()
    return re.sub(r'[^A-Z0-9]', '', sem.upper())


def gerar(cache: Path):
    dados = json.loads((cache / 'painel-bruto.json').read_text())
    codigo_para_uf = {codigo: uf for uf, codigo in dados['ufs'].items()}
    csv_text = urllib.request.urlopen(MUNICIPIOS_CSV, timeout=30).read().decode('utf-8')
    nomes = {}
    for row in csv.DictReader(io.StringIO(csv_text)):
        uf = codigo_para_uf.get(row['codigo_uf'])
        if uf:
            nomes[(uf, chave(row['nome']))] = row['nome']

    total = dados['brasil']['Valor']
    agora = dados['agora']
    painel = {
        'ano': dados['ano'],
        'lidoEm': dados['lidoEm'],
        'total': round(total),
        'meiaNoite': agora['Midnight'][:19],
        'valorMeiaNoite': round(agora['Valor']),
        'porSegundo': round(agora['Incremento'], 2),
        'estados': sorted(
            ([uf.upper(), round(v['Valor'])] for uf, v in dados['estados'].items()),
            key=lambda r: -r[1],
        ),
        'capitais': sorted(
            ([nome, uf.upper(), round(valor)] for uf, _, nome, valor in dados['capitais'] if valor > 0),
            key=lambda r: -r[2],
        ),
        'tributos': {
            esfera: sorted(([n, round(v)] for n, v in ts if v > 0), key=lambda r: -r[1])
            for esfera, ts in dados['tributos'].items()
        },
    }
    out = ROOT / 'src/features/impostometro/painel.json'
    out.write_text(json.dumps(painel, ensure_ascii=False, indent=2) + '\n')

    pasta = ROOT / 'public/impostometro/cidades'
    pasta.mkdir(parents=True, exist_ok=True)
    sem_nome = 0
    por_uf = {}
    for uf, _, nome, valor in dados['cidades']:
        if valor is None or valor <= 0:
            continue
        bonito = nomes.get((uf, chave(nome)))
        if not bonito:
            sem_nome += 1
            bonito = ' '.join(
                w if i == 0 or w not in ('De', 'Da', 'Do', 'Das', 'Dos', 'E') else w.lower()
                for i, w in enumerate(nome.title().split())
            )
        por_uf.setdefault(uf, []).append([bonito, round(valor)])
    for uf, cidades in por_uf.items():
        cidades.sort(key=lambda r: chave(r[0]))
        (pasta / f'{uf}.json').write_text(json.dumps(cidades, ensure_ascii=False, separators=(',', ':')))
    print(f'{sum(len(c) for c in por_uf.values())} cidades em {len(por_uf)} estados; {sem_nome} sem nome acentuado')


if __name__ == '__main__':
    acao, cache = sys.argv[1], Path(sys.argv[2])
    {'baixar': baixar, 'gerar': gerar}[acao](cache)
