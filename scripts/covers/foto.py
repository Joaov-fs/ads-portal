#!/usr/bin/env python3
"""Baixa uma foto com licença livre e gera a capa e o detalhe da notícia.

Fontes: álbuns oficiais no Flickr (Agência Senado, Câmara, Planalto...) e
Wikimedia Commons.

Uso:
    python3 scripts/covers/foto.py busca agenciasenado "plenário votação" [--n 12]
    python3 scripts/covers/foto.py info flickr:agenciasenado/55729417452
    python3 scripts/covers/foto.py info "File:Nome da foto.jpg"
    python3 scripts/covers/foto.py capa "File:Nome da foto.jpg" <slug> [--foco X,Y] [--zoom Z]
    python3 scripts/covers/foto.py detalhe "File:Nome da foto.jpg" <slug> [--foco X,Y] [--zoom Z]

`busca` lista as fotos mais recentes de uma conta do Flickr que batem com o
texto (id, data, licença, título e legenda) e grava uma folha de contato em
/tmp/portalfina-fotos/busca.jpg para conferir as imagens.
`info` mostra licença, autor, crédito sugerido, descrição e data da foto, sem baixar.
`capa` grava public/images/news/<slug>-foto.jpg (1280x672).
`detalhe` grava public/images/news/<slug>-detalhe.jpg (1200x630), em geral um
recorte mais fechado da mesma foto ou outra foto do mesmo assunto.

--foco é o centro do recorte, em fração da largura e da altura (0.5,0.5 = meio).
--zoom 1 usa a maior área possível; 1.6 aproxima 60%.

O Flickr entrega até 1024px sem login; a capa é ampliada um pouco, sem
perda visível no tamanho em que aparece no site.

Por que não usa a API: o Commons limita (erro 429) a API e a busca para quem
acessa a partir de servidores de nuvem. A página da foto e o arquivo original
continuam liberados, então o script lê a própria página do arquivo. Para achar
o nome do arquivo, use a busca na web com o domínio commons.wikimedia.org ou
o banco de fotos já conferidas em scripts/covers/fotos.json.

Imprime ao final o trecho `coverImage`/`image` pronto para colar na notícia.
"""

from __future__ import annotations

import argparse
import html
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'images' / 'news'
CACHE = Path('/tmp/portalfina-fotos')
UA = 'PortalFinaCovers/1.0 (https://www.portalfina.com.br)'

ALLOWED = {
    'CC0',
    'Domínio público',
    'CC BY 2.0',
    'CC BY 3.0',
    'CC BY 3.0 BR',
    'CC BY 4.0',
    'CC BY-SA 2.0',
    'CC BY-SA 3.0',
    'CC BY-SA 4.0',
}


def get(url: str, tries: int = 4) -> bytes:
    for attempt in range(tries):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as res:
                return res.read()
        except urllib.error.HTTPError as err:
            if err.code == 429 and attempt < tries - 1:
                time.sleep(20 * (attempt + 1))
                continue
            raise
    raise RuntimeError('não chegou')


def title_of(name: str) -> str:
    name = urllib.parse.unquote(name.strip())
    name = re.sub(r'^https?://commons\.wikimedia\.org/wiki/', '', name)
    if not name.startswith('File:'):
        name = 'File:' + name
    return name.replace(' ', '_')


def page_url(title: str) -> str:
    return 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title, safe=':/(),')


def text_of(fragment: str) -> str:
    fragment = re.sub(r'<script.*?</script>|<style.*?</style>', '', fragment, flags=re.S)
    fragment = re.sub(r'<[^>]+>', ' ', fragment)
    return re.sub(r'\s+', ' ', html.unescape(fragment)).strip()


def row(page: str, label_id: str) -> str:
    label_id = label_id.replace('_', '&#95;')
    m = re.search(r'id="' + label_id + r'".*?</td>\s*<td[^>]*>(.*?)</td>', page, re.S)
    return text_of(m.group(1)) if m else ''


def license_of(page: str) -> str:
    shorts = [text_of(s) for s in re.findall(r'class="licensetpl_short[^"]*"[^>]*>(.*?)</span>', page, re.S)]
    text = text_of(page)
    if not shorts:
        shorts = re.findall(r'\b(CC BY(?:-SA)? \d\.\d(?: BR)?|CC0)\b', text)
    norm = []
    for s in shorts:
        s = s.replace('CC-BY', 'CC BY').strip()
        if re.search(r'public domain|domínio público', s, re.I) or s == 'Public domain':
            s = 'Domínio público'
        norm.append(s)
    if not norm and re.search(r'public domain', text, re.I):
        norm = ['Domínio público']
    for s in norm:
        if s in ALLOWED:
            return s
    return norm[0] if norm else ''


FLICKR_LICENSES = {
    '4': 'CC BY 2.0',
    '5': 'CC BY-SA 2.0',
    '7': 'Domínio público',  # "no known copyright restrictions"
    '8': 'Domínio público',  # obra do governo dos EUA
    '9': 'CC0',
    '10': 'Domínio público',
    '11': 'CC BY 4.0',
    '12': 'CC BY-SA 4.0',
}


def flickr_get(url: str) -> str:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) ' + UA})
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.read().decode('utf-8', 'replace')


def jstr(raw: str | None) -> str:
    text = json.loads('"' + raw + '"') if raw else ''
    if 'Ã' in text:  # algumas legendas chegam com UTF-8 lido como Latin-1
        try:
            text = text.encode('latin-1').decode('utf-8')
        except (UnicodeEncodeError, UnicodeDecodeError):
            pass
    return text


def flickr_info(ref: str) -> dict:
    account, photo_id = ref.removeprefix('flickr:').strip('/').split('/')[:2]
    url = f'https://www.flickr.com/photos/{account}/{photo_id}/'
    page = flickr_get(url)
    chunk = ''
    for part in page.split('"_flickrModelRegistry":"photo-models"')[1:]:
        if f'"{photo_id}"' in part[:60000] and f'{photo_id}_' in part[:6000]:
            chunk = part
            break
    if not chunk:
        raise RuntimeError(f'foto {photo_id} não encontrada em {url}')

    def g(pattern: str) -> str | None:
        m = re.search(pattern, chunk)
        return m.group(1) if m else None

    title = jstr(g(r'"title":"((?:[^"\\]|\\.)*)"'))
    desc = jstr(g(r'"description":"((?:[^"\\]|\\.)*)"'))
    desc = text_of(desc)
    code = g(r'"license":(\d+)') or ''
    best, best_w, best_h = '', 0, 0
    for u, w, h in re.findall(r'"displayUrl":"([^"]+)","width":(\d+),"height":(\d+)', chunk[:8000]):
        if f'{photo_id}_' in u and int(w) * int(h) > best_w * best_h:
            best, best_w, best_h = 'https:' + u.replace('\\/', '/'), int(w), int(h)
    m = re.search(r'Foto:\s*([^\n]+?/[^\n.]+)', desc)
    owner = re.search(r'"pathAlias":"' + re.escape(account) + r'","username":"[^"]*","realname":"([^"]*)"', page)
    credit = 'Foto: ' + m.group(1).strip() if m else 'Foto: ' + (owner.group(1) if owner else account)
    lic = FLICKR_LICENSES.get(code, f'flickr-{code}')
    return {
        'title': f'flickr:{account}/{photo_id}',
        'sourceUrl': url,
        'original': best,
        'width': best_w,
        'height': best_h,
        'license': lic,
        'licenseOk': lic in ALLOWED,
        'credit': credit,
        'author': owner.group(1) if owner else account,
        'source': url,
        'date': g(r'"dateTaken":"([^"]+)"') or '',
        'description': (title + ' | ' + desc)[:400],
    }


def flickr_search(account: str, text: str, n: int) -> list[str]:
    page = flickr_get(f'https://www.flickr.com/photos/{account}/')
    m = re.search(r'"nsid":"([^"]+)"', page)
    if not m:
        raise RuntimeError(f'conta {account} não encontrada')
    q = urllib.parse.urlencode({'user_id': m.group(1), 'text': text, 'sort': 'date-posted-desc'})
    page = flickr_get('https://www.flickr.com/search/?' + q)
    ids: list[str] = []
    for pid in re.findall(r'__id_(\d{6,})__', page):
        if pid not in ids:
            ids.append(pid)
    return ids[:n]


def info(name: str) -> dict:
    if name.startswith('flickr:'):
        return flickr_info(name)
    title = title_of(name)
    page = get(page_url(title)).decode('utf-8', 'replace')
    time.sleep(1)
    text = text_of(page)
    orig = re.search(
        r'href="(https://upload\.wikimedia\.org/wikipedia/commons/[0-9a-f]/[0-9a-f]{2}/[^"?]+)', page
    )
    size = re.search(r'Original file \(([\d,]+) × ([\d,]+) pixels', text)
    caption_pt = re.search(r'Portuguese (.+?) (?:English|Summary)', text)
    desc = row(page, 'fileinfotpl_desc')
    author = row(page, 'fileinfotpl_aut')
    source = row(page, 'fileinfotpl_src')
    date = row(page, 'fileinfotpl_date')
    blob = ' '.join([caption_pt.group(1) if caption_pt else '', desc, author])
    m = re.search(r'Foto:\s*([^.;\n]+?/[^.;\n]+?)(?:\s{2,}|$|\.|\)| Data| Date)', blob)
    credit = 'Foto: ' + m.group(1).strip() if m else 'Foto: ' + (author or '?')
    lic = license_of(page)
    return {
        'title': title,
        'sourceUrl': page_url(title),
        'original': html.unescape(orig.group(1)) if orig else '',
        'width': int(size.group(1).replace(',', '')) if size else 0,
        'height': int(size.group(2).replace(',', '')) if size else 0,
        'license': lic,
        'licenseOk': lic in ALLOWED,
        'credit': credit,
        'author': author,
        'source': source,
        'date': date,
        'description': (caption_pt.group(1) if caption_pt else desc)[:400],
    }


def download_url(meta: dict) -> str:
    """Miniatura de 1280px (tamanho padrão que o Commons serve a robôs).

    O arquivo original e as larguras fora da lista padrão voltam com erro 429
    para quem acessa de servidor; 1280px é suficiente para a capa de 1280x672.
    """
    orig = meta['original']
    if meta['title'].startswith('flickr:') or (meta['width'] and meta['width'] <= 1280):
        return orig
    base, name = orig.rsplit('/', 1)
    base = base.replace('/wikipedia/commons/', '/wikipedia/commons/thumb/')
    suffix = '.jpg' if name.lower().endswith(('.tif', '.tiff')) else ''
    return f'{base}/{name}/1280px-{name}{suffix}'


def load(meta: dict) -> Image.Image:
    CACHE.mkdir(parents=True, exist_ok=True)
    key = re.sub(r'[^A-Za-z0-9._-]', '_', meta['title'])[:150]
    path = CACHE / key
    if not path.exists():
        path.write_bytes(get(download_url(meta)))
        time.sleep(2)
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    icc = im.info.get('icc_profile')
    if icc:
        from PIL import ImageCms

        src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
        dst = ImageCms.createProfile('sRGB')
        im = ImageCms.profileToProfile(im, src, dst, outputMode='RGB')
    return im.convert('RGB')


def crop(im: Image.Image, w: int, h: int, focus: tuple[float, float], zoom: float) -> Image.Image:
    ratio = w / h
    cw, ch = im.width, im.width / ratio
    if ch > im.height:
        ch, cw = im.height, im.height * ratio
    cw, ch = cw / zoom, ch / zoom
    cx, cy = focus[0] * im.width, focus[1] * im.height
    left = min(max(cx - cw / 2, 0), im.width - cw)
    top = min(max(cy - ch / 2, 0), im.height - ch)
    box = (round(left), round(top), round(left + cw), round(top + ch))
    if cw < w * 0.75:
        print(f'aviso: recorte de {round(cw)}px de largura, a foto vai ficar ampliada', file=sys.stderr)
    return im.crop(box).resize((w, h), Image.LANCZOS)


def busca(account: str, text: str, n: int) -> None:
    from PIL import ImageDraw

    thumbs = []
    found = []
    for k, pid in enumerate(flickr_search(account, text, n)):
        meta = flickr_info(f'flickr:{account}/{pid}')
        found.append(meta)
        print(f"{k:2} flickr:{account}/{pid} {meta['date'][:10]} {meta['license']} {meta['width']}x{meta['height']}")
        print('   ', meta['description'][:150])
        im = load(meta)
        im.thumbnail((400, 270))
        thumbs.append(im)
    if not thumbs:
        print('nada encontrado')
        return
    cols = 4
    sheet = Image.new('RGB', (cols * 410, ((len(thumbs) + cols - 1) // cols) * 280), 'white')
    draw = ImageDraw.Draw(sheet)
    for k, im in enumerate(thumbs):
        x, y = (k % cols) * 410, (k // cols) * 280
        sheet.paste(im, (x, y))
        draw.rectangle((x, y, x + 30, y + 22), fill='black')
        draw.text((x + 6, y + 5), str(k), fill='yellow')
    out = CACHE / ('busca-' + re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')[:40] + '.jpg')
    sheet.save(out, quality=80)
    out.with_suffix('.json').write_text(json.dumps(found, ensure_ascii=False, indent=1))
    print(f'folha de contato: {out}')


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('modo', choices=['busca', 'info', 'capa', 'detalhe'])
    ap.add_argument('--n', type=int, default=12)
    ap.add_argument('arquivo')
    ap.add_argument('slug', nargs='?')
    ap.add_argument('--foco', default='0.5,0.5')
    ap.add_argument('--zoom', type=float, default=1.0)
    ap.add_argument('--credito', help='crédito exato, se o detectado estiver errado')
    args = ap.parse_args()

    if args.modo == 'busca':
        busca(args.arquivo, args.slug or '', args.n)
        return
    meta = info(args.arquivo)
    if args.credito:
        meta['credit'] = args.credito
    if args.modo == 'info':
        print(json.dumps(meta, ensure_ascii=False, indent=1))
        return
    if not meta['licenseOk']:
        sys.exit(f'licença "{meta["license"]}" não é aceita: escolha outra foto')
    if not args.slug:
        sys.exit('informe o slug da notícia')
    fx, fy = (float(v) for v in args.foco.split(','))
    im = load(meta)
    if args.modo == 'capa':
        out, size = OUT / f'{args.slug}-foto.jpg', (1280, 672)
    else:
        out, size = OUT / f'{args.slug}-detalhe.jpg', (1200, 630)
    crop(im, *size, (fx, fy), args.zoom).save(out, quality=84, progressive=True)
    print(f'gravado {out.relative_to(ROOT)}', file=sys.stderr)
    print(
        json.dumps(
            {
                'src': '/' + str(out.relative_to(ROOT / 'public')),
                'credit': meta['credit'],
                'license': meta['license'],
                'sourceUrl': meta['sourceUrl'],
            },
            ensure_ascii=False,
            indent=1,
        )
    )


if __name__ == '__main__':
    main()
