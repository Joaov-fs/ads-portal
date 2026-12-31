"""Cenas das capas das notícias (ilustração própria em vista de cima, "flat lay").

Padrão para uma cena nova:
- 3 a 6 objetos que contam o assunto (documento, calendário, celular, maquininha...),
  sobre um fundo de cor sólida diferente das cenas vizinhas;
- números visíveis na cena precisam bater com os da notícia (nada inventado);
- nada de logotipo, marca ou brasão oficial; texto só em objetos (documento, tela);
- `detail=(x, y, largura)` recorta um close para usar no meio do texto.
Gere com: python3 scripts/covers/make.py <cena> <slug>
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from props import *  # noqa

SCENES = {}


def scene(name, bg, detail=None):
    def deco(fn):
        SCENES[name] = (bg, fn(), detail)
        return fn
    return deco


def glasses(s=1):
    return (f'<g transform="scale({s})"><circle cx="-80" r="62" fill="#bfe3ff" opacity=".25" stroke="#3b2a20" stroke-width="12"/>'
            f'<circle cx="80" r="62" fill="#bfe3ff" opacity=".25" stroke="#3b2a20" stroke-width="12"/>'
            f'<path d="M-20 -6 Q0 -22 20 -6" stroke="#3b2a20" stroke-width="10" fill="none"/>'
            f'<path d="M-140 -10 L-200 -150 M140 -10 L200 -150" stroke="#3b2a20" stroke-width="10" stroke-linecap="round"/></g>')


def calendar_month(title, first_wd, days, marks=(), w=520, h=520, accent='#1e7d55', mark_color='#1e7d55'):
    b = f'<rect width="{w}" height="{h}" rx="16" fill="#fff"/>'
    b += f'<rect width="{w}" height="96" rx="16" fill="{accent}"/><rect y="70" width="{w}" height="26" fill="{accent}"/>'
    rs = (w - 140) / 4
    for i in range(5):
        b += f'<circle cx="{70 + i * rs:.0f}" cy="-4" r="11" fill="#d0d4d2"/><rect x="{64 + i * rs:.0f}" y="-26" width="12" height="40" rx="6" fill="#8a918e"/>'
    b += f'<text x="{w / 2}" y="62" font-size="34" font-weight="800" text-anchor="middle" fill="#fff" letter-spacing="2">{title}</text>'
    cw = (w - 40) / 7
    for i, d in enumerate('DSTQQSS'):
        b += f'<text x="{20 + cw * i + cw / 2:.0f}" y="132" font-size="18" font-weight="700" text-anchor="middle" fill="#9aa39f">{d}</text>'
    for day in range(1, days + 1):
        idx = first_wd + day - 1
        col, row = idx % 7, idx // 7
        cx, cy = 20 + cw * col + cw / 2, 178 + row * 62
        if day in marks:
            b += f'<circle cx="{cx:.0f}" cy="{cy - 8:.0f}" r="25" fill="{mark_color}"/>'
            fill, wt = '#fff', 800
        else:
            fill, wt = '#46504c', 600
        b += f'<text x="{cx:.0f}" y="{cy:.0f}" font-size="22" font-weight="{wt}" text-anchor="middle" fill="{fill}">{day}</text>'
    return b


@scene('malha-fina', '#22546a', (590, 100, 560))
def _():
    hl = ('<rect x="40" y="355" width="300" height="26" rx="4" fill="#ffe66d" opacity=".9"/>'
          '<rect x="46" y="364" width="250" height="9" rx="4.5" fill="#9aa19d"/>'
          '<ellipse cx="190" cy="368" rx="178" ry="34" fill="none" stroke="#e03131" stroke-width="5" transform="rotate(-2 190 368)"/>')
    sh = sheet(440, 580, 'DECLARAÇÃO IRPF 2026', '#1d4e89', seed=3, extra=hl + lines(40, 420, 360, 5, seed=9))
    lens = ('<rect x="-200" y="-200" width="400" height="400" fill="#fff"/>'
            + '<g transform="scale(1.35) translate(-190 -368)">' + lines(40, 300, 360, 2, seed=11) + hl + lines(40, 420, 360, 2, seed=12) + '</g>')
    return (
        g(70, 120, 9, 1, envelope(430, 270, '#f6f1e6', '#e6dcc6'))
        + g(150, 470, -13, 1, envelope(450, 280, '#fbf8f1', '#e9e1cf'))
        + g(600, 110, -5, 1, sh + '<g transform="translate(300 160)">' + stamp('PENDÊNCIA', 260) + '</g>')
        + g(1250, 90, 14, 1, calculator())
        + g(1120, 660, -24, 1, pen(330, '#c0392b'), 'shs')
        + g(905, 560, 0, 1, magnifier(125, lens))
        + g(1540, 760, 0, 1, cup(), 'sh')
    )


@scene('vale-refeicao-maquininha', '#e9a23b', (820, 90, 760))
def _():
    terminal = ('<rect width="300" height="520" rx="46" fill="#2b2f36"/>'
                '<rect x="26" y="34" width="248" height="170" rx="16" fill="#e8f6ee"/>'
                '<circle cx="150" cy="96" r="34" fill="#20bf6b"/><path d="M133 96 l12 12 l22 -24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
                '<text x="150" y="168" font-size="24" font-weight="800" text-anchor="middle" fill="#1e7d55" letter-spacing="1">APROVADO</text>')
    for r in range(4):
        for c in range(3):
            terminal += f'<rect x="{38 + c * 78}" y="{232 + r * 62}" width="66" height="48" rx="12" fill="{"#4a505a" if r < 3 else ("#e74c3c" if c == 0 else "#f1c40f" if c == 1 else "#2ecc71")}"/>'
    receipt = ('<rect width="200" height="300" fill="#fffdf7"/>' + lines(22, 30, 156, 8, gap=26, h=8, color='#d5d2c8', seed=4)
               + ''.join(f'<path d="M{x} 300 l10 12 l10 -12" fill="#fffdf7"/>' for x in range(0, 200, 20)))
    fork = ('<g transform="translate(250 112)" fill="#fff" opacity=".9"><rect x="-4" y="-28" width="8" height="64" rx="4"/>'
            '<rect x="-14" y="-30" width="5" height="26" rx="2.5"/><rect x="9" y="-30" width="5" height="26" rx="2.5"/>'
            '<rect x="26" y="-30" width="12" height="66" rx="6"/></g>')
    meal = card(340, 214, '#ff6b4a', '#d9480f', 'REFEIÇÃO', fork)
    waves = ''.join(f'<path d="M0 {-r} A{r} {r} 0 0 1 {r * 0.87} {-r / 2}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity="{1 - r / 200:.2f}"/>' for r in (50, 85, 120))
    plate = ('<circle r="230" fill="#f7f7f5"/><circle r="230" fill="none" stroke="#e5e4df" stroke-width="4"/><circle r="175" fill="#fff"/>'
             '<ellipse cx="-55" cy="-50" rx="95" ry="80" fill="#fbfaf3"/>'
             + ''.join(f'<ellipse cx="{-55 + dx}" cy="{-50 + dy}" rx="9" ry="5" fill="#efe9d6" transform="rotate({dx * 3} {-55 + dx} {-50 + dy})"/>' for dx, dy in [(-40, -20), (10, -40), (30, 10), (-20, 30), (50, -10), (-60, 10), (0, 0), (20, 45)])
             + '<ellipse cx="70" cy="-55" rx="80" ry="70" fill="#5a2d18"/>'
             + ''.join(f'<ellipse cx="{70 + dx}" cy="{-55 + dy}" rx="12" ry="8" fill="#7a3d22"/>' for dx, dy in [(-30, -20), (20, -30), (30, 20), (-20, 25), (0, 0)])
             + '<path d="M-110 60 q60 -40 120 -10 q40 20 70 70 q-60 60 -130 50 q-60 -10 -60 -110z" fill="#8c4a2f"/><path d="M-90 80 q60 -20 120 20" stroke="#6e3620" stroke-width="6" fill="none"/>'
             + ''.join(f'<ellipse cx="{95 + dx}" cy="{80 + dy}" rx="30" ry="18" fill="{c}" transform="rotate({dx * 2} {95 + dx} {80 + dy})"/>' for dx, dy, c in [(-10, -10, '#4caf50'), (20, 10, '#66bb6a'), (0, 30, '#e53935'), (30, -20, '#e53935'), (-20, 20, '#81c784')]))
    cutlery = '<rect width="18" height="300" rx="9" fill="#cfd6db"/><rect x="40" width="22" height="300" rx="11" fill="#cfd6db"/>'
    return (
        g(260, 420, 0, 1, plate)
        + g(530, 150, 8, 1, cutlery, 'shs')
        + g(860, 120, -8, 1, '<g transform="translate(50 470)">' + receipt + '</g>' + terminal)
        + g(1170, 470, -22, 1, meal)
        + g(1240, 300, -40, 1, waves, None)
        + g(1430, 120, 0, 1, coin(52), 'shs') + g(1500, 200, 0, 1, coin(44), 'shs')
    )


@scene('inss-calendario', '#2f6d55', (60, 170, 900))
def _():
    oct_ = calendar_month('OUTUBRO 2026', 4, 31, marks=range(26, 32), accent='#1f5f46', mark_color='#e67e22')
    nov = calendar_month('NOVEMBRO 2026', 0, 30, marks=(3, 4, 5, 6, 9), accent='#3d7d63', mark_color='#e67e22')
    notif = ('<rect width="250" height="500" fill="#eef4f1"/><rect x="0" y="0" width="250" height="140" fill="#1f5f46"/>'
             '<text x="125" y="98" font-size="44" font-weight="800" text-anchor="middle" fill="#fff">9:41</text>'
             '<rect x="22" y="170" width="206" height="120" rx="18" fill="#fff"/>'
             '<circle cx="54" cy="206" r="18" fill="#20bf6b"/><path d="M45 206 l6 6 l12 -12" stroke="#fff" stroke-width="4" fill="none"/>'
             '<text x="82" y="204" font-size="15" font-weight="800" fill="#24302b">Benefício</text><text x="82" y="222" font-size="15" font-weight="800" fill="#24302b">creditado</text>'
             '<text x="40" y="268" font-size="26" font-weight="800" fill="#1e7d55">R$ 1.621,00</text>'
             + lines(30, 320, 190, 4, gap=26, h=10, color='#d3ddd8', seed=5))
    coins = ''.join(g(0, -i * 10, 0, 1, coin(58), None) for i in range(6))
    return (
        g(980, 70, 9, 1, nov)
        + g(380, 150, -6, 1, oct_)
        + g(110, 260, -14, 1, phone(250, 500, notif))
        + g(1060, 680, -8, 1, glasses(1))
        + g(1420, 330, 0, 1, coins, 'sh')
        + g(1470, 470, 0, 1, coin(50), 'shs')
        + g(-40, 800, 0, 1, plant(170), 'sh')
    )


def scissors():
    return ('<g><ellipse cx="-70" cy="40" rx="42" ry="30" fill="none" stroke="#e63946" stroke-width="16"/>'
            '<ellipse cx="-70" cy="-40" rx="42" ry="30" fill="none" stroke="#e63946" stroke-width="16"/>'
            '<path d="M-30 30 L190 -18 L196 -4 Z" fill="#cfd6db"/><path d="M-30 -30 L190 18 L196 4 Z" fill="#b8c2c8"/>'
            '<circle cx="0" cy="0" r="9" fill="#555"/></g>')


def payslip(rows, hl=None, header='HOLERITE', accent='#1d4e89', w=440, h=560, total=None):
    body = label_rows(rows, w=w - 80, hl=hl)
    if total:
        y = 130 + len(rows) * 40 + 30
        body += f'<rect x="30" y="{y - 34}" width="{w - 60}" height="56" rx="8" fill="{accent}"/>'
        body += f'<text x="46" y="{y + 2}" font-size="19" font-weight="700" fill="#fff">{total[0]}</text>'
        body += f'<text x="{w - 46}" y="{y + 2}" font-size="22" font-weight="900" text-anchor="end" fill="#fff">{total[1]}</text>'
    return doc(w, h, header, accent, body)


def phone_screen(title, big, sub='', color='#1e7d55', check=True):
    s = f'<rect width="250" height="500" fill="#f2f5f4"/><rect width="250" height="150" fill="{color}"/>'
    s += f'<text x="125" y="96" font-size="20" font-weight="700" text-anchor="middle" fill="#fff" opacity=".9">{title}</text>'
    s += '<rect x="22" y="170" width="206" height="150" rx="18" fill="#fff"/>'
    if check:
        s += f'<circle cx="125" cy="212" r="22" fill="#20bf6b"/><path d="M114 212 l8 8 l15 -15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
    s += f'<text x="125" y="272" font-size="27" font-weight="900" text-anchor="middle" fill="#24302b">{big}</text>'
    if sub:
        s += f'<text x="125" y="300" font-size="14" font-weight="600" text-anchor="middle" fill="#6b7570">{sub}</text>'
    s += lines(30, 350, 190, 4, gap=26, h=10, color='#d3ddd8', seed=len(big))
    return s


def terminal(screen_text='APROVADO', color='#2b2f36'):
    t = (f'<rect width="300" height="520" rx="46" fill="{color}"/>'
         '<rect x="26" y="34" width="248" height="170" rx="16" fill="#e8f6ee"/>'
         '<circle cx="150" cy="96" r="34" fill="#20bf6b"/><path d="M133 96 l12 12 l22 -24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
         f'<text x="150" y="168" font-size="24" font-weight="800" text-anchor="middle" fill="#1e7d55" letter-spacing="1">{screen_text}</text>')
    for r in range(4):
        for c in range(3):
            t += f'<rect x="{38 + c * 78}" y="{232 + r * 62}" width="66" height="48" rx="12" fill="{"#4a505a" if r < 3 else ("#e74c3c" if c == 0 else "#f1c40f" if c == 1 else "#2ecc71")}"/>'
    return t


def waves(color='#fff'):
    return ''.join(f'<path d="M0 {-r} A{r} {r} 0 0 1 {r * 0.87} {-r / 2}" stroke="{color}" stroke-width="9" fill="none" stroke-linecap="round" opacity="{1 - r / 200:.2f}"/>' for r in (50, 85, 120))


def coins_stack(n=6, r=58):
    return ''.join(g(0, -i * 10, 0, 1, coin(r), None) for i in range(n))


def urna():
    u = '<rect width="560" height="380" rx="24" fill="#d9d4c7"/><rect x="24" y="24" width="300" height="230" rx="10" fill="#1d2b36"/>'
    u += '<rect x="44" y="44" width="260" height="190" rx="6" fill="#e8f1f5"/>'
    u += lines(64, 70, 220, 3, gap=26, h=10, color='#b8c7cf', seed=3)
    u += '<rect x="64" y="160" width="90" height="56" rx="6" fill="#c9d6dc"/><rect x="170" y="160" width="114" height="56" rx="6" fill="#c9d6dc"/>'
    u += '<rect x="350" y="24" width="186" height="330" rx="12" fill="#2d3436"/>'
    for r in range(4):
        for c in range(3):
            u += f'<rect x="{366 + c * 56}" y="{40 + r * 58}" width="44" height="44" rx="8" fill="#111"/><text x="{388 + c * 56}" y="{70 + r * 58}" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">{(r * 3 + c + 1) if r < 3 else ("" if c != 1 else "0")}</text>'
    u += '<rect x="366" y="280" width="50" height="50" rx="8" fill="#fff"/><rect x="424" y="280" width="50" height="50" rx="8" fill="#e67e22"/><rect x="482" y="280" width="44" height="50" rx="8" fill="#27ae60"/>'
    u += '<rect x="24" y="280" width="300" height="74" rx="10" fill="#c4beaf"/>'
    return u


def voter_card():
    return ('<rect width="340" height="220" rx="14" fill="#f6f1df"/><rect width="340" height="56" rx="14" fill="#3a7d44"/><rect y="40" width="340" height="16" fill="#3a7d44"/>'
            '<text x="24" y="38" font-size="20" font-weight="900" fill="#fff" letter-spacing="2">TÍTULO DE ELEITOR</text>'
            + lines(24, 84, 290, 4, gap=28, h=10, color='#cfc7ad', seed=8))


def sunglasses():
    return ('<path d="M-150 -20 q0 70 60 70 q60 0 60 -70z" fill="#1d1d1d"/><path d="M30 -20 q0 70 60 70 q60 0 60 -70z" fill="#1d1d1d"/>'
            '<path d="M-150 -22 H150" stroke="#e76f51" stroke-width="10"/><path d="M-30 -20 Q0 -36 30 -20" stroke="#e76f51" stroke-width="8" fill="none"/>'
            '<ellipse cx="-110" cy="0" rx="16" ry="9" fill="#fff" opacity=".35"/><ellipse cx="70" cy="0" rx="16" ry="9" fill="#fff" opacity=".35"/>')


def flipflop(color='#2a9d8f'):
    return (f'<ellipse rx="70" ry="160" fill="{color}"/><ellipse rx="56" ry="146" fill="#fff" opacity=".25"/>'
            '<path d="M0 -100 L-58 10 M0 -100 L58 10" stroke="#264653" stroke-width="12" stroke-linecap="round"/><circle cy="-100" r="10" fill="#264653"/>')


def towel():
    stripes = ''.join(f'<rect x="{i * 80}" width="40" height="420" fill="#fff" opacity=".85"/>' for i in range(8))
    return f'<rect width="640" height="420" fill="#e76f51"/>{stripes}'


def sunscreen():
    return ('<rect width="110" height="280" rx="26" fill="#ffd166"/><rect x="25" y="-40" width="60" height="50" rx="10" fill="#ef476f"/>'
            '<circle cx="55" cy="130" r="32" fill="#ef476f" opacity=".9"/><text x="55" y="140" font-size="22" font-weight="900" text-anchor="middle" fill="#fff">50</text>')


def piggy(color='#f7a6b9'):
    return (f'<ellipse rx="220" ry="160" fill="{color}"/><circle cx="190" cy="-30" r="70" fill="{color}"/>'
            f'<ellipse cx="240" cy="-20" rx="38" ry="30" fill="#f08aa3"/><circle cx="230" cy="-26" r="6" fill="#a8435a"/><circle cx="250" cy="-14" r="6" fill="#a8435a"/>'
            f'<circle cx="180" cy="-60" r="9" fill="#3b2a2a"/><path d="M140 -110 l20 -50 l30 40z" fill="#f08aa3"/>'
            f'<rect x="-60" y="-160" width="110" height="16" rx="8" fill="#a8435a"/>'
            f'<rect x="-150" y="120" width="44" height="70" rx="14" fill="{color}"/><rect x="100" y="120" width="44" height="70" rx="14" fill="{color}"/>'
            f'<path d="M-220 -10 q-50 -10 -40 -50" stroke="{color}" stroke-width="14" fill="none" stroke-linecap="round"/>'
            f'<ellipse cx="-60" cy="-70" rx="70" ry="26" fill="#fff" opacity=".25"/>')


def folder(w=480, h=340, color='#f4a261', label=''):
    return (f'<path d="M0 30 Q0 0 30 0 H170 L200 30 H{w - 20} Q{w} 30 {w} 50 V{h - 20} Q{w} {h} {w - 20} {h} H20 Q0 {h} 0 {h - 20} Z" fill="{color}"/>'
            f'<rect x="30" y="80" width="{w - 60}" height="{h - 110}" rx="6" fill="#fff" opacity=".18"/>'
            + (f'<text x="40" y="{h - 50}" font-size="34" font-weight="900" fill="#fff" letter-spacing="2">{label}</text>' if label else ''))


def notepad_pct(text, sub, color='#e63946'):
    return (f'<rect width="300" height="300" rx="10" fill="#fff59d"/><rect width="300" height="40" rx="10" fill="#fbc02d" opacity=".6"/>'
            f'<text x="150" y="170" font-size="76" font-weight="900" text-anchor="middle" fill="{color}">{text}</text>'
            f'<text x="150" y="230" font-size="22" font-weight="700" text-anchor="middle" fill="#5d4037">{sub}</text>')


@scene('pgfn-regularizacao', '#5b3f8c', (330, 150, 760))
def _():
    b1 = boleto(540, 240, 'DÍVIDA ATIVA', '#5b3f8c', 'R$ 4.820,00')
    b1 += '<path d="M250 90 H520" stroke="#e03131" stroke-width="5"/><text x="510" y="140" font-size="26" font-weight="900" text-anchor="end" fill="#2b8a3e">R$ 3.620,00</text>'
    return (
        g(120, 110, -10, 1, boleto(520, 230, 'JUROS E MULTA', '#2d3436', 'R$ 1.200,00'))
        + g(420, 330, 6, 1, b1)
        + g(820, 260, -26, 1.3, scissors(), 'shs')
        + g(1110, 90, 10, 1, notepad_pct('-100%', 'juros e multas'))
        + g(1180, 470, -8, 1, calculator(240, 340))
        + g(80, 620, 0, 1, coins_stack(4), 'sh')
    )


@scene('pix-aproximacao', '#0f6e6e', (380, 60, 860))
def _():
    return (
        g(230, 160, -6, 1, terminal('PAGO'))
        + g(640, 170, 14, 1.05, phone(250, 500, phone_screen('Pagamento', 'R$ 1.000,00', 'por aproximação', '#0f6e6e')))
        + g(600, 330, -30, 1.1, waves(), None)
        + g(1080, 110, 12, 1, card(340, 214, '#2b2f36', '#111317', 'DÉBITO'))
        + g(1130, 450, -6, 1, '<rect width="300" height="210" rx="16" fill="#fff"/>' + label_rows([('Limite anterior', 'R$ 500'), ('Novo limite', 'Livre')], 30, 70, 240, 60, 20, hl=(1, '#c3fae8')))
    )


@scene('focus-inflacao-selic', '#7a2e2e', (90, 90, 820))
def _():
    rep = doc(520, 600, 'BOLETIM FOCUS', '#7a2e2e',
              label_rows([('IPCA 2026', '5,01%'), ('Selic fim de ano', '13,5%'), ('PIB 2026', '2,0%'), ('Dólar', 'R$ 5,20')], 46, 140, 428, 52, 20, hl=(0, '#ffe3e3'))
              + '<g transform="translate(30 370)">' + chart_paper(460, 200, (0.2, 0.35, 0.3, 0.55, 0.6, 0.8), '#e03131') + '</g>')
    basket = ('<ellipse rx="210" ry="150" fill="#c8995f"/><ellipse rx="180" ry="122" fill="#a9763f"/>'
              '<circle cx="-70" cy="-30" r="58" fill="#e63946"/><circle cx="40" cy="-50" r="52" fill="#f4a261"/>'
              '<ellipse cx="-10" cy="50" rx="90" ry="40" fill="#ffe066"/><rect x="60" y="0" width="70" height="110" rx="14" fill="#f8f9fa" transform="rotate(20)"/>'
              '<path d="M-200 -20 Q0 -260 200 -20" fill="none" stroke="#8a6234" stroke-width="18"/>')
    return (
        g(160, 110, -5, 1, rep)
        + g(1010, 470, 0, 1, basket)
        + g(1150, 110, 12, 1, tag('5,01%', 220, '#e03131'), 'shs')
        + g(830, 200, -14, 1, pen(300, '#2d3436'), 'shs')
    )


@scene('focus-16-novembro', '#2b4c7e', (90, 90, 820))
def _():
    rep = doc(520, 600, 'BOLETIM FOCUS', '#2b4c7e',
              label_rows([('IPCA 2026', '5,11%'), ('IPCA 2027', '5,00%'), ('Selic 2027', '12,75%'), ('Dólar 2026', 'R$ 5,40')], 46, 140, 428, 52, 20, hl=(1, '#ffe3e3'))
              + '<g transform="translate(30 370)">' + chart_paper(460, 200, (0.2, 0.3, 0.35, 0.5, 0.65, 0.8), '#2b4c7e') + '</g>')
    return (
        g(160, 110, -5, 1, rep)
        + g(1010, 470, 0, 1, coins_stack(6, 58))
        + g(1150, 110, 12, 1, tag('5,00%', 220, '#e03131'), 'shs')
        + g(830, 200, -14, 1, pen(300, '#2d3436'), 'shs')
    )


@scene('fgts-pgfn-empregadores', '#24527a', (200, 100, 800))
def _():
    return (
        g(120, 170, -12, 1, booklet())
        + g(430, 120, 4, 1, folder(500, 360, '#f4a261', ''))
        + g(470, 175, 4, 1, '<text font-size="30" font-weight="900" fill="#fff" letter-spacing="3">FGTS</text>', None)
        + g(520, 200, 4, 1, doc(400, 300, 'ACORDO PGFN', '#24527a', label_rows([('Débito', 'R$ 38.400'), ('Desconto', 'até 65%'), ('Adesão', '15/10 a 29/1')], 46, 140, 308, 46, 18, hl=(1, '#d3f9d8'))))
        + g(1080, 110, 10, 1, calendar_month('OUTUBRO', 4, 31, marks=(15,), w=420, h=470, accent='#24527a', mark_color='#e67e22'))
        + g(1230, 640, 0, 1, stamp('NEGOCIADO', 300, '#2b8a3e', -8), None)
    )


@scene('prova-de-vida-voto', '#1f6f5c', (160, 160, 760))
def _():
    return (
        g(200, 220, -4, 1, urna())
        + g(820, 120, 10, 1, voter_card())
        + g(1120, 190, -8, 1, phone(250, 500, phone_screen('Meu INSS', 'Prova de vida', 'feita pelo voto', '#1f6f5c')))
        + g(720, 640, -6, 0.9, glasses(1))
        + g(1480, 640, 0, 1, plant(160), 'sh')
    )


@scene('quinto-dia-util', '#2c5d8f', (60, 80, 1150))
def _():
    env = ('<rect width="420" height="260" rx="10" fill="#f4efe4"/><path d="M0 10 L210 140 L420 10" fill="none" stroke="#e6dcc6" stroke-width="6"/>'
           + g(60, -60, -6, 1, banknote(), None) + g(90, -30, 4, 1, banknote(330, 160, '#7fb6e0', '#4b86b4'), None))
    return (
        g(120, 120, -6, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(6,), accent='#2c5d8f', mark_color='#e03131'))
        + g(700, 140, 6, 1, payslip([('Salário', 'R$ 3.000,00'), ('INSS', '− R$ 248,60'), ('IRRF', 'R$ 0,00')], header='HOLERITE SETEMBRO', accent='#2c5d8f', w=440, h=420, total=('Líquido', 'R$ 2.751,40')))
        + g(1130, 430, -10, 1, env)
        + g(1250, 120, 0, 1, clock(110, 9, 0, ring='#2c5d8f'))
    )


@scene('saque-aniversario-fgts', '#b5476b', (260, 120, 760))
def _():
    return (
        g(470, 430, 0, 1, cake(200, 1))
        + g(860, 150, 12, 1, phone(250, 500, phone_screen('App FGTS', 'R$ 1.350,00', 'saldo de R$ 4 mil', '#b5476b')))
        + g(170, 170, -10, 1, booklet(240, 330))
        + g(1240, 230, 0, 1, coins_stack(5), 'sh') + g(1360, 400, 0, 1, coin(50), 'shs')
        + g(1180, 560, -14, 1, gift(200, '#ffd166', '#5e60ce'))
    )


@scene('salario-minimo-2027', '#1e5f74', (120, 120, 800))
def _():
    notes = ''.join(g(i * 18, -i * 22, -4 + i * 3, 1, banknote(), 'shs') for i in range(4))
    return (
        g(160, 160, -6, 1, doc(500, 560, 'ORÇAMENTO 2027', '#1e5f74', label_rows([('Salário mínimo', 'R$ 1.741'), ('Hoje', 'R$ 1.621'), ('Aumento', '+ R$ 120')], 46, 150, 408, 54, 20, hl=(0, '#fff3bf')) + '<g transform="translate(30 340)">' + chart_paper(440, 190, bars=((0.55, '#a5d8ff'), (0.7, '#74c0fc'), (0.95, '#1c7ed6'))) + '</g>'))
        + g(780, 380, 0, 1, notes, None)
        + g(1250, 130, 14, 1, calculator(240, 340))
        + g(1380, 640, 0, 1, coins_stack(4), 'sh')
    )


@scene('seguro-desemprego', '#3d5a80', (640, 90, 640))
def _():
    stuff = (g(60, 60, 0, 1, plant(110), None) + g(250, 60, 0, 0.7, cup(90), None)
             + '<g transform="translate(330 150) rotate(12)"><rect width="150" height="120" rx="6" fill="#3d3d3d"/><rect x="12" y="12" width="126" height="96" fill="#9fd3ff"/></g>')
    return (
        g(120, 300, -4, 1, box(460, 340) + stuff)
        + g(680, 110, 5, 1, doc(440, 560, 'SEGURO-DESEMPREGO', '#3d5a80', label_rows([('Parcela mínima', 'R$ 1.621,00'), ('Parcela máxima', 'R$ 2.518,65'), ('Parcelas', '3 a 5')], 46, 150, 348, 54, 19, hl=(1, '#e7f5ff')) + lines(46, 340, 348, 6, seed=21)))
        + g(1170, 150, 12, 1, booklet())
        + g(1210, 560, -10, 1, pen(300, '#3d5a80'), 'shs')
    )


@scene('ir-zero-5-mil', '#2b8a3e', (500, 80, 760))
def _():
    ps = payslip([('Salário bruto', 'R$ 5.000,00'), ('INSS', '− R$ 501,51'), ('IRRF', 'R$ 0,00')], hl=(2, '#d3f9d8'), header='CONTRACHEQUE', accent='#2b8a3e', w=460, h=560, total=('Líquido', 'R$ 4.498,49'))
    return (
        g(620, 100, -4, 1, ps + '<g transform="translate(320 440)">' + stamp('ISENTO', 200, '#2b8a3e', -12) + '</g>')
        + g(170, 220, 8, 1, calculator(260, 360))
        + g(1180, 150, 10, 1, phone(250, 500, phone_screen('Imposto de Renda', 'R$ 0,00', 'até R$ 5 mil', '#2b8a3e')))
        + g(330, 680, -20, 1, pen(320, '#2d3436'), 'shs')
    )


@scene('inss-teto-faixas', '#264653', (650, 180, 820))
def _():
    steps = ''
    for i, (pct, c) in enumerate([('7,5%', '#e9c46a'), ('9%', '#f4a261'), ('12%', '#e76f51'), ('14%', '#d62828')]):
        h = 110 + i * 80
        steps += f'<rect x="{i * 150}" y="{-h}" width="130" height="{h}" rx="12" fill="{c}"/><text x="{i * 150 + 65}" y="{-h + 50}" font-size="34" font-weight="900" text-anchor="middle" fill="#fff">{pct}</text>'
    return (
        g(120, 140, -6, 1, payslip([('Salário', 'R$ 9.000,00'), ('INSS (teto)', '− R$ 988,09'), ('Teto 2026', 'R$ 8.475,55')], hl=(1, '#fff3bf'), header='HOLERITE', accent='#264653', w=440, h=440))
        + g(720, 700, 0, 1, steps)
        + g(1360, 130, 12, 1, calculator(220, 320))
        + g(1350, 560, 0, 1, coins_stack(3, 50), 'sh')
    )


@scene('horas-extras', '#3a3a6e', (90, 100, 820))
def _():
    ponto = doc(400, 560, 'CARTÃO DE PONTO', '#3a3a6e', ''.join(
        f'<text x="46" y="{150 + i * 46}" font-size="18" font-weight="600" fill="#46504c">{d}</text><text x="190" y="{150 + i * 46}" font-size="18" font-weight="700" fill="#46504c">08:00</text><text x="354" y="{150 + i * 46}" font-size="18" font-weight="800" text-anchor="end" fill="{"#e03131" if late else "#46504c"}">{end}</text>'
        for i, (d, end, late) in enumerate([('Seg', '17:00', 0), ('Ter', '19:30', 1), ('Qua', '17:00', 0), ('Qui', '20:00', 1), ('Sex', '17:00', 0), ('Dom', '14:00', 1)])))
    return (
        g(180, 120, -5, 1, ponto)
        + g(830, 400, 8, 1, clock(170, 8, 15, ring='#e63946'))
        + g(1200, 120, 10, 1, notepad_pct('+50%', 'hora extra', '#3a3a6e'))
        + g(1220, 500, -8, 1, notepad_pct('+100%', 'domingo', '#e03131'))
    )


@scene('ferias', '#3fa7c4', (380, 60, 1000))
def _():
    return (
        g(100, 140, -6, 1, towel())
        + g(470, 330, 10, 1, sunglasses())
        + g(860, 470, -18, 1, flipflop('#ff7b54'), 'shs') + g(1010, 450, 12, 1, flipflop('#ff7b54'), 'shs')
        + g(1210, 120, 10, 1, calendar_month('JANEIRO 2027', 5, 31, marks=range(5, 15), w=400, h=460, accent='#1f7a8c', mark_color='#ff7b54'))
        + g(700, 90, -20, 1, sunscreen())
    )


@scene('rescisao-sem-justa-causa', '#6d4c41', (640, 70, 660))
def _():
    stuff = (g(70, 60, 0, 1, plant(110), None) + g(270, 70, 0, 0.7, cup(90), None)
             + '<g transform="translate(330 150) rotate(12)"><rect width="150" height="120" rx="6" fill="#3d3d3d"/><rect x="12" y="12" width="126" height="96" fill="#ffd8a8"/></g>')
    return (
        g(110, 340, -6, 1, box(470, 340) + stuff)
        + g(700, 90, 5, 1, payslip([('Saldo de salário', 'R$ 1.500,00'), ('Aviso prévio', 'R$ 3.600,00'), ('13º proporcional', 'R$ 1.750,00'), ('Férias + 1/3', 'R$ 2.333,33'), ('Multa 40% FGTS', 'R$ 2.880,00')], header='RESCISÃO', accent='#6d4c41', w=460, h=600, total=('Total', 'R$ 12.063,33')))
        + g(1270, 160, 12, 1, booklet())
        + g(1260, 620, 0, 1, coins_stack(4), 'sh')
    )


@scene('decimo-terceiro', '#a61e4d', (180, 80, 820))
def _():
    return (
        g(230, 120, -5, 1, payslip([('13º salário', 'R$ 4.200,00'), ('1ª parcela', '− R$ 2.100,00'), ('INSS', '− R$ 392,60')], header='13º SALÁRIO', accent='#a61e4d', w=440, h=440, total=('2ª parcela', 'R$ 1.707,40')))
        + g(760, 140, 8, 1, calendar_month('DEZEMBRO', 2, 31, marks=(18,), w=440, h=500, accent='#a61e4d', mark_color='#2b8a3e'))
        + g(1300, 200, -10, 1, gift(240))
        + g(140, 690, 0, 1, ornament(60, '#ffd43b'), 'shs') + g(1330, 620, 0, 1, ornament(56, '#2b8a3e'), 'shs') + g(1480, 520, 0, 1, ornament(44), 'shs')
    )


@scene('reajuste-aluguel', '#8f5e3c', (100, 120, 820))
def _():
    return (
        g(160, 130, -4, 1, doc(470, 580, 'CONTRATO DE LOCAÇÃO', '#8f5e3c', label_rows([('Aluguel atual', 'R$ 2.000,00'), ('IGP-M 12 meses', '3,35%'), ('IPCA 12 meses', '4,22%')], 46, 150, 378, 54, 19, hl=(1, '#fff3bf')) + lines(46, 330, 378, 7, seed=31)))
        + g(880, 470, 0, 1.15, house())
        + g(1260, 170, 0, 1, keys(), 'shs')
        + g(760, 140, -12, 1, tag('+3,35%', 230, '#2b8a3e'), 'shs')
    )


@scene('poupanca-cdb', '#355070', (240, 220, 820))
def _():
    return (
        g(420, 460, 0, 1, piggy())
        + g(850, 260, 0, 1, jar(200, 300, 0.45, 'POUP.', '#e9b949'))
        + g(1110, 200, 0, 1, jar(200, 360, 0.75, 'CDB', '#e9b949'))
        + g(1360, 140, 6, 1, notepad_pct('8,3%', 'ao ano', '#355070'))
        + g(180, 120, -10, 1, coins_stack(4), 'sh')
    )


@scene('mei-das', '#c05621', (130, 120, 700))
def _():
    apron = ('<path d="M60 0 H220 V60 Q280 80 280 160 V420 Q280 450 250 450 H30 Q0 450 0 420 V160 Q0 80 60 60Z" fill="#2f4858"/>'
             '<rect x="70" y="200" width="140" height="90" rx="10" fill="#fff" opacity=".2"/><text x="140" y="256" font-size="40" font-weight="900" text-anchor="middle" fill="#fff">MEI</text>')
    return (
        g(160, 150, -6, 1, boleto(520, 230, 'DAS MEI', '#c05621', 'R$ 81,05'))
        + g(240, 440, 4, 1, doc(440, 300, 'CNPJ', '#2f4858', label_rows([('Faturamento', 'até R$ 81 mil'), ('Vencimento', 'dia 20')], 46, 140, 348, 50, 19)))
        + g(820, 120, 8, 1, apron)
        + g(1150, 260, -8, 0.85, terminal('PAGO'))
        + g(1450, 680, 0, 1, coins_stack(3), 'sh')
    )


@scene('inss-autonomo-planos', '#2a6f97', (240, 170, 900))
def _():
    return (
        g(300, 300, 0, 1, jar(220, 400, 0.9, '20%'))
        + g(620, 380, 0, 1, jar(220, 320, 0.55, '11%'))
        + g(940, 450, 0, 1, jar(220, 250, 0.3, '5%'))
        + g(1240, 140, 10, 1, doc(300, 420, 'GPS / DAS', '#2a6f97', lines(40, 130, 220, 8, seed=41)))
        + g(80, 150, -8, 1, booklet(220, 320, '#33658a', 'AUTÔNOMO', ''))
    )


@scene('sac-price', '#4a5759', (130, 120, 860))
def _():
    sac = chart_paper(420, 300, bars=[(0.95 - i * 0.1, '#e76f51') for i in range(7)], title='SAC')
    price = chart_paper(420, 300, bars=[(0.62, '#2a9d8f') for _ in range(7)], title='PRICE')
    return (
        g(150, 140, -6, 1, sac)
        + g(610, 200, 5, 1, price)
        + g(1250, 380, 0, 1.05, house(1, '#e9edc9', '#bc6c25'))
        + g(470, 640, 0, 1, keys(), 'shs')
        + g(1100, 640, 0, 1, '<rect width="1" height="1"/>', None)
        + g(760, 590, -10, 1, doc(380, 240, 'FINANCIAMENTO', '#4a5759', label_rows([('Valor', 'R$ 200 mil'), ('Prazo', '30 anos')], 46, 140, 288, 46, 18)))
    )


@scene('selic-cai', '#0b525b', (380, 200, 760))
def _():
    return (
        g(640, 440, 0, 0.85, gauge(230, 0.62, '13,75%'))
        + g(90, 90, -8, 0.9, chart_paper(420, 300, (0.95, 0.9, 0.82, 0.7, 0.55), '#2b8a3e', 'SELIC'))
        + g(1000, 120, 10, 1, phone(250, 500, phone_screen('Investimentos', '13,75%', 'Selic ao ano', '#0b525b', False)))
        + g(1330, 380, 0, 1, coins_stack(5), 'sh')
        + g(1290, 650, -12, 1, card(320, 200, '#495057', '#212529', 'CRÉDITO'))
    )


@scene('salario-minimo-1621', '#3c6e47', (680, 90, 640))
def _():
    wallet = ('<rect width="460" height="300" rx="26" fill="#6b4226"/><rect x="0" y="0" width="460" height="120" rx="26" fill="#7c4f2e"/>'
              '<rect x="360" y="40" width="80" height="56" rx="14" fill="#5a361e"/><circle cx="400" cy="68" r="10" fill="#c9a227"/>')
    notes = ''.join(g(40 + i * 30, -60 - i * 10, -6 + i * 4, 1, banknote(300, 150), None) for i in range(3))
    return (
        g(160, 330, -6, 1, notes + wallet)
        + g(720, 110, 5, 1, payslip([('Salário mínimo', 'R$ 1.621,00'), ('Era (2025)', 'R$ 1.518,00'), ('Reajuste', '+ 6,8%')], hl=(0, '#fff3bf'), header='2026', accent='#3c6e47', w=420, h=430))
        + g(1240, 170, 12, 1, calculator(240, 340))
        + g(1180, 650, 0, 1, coins_stack(4), 'sh') + g(1330, 690, 0, 1, coin(48), 'shs')
    )


@scene('abono-pis', '#1864ab', (100, 100, 820))
def _():
    pis = ('<rect width="360" height="226" rx="16" fill="#f1f3f5"/><rect width="360" height="64" rx="16" fill="#1864ab"/><rect y="48" width="360" height="16" fill="#1864ab"/>'
           '<text x="24" y="42" font-size="22" font-weight="900" fill="#fff" letter-spacing="2">PIS / PASEP</text>'
           + lines(24, 96, 300, 3, gap=30, h=11, color='#ced4da', seed=51)
           + '<text x="24" y="206" font-size="20" fill="#495057" font-family="DejaVu Sans Mono,monospace">123.45678.90-1</text>')
    return (
        g(150, 160, -8, 1, booklet())
        + g(470, 230, 6, 1, pis)
        + g(940, 110, 8, 1, calendar_month('DEZEMBRO', 2, 31, marks=(30,), w=440, h=500, accent='#1864ab', mark_color='#e67e22'))
        + g(1430, 520, 0, 1, coins_stack(5), 'sh')
        + g(470, 560, -4, 1, phone(250, 500, phone_screen('Abono salarial', 'R$ 1.621,00', 'valor máximo', '#1864ab')), 'sh')
    )


@scene('afastamento-medida-protetiva', '#6b3f7a', (560, 90, 700))
def _():
    medida = sheet(430, 560, 'MEDIDA PROTETIVA', '#6b3f7a', seed=62, extra='<g transform="translate(215 470)">' + stamp('6 MESES', 240, '#c0392b', -8) + '</g>')
    quem_paga = payslip([('Primeiros 15 dias', 'Empregador'), ('Dias seguintes', 'INSS'), ('Duração máxima', '6 meses')], hl=(2, '#f3e5f5'), header='QUEM PAGA', accent='#6b3f7a', w=450, h=340)
    return (
        g(110, 150, -6, 1, medida)
        + g(640, 120, 4, 1, quem_paga)
        + g(1230, 110, 9, 1, phone(250, 500, phone_screen('Afastamento', '6 meses', 'salário pago', '#6b3f7a')))
        + g(1330, 690, 0, 1, coins_stack(4), 'sh')
        + g(760, 640, -14, 1, pen(330, '#2d3436'))
    )


@scene('ipca-setembro', '#5f7a2e', (110, 90, 700))
def _():
    rep = doc(520, 600, 'IPCA SETEMBRO 2026', '#5f7a2e',
              label_rows([('No mês', '0,82%'), ('Agosto', '-0,32%'), ('No ano', '3,95%'), ('12 meses', '4,58%')], 46, 140, 428, 52, 20, hl=(3, '#fff3bf'))
              + '<g transform="translate(30 370)">' + chart_paper(460, 200, (0.15, 0.1, 0.3, 0.2, 0.45, 0.8), '#e03131') + '</g>')
    return (
        g(160, 110, -5, 1, rep)
        + g(900, 150, 10, 1, tag('+7,98%', 240, '#e8590c'), 'shs')
        + g(1000, 330, -6, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">2.091,60</text>')
        + g(780, 560, 4, 1, coins_stack(3), 'sh')
    )


@scene('pix-conta-salario', '#9c3d54', (90, 110, 540))
def _():
    conta = payslip([('Conta-salário', 'Pix Automático'), ('Início', '1º/7/2027'), ('Envio avulso', 'segue restrito')], hl=(1, '#ffe3ea'), header='CONTA-SALÁRIO', accent='#9c3d54', w=460, h=360)
    return (
        g(120, 130, -5, 1, conta)
        + g(700, 90, 6, 1, calendar_month('JULHO 2027', 4, 31, marks=(1,), w=460, h=500, accent='#9c3d54', mark_color='#e67e22'))
        + g(1260, 130, 8, 1, phone(250, 500, phone_screen('Pix Automático', '1º/7/2027', 'conta-salário', '#9c3d54')))
        + g(250, 600, 3, 1, coins_stack(4), 'sh')
    )


def fuel_pump():
    return ('<rect width="230" height="400" rx="22" fill="#e8e3d8"/><rect x="0" y="360" width="230" height="40" rx="12" fill="#5b5f66"/>'
            '<rect x="28" y="34" width="174" height="96" rx="12" fill="#2b2f36"/>'
            '<rect x="40" y="46" width="150" height="72" rx="8" fill="#c8d6c0"/>'
            '<circle cx="115" cy="82" r="22" fill="#2d3a2a" opacity=".85"/><path d="M115 64 C103 82 100 88 100 94 A15 15 0 0 0 130 94 C130 88 127 82 115 64 Z" fill="#c8d6c0"/>'
            '<rect x="28" y="160" width="174" height="26" rx="8" fill="#d9643a"/><rect x="28" y="206" width="174" height="26" rx="8" fill="#cfc8b8"/>'
            '<path d="M230 90 H280 Q310 90 310 124 V250 Q310 268 292 268" stroke="#2b2f36" stroke-width="14" fill="none" stroke-linecap="round"/>'
            '<rect x="278" y="262" width="46" height="28" rx="8" fill="#2b2f36" transform="rotate(-20 290 270)"/>')


def jerrycan():
    return ('<rect width="260" height="300" rx="26" fill="#d9483b"/><rect x="18" y="18" width="224" height="264" rx="16" fill="none" stroke="#a8322a" stroke-width="5"/>'
            '<rect x="30" y="-26" width="130" height="50" rx="14" fill="#a8322a"/><circle cx="215" cy="14" r="26" fill="#2b2f36"/><circle cx="215" cy="14" r="14" fill="#d9483b"/>'
            '<path d="M130 100 C100 150 90 168 90 188 A40 40 0 0 0 170 188 C170 168 160 150 130 100 Z" fill="#fff" opacity=".92"/>')


@scene('gasolina-tributos-zerados', '#8a3b12', (100, 110, 700))
def _():
    rows = label_rows([('PIS/Pasep e Cofins', 'R$ 0,79'), ('Cide-Combustíveis', 'R$ 0,10'), ('Zerados por litro', 'R$ 0,89')], 46, 170, 408, 64, 21, hl=(2, '#ffe3a3'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'TRIBUTOS DA GASOLINA', '#8a3b12', rows + '<g transform="translate(30 400)">' + chart_paper(440, 150, bars=((0.9, '#e8a87c'), (0.55, '#d9643a'), (0.12, '#8a3b12'))) + '</g>'))
        + g(760, 150, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('R$ 0,26', 250, '#2a7f62'))
        + g(1130, 400, -6, 1, jerrycan())
        + g(1480, 640, 0, 1, coins_stack(4), 'sh')
    )


@scene('pacote-mei', '#c98a1b', (100, 110, 820))
def _():
    rows = label_rows([('Dívidas perdoadas', 'R$ 12,6 bi'), ('Desenrola 3.0', 'desc. 90%'), ('Pix MEI', 'até R$ 5.000'), ('Teto em 2027', 'R$ 110 mil')], 46, 170, 408, 64, 21, hl=(3, '#ffe3a3'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'PACOTE PARA MEI', '#7a4e0b', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#e8c07a'), (0.75, '#d9a441'), (1.0, '#7a4e0b'))) + '</g>'))
        + g(760, 150, 5, 1, banknote(420, 210, '#5fb37a', '#3c8f5a', 'R$ 5.000'))
        + g(1170, 120, 8, 1, tag('R$ 110 mil', 270, '#2a7f62'))
        + g(1130, 400, -6, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">9.166,67</text>')
        + g(1480, 640, 0, 1, coins_stack(4), 'sh')
    )


@scene('pe-de-meia', '#4b4fa3', (80, 100, 860))
def _():
    rows = label_rows([('7ª parcela', 'R$ 200'), ('Pagamento', '19 a 26/10'), ('Frequência', 'mín. 80%'), ('Parcelas no ano', '9')], 46, 170, 408, 64, 21, hl=(0, '#dfe3ff'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PÉ-DE-MEIA', '#4b4fa3', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.45, '#aeb4ee'), (0.7, '#7b82d6'), (1.0, '#4b4fa3'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(19, 20, 21, 22, 23, 26), w=460, h=500, accent='#4b4fa3', mark_color='#e8590c'))
        + g(1260, 110, 8, 1, phone(250, 500, phone_screen('Pé-de-Meia', 'R$ 200,00', '7ª parcela', '#4b4fa3')))
        + g(1030, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('dinheiro-esquecido', '#1f7a6d', (80, 100, 740))
def _():
    rows = label_rows([('Total a receber', 'R$ 5,79 bi'), ('Pessoas', '23,94 mi'), ('Empresas', '2,36 mi'), ('Valores até R$ 10', '69,4%')], 46, 170, 408, 64, 21, hl=(0, '#d8f3ec'))
    lens = '<rect x="-200" y="-200" width="400" height="400" fill="#fff"/><text y="22" font-size="44" font-weight="900" text-anchor="middle" fill="#1f7a6d">R$ 5,79 bi</text>'
    return (
        g(110, 120, -4, 1, doc(500, 580, 'VALORES A RECEBER', '#1f7a6d', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.45, '#9fd9cc'), (0.7, '#4fb3a0'), (1.0, '#1f7a6d'))) + '</g>'))
        + g(1010, 190, -8, 1, magnifier(150, lens))
        + g(1260, 380, 8, 1, phone(250, 500, phone_screen('Valores a Receber', 'R$ 5,79 bi', 'agosto de 2026', '#1f7a6d')))
        + g(720, 640, 3, 1, coins_stack(4), 'sh')
    )


@scene('escala-6x1', '#1f6f78', (80, 100, 860))
def _():
    rows = label_rows([('Senado', '75 a 1'), ('Jornada', '44h para 40h'), ('Descanso', '2 dias por semana'), ('Transição', '14 meses')], 46, 170, 408, 64, 21, hl=(0, '#d4eef0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'FIM DA ESCALA 6x1', '#1f6f78', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#7bbfc6'), (0.95, '#4d9ea8'), (0.9, '#1f6f78'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(14, 20), w=460, h=500, accent='#1f6f78', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, clock(120, 10, 0))
        + g(1210, 560, -4, 1, tag('5x2', 240, '#e8590c'))
    )


@scene('simples-2027-prazo', '#8a5a14', (80, 100, 860))
def _():
    rows = label_rows([('Opção Simples 2027', 'até 15/10'), ('IBS e CBS regular', 'até 30/10'), ('Limite de receita', 'R$ 4,8 mi/ano'), ('Efeitos', 'a partir de 1/1/2027')], 46, 170, 408, 64, 21, hl=(0, '#fdebc8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'SIMPLES NACIONAL 2027', '#8a5a14', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#e6c07a'), (0.75, '#c89236'), (1.0, '#8a5a14'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(15, 30), w=460, h=500, accent='#8a5a14', mark_color='#d9480f'))
        + g(1330, 250, 6, 1, clock(120, 10, 0))
        + g(1210, 560, -4, 1, tag('30/10', 240, '#d9480f'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('fgts-antecipacao-3-parcelas', '#3b5b92', (80, 100, 860))
def _():
    rows = label_rows([('Até 31/10', '5 parcelas'), ('Teto até 31/10', 'R$ 2.500'), ('Desde 1º/11', '3 parcelas'), ('Teto desde 1º/11', 'R$ 1.500')], 46, 170, 408, 64, 21, hl=(2, '#dbe6fb'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ANTECIPAÇÃO FGTS', '#3b5b92', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#9db6e3'), (0.6, '#3b5b92'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(1,), w=460, h=500, accent='#3b5b92', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, phone(250, 500, phone_screen('App FGTS', 'R$ 1.500', 'teto em 3 parcelas', '#3b5b92')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('abono-lote-complementar', '#2e7d4f', (80, 100, 860))
def _():
    rows = label_rows([('Trabalhadores', '1.030.899'), ('Valor total', 'R$ 804,2 mi'), ('Cada abono', 'R$ 136 a R$ 1.621'), ('Saque até', '30/12')], 46, 170, 408, 64, 20, hl=(0, '#d6f0de'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ABONO SALARIAL', '#2e7d4f', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.55, '#9fd3b0'), (0.8, '#5fae7b'), (1.0, '#2e7d4f'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(30,), w=460, h=500, accent='#2e7d4f', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, phone(250, 500, phone_screen('Abono Salarial', 'R$ 1.621', 'valor máximo', '#2e7d4f')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('bolsa-outubro-antecipado', '#71519a', (650, 310, 650))
def _():
    rows = label_rows([('NIS final 1', '19/10'), ('NIS final 2', '20/10'), ('NIS 3 a 9 e 0', '21/10'), ('Calendário', 'antecipado')], 46, 170, 408, 64, 21, hl=(2, '#ece3fa'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'BOLSA FAMÍLIA', '#71519a', rows))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(21,), w=460, h=500, accent='#71519a', mark_color='#e8590c'))
        + g(1280, 220, 7, 1, phone(250, 500, phone_screen('Pagamento', '21/10', 'calendário unificado', '#71519a')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('ir-restituicoes-2026', '#285c78', (1160, 160, 420))
def _():
    rows = label_rows([('Total devolvido', 'R$ 41 bi+'), ('Contribuintes', '25,9 milhões'), ('Balanço', '20/10/2026'), ('Consulta', 'canal oficial')], 46, 170, 408, 64, 21, hl=(0, '#d9edf7'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'RESTITUIÇÃO IR 2026', '#285c78', rows))
        + g(720, 150, 5, 1, doc(420, 470, 'MEU IMPOSTO DE RENDA', '#285c78', label_rows([('1', 'Consultar'), ('2', 'Conferir situação'), ('3', 'Ver pendências')], 35, 160, 350, 70, 21)))
        + g(1260, 220, 7, 1, phone(250, 500, phone_screen('Restituição IR', 'CONSULTAR', 'situação individual', '#285c78')))
        + g(950, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('escala-promulgada-2026', '#286a56', (650, 310, 650))
def _():
    rows = label_rows([('Emenda', '141/2026'), ('Primeira etapa', '42 horas'), ('Limite final', '40 horas'), ('Salário', 'sem redução')], 46, 170, 408, 64, 21, hl=(1, '#d8f0e5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'JORNADA DE TRABALHO', '#286a56', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), w=460, h=500, accent='#286a56', mark_color='#e8590c'))
        + g(1320, 210, 6, 1, clock(110, 10, 0))
        + g(1190, 560, -4, 1, tag('2 FOLGAS', 300, '#e8590c'))
    )


@scene('garantia-safra-bahia-2026', '#946025', (650, 310, 650))
def _():
    rows = label_rows([('Inscrição', '21/10'), ('Boleto', '30/11'), ('Benefício previsto', 'R$ 1.200'), ('Safra Verão', '2026/2027')], 46, 170, 408, 64, 21, hl=(0, '#f8e5c9'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GARANTIA-SAFRA BAHIA', '#946025', rows))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(21,), w=460, h=500, accent='#946025', mark_color='#d9480f'))
        + g(1240, 290, 7, 1, doc(270, 370, 'BOLETO', '#946025', '<text x="135" y="215" text-anchor="middle" font-size="42" font-weight="800" fill="#946025">30/11</text>'))
        + g(1030, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('segundo-turno-multa-justificativa', '#a8432f', (690, 200, 860))
def _():
    return (
        g(110, 80, -6, 1, voter_card())
        + g(90, 360, 3, 1, urna())
        + g(730, 110, 4, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(25,), w=440, h=500, accent='#a8432f', mark_color='#1d3557'))
        + g(1250, 80, 7, 1, phone(250, 500, phone_screen('e-Título', 'Justificar', 'ausência', '#a8432f')))
        + g(1150, 680, -3, 1, tag('R$ 3,51', 320, '#1d3557'))
    )


@scene('desenrola-3-edital', '#b5493a', (80, 100, 860))
def _():
    rows = label_rows([('Dívida até', 'R$ 10.000'), ('Atraso', '720 a 1.645 dias'), ('Desconto mínimo', '90%'), ('Oferta inicial', 'até R$ 90 bi')], 46, 170, 408, 64, 21, hl=(2, '#fbe3dd'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'DESENROLA 3.0', '#b5493a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#e8a99d'), (0.4, '#cf6b59'), (0.1, '#b5493a'))) + '</g>'))
        + g(700, 110, 5, 1, card(380, 240, '#2d3436', '#4a5459', 'CARTÃO EM ATRASO'))
        + g(760, 430, -4, 1, tag('90%', 260, '#2a7f62'))
        + g(1250, 150, 8, 1, boleto(300, 150, 'DÍVIDA', '#b5493a', 'R$ 10.000'))
        + g(1250, 520, -5, 1, tag('R$ 1.000', 300, '#e8590c'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('arrecadacao-setembro-2026', '#6a5c1f', (90, 100, 860))
def _():
    rep = doc(500, 660, 'ARRECADAÇÃO SET/2026', '#6a5c1f',
              label_rows([('Total no mês', 'R$ 239,4 bi'), ('Alta real', '5,62%'), ('Previdência', 'R$ 64,6 bi'), ('No ano', 'R$ 2,35 tri')], 46, 150, 408, 54, 20, hl=(0, '#fff3bf'))
              + '<g transform="translate(30 350)">' + chart_paper(440, 270, (), '#6a5c1f', bars=[(0.35, '#c9b458'), (0.5, '#c9b458'), (0.62, '#c9b458'), (0.9, '#6a5c1f')]) + '</g>')
    return (
        g(110, 90, -4, 1, rep)
        + g(720, 130, 7, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">239,4</text>')
        + g(1080, 120, -6, 1, tag('+6,97%', 260, '#2b8a3e'), 'shs')
        + g(1150, 360, 5, 1, tag('+5,62%', 260, '#e8590c'), 'shs')
        + g(780, 640, 0, 1, coins_stack(4), 'sh')
    )


def botijao():
    return ('<rect x="30" y="-40" width="140" height="40" rx="12" fill="#3b4a52"/><rect x="60" y="-70" width="80" height="34" rx="10" fill="#566872"/>'
            '<path d="M0 60 Q0 0 100 0 Q200 0 200 60 V330 Q200 380 100 380 Q0 380 0 330 Z" fill="#e8b02e"/>'
            '<rect x="0" y="150" width="200" height="110" fill="#fff" opacity=".92"/>'
            '<text x="100" y="212" font-size="34" font-weight="900" text-anchor="middle" fill="#2d6a4f">13 kg</text>'
            '<text x="100" y="244" font-size="18" font-weight="700" text-anchor="middle" fill="#6b7570">GÁS DE COZINHA</text>')


@scene('gas-do-povo-dia-10', '#5f7f2a', (80, 100, 860))
def _():
    rows = label_rows([('Recarga liberada', 'todo dia 10'), ('Próxima', '10/11'), ('Renda por pessoa', 'até R$ 810,50'), ('Botijão médio ANP', 'R$ 114,88')], 46, 170, 408, 64, 21, hl=(1, '#e6f0d3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GÁS DO POVO', '#5f7f2a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#b9d08a'), (0.75, '#8fb04c'), (1.0, '#5f7f2a'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(10,), w=460, h=500, accent='#5f7f2a', mark_color='#e8590c'))
        + g(1280, 330, 6, 1, botijao())
        + g(1300, 90, -4, 1, tag('R$ 114,88', 290, '#e8590c'))
        + g(1060, 730, 3, 1, coins_stack(3), 'sh')
    )


@scene('ipca15-outubro-2026', '#7a2e3b', (80, 100, 860))
def _():
    rep = doc(500, 660, 'IPCA-15 OUTUBRO 2026', '#7a2e3b',
              label_rows([('No mês', '0,32%'), ('Setembro', '0,70%'), ('12 meses', '4,62%'), ('Alimentos', '0,88%')], 46, 150, 408, 54, 20, hl=(2, '#fff3bf'))
              + '<g transform="translate(30 350)">' + chart_paper(440, 270, (0.8, 0.35, 0.2, 0.45), '#7a2e3b') + '</g>')
    return (
        g(110, 90, -4, 1, rep)
        + g(720, 130, 7, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">4,62</text>')
        + g(1020, 120, -6, 1, tag('Tomate +24,54%', 420, '#e03131'), 'shs')
        + g(1150, 360, 5, 1, tag('Luz -0,89%', 290, '#2b8a3e'), 'shs')
        + g(780, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('decimo-terceiro-2026-datas', '#1f7a8c', (640, 80, 940))
def _():
    rows = label_rows([('Salário', 'R$ 4.200'), ('1ª parcela', 'R$ 2.100'), ('2ª parcela', 'R$ 1.707,40'), ('Prazo final 2ª', '18/12')], 46, 170, 408, 64, 21, hl=(1, '#d6eef2'))
    return (
        g(90, 110, -4, 1, doc(500, 580, '13º SALÁRIO 2026', '#1f7a8c', rows))
        + g(670, 120, 3, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(30,), w=420, h=460, accent='#1f7a8c', mark_color='#e8590c'))
        + g(1120, 140, -3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), w=420, h=460, accent='#1f7a8c', mark_color='#e8590c'))
        + g(700, 650, -4, 1, tag('até 30/11', 270, '#e8590c'), 'shs')
        + g(1000, 660, 4, 1, tag('até 18/12', 270, '#1d3557'), 'shs')
        + g(1380, 680, 3, 1, coins_stack(3), 'sh')
    )


@scene('restituicao-lote-residual-ir', '#5d4a9c', (80, 90, 900))
def _():
    rows = label_rows([('Contribuintes', '184.442'), ('Total', 'R$ 531,6 mi'), ('Crédito em', '30/10'), ('Prioritários', 'R$ 293,4 mi')], 46, 170, 408, 64, 21, hl=(2, '#e6e0f7'))
    return (
        g(90, 100, -4, 1, doc(500, 580, 'LOTE RESIDUAL IR', '#5d4a9c', rows))
        + g(680, 120, 3, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(30,), w=420, h=460, accent='#5d4a9c', mark_color='#e8590c'))
        + g(1160, 120, 4, 1, phone(250, 500, phone_screen('Restituição IR', 'R$ 531,6 mi', 'lote residual', '#5d4a9c')))
        + g(720, 650, -4, 1, tag('30/10', 230, '#e8590c'), 'shs')
        + g(1020, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('dolar-abaixo-de-5', '#b3541e', (80, 100, 860))
def _():
    rows = label_rows([('Fechamento', 'R$ 4,993'), ('No dia', '-0,92%'), ('Na semana', '-1,58%'), ('Brent', 'US$ 116,72')], 46, 170, 408, 64, 21, hl=(0, '#fbe3d2'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'DÓLAR 23/10/2026', '#b3541e', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#e8b793'), (0.8, '#d27f4b'), (0.62, '#b3541e'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#5fb37a', '#3c8f5a', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">4,993</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Dólar comercial', 'R$ 4,993', 'fechamento de 23/10', '#b3541e')))
        + g(1060, 640, -4, 1, tag('-1,58%', 280, '#2b8a3e'), 'shs')
    )


@scene('aposentadoria-agentes-saude-ec140', '#2f5d8a', (80, 100, 860))
def _():
    rows = label_rows([('Mulher, idade mínima', '57 anos'), ('Homem, idade mínima', '60 anos'), ('Contribuição e atividade', '25 anos'), ('Regra geral INSS', '62 e 65')], 46, 170, 408, 64, 21, hl=(0, '#dce8f5'))
    return (
        g(100, 110, -4, 1, doc(500, 580, 'EMENDA 140/2026', '#2f5d8a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#9db9d6'), (0.8, '#5f8bb8'), (0.62, '#2f5d8a'))) + '</g>'))
        + g(700, 110, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(16,), w=420, h=460, accent='#2f5d8a', mark_color='#e8590c'))
        + g(1180, 120, 4, 1, phone(250, 500, phone_screen('Aposentadoria', '57 / 60 anos', 'agentes de saúde', '#2f5d8a')))
        + g(720, 650, -4, 1, tag('57 e 60 anos', 330, '#e8590c'), 'shs')
        + g(1100, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('gasolina-anp-primeira-semana', '#4a5568', (100, 110, 700))
def _():
    rows = label_rows([('4 a 10/10', 'R$ 6,54'), ('11 a 17/10', 'R$ 6,53'), ('Queda na bomba', 'R$ 0,01')], 46, 170, 408, 64, 21, hl=(2, '#ffe3a3'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'GASOLINA NA ANP', '#4a5568', rows + '<g transform="translate(30 400)">' + chart_paper(440, 150, bars=((0.95, '#9aa8bd'), (0.94, '#d9643a'), (0.3, '#4a5568'))) + '</g>'))
        + g(760, 150, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('R$ 6,53', 250, '#2a7f62'))
        + g(1130, 400, -6, 1, jerrycan())
        + g(1480, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('bc-ofertas-credito-2027', '#a23b72', (80, 100, 860))
def _():
    rows = label_rows([('Ofertas ativas', 'a partir de 31/03/2027'), ('Painel de Dívidas', 'a partir de 01/07/2027'), ('Oferta via Pix', 'a partir de 01/07/2027'), ('Intervalo mínimo', '24 horas')], 46, 170, 408, 64, 18, hl=(3, '#f6dcea'))
    return (
        g(100, 110, -4, 1, doc(500, 580, 'BC: CRÉDITO 2027', '#a23b72', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#e3b2cb'), (0.8, '#c9729f'), (0.62, '#a23b72'))) + '</g>'))
        + g(700, 110, 5, 1, phone(250, 500, phone_screen('Oferta de crédito', '24 horas', 'antes da 1ª oferta', '#a23b72')))
        + g(1050, 150, -5, 1, card(340, 214, '#ff7a45', '#e8590c', 'CARTÃO'))
        + g(1030, 480, 6, 1, tag('31/03/2027', 300, '#e8590c'), 'shs')
        + g(1120, 700, -3, 1, tag('01/07/2027', 300, '#1d3557'), 'shs')
        + g(760, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('inss-outubro-inicio-2026', '#345e89', (650, 310, 650))
def _():
    rows = label_rows([('Até 1 salário mínimo', 'desde 26/10'), ('Acima do mínimo', 'desde 03/11'), ('Última data', '09/11'), ('Consulta', 'Meu INSS')], 46, 170, 408, 64, 21, hl=(0, '#dce9fa'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'INSS: FOLHA DE OUTUBRO', '#345e89', rows))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(26,), w=460, h=500, accent='#345e89', mark_color='#e8590c'))
        + g(1270, 220, 7, 1, phone(250, 500, phone_screen('Meu INSS', 'EXTRATO', 'consultar pagamento', '#345e89')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('prospera-mei-sancao-2026', '#79528c', (80, 230, 700))
def _():
    rows = label_rows([('2026: teto mantido', 'R$ 81 mil'), ('2027: novo limite', 'R$ 110 mil'), ('2028: próxima etapa', 'R$ 140 mil'), ('Pix MEI', 'aguardar edital')], 46, 170, 408, 64, 21, hl=(0, '#eee1f4'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PROSPERA MEI', '#79528c', rows))
        + g(720, 150, 5, 1, doc(420, 470, 'SANÇÃO INFORMADA', '#79528c', label_rows([('Data', '21/10/2026'), ('Mudanças', 'em etapas'), ('Exercício atual', '2026')], 35, 160, 350, 70, 21)))
        + g(1260, 220, 7, 1, phone(250, 500, phone_screen('Pix MEI', 'EDITAL', 'acompanhar regras', '#79528c')))
        + g(950, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('copom-4-novembro-2026', '#8a5a14', (80, 100, 860))
def _():
    rows = label_rows([('Reunião', '3 e 4/11'), ('Decisão', '4/11, 18h30'), ('Selic hoje', '13,75%'), ('Focus fim de 2026', '13,25%')], 46, 170, 408, 64, 21, hl=(1, '#f6e7c8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'COPOM: SELIC', '#8a5a14', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(3, 4), w=460, h=500, accent='#8a5a14', mark_color='#c0392b'))
        + g(1340, 360, 0, 1, gauge(140, 0.62, '13,75%'))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('pis-pasep-cotas-lote-26-outubro', '#1d7a72', (80, 100, 860))
def _():
    rows = label_rows([('Pediu até 30/09', 'crédito em 26/10'), ('Pedir até 31/10', 'crédito em 25/11'), ('Pedir até 30/11', 'crédito em 28/12'), ('Valor médio', 'R$ 2,8 a 2,9 mil')], 46, 170, 408, 64, 18, hl=(0, '#d6efec'))
    return (
        g(100, 110, -4, 1, doc(500, 580, 'PIS/PASEP: COTAS', '#1d7a72', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#a9d9d4'), (0.7, '#5cb3aa'), (0.45, '#1d7a72'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(26,), w=460, h=500, accent='#1d7a72', mark_color='#e8590c'))
        + g(1270, 220, 7, 1, phone(250, 500, phone_screen('Ressarcimento', '26/10', 'crédito na Caixa', '#1d7a72')))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


def bus(w=560, h=260, body='#f2b632'):
    out = f'<rect width="{w}" height="{h - 40}" rx="30" fill="{body}"/>'
    out += f'<rect y="{h - 120}" width="{w}" height="26" fill="#e3a21a"/>'
    for i in range(4):
        out += f'<rect x="{30 + i * 90}" y="30" width="74" height="70" rx="10" fill="#cfe9f7"/>'
    out += f'<rect x="{w - 110}" y="30" width="80" height="110" rx="10" fill="#bcdcec"/>'
    out += '<rect x="30" y="120" width="190" height="34" rx="8" fill="#fff"/><text x="125" y="146" font-size="24" font-weight="900" text-anchor="middle" fill="#2c7a4b" letter-spacing="1">R$ 0,00</text>'
    for cx in (110, w - 130):
        out += f'<circle cx="{cx}" cy="{h - 40}" r="38" fill="#1b1d21"/><circle cx="{cx}" cy="{h - 40}" r="16" fill="#9aa19d"/>'
    return out


@scene('tarifa-zero-pec-18-2026', '#3d6b35', (80, 100, 860))
def _():
    rows = label_rows([('Quando', 'sáb, dom e feriados'), ('Custo previsto', 'R$ 12 bi'), ('Fonte', '26,8% das emendas'), ('Início, se aprovada', '2027')], 46, 170, 408, 64, 19, hl=(1, '#dcebd8'))
    return (
        g(100, 110, -4, 1, doc(500, 580, 'PEC 18/26: TARIFA ZERO', '#3d6b35', rows))
        + g(690, 130, 3, 1, bus())
        + g(1290, 230, 7, 1, phone(250, 500, phone_screen('Ônibus urbano', 'R$ 0,00', 'sáb, dom e feriados', '#3d6b35')))
        + g(760, 520, -3, 1, tag('R$ 12 bi', 230, '#e8590c'))
        + g(1000, 760, 3, 1, coins_stack(3), 'sh')
    )


@scene('dolar-bolsa-26-outubro-2026', '#2e3d49', (80, 100, 860))
def _():
    rows = label_rows([('Dólar', 'R$ 5,403'), ('Alta no dia', '+8,21%'), ('Ibovespa', '176.608 pts'), ('Queda no dia', '-13,88%')], 46, 170, 408, 64, 21, hl=(0, '#f1d9d4'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MERCADO 26/10/2026', '#a8321f', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#e8b2a8'), (0.8, '#d27f6f'), (0.45, '#a8321f'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#5fb37a', '#3c8f5a', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,403</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Dólar comercial', 'R$ 5,403', 'fechamento de 26/10', '#a8321f')))
        + g(1060, 640, -4, 1, tag('-13,88%', 300, '#e03131'), 'shs')
    )


@scene('imposto-seletivo-diesel-27-outubro-2026', '#7a2e3b', (80, 100, 860))
def _():
    rows = label_rows([('Imposto Seletivo', 'desde 2027'), ('MP das alíquotas', 'esta semana'), ('Diesel por litro', 'R$ 2,12'), ('Subvenção', '1 mês')], 46, 170, 408, 64, 21, hl=(2, '#f3d9dc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'IMPOSTO SELETIVO', '#7a2e3b', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#e3b3ba'), (0.7, '#c2707c'), (0.4, '#7a2e3b'))) + '</g>'))
        + g(720, 140, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('R$ 2,12', 250, '#2a7f62'))
        + g(1150, 400, -6, 1, jerrycan())
        + g(1480, 660, 0, 1, coins_stack(3), 'sh')
    )


@scene('tesouro-recompra-27-outubro-2026', '#2b5f8f', (50, 100, 740))
def _():
    rows = label_rows([('Recompra em 26/10', 'R$ 14,8 bi'), ('Títulos NTN-B', '4 vencimentos'), ('Leilão de LFT', 'cancelado'), ('Selic', '13,75%')], 46, 170, 408, 64, 21, hl=(0, '#d6e6f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'TESOURO NACIONAL', '#2b5f8f', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#a9c8e6'), (0.8, '#6c9ccc'), (1.0, '#2b5f8f'))) + '</g>'))
        + g(1000, 150, 5, 1, stamp('LEILÃO CANCELADO', 440, '#d63031', -4))
        + g(760, 330, -4, 1, boleto(520, 230, 'TESOURO SELIC', '#2b5f8f', 'R$ 10.000,00'))
        + g(1290, 150, 7, 1, phone(250, 500, phone_screen('Tesouro Direto', '13,75%', 'Selic ao ano', '#2b5f8f')))
        + g(1060, 660, 3, 1, coins_stack(3), 'sh')
    )


@scene('bolsa-familia-novembro-dezembro-2026', '#a8552e', (50, 100, 740))
def _():
    rows = label_rows([('NIS final 1', '16/11'), ('NIS final 2', '17/11'), ('NIS finais 3 a 9 e 0', '18/11'), ('Dezembro', '10, 11 e 14')], 46, 170, 408, 64, 21, hl=(0, '#f6dccd'))
    return (
        g(60, 100, -3, 1, calendar_month('NOVEMBRO', 0, 30, (16, 17, 18), accent='#a8552e', mark_color='#a8552e'))
        + g(640, 130, 4, 1, doc(500, 580, 'BOLSA FAMÍLIA', '#a8552e', rows))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Bolsa Família', '16/11', 'NIS final 1', '#a8552e')))
        + g(1180, 680, 3, 1, coins_stack(3), 'sh')
    )


@scene('pix-med-80-dias-2026', '#5b3f8c', (50, 100, 740))
def _():
    rows = label_rows([('Prazo para pedir o MED', '80 dias'), ('Para contestar devolução', '80 dias'), ('Análise dos bancos', 'até 7 dias'), ('Nova etapa entre bancos', '26/10')], 46, 170, 408, 64, 21, hl=(0, '#e6dcf5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PIX: GOLPE E MED', '#5b3f8c', rows))
        + g(640, 130, 5, 1, calendar_month('OUTUBRO', 4, 31, (26,), w=470, h=500, accent='#5b3f8c', mark_color='#e67e22'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Pix: contestar', '80 dias', 'prazo do MED', '#5b3f8c')))
        + g(1180, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('cbs-aliquota-tcu-2027', '#59622e', (50, 100, 740))
def _():
    rows = label_rows([('Alíquota de referência', '11,3%'), ('Compras públicas (redutor)', '44,16%'), ('Início da cobrança', '2027'), ('Decisão do TCU', '28/10')], 46, 170, 408, 64, 21, hl=(0, '#e8ecd3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CBS: ALÍQUOTA 2027', '#59622e', rows))
        + g(660, 150, 4, 1, calculator(260, 360).replace('1.621,00', '11,3%'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('CBS em 2027', '11,3%', 'alíquota de referência', '#59622e')))
        + g(1180, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('gasolina-anp-18-24-outubro-2026', '#2a3f7a', (80, 100, 860))
def _():
    rows = label_rows([('Gasolina 18 a 24/10', 'R$ 6,49'), ('Semana anterior', 'R$ 6,53'), ('Etanol', 'R$ 4,11'), ('Etanol / gasolina', '63,33%')], 46, 170, 408, 64, 21, hl=(0, '#d9e0f2'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ANP: 18 A 24/10', '#2a3f7a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#b9c4e3'), (0.9, '#7f93c9'), (0.65, '#2a3f7a'))) + '</g>'))
        + g(720, 140, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('R$ 6,49', 250, '#2a7f62'))
        + g(1150, 400, -6, 1, jerrycan())
        + g(1480, 660, 0, 1, coins_stack(3), 'sh')
    )


@scene('bancos-finados-2-novembro-2026', '#1f6f6b', (50, 100, 740))
def _():
    rows = label_rows([('Agências', 'fechadas 2/11'), ('Boleto de 2/11', 'paga em 3/11'), ('Pix', '24 horas'), ('Tributos', 'pagar antes')], 46, 170, 408, 64, 21, hl=(0, '#d6ecea'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FERIADO BANCÁRIO', '#1f6f6b', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (2,), w=470, h=500, accent='#1f6f6b', mark_color='#d9643a'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Pix', '24 horas', 'inclusive no feriado', '#1f6f6b')))
        + g(1000, 640, -4, 1, boleto(400, 190, 'BOLETO', '#1f6f6b', 'vence 2/11'))
    )


@scene('inss-biometria-falso-bloqueio-2026', '#7d5a14', (50, 100, 740))
def _():
    rows = label_rows([('Pedidos novos', 'desde 21/11/2025'), ('Quem já recebe', 'sem bloqueio'), ('Ir à agência', 'não precisa'), ('Mais de 80 anos', 'isento')], 46, 170, 408, 64, 21, hl=(0, '#f1e6c9'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'INSS: BIOMETRIA', '#7d5a14', rows))
        + g(660, 150, 5, 1, card(380, 240, '#3b6ea5', '#27507f', 'IDENTIDADE'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Mensagem falsa', 'GOLPE', 'INSS não pede senha', '#b02a2a', check=False)))
        + g(960, 560, -8, 1, stamp('FALSO', 300, '#d63031'))
    )


@scene('inss-novembro-2026-13o-novos-beneficiarios', '#8a3b72', (50, 100, 740))
def _():
    rows = label_rows([('Folha de novembro', '24/11 a 7/12'), ('Mínimo, final 1', '24/11'), ('Acima do mínimo', 'de 1/12 a 7/12'), ('13º novos benefícios', 'desde maio')], 46, 170, 408, 64, 21, hl=(0, '#f0dbe8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'INSS: NOVEMBRO', '#8a3b72', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (24,), w=470, h=500, accent='#8a3b72', mark_color='#d9643a'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Extrato de pagamento', '13º salário', 'consulte no Meu INSS', '#8a3b72')))
        + g(1000, 640, -4, 1, banknote(330, 160, value='13º'))
        + g(1480, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('pnad-desemprego-3-trimestre-2026', '#b4532a', (50, 100, 740))
def _():
    rows = label_rows([('3º tri 2026', '5,2%'), ('2º tri 2026', '5,4%'), ('3º tri 2025', '5,6%'), ('Renda média', 'R$ 3.790')], 46, 170, 408, 64, 21, hl=(0, '#f6dccf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PNAD: 3º TRIMESTRE', '#b4532a', rows))
        + g(660, 150, 5, 1, booklet(260, 360))
        + g(1000, 120, 8, 1, tag('5,2%', 250, '#2a7f62'))
        + g(1230, 330, 6, 1, phone(250, 500, phone_screen('Ocupados', '103,6 mi', 'recorde da série', '#b4532a')))
        + g(700, 640, -4, 1, banknote(330, 160, value='R$'))
        + g(1100, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('bandeira-verde-novembro-2026', '#2c6a45', (50, 100, 740))
def _():
    rows = label_rows([('Verde', 'sem adicional'), ('Amarela', 'R$ 1,885'), ('Vermelha 1', 'R$ 4,463'), ('Vermelha 2', 'R$ 7,877')], 46, 170, 408, 64, 21, hl=(0, '#d9efdf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BANDEIRA: NOVEMBRO', '#2c6a45', rows))
        + g(660, 130, 5, 1, boleto(520, 230, 'CONTA DE LUZ', '#2c6a45', 'R$ 0,00 extra'))
        + g(1000, 400, 8, 1, tag('VERDE', 250, '#3aa564'))
        + g(1290, 150, 6, 1, phone(250, 500, phone_screen('Bandeira tarifária', 'Verde', 'por 100 kWh', '#2c6a45')))
        + g(700, 680, -4, 1, coins_stack(3), 'sh')
    )


@scene('fies-remanescentes-2026', '#3a7ca5', (610, 150, 620))
def _():
    rows = label_rows([('Inscrição', '26/10 a 3/11'), ('Resultado', '16/11'), ('Validação', '17 e 18/11'), ('Lista de espera', '25 a 30/11')], 46, 170, 408, 64, 21, hl=(0, '#d6e8f3'))
    return (
        g(60, 100, -3, 1, calendar_month('NOVEMBRO', 0, 30, (3, 16), accent='#2a5f85', mark_color='#2a5f85'))
        + g(640, 130, 4, 1, doc(500, 580, 'FIES: VAGAS REMANESCENTES', '#2a5f85', rows))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Fies 2º semestre', '50 mil vagas', 'inscrição gratuita', '#2a5f85')))
        + g(1160, 640, -4, 1, tag('até 3/11', 260, '#f4a261'))
    )


@scene('nfse-nacional-simples-1-novembro-2026', '#a0692c', (50, 100, 740))
def _():
    rows = label_rows([('Emissor', 'Nacional'), ('Obrigatório desde', '1/11/2026'), ('CBS e IBS na nota', 'a partir de 1/1/2027'), ('Custo para emitir', 'gratuito')], 46, 170, 408, 64, 21, hl=(1, '#f1dfc4'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'NFS-e NACIONAL', '#8a5316', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (1,), w=470, h=500, accent='#8a5316', mark_color='#c0392b'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Emissor Nacional', 'NFS-e', 'login com gov.br', '#8a5316')))
        + g(1000, 640, -4, 1, tag('1º/11', 250, '#2a7f62'))
        + g(1480, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('fgts-transicao-novembro-2026', '#246e68', (80, 110, 720))
def _():
    rows = label_rows([('A partir de', '01/11/2026'), ('Saques anuais', 'até 3'), ('Teto cedido', 'R$ 1.500'), ('Por competência', 'até R$ 500')], 46, 170, 408, 64, 21, hl=(1, '#dcefe8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ANTECIPAÇÃO FGTS', '#246e68', rows))
        + g(730, 110, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(1,), w=450, h=500, accent='#246e68', mark_color='#e8590c'))
        + g(1280, 230, 6, 1, phone(250, 500, phone_screen('Empréstimo', 'CONTRATO', 'confira o valor líquido', '#246e68')))
        + g(980, 710, 3, 1, coins_stack(3), 'sh')
    )


@scene('sac-decreto-2-novembro-2026', '#4a4f9c', (50, 100, 740))
def _():
    rows = label_rows([('Vale desde', '2/11/2026'), ('Atendente humano', '8h às 20h'), ('Espera ao telefone', '20 segundos'), ('Níveis de menu', 'até 5')], 46, 170, 408, 64, 21, hl=(0, '#dfe1f4'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'NOVO DECRETO DO SAC', '#353a85', rows))
        + g(830, 360, 5, 1, clock(130, 8, 0, ring='#353a85'))
        + g(1000, 120, 8, 1, tag('2/11', 250, '#e8590c'))
        + g(1230, 330, 6, 1, phone(250, 500, phone_screen('Cancelar contrato', 'Imediato', 'em qualquer nível', '#353a85')))
        + g(700, 660, -4, 1, tag('7 dias', 250, '#2a7f62'))
    )


@scene('igpm-outubro-2026', '#a23b5a', (100, 120, 820))
def _():
    rows = label_rows([('Aluguel atual', 'R$ 2.000,00'), ('IGP-M 12 meses', '5,24%'), ('Aumento máximo', 'R$ 104,80'), ('Aluguel novo', 'R$ 2.104,80')], 46, 150, 378, 54, 19, hl=(3, '#fff3bf'))
    return (
        g(150, 120, -4, 1, doc(470, 580, 'CONTRATO DE LOCAÇÃO', '#8a2c49', rows + lines(46, 400, 378, 5, seed=41)))
        + g(870, 470, 0, 1.15, house(1, '#f4e3c3', '#c7523a'))
        + g(1270, 170, 0, 1, keys(), 'shs')
        + g(740, 130, -10, 1, tag('IGP-M 1,47%', 290, '#2b8a3e'), 'shs')
    )


@scene('feriados-novembro-2026', '#8a5a2b', (60, 100, 760))
def _():
    rows = label_rows([('Finados', 'seg, 2/11'), ('Proclamação', 'dom, 15/11'), ('Consciência Negra', 'sex, 20/11'), ('Dias úteis de folga', '2')], 46, 170, 408, 64, 21, hl=(2, '#fbe9d0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FERIADOS NACIONAIS', '#6b4220', rows))
        + g(700, 90, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(2, 15, 20), w=520, h=520, accent='#6b4220', mark_color='#e8590c'))
        + g(1300, 90, 6, 1, tag('20/11', 250, '#2a7f62'))
        + g(1400, 470, 5, 1, clock(105, 10, 10, ring='#6b4220'))
        + g(1180, 690, -4, 1, coins_stack(3), 'sh')
    )


@scene('enem-2026-8-e-15-novembro', '#2a7f9e', (50, 100, 740))
def _():
    rows = label_rows([('1º dia', 'dom, 8/11'), ('2º dia', 'dom, 15/11'), ('Portões fecham', '13h'), ('Início da prova', '13h30')], 46, 170, 408, 64, 21, hl=(2, '#d6ecf4'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ENEM 2026', '#1d5f7a', rows))
        + g(660, 110, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(8, 15), w=520, h=520, accent='#1d5f7a', mark_color='#e8590c'))
        + g(1290, 120, 6, 1, tag('R$ 200', 250, '#2a7f62'))
        + g(1380, 470, 5, 1, clock(110, 1, 0, ring='#1d5f7a'))
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('black-friday-2026', '#2f3b52', (50, 100, 740))
def _():
    rows = label_rows([('Preço anunciado', 'R$ 2.400'), ('Preço em outubro', 'R$ 2.300'), ('Diferença', '+R$ 100'), ('Arrependimento', '7 dias')], 46, 170, 408, 64, 21, hl=(2, '#fde3e0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CONFIRA ANTES DE COMPRAR', '#c92a2a', rows))
        + g(700, 110, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(27,), w=520, h=520, accent='#c92a2a', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('27/11', 250, '#2a7f62'))
        + g(1330, 460, 5, 1, box(300, 230))
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('mp-bets-stf-audiencia-2026', '#3f6d3a', (50, 100, 740))
def _():
    rows = label_rows([('Medida provisória', '1.394/2026'), ('Audiência no STF', '3/11'), ('Ações contra a MP', '4'), ('Prazo no Congresso', '120 dias')], 46, 170, 408, 64, 21, hl=(1, '#dcebd8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MP DAS BETS', '#2c5a28', rows))
        + g(690, 120, 4, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(5, 6, 14), w=520, h=520, accent='#2c5a28', mark_color='#c0392b'))
        + g(1290, 120, 6, 1, tag('5/10', 250, '#c0392b'))
        + g(1300, 470, -4, 1, banknote(300, 150))
        + g(1230, 700, -6, 1, stamp('PROIBIDAS', 300, '#c0392b', -8))
    )


@scene('focus-3-novembro-2026', '#24465c', (50, 100, 740))
def _():
    rows = label_rows([('Selic fim de 2026', '13,50%'), ('Semana anterior', '13,25%'), ('IPCA 2026', '5,22%'), ('Dólar fim de 2026', 'R$ 5,34')], 46, 170, 408, 64, 21, hl=(0, '#dde8f0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM FOCUS 3/11', '#1b3a4f', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(3, 4), w=520, h=520, accent='#1b3a4f', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('13,50%', 260, '#e8590c'))
        + g(1300, 470, 5, 1, banknote(300, 150))
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('lula-programas-sociais-2027', '#5b4a8a', (50, 100, 740))
def _():
    rows = label_rows([('Mandato', '2027 a 2030'), ('Bolsa Família mínimo', 'R$ 691'), ('Próximo pagamento', '16/11'), ('Gás do Povo', 'todo dia 10')], 46, 170, 408, 64, 21, hl=(1, '#e6e0f3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROGRAMAS SOCIAIS', '#45366f', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(10, 16, 17, 18), w=520, h=520, accent='#45366f', mark_color='#e8590c'))
        + g(1290, 120, 6, 1, tag('R$ 691', 250, '#2a7f62'))
        + g(1310, 470, 5, 1, card(300, 190, '#2a7f62', '#1e5f48', 'CARTÃO'))
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('fgts-antecipacao-adiada-marco-2027', '#9c4f2e', (80, 110, 720))
def _():
    rows = label_rows([('Decisão do Conselho', '29/10'), ('Saques antecipáveis', 'até 5'), ('Valor por saque', 'R$ 100 a R$ 500'), ('Regra vale até', '31/03/2027')], 46, 170, 408, 64, 20, hl=(3, '#f6e3d8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'FGTS: ANTECIPAÇÃO', '#8a3f20', rows))
        + g(730, 110, 5, 1, calendar_month('MARÇO 2027', 1, 31, marks=(31,), w=450, h=500, accent='#8a3f20', mark_color='#1e7d55'))
        + g(1280, 230, 6, 1, phone(250, 500, phone_screen('App FGTS', '5 saques', 'até 31/03/2027', '#8a3f20')))
        + g(980, 710, 3, 1, coins_stack(3), 'sh')
    )


@scene('dolar-ibovespa-3-novembro-2026', '#2c6e49', (80, 100, 860))
def _():
    rows = label_rows([('Dólar', 'R$ 5,486'), ('Alta no dia', '+0,74%'), ('Ibovespa', '165.529 pts'), ('Queda no dia', '-1,42%')], 46, 170, 408, 64, 21, hl=(0, '#d6eadc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MERCADO 3/11/2026', '#1f5a3a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#a9d3b9'), (0.78, '#5fa57c'), (0.55, '#1f5a3a'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#5fb37a', '#3c8f5a', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,486</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Dólar comercial', 'R$ 5,486', 'fechamento de 3/11', '#1f5a3a')))
        + g(1060, 640, -4, 1, tag('6ª queda', 280, '#e03131'), 'shs')
    )


@scene('feirao-limpa-nome-2026', '#a6405f', (50, 100, 740))
def _():
    rows = label_rows([('Desconto de até', '99%'), ('Edição', '36ª'), ('Agências com balcão', '7 mil'), ('Prazo final', '6/12')], 46, 170, 408, 64, 21, hl=(0, '#f6dde5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FEIRÃO DE DÍVIDAS', '#8a2f4b', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(6,), w=520, h=520, accent='#8a2f4b', mark_color='#e8590c'))
        + g(1290, 120, 6, 1, tag('até 99%', 260, '#2a7f62'))
        + g(1310, 440, 5, 1, phone(250, 500, phone_screen('Negociar dívidas', 'até 99%', 'prazo: 6/12', '#8a2f4b')))
        + g(1000, 700, -4, 1, boleto(300, 150, 'DÍVIDA', '#8a2f4b', 'R$ 7.093,83'))
    )


@scene('copom-mantem-selic-4-novembro-2026', '#2b5d9e', (80, 100, 860))
def _():
    rows = label_rows([('Decisão', '4/11/2026'), ('Selic ao ano', '13,75%'), ('Votação', 'unânime'), ('Próxima decisão', '9/12')], 46, 170, 408, 64, 21, hl=(1, '#dbe6f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'COPOM: DECISÃO', '#1d4577', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=460, h=500, accent='#1d4577', mark_color='#e8590c'))
        + g(1340, 330, 0, 1, gauge(140, 0.62, '13,75%'))
        + g(1280, 100, 6, 1, stamp('MANTIDA', 260, '#2a7f62', -8))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('decreto-escala-6x1-9-novembro-2026', '#5b4a8f', (80, 100, 860))
def _():
    rows = label_rows([('Decreto previsto', '9/11'), ('Folgas no mês', 'mín. 8'), ('Jornada semanal', '44h a 40h'), ('Início previsto', '15/12')], 46, 170, 408, 64, 21, hl=(0, '#e4def2'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ESCALA 6X1: DECRETO', '#46387a', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(9,), w=460, h=500, accent='#46387a', mark_color='#e8590c'))
        + g(1280, 100, 6, 1, tag('8 folgas', 260, '#2a7f62'))
        + g(1290, 330, 5, 1, phone(250, 500, phone_screen('Escala de trabalho', '5x2', 'regra a partir de 15/12', '#46387a')))
        + g(1000, 700, -3, 1, clock(110, 10, 0), 'sh')
    )


@scene('caged-setembro-2026', '#8c5e12', (50, 100, 740))
def _():
    rows = label_rows([('Saldo em setembro', '121,3 mil'), ('Acumulado 2026', '1,24 mi'), ('Setembro de 2025', '214,6 mil'), ('Salário de admissão', 'R$ 2.429')], 46, 170, 408, 64, 21, hl=(0, '#f3e3c0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CAGED: SETEMBRO 2026', '#8c5e12', rows))
        + g(660, 150, 5, 1, booklet(260, 360))
        + g(1000, 120, 8, 1, tag('121,3 mil', 270, '#2a7f62'))
        + g(1230, 330, 6, 1, phone(250, 500, phone_screen('Salário médio', 'R$ 2.429,41', 'de admissão em set/2026', '#8c5e12')))
        + g(700, 640, -4, 1, banknote(330, 160, value='R$'))
        + g(1100, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('caged-outubro-coletiva-30-11-2026', '#2f5d8c', (80, 100, 860))
def _():
    rows = label_rows([('Coletiva', '30/11'), ('Horário', '14h30'), ('Referência', 'Out/2026'), ('Saldo de setembro', '121,3 mil')], 46, 170, 408, 64, 21, hl=(0, '#d9e6f3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'NOVO CAGED: OUTUBRO', '#244a70', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(30,), w=460, h=500, accent='#244a70', mark_color='#e8590c'))
        + g(1280, 100, 6, 1, tag('14h30', 260, '#2a7f62'))
        + g(1290, 330, 5, 1, phone(250, 500, phone_screen('Novo Caged', '30/11', 'dados de outubro, 14h30', '#244a70')))
        + g(1000, 700, -3, 1, clock(110, 2, 30), 'sh')
    )


@scene('imposto-seletivo-mp-1399-2026', '#2a6a74', (80, 100, 860))
def _():
    rows = label_rows([('Início da cobrança', '2/2/2027'), ('Cerveja de malte', '4,2%'), ('Bebida açucarada', '2,6%'), ('Carro, base', '6,3%')], 46, 170, 408, 64, 21, hl=(0, '#d6ecee'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'IMPOSTO SELETIVO: MP 1.399', '#1d4f57', rows))
        + g(700, 90, 5, 1, calendar_month('FEVEREIRO 2027', 1, 28, marks=(2,), w=460, h=500, accent='#1d4f57', mark_color='#e8590c'))
        + g(1280, 100, 6, 1, tag('R$ 41,9 bi', 270, '#2a7f62'))
        + g(1290, 330, 5, 1, phone(250, 500, phone_screen('Cigarro', 'R$ 3,50', 'por maço, mais percentual', '#1d4f57')))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('atestmed-reanalise-10-dias-2026', '#7a4a8a', (80, 100, 860))
def _():
    rows = label_rows([('Portaria conjunta', 'nº 54'), ('Vale desde', '6/11'), ('Reanálise em até', '10 dias'), ('Recurso', '30 dias')], 46, 170, 408, 64, 21, hl=(2, '#eadcf0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ATESTMED: REANÁLISE', '#5f3a6e', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(6,), w=460, h=500, accent='#5f3a6e', mark_color='#e8590c'))
        + g(1280, 100, 6, 1, tag('10 dias', 260, '#2a7f62'))
        + g(1290, 330, 5, 1, phone(250, 500, phone_screen('Meu INSS', '2ª análise', 'pedido em até 10 dias', '#5f3a6e')))
        + g(1000, 690, -4, 1, stamp('NEGADO', 250, '#d63031', -8))
    )


@scene('dolar-semana-6-novembro-2026', '#6a4b32', (80, 100, 860))
def _():
    rows = label_rows([('Dólar', 'R$ 5,511'), ('Alta no dia', '+0,44%'), ('Ibovespa', '168.498 pts'), ('Alta no dia', '+1,39%')], 46, 170, 408, 64, 21, hl=(0, '#efe0cf'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MERCADO 6/11/2026', '#6a4b32', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.55, '#d9c0a3'), (0.75, '#b08a62'), (1.0, '#6a4b32'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#5fb37a', '#3c8f5a', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,511</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Dólar comercial', 'R$ 5,511', 'fechamento de 6/11', '#6a4b32')))
        + g(1060, 640, -4, 1, tag('+1,20% na semana', 330, '#e8590c'), 'shs')
    )


@scene('pec-seguranca-senado-2026', '#8a2f3c', (80, 100, 860))
def _():
    rows = label_rows([('1º turno', '73 a 0'), ('2º turno', '75 a 0'), ('Fundos p/ estados', '50%'), ('Fundo Social', '10%')], 46, 170, 408, 64, 21, hl=(1, '#f3d9dc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PEC DA SEGURANÇA PÚBLICA', '#8a2f3c', rows))
        + g(700, 110, 5, 1, tag('75 a 0', 300, '#2a7f62'))
        + g(1250, 100, 6, 1, phone(250, 500, phone_screen('Senado', 'Aprovada', 'falta a promulgação', '#8a2f3c')))
        + g(900, 470, -4, 1, stamp('APROVADA', 300, '#2a7f62', -7))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('juro-real-ranking-2026', '#3f5b2e', (80, 100, 860))
def _():
    rows = label_rows([('Brasil', '9,05%'), ('Turquia', '7,77%'), ('Argentina', '6,80%'), ('Média dos 40 países', '1,27%')], 46, 170, 408, 64, 21, hl=(0, '#e1ecd6'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'JURO REAL EM NOV/2026', '#3f5b2e', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#3f5b2e'), (0.86, '#7c9a66'), (0.75, '#a9c093'), (0.14, '#d9e4cd'))) + '</g>'))
        + g(700, 110, 5, 1, tag('9,05% ao ano', 330, '#e8590c'))
        + g(1250, 100, 6, 1, phone(250, 500, phone_screen('Juro real', '9,05%', 'Selic 13,75%', '#3f5b2e')))
        + g(850, 470, -4, 1, gauge(150, 0.85, ''), 'sh')
        + g(1050, 700, 3, 1, coins_stack(4), 'sh')
    )


@scene('anatel-sms-codigos-curtos-2026', '#2f4858', (80, 100, 620))
def _():
    rows = label_rows([('Operadoras: segurança', '60 dias'), ('Diretório público', '90 dias'), ('Bloqueio de códigos', '90 dias'), ('Golpes por SMS', '71%')], 46, 170, 408, 64, 21, hl=(2, '#dbe6ec'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'REGRAS PARA SMS', '#2f4858', rows))
        + g(700, 110, 5, 1, tag('90 dias', 300, '#e8590c'))
        + g(1250, 100, 6, 1, phone(250, 500, phone_screen('SMS', 'Bloqueado', 'código não registrado', '#2f4858', check=False)))
        + g(880, 470, -4, 1, stamp('BLOQUEADO', 320, '#d63031', -7))
    )


@scene('anatel-autenticacao-chamadas-2026', '#264653', (80, 100, 620))
def _():
    rows = label_rows([('Autenticação das chamadas', 'out/2027'), ('Meta anterior', 'nov/2028'), ('Contribuições', '10 dias'), ('Chamadas curtas', '85%')], 46, 170, 408, 64, 21, hl=(0, '#d9e8ec'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'CONSULTA PÚBLICA', '#264653', rows))
        + g(700, 110, 5, 1, tag('Outubro de 2027', 330, '#e8590c'))
        + g(1250, 100, 6, 1, phone(250, 500, phone_screen('LIGAÇÃO', 'Não autenticada', 'chamada bloqueada', '#264653', check=False)))
        + g(880, 470, -4, 1, stamp('BLOQUEADA', 320, '#d63031', -7))
    )


@scene('gasolina-prazo-9-novembro-2026', '#6b3f1d', (80, 100, 620))
def _():
    rows = label_rows([('Corte na gasolina A', 'R$ 0,89/L'), ('PIS/Pasep e Cofins', 'R$ 0,79/L'), ('Cide', 'R$ 0,10/L'), ('Fim da medida', '9/11')], 46, 170, 408, 64, 21, hl=(3, '#f1e0cc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GASOLINA SEM TRIBUTOS', '#6b3f1d', rows))
        + g(700, 110, 5, 1, tag('R$ 0,89 por litro', 340, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(9,), accent='#6b3f1d', mark_color='#d63031'))
        + g(780, 470, -4, 1, stamp('VENCE 9/11', 310, '#d63031', -7))
    )


@scene('enem-redacao-sus-2026', '#c9822b', (80, 100, 540))
def _():
    rows = label_rows([('Tema', 'SUS'), ('Linhas', '8 a 30'), ('Competências', '5 x 200'), ('Nota máxima', '1.000')], 46, 170, 408, 64, 21, hl=(0, '#f6e3c6'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'REDAÇÃO ENEM 2026', '#8a4f0e', rows))
        + g(700, 110, 5, 1, tag('Nota até 1.000', 330, '#1d5f7a'))
        + g(1130, 90, 5, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(15,), accent='#8a4f0e', mark_color='#1d5f7a'))
        + g(760, 480, -4, 1, pen(250))
    )


@scene('focus-9-novembro-2026', '#3b3f8f', (50, 100, 740))
def _():
    rows = label_rows([('Selic fim de 2026', '13,75%'), ('Semana anterior', '13,50%'), ('IPCA 2027', '4,90%'), ('Dólar fim de 2026', 'R$ 5,35')], 46, 170, 408, 64, 21, hl=(0, '#dfe0f3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM FOCUS 9/11', '#2c2f6e', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(9, 10), w=520, h=520, accent='#2c2f6e', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('13,75%', 260, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(4), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('gas-do-povo-mp-2031', '#0e6b60', (80, 100, 860))
def _():
    rows = label_rows([('Medida provisória', 'MP 1.400/2026'), ('Nova vigência', '19/11/2031'), ('Famílias atendidas', '15 milhões'), ('Revendas credenciadas', '27.160')], 46, 170, 408, 64, 21, hl=(1, '#d3ece8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GÁS DO POVO', '#0e6b60', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2031', 6, 30, marks=(19,), w=460, h=500, accent='#0e6b60', mark_color='#e8590c'))
        + g(1280, 330, 6, 1, botijao())
        + g(1300, 90, -4, 1, tag('até 2031', 270, '#e8590c'))
        + g(780, 700, -3, 1, stamp('PRORROGADO', 330, '#d63031', -6))
    )


@scene('balanca-comercial-outubro-2026', '#6a3a7a', (60, 100, 760))
def _():
    rows = label_rows([('Exportações', 'US$ 37,81 bi'), ('Importações', 'US$ 28,49 bi'), ('Saldo (superávit)', 'US$ 9,32 bi'), ('Corrente de comércio', 'US$ 66,3 bi')], 40, 170, 420, 64, 21, hl=(2, '#eadcf0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BALANÇA COMERCIAL OUT/2026', '#6a3a7a', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, title='EXPORTAÇÃO X IMPORTAÇÃO', bars=[(0.9, '#6a3a7a'), (0.68, '#e8590c')]))
        + g(1290, 110, 6, 1, tag('US$ 9,32 bi', 300, '#e8590c'))
        + g(1230, 520, -4, 0.55, box(420, 320))
        + g(900, 660, -3, 1, stamp('SUPERÁVIT', 300, '#2b8a3e', -5))
    )


@scene('fux-suspende-acoes-bets-2026', '#1f6f8b', (60, 100, 760))
def _():
    rows = label_rows([('Medida provisória', '1.394/2026'), ('Decisão de Fux', '8/11'), ('ADIs contra a MP', '4'), ('Ação indicada', 'ADI 8027')], 40, 170, 420, 64, 21, hl=(1, '#d6eaf1'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'STF: MP DAS BETS', '#17566d', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(6, 8), w=520, h=520, accent='#17566d', mark_color='#c0392b'))
        + g(1290, 110, 6, 1, tag('8/11', 250, '#c0392b'))
        + g(1300, 470, -4, 1, banknote(300, 150))
        + g(1190, 700, -6, 1, stamp('SUSPENSAS', 300, '#c0392b', -8))
    )


@scene('enem-reaplicacao-2026', '#8a2f45', (60, 100, 760))
def _():
    rows = label_rows([('Pedido (gov.br)', '16 a 20/11'), ('Reaplicação', '15 e 16/12'), ('Ausência no dia 8', '32%'), ('Locais sem energia', '39')], 40, 170, 420, 64, 21, hl=(0, '#f3dde3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ENEM: REAPLICAÇÃO', '#6e2236', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15, 16), w=520, h=520, accent='#6e2236', mark_color='#c0392b'))
        + g(1290, 110, 6, 1, tag('15 e 16/12', 290, '#e8a317'))
        + g(1230, 520, -4, 1, pen(320, '#2b2b2b'))
        + g(1260, 700, -5, 1, stamp('PEDIDO ATÉ 20/11', 380, '#f4e3c3', -4))
    )


@scene('gasolina-prorrogada-9-dezembro-2026', '#3d7a3a', (80, 100, 620))
def _():
    rows = label_rows([('Decreto', '13.159'), ('Novo prazo', '9/12'), ('Gasolina', 'PIS/Cofins e Cide zerados'), ('Subvenção etanol', 'R$ 0,428/L')], 46, 170, 408, 64, 19, hl=(1, '#dcebd6'))
    return (
        g(90, 110, -4, 1, doc(500, 580, 'DESONERAÇÃO PRORROGADA', '#2c5a2a', rows))
        + g(700, 130, 5, 1, fuel_pump())
        + g(1120, 100, 5, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(9,), accent='#2c5a2a', mark_color='#d63031'))
        + g(1190, 690, 6, 1, tag('até 9/12', 270, '#e8590c'))
    )


@scene('ata-copom-10-novembro-2026', '#b5533a', (60, 100, 760))
def _():
    rows = label_rows([('Selic mantida', '13,75%'), ('IPCA 2º tri 2028', '3,5%'), ('Projeção anterior', '3,1%'), ('Meta de inflação', '3%')], 46, 170, 408, 64, 21, hl=(1, '#f6dccf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ATA DO COPOM', '#7e2f1b', rows))
        + g(1000, 420, 4, 1, gauge(170, 0.7, '3,5%'))
        + g(1230, 110, 6, 1, tag('13,75%', 260, '#2b6cb0'))
        + g(1300, 480, 5, 1, coins_stack(4), 'sh')
        + g(720, 720, -4, 1, pen(300))
    )


@scene('stf-audiencia-6x1-2026', '#5a4a1f', (60, 100, 760))
def _():
    rows = label_rows([('Audiência', '10/11'), ('Horário', '14h'), ('ADI da CNC', '8041'), ('ADI da CNI', '8042')], 46, 170, 408, 64, 21, hl=(0, '#efe6c4'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AUDIÊNCIA NO STF', '#5a4a1f', rows))
        + g(1010, 90, 4, 0.95, calendar_month('NOVEMBRO', 0, 30, marks=(10,), accent='#5a4a1f', mark_color='#d63031'))
        + g(1260, 560, 5, 1, tag('14h', 220, '#2b6cb0'))
        + g(760, 700, -4, 1, pen(300))
    )


@scene('vr-va-justica-suspende-2026', '#8a2f5f', (60, 100, 760))
def _():
    rows = label_rows([('Decisão', '9/11'), ('Regras valiam desde', '7/11'), ('Situação', 'Suspensa'), ('Recurso', 'União pode')], 46, 170, 408, 64, 20, hl=(2, '#f4d3e3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VR E VA NAS MAQUININHAS', '#8a2f5f', rows))
        + g(1000, 120, 5, 1, card(340, 214, '#2a9d8f', '#1d6f65', 'VR'))
        + g(1100, 430, -4, 1, stamp('SUSPENSA', 300, '#d63031', -8))
        + g(1330, 560, 5, 1, coins_stack(3), 'sh')
    )


@scene('fechamento-dolar-5-586-2026', '#a11d33', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (venda)', 'R$ 5,586'), ('Alta no dia', '1,5%'), ('Ibovespa', '171.337'), ('Queda no dia', '0,52%')], 46, 170, 408, 64, 21, hl=(0, '#f4d4da'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 10/11', '#7d1426', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.15, 0.2, 0.18, 0.3, 0.45, 0.85), color='#a11d33', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('R$ 5,586', 280, '#2b6cb0'))
        + g(1300, 480, -4, 1, banknote(300, 150))
        + g(1010, 700, -5, 1, stamp('MAIOR DESDE JUL/2025', 440, '#f4e3c3', -4))
    )


@scene('fgts-extrato-bancos-2026', '#2a6fb0', (80, 100, 620))
def _():
    scr = ('<rect width="300" height="520" fill="#eef4fb"/><rect width="300" height="90" fill="#1d5a96"/>'
           '<text x="26" y="72" font-size="22" font-weight="800" fill="#fff">Autorização</text>'
           '<text x="26" y="150" font-size="18" font-weight="700" fill="#46504c">Validade</text>'
           '<text x="26" y="190" font-size="36" font-weight="900" fill="#1d5a96">90 dias</text>'
           '<text x="26" y="250" font-size="18" font-weight="700" fill="#46504c">Histórico</text>'
           '<text x="26" y="290" font-size="36" font-weight="900" fill="#1d5a96">12 meses</text>'
           '<rect x="26" y="340" width="200" height="54" rx="27" fill="#2b8a3e"/>'
           '<text x="126" y="376" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">AUTORIZAR</text>')
    rows = label_rows([('Consulta pelo banco', 'Autorizada'), ('Validade', '90 dias'), ('Depósitos', '12 meses'), ('Custo', 'Grátis')], 46, 170, 408, 64, 20, hl=(1, '#d6e6f5'))
    return (
        g(90, 110, -4, 1, doc(500, 580, 'EXTRATO DO FGTS', '#1d5a96', rows))
        + g(760, 90, 5, 1, phone(300, 580, scr))
        + g(1190, 150, 6, 1, tag('90 dias', 250, '#e8590c'))
        + g(1260, 480, -4, 1, coins_stack(4), 'sh')
        + g(1180, 720, -5, 1, stamp('GRÁTIS', 240, '#2b8a3e', -6))
    )


@scene('dinheiro-esquecido-6-bilhoes-2026', '#c9a227', (60, 100, 760))
def _():
    rows = label_rows([('Disponível', 'R$ 6,03 bi'), ('Já devolvido', 'R$ 16,75 bi'), ('Pessoas físicas', 'R$ 4,41 bi'), ('Consulta', 'Grátis')], 46, 170, 408, 64, 21, hl=(0, '#f6edc4'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VALORES A RECEBER', '#7a6212', rows))
        + g(1000, 400, 4, 1, piggy())
        + g(1260, 100, 6, 1, tag('R$ 6,03 bi', 280, '#2b6cb0'))
        + g(700, 130, -3, 1, coins_stack(5), 'sh')
        + g(1230, 690, -5, 1, stamp('CONSULTE', 280, '#2b8a3e', -6))
    )


@scene('mpox-25-mil-doses-2026', '#1f7a6e', (60, 100, 760))
def _():
    rows = label_rows([('Doses garantidas', '25 mil'), ('Intervalo', '28 dias'), ('Casos em 2026', '832'), ('Entrega em', '3 semanas')], 46, 170, 408, 64, 21, hl=(0, '#d3ece8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VACINA CONTRA MPOX', '#14574e', rows))
        + g(1000, 110, 5, 0.95, box(420, 300))
        + g(1260, 480, 5, 1, tag('25 mil', 260, '#2b6cb0'))
        + g(640, 740, -4, 1, pen(300))
        + g(1180, 720, -5, 1, stamp('GRUPOS', 240, '#d63031', -6))
    )


@scene('mpox-casos-90-abaixo-2022-2026', '#8a4a2f', (60, 100, 760))
def _():
    rows = label_rows([('Casos em 2022', '10.591'), ('Casos em 2026', '1.055'), ('Óbitos em 2026', '1'), ('Doses em novembro', '3.850')], 46, 170, 408, 64, 21, hl=(1, '#f3dccf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MPOX NO BRASIL', '#6b3520', rows))
        + g(700, 110, 4, 1, chart_paper(460, 340, bars=((0.95, '#c0392b'), (0.1, '#2b6cb0')), title='2022 X 2026'))
        + g(1010, 540, 5, 0.95, box(420, 300))
        + g(1280, 130, 6, 1, tag('-90%', 240, '#2b6cb0'))
        + g(700, 740, -4, 1, pen(300))
    )


@scene('plp-anp-notas-fiscais-senado-2026', '#4a3f8c', (60, 100, 760))
def _():
    rows = label_rows([('PLP', '109/2025'), ('Votos a favor', '72'), ('Votos contra', '0'), ('Prazo de regras', '180 dias')], 46, 170, 408, 64, 21, hl=(1, '#dcd8f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'SENADO APROVA', '#2f2763', rows))
        + g(700, 130, 4, 1, fuel_pump())
        + g(1230, 110, 6, 1, tag('72 a 0', 260, '#e8590c'))
        + g(1010, 560, -4, 1, stamp('VAI À SANÇÃO', 380, '#2b8a3e', -5))
        + g(1000, 730, -4, 1, pen(300))
    )


@scene('pe-de-meia-universitario-2027', '#7a8f2a', (60, 100, 760))
def _():
    rows = label_rows([('Bolsa por mês', 'R$ 700'), ('Poupança por mês', 'R$ 250'), ('Meses por ano', '10'), ('Resgate final', 'R$ 10 mil')], 46, 170, 408, 64, 21, hl=(0, '#e6edc4'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PÉ-DE-MEIA UNIVERSITÁRIO', '#4d5c14', rows))
        + g(1000, 400, 4, 1, piggy())
        + g(1260, 100, 6, 1, tag('R$ 700', 260, '#2b6cb0'))
        + g(700, 130, -3, 1, coins_stack(5), 'sh')
        + g(1230, 690, -5, 1, stamp('2027', 240, '#d63031', -6))
    )


@scene('cnu-edital-300-lista-de-espera-2026', '#4f6272', (60, 100, 760))
def _():
    rows = label_rows([('Edital Enap', '300/2026'), ('Vagas informadas', '544'), ('Vagas com erro', '3'), ('Edital anulado em', '6/10')], 46, 170, 408, 64, 21, hl=(0, '#dde5ec'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CNU 2: LISTA DE ESPERA', '#2f4252', rows))
        + g(700, 130, 4, 1, envelope())
        + g(1260, 480, 5, 1, tag('544 vagas', 280, '#e8590c'))
        + g(1010, 560, -4, 1, stamp('NOVO EDITAL', 340, '#2b8a3e', -5))
        + g(1000, 730, -4, 1, pen(300))
    )


@scene('reforma-cbs-transicao-opcional-2027', '#b5541c', (60, 100, 760))
def _():
    rows = label_rows([('Notas no novo padrão', 'jan/2027'), ('1ª apuração da CBS', 'fev/2027'), ('Sugestões ao regulamento', '~5 mil'), ('Ressarcimento', '30/60/90 dias')], 46, 170, 408, 64, 21, hl=(1, '#f6dcc8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CBS: REGRA DE TRANSIÇÃO', '#7a3510', rows))
        + g(700, 130, 4, 1, envelope())
        + g(1260, 480, 5, 1, tag('fev/2027', 260, '#2b6cb0'))
        + g(1010, 560, -4, 1, stamp('OPCIONAL', 300, '#2b8a3e', -5))
        + g(1000, 730, -4, 1, pen(300))
    )


@scene('poupanca-saques-outubro-2026', '#0f7a8a', (60, 100, 760))
def _():
    rows = label_rows([('Depósitos', 'R$ 341,49 bi'), ('Saques', 'R$ 350,37 bi'), ('Saída líquida', 'R$ 8,88 bi'), ('Saldo', 'R$ 1,01 tri')], 46, 170, 408, 64, 21, hl=(2, '#cfe9ee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'POUPANÇA EM OUTUBRO', '#0b5360', rows))
        + g(1000, 400, 4, 1, piggy())
        + g(1260, 100, 6, 1, tag('-R$ 8,88 bi', 300, '#e8590c'))
        + g(700, 130, -3, 1, coins_stack(5), 'sh')
        + g(1230, 690, -5, 1, stamp('SAQUES', 240, '#d63031', -6))
    )


@scene('mp-1376-dividas-rurais-2026', '#a23b5e', (60, 100, 760))
def _():
    rows = label_rows([('Juros', '5% a 12% ao ano'), ('Prazo antigo', '31/05'), ('Prazo novo', '31/10'), ('Já renegociado', 'R$ 24 bi')], 46, 170, 408, 64, 21, hl=(2, '#f3d3de'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MP 1.376/2026', '#7a1f3d', rows))
        + g(1000, 380, 4, 1, plant(130))
        + g(1260, 100, 6, 1, tag('31/10', 260, '#2b8a3e'))
        + g(900, 80, -3, 1, coins_stack(5), 'sh')
        + g(1230, 690, -5, 1, stamp('PLV 16/2026', 330, '#d63031', -6))
    )


@scene('fechamento-dolar-5-5628-2026', '#3d5a80', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,5628'), ('Queda no dia', '0,42%'), ('Ibovespa', '172.060'), ('Alta no dia', '0,42%')], 46, 170, 408, 64, 21, hl=(0, '#d6dfee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 11/11', '#27405f', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.3, 0.25, 0.4, 0.35, 0.55, 0.7), color='#2b8a3e', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('172.060', 280, '#2b8a3e'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('PETROBRAS R$ 39,75 bi', 540, '#f4e3c3', -4))
    )


@scene('pacote-fiscal-60-bi-2027', '#2f5d50', (60, 100, 760))
def _():
    rows = label_rows([('Economia em 2027', 'R$ 50 a 60 bi'), ('Limite de despesas', '2% (era 2,5%)'), ('Benefícios fiscais', 'corte de 20%'), ('Supersalários', '120 dias')], 46, 170, 408, 64, 21, hl=(0, '#d3e8df'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AJUSTE FISCAL 2027', '#1f4439', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.7, 0.6, 0.5, 0.42, 0.3, 0.22), color='#e03131', title='DESPESAS'))
        + g(1260, 100, 6, 1, tag('R$ 60 bi', 280, '#e8590c'))
        + g(760, 620, -4, 1, coins_stack(5), 'sh')
        + g(1230, 700, -5, 1, stamp('PLP NO SENADO', 380, '#d63031', -6))
    )


@scene('mp-1376-senado-sancao-2026', '#a8741a', (60, 100, 760))
def _():
    rows = label_rows([('Aprovada no Senado', '11/11'), ('Juros ao ano', '5% a 12%'), ('Carência', '2 anos'), ('Próximo passo', 'sanção')], 46, 170, 408, 64, 21, hl=(0, '#f1e1bd'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MP 1.376/2026', '#6b4a0f', rows))
        + g(1000, 380, 4, 1, plant(130))
        + g(1260, 100, 6, 1, tag('VAI À SANÇÃO', 330, '#2b8a3e'))
        + g(900, 80, -3, 1, coins_stack(5), 'sh')
        + g(1200, 690, -5, 1, stamp('PLV 16/2026', 330, '#d63031', -6))
    )


@scene('ipca-outubro-2026', '#5b4b8a', (60, 100, 760))
def _():
    rows = label_rows([('IPCA de outubro', '0,14%'), ('IPCA de setembro', '0,82%'), ('Em 12 meses', '4,63%'), ('Energia elétrica', '-1,92%')], 46, 170, 408, 64, 21, hl=(0, '#e0daf0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'IPCA DE OUTUBRO', '#3f326b', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.8, 0.2), color='#2b8a3e', title='MÊS A MÊS'))
        + g(1260, 100, 6, 1, tag('4,63%', 260, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('LUZ CAIU 1,92%', 420, '#2b8a3e', -4))
    )


@scene('cnu-3-2027-modelo-enem', '#8a3f5b', (60, 100, 760))
def _():
    rows = label_rows([('Próxima edição', 'CNU 3, em 2027'), ('Modelo em estudo', 'como o Enem'), ('Vagas remanescentes', 'mais de 1,3 mil'), ('Lista de espera', '544 vagas')], 46, 170, 408, 64, 21, hl=(0, '#f0d9e2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONCURSO NACIONAL', '#5e2640', rows))
        + g(690, 130, 4, 1, envelope(430, 270))
        + g(1260, 100, 6, 1, tag('CNU 3 EM 2027', 330, '#e8590c'))
        + g(1050, 480, 8, 1, pen(360))
        + g(1000, 700, -5, 1, stamp('EM ESTUDO', 330, '#d63031', -6))
    )


@scene('loterias-caixa-premio-pix-2026', '#c2255c', (60, 100, 760))
def _():
    rows = label_rows([('Prêmio pelo Pix', 'até R$ 2.428,80'), ('Onde vale', 'app e portal'), ('Passo final', 'Resgatar Prêmio'), ('Forma de saque', 'chave Pix')], 46, 170, 408, 64, 21, hl=(0, '#fbe3ec'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PRÊMIO DE LOTERIA', '#8a1c42', rows))
        + g(690, 130, 4, 1, phone(250, 500, '<rect width="250" height="500" fill="#fff"/><text x="125" y="150" font-size="34" font-weight="800" text-anchor="middle" fill="#8a1c42">PIX</text><text x="125" y="220" font-size="22" text-anchor="middle" fill="#46504c">Resgatar prêmio</text><text x="125" y="290" font-size="28" font-weight="800" text-anchor="middle" fill="#1e7d55">R$ 2.428,80</text>'))
        + g(1060, 120, 6, 1, tag('ATÉ R$ 2.428,80', 380, '#e8590c'))
        + g(1010, 420, -4, 1, banknote(330, 160))
        + g(1350, 520, 8, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('PIX', 260, '#2b8a3e', -6))
    )


@scene('fechamento-dolar-5-65-2026', '#8c3b2b', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,65'), ('Alta no dia', '1,6%'), ('Ibovespa', '171.324'), ('Queda no dia', '0,43%')], 46, 170, 408, 64, 21, hl=(0, '#f3dcd5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 12/11', '#5e2418', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.25, 0.3, 0.28, 0.5, 0.65, 0.9), color='#e03131', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('R$ 5,65', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('MAIOR DESDE JUN/2025', 540, '#f4e3c3', -4))
    )


@scene('congresso-creditos-152-bi-2026', '#2a4d8f', (60, 100, 760))
def _():
    rows = label_rows([('Créditos aprovados', 'R$ 152,4 bi'), ('Maior projeto (PLN 23)', 'R$ 149,4 bi'), ('Pedido original', 'R$ 185,5 bi'), ('Angra 3 (PLN 25)', 'R$ 290 mi')], 46, 170, 408, 64, 21, hl=(0, '#dbe4f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CRÉDITOS 2026', '#1b3566', rows))
        + g(690, 130, 4, 1, envelope(430, 270))
        + g(1260, 100, 6, 1, tag('R$ 152,4 BI', 330, '#e8590c'))
        + g(1060, 440, 8, 1, banknote(330, 160))
        + g(1400, 560, -6, 1, coin(70))
        + g(1000, 700, -5, 1, stamp('VAI À SANÇÃO', 360, '#d63031', -6))
    )


@scene('gasolina-ate-9-dezembro-2026', '#6b3f1d', (80, 100, 620))
def _():
    rows = label_rows([('Corte na gasolina A', 'R$ 0,89/L'), ('PIS/Pasep e Cofins', 'R$ 0,79/L'), ('Cide', 'R$ 0,10/L'), ('Vale até', '9/12')], 46, 170, 408, 64, 21, hl=(0, '#f1e0cc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GASOLINA SEM TRIBUTOS', '#6b3f1d', rows))
        + g(700, 110, 5, 1, tag('R$ 0,89 por litro', 340, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(9,), accent='#6b3f1d', mark_color='#d63031'))
        + g(780, 470, -4, 1, stamp('PRORROGADO', 310, '#2f9e44', -7))
    )


@scene('aviso-tempestade-13-14-novembro-2026', '#2b6777', (80, 100, 620))
def _():
    rows = label_rows([('Aviso Inmet', 'AMARELO'), ('Sexta e sábado', '13 e 14/11'), ('Chuva em 24 h', '+ de 50 mm'), ('Rajadas', '+ de 50 km/h')], 46, 170, 408, 64, 21, hl=(0, '#fff3bf'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'TEMPESTADES', '#2b6777', rows))
        + g(700, 110, 5, 1, tag('Aviso amarelo', 330, '#f08c00'))
        + g(1130, 90, 5, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(13, 14), accent='#2b6777', mark_color='#f08c00'))
        + g(830, 330, 4, 0.9, phone(250, 500, phone_screen('DEFESA CIVIL', '199', 'telefone de emergência', '#2b6777', check=False)))
    )


@scene('senado-ajuste-fiscal-plp-299-2026', '#5a3d8a', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PLP 299/2026'), ('Votos a favor', '45'), ('Votos contra', '31'), ('Destaques', '17/11')], 46, 170, 408, 64, 21, hl=(1, '#e6def5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AJUSTE FISCAL', '#3d2766', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.9, 0.8, 0.7, 0.55, 0.4, 0.3), color='#2f9e44', title='DESPESAS'))
        + g(1290, 110, 6, 1, tag('ATÉ R$ 60 BI', 300, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('SEGUE PARA A CÂMARA', 560, '#f4e3c3', -4))
    )


@scene('tesouro-vazamento-30-mil-cadastros-2026', '#1f5f5b', (60, 100, 760))
def _():
    rows = label_rows([('Cadastros expostos', '30 mil'), ('Chaves Pix', '4 mil'), ('Detectado em', '4/11'), ('Impacto financeiro', 'Nenhum')], 46, 170, 408, 64, 21, hl=(0, '#d3efeb'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'INCIDENTE DE DADOS', '#174a47', rows))
        + g(690, 130, 4, 1, tag('30 mil cadastros', 330, '#e8590c'))
        + g(1130, 90, 5, 0.9, phone(250, 500, phone_screen('ALERTA', '4 mil Pix', 'chaves expostas', '#1f5f5b', check=False)))
        + g(760, 470, -4, 1, stamp('DESCONFIE', 300, '#d63031', -7))
    )


@scene('stf-planos-economicos-adesao-2027', '#7a4a1e', (60, 100, 760))
def _():
    rows = label_rows([('Plano Bresser', '1987'), ('Plano Verão', '1989'), ('Plano Collor 2', '1991'), ('Adesão até', 'jun/2027')], 46, 170, 408, 64, 21, hl=(3, '#f1dfc6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'POUPADORES', '#5a3513', rows))
        + g(690, 130, 4, 1, tag('Caso encerrado', 330, '#2f7d4f'))
        + g(1130, 90, 5, 0.9, calendar_month('JUNHO 2027', 2, 30, marks=(3,), accent='#7a4a1e', mark_color='#d63031'))
        + g(780, 470, -4, 1, coin(80))
        + g(1000, 560, 4, 1, stamp('STF', 200, '#f4e3c3', -6))
    )


@scene('inss-mutirao-14-15-novembro-2026', '#2f6b4f', (60, 100, 760))
def _():
    rows = label_rows([('Perícia médica', '6.578'), ('Avaliação social', '1.381'), ('Total de vagas', '7.959'), ('Agendar', 'Meu INSS'), ], 46, 170, 408, 64, 21, hl=(2, '#d6efe0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MUTIRÃO DO INSS', '#1f5139', rows))
        + g(690, 130, 4, 1, tag('7.959 vagas', 330, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(14, 15), accent='#2f6b4f', mark_color='#d63031'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('MEU INSS', 'Central 135', 'agende o horário', '#2f6b4f')))
    )


@scene('black-friday-eletrodomesticos-inmetro-2026', '#3a3f8f', (60, 100, 760))
def _():
    rows = label_rows([('Geladeira', 'Freezer'), ('Ar-condicionado', 'BTUs'), ('Ventilador', 'Vazão'), ('Tensão', '127 / 220 V')], 46, 170, 408, 64, 21, hl=(3, '#dcdcf5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, '5 ERROS NA COMPRA', '#2a2e6e', rows))
        + g(690, 130, 4, 1, tag('Black Friday', 380, '#1c1c1c'))
        + g(1260, 420, 3, 0.75, gauge(200, 0.8, 'ENCE A'))
        + g(780, 470, -4, 1, stamp('COMPARE', 300, '#f4e3c3', -7))
    )


@scene('fechamento-semana-dolar-5-657-2026', '#8a6d1a', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,657'), ('Alta na semana', '2,63%'), ('Ibovespa', '172.458'), ('Alta na semana', '2,35%')], 46, 170, 408, 64, 21, hl=(1, '#f3e8c4'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 13/11', '#5f4a0e', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.3, 0.35, 0.5, 0.55, 0.7, 0.85), color='#2f9e44', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,657', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('DÓLAR +2,63% NA SEMANA', 560, '#f4e3c3', -4))
    )


@scene('diesel-importado-subvencao-1-40-encerrada-2026', '#7b2d1e', (60, 100, 760))
def _():
    rows = label_rows([('Diesel importado', 'R$ 1,40'), ('Situação', 'Encerrada'), ('Diesel rodoviário', 'R$ 2,12'), ('Situação', 'Mantida')], 46, 170, 408, 64, 21, hl=(0, '#f3d9d2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'SUBVENÇÃO POR LITRO', '#5c1f14', rows))
        + g(690, 130, 4, 1, tag('R$ 1,40 encerrado', 400, '#1c1c1c'))
        + g(1250, 470, 3, 0.8, gauge(200, 0.35, 'DIESEL'))
        + g(780, 470, -4, 1, stamp('R$ 2,12 SEGUE', 300, '#f4e3c3', -7))
        + g(1010, 700, 5, 1, coin(70))
    )


@scene('dino-5x2-transicao-8h24-2026', '#4a3f7a', (60, 100, 760))
def _():
    rows = label_rows([('Jornada semanal', '42 horas'), ('Limite por dia', '8h24'), ('Folgas por semana', '2'), ('Início', '16/12')], 46, 170, 408, 64, 21, hl=(1, '#e2dcf5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'TRANSIÇÃO 5X2', '#332a5e', rows))
        + g(690, 130, 4, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(16,), accent='#5b4aa0', mark_color='#e8590c'))
        + g(1230, 150, 6, 0.8, clock(150, 8, 24))
        + g(1010, 700, -4, 1, stamp('8H24 SEM HORA EXTRA', 520, '#f4e3c3', -4))
    )


@scene('pgdas-d-folha-12-meses-2026', '#1d6b6b', (60, 100, 760))
def _():
    rows = label_rows([('Competência', 'Em 2027'), ('Folha de salários', '12 meses'), ('Período 1', '11/2026'), ('Período 2', '12/2026')], 46, 170, 408, 64, 21, hl=(1, '#d6efec'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PGDAS-D ATUALIZADO', '#124a4a', rows))
        + g(690, 130, 4, 1, sheet(300, 380, 'FOLHA FS12', '#1d6b6b', seed=5, extra=lines(30, 120, 240, 6, seed=4)))
        + g(1060, 120, 5, 0.9, tag('Folha 12 meses', 400, '#1c1c1c'))
        + g(1010, 700, -4, 1, stamp('SIMPLES NACIONAL', 460, '#f4e3c3', -4))
    )


@scene('congresso-pln-1-receita-851-2026', '#8a3b4f', (60, 100, 760))
def _():
    rows = label_rows([('Nomeações', '851'), ('Cargos e funções', '1.821'), ('Votação', '12/11'), ('Próximo passo', 'Sanção')], 46, 170, 408, 64, 21, hl=(0, '#f3dbe1'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PLN 1/2026', '#6a2638', rows))
        + g(690, 130, 4, 1, tag('851 nomeações', 400, '#1c1c1c'))
        + g(1230, 150, 5, 0.9, pen(360))
        + g(1010, 700, -4, 1, stamp('VAI À SANÇÃO', 420, '#f4e3c3', -4))
    )


@scene('free-flow-pedagio-prazo-16-11-2026', '#5a7a1e', (60, 100, 760))
def _():
    rows = label_rows([('Passagem', 'Free flow'), ('Quitar sem multa', 'Até 16/11'), ('Autuação', 'Desde 17/11'), ('Consulta', 'CNH do Brasil')], 46, 170, 408, 64, 21, hl=(1, '#e4efcf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PEDÁGIO PENDENTE', '#3f5a12', rows))
        + g(690, 130, 4, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(16, 17), accent='#4a6a14', mark_color='#e8590c'))
        + g(1230, 150, 6, 0.8, tag('16/11', 300, '#1c1c1c'))
        + g(1010, 700, -4, 1, stamp('PRAZO SEM MULTA', 460, '#f4e3c3', -4))
    )


@scene('stf-5x2-quatro-votos-referendo-2026', '#2a4d6e', (60, 100, 760))
def _():
    rows = label_rows([('Votos a favor', '4'), ('Relator', 'Dino'), ('Término', '16/11'), ('Início 5x2', '16/12')], 46, 170, 408, 64, 21, hl=(0, '#dbe7f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'REFERENDO DA LIMINAR', '#1d3a56', rows))
        + g(690, 130, 4, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(16,), accent='#2a5a86', mark_color='#e8590c'))
        + g(1230, 150, 6, 0.8, clock(150, 8, 24))
        + g(1010, 700, -4, 1, stamp('4 VOTOS NO STF', 440, '#f4e3c3', -4))
    )


@scene('dieese-13o-399-bilhoes-2026', '#0f6b5c', (60, 100, 760))
def _():
    rows = label_rows([('Injeção na economia', 'R$ 399 bi'), ('Pessoas', '99,7 mi'), ('Valor médio', 'R$ 3.720'), ('Peso no PIB', '~3%')], 46, 170, 408, 64, 21, hl=(0, '#d3eee8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, '13º SALÁRIO: DIEESE', '#0a4a40', rows))
        + g(690, 130, 4, 1, tag('R$ 3.720 em média', 440, '#1c1c1c'))
        + g(720, 400, -5, 0.9, banknote(330, 160))
        + g(1200, 300, -6, 0.95, jar(200, 260, 0.7, '13º'))
        + g(900, 720, -4, 1, stamp('QUASE R$ 400 BI', 460, '#f4e3c3', -4))
    )


@scene('bb-lucro-3t-2026', '#1f4e79', (80, 100, 860))
def _():
    rows = label_rows([('Lucro ajustado', 'R$ 1,27 bi'), ('Queda anual', '66,5%'), ('Inadimplência agro', '6,92%'), ('Projeção 2026', 'R$ 9 a 11 bi')], 46, 170, 408, 64, 20, hl=(0, '#dbe8f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'RESULTADO 3T26', '#1f4e79', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#9db6e3'), (0.34, '#1f4e79'))) + '</g>'))
        + g(880, 320, 0, 1, gauge(170, 0.34, ''))
        + g(760, 560, -4, 1, tag('-66,5%', 300, '#d9480f'))
        + g(1230, 230, 6, 1, phone(250, 500, phone_screen('Resultado', 'R$ 1,27 bi', 'lucro do 3º trimestre', '#1f4e79', check=False)))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('enem-2026-abstencao-36', '#3a4f8a', (60, 100, 760))
def _():
    rows = label_rows([('Ausência no 2º dia', '36%'), ('Ausência no 1º dia', '32%'), ('Inscritos', '5,05 mi'), ('Gabarito', '18/11')], 46, 170, 408, 64, 21, hl=(0, '#dde3f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ENEM 2026: BALANÇO', '#27386b', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(8, 15, 18), w=520, h=520, accent='#27386b', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('gabarito 18/11', 300, '#2a7f62'))
        + g(1280, 470, 4, 1, gauge(150, 0.36, '36%'))
        + g(1180, 730, -4, 1, pen(300))
    )


@scene('stf-5x2-fux-plenario-fisico-2026', '#6b4a2a', (60, 100, 760))
def _():
    rows = label_rows([('Votos a favor', '4'), ('Julgamento', 'Plenário físico'), ('Sessão', 'Sem data'), ('Início 5x2', '16/12')], 46, 170, 408, 64, 21, hl=(1, '#f1e3d0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'JULGAMENTO INTERROMPIDO', '#4a3017', rows))
        + g(690, 130, 4, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(16,), accent='#8a5a2e', mark_color='#e8590c'))
        + g(1230, 150, 6, 0.8, clock(150, 8, 24))
        + g(1010, 700, -4, 1, stamp('SEM DATA NO STF', 440, '#f4e3c3', -4))
    )


@scene('ibc-br-3t-2026', '#36506b', (60, 100, 760))
def _():
    rows = label_rows([('3º trimestre', '-0,9%'), ('Setembro', '-0,2%'), ('Em 12 meses', '+1,4%'), ('Selic', '13,75%')], 46, 170, 408, 64, 21, hl=(0, '#dce6f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'IBC-BR: ATIVIDADE', '#243a52', rows))
        + g(690, 120, 4, 1, chart_paper(520, 360, pts=(0.8, 0.85, 0.9, 0.82, 0.6, 0.35), color='#d9480f', title='3º TRIMESTRE'))
        + g(1290, 110, 6, 1, tag('-0,9%', 260, '#d9480f'))
        + g(1200, 480, 4, 1, coins_stack(3), 'sh')
        + g(1000, 720, -4, 1, stamp('ATIVIDADE RECUA', 440, '#f4e3c3', -4))
    )


@scene('fechamento-dolar-5-77-2026', '#5a2d4f', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,77'), ('Alta no dia', '2,1%'), ('Ibovespa', '169.295'), ('Queda no dia', '1,83%')], 46, 170, 408, 64, 21, hl=(0, '#f0dcea'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 16/11', '#431f3a', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.85, 0.8, 0.82, 0.7, 0.45, 0.3), color='#d9480f', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,77', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('MAIOR DÓLAR DESDE ABR/2025', 680, '#f4e3c3', -4))
    )


@scene('perdao-mei-automatico-2026', '#2f6f6a', (60, 100, 760))
def _():
    rows = label_rows([('Dívida vencida até', '13/10/2026'), ('Perdão a partir de', '01/01/2027'), ('DAS em dia', 'jan a jun/2027'), ('Pedido', 'não precisa')], 46, 170, 408, 64, 21, hl=(3, '#d6efe9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PERDÃO DO MEI', '#1f4f4b', rows))
        + g(690, 130, 4, 1, boleto(520, 230, 'DAS-MEI', '#1f4f4b', 'JAN A JUN/2027'))
        + g(1290, 110, 6, 1, tag('01/01/2027', 300, '#e8a317'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -4, 1, stamp('SEM PEDIDO', 380, '#f4e3c3', -4))
    )


@scene('chuva-inmet-17-novembro-2026', '#2b4a66', (60, 100, 760))
def _():
    rows = label_rows([('Data', '17/11/2026'), ('Aviso laranja', 'BA, TO e GO'), ('Aviso amarelo', 'MG, ES e Sul'), ('Granizo', 'PR, SC e RS')], 46, 170, 408, 64, 21, hl=(1, '#ffe3c2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AVISOS DO INMET', '#1d3347', rows))
        + g(690, 130, 4, 1, calendar_month('NOVEMBRO', 0, 30, marks=(17,), w=520, h=520, accent='#2f6f9f', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('17/11', 260, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('CHUVA INTENSA', 440, '#f4e3c3', -4))
    )


@scene('abono-sem-sacar-28-12', '#0b7285', (80, 100, 860))
def _():
    rows = label_rows([('Sem sacar', '276.831'), ('Disponível', 'R$ 304,8 mi'), ('Teto de renda', 'R$ 2.766'), ('Saque até', '28/12')], 46, 170, 408, 64, 20, hl=(3, '#c5f6fa'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ABONO SALARIAL 2026', '#0b7285', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(28,), w=460, h=500, accent='#0b7285', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, phone(250, 500, phone_screen('Carteira de Trabalho', 'CONSULTAR', 'abono disponível', '#0b7285')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('receita-boa-fe-cbs', '#2f4858', (80, 90, 860))
def _():
    rows = label_rows([('Documentos testados', '35 bi'), ('Com CBS/IBS', '+70%'), ('Empresas no piloto', '500'), ('Pequenas mapeadas', '1,1 mi')], 46, 170, 408, 64, 20, hl=(0, '#d8f3dc'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'NOTA FISCAL', '#2f4858', rows))
        + g(700, 110, 5, 1, sheet(380, 470, 'APURAÇÃO ASSISTIDA', '#2d6a4f', seed=5, extra=lines(40, 140, 300, 6, seed=4)))
        + g(1160, 330, 8, 1, stamp('BOA-FÉ', 360, '#95d5b2', -8))
        + g(1100, 560, -4, 1, pen(330, '#c0392b'), 'shs')
    )


def supplement_bottle(color='#1d7a8c', label='SUPLEMENTO'):
    return (f'<rect x="40" y="0" width="120" height="50" rx="10" fill="#2b2f36"/>'
            f'<rect x="10" y="40" width="180" height="270" rx="34" fill="{color}"/>'
            f'<rect x="10" y="110" width="180" height="130" fill="#fff"/>'
            f'<text x="100" y="182" font-size="21" font-weight="800" text-anchor="middle" fill="{color}">{label}</text>')


@scene('anvisa-suplementos-suspensos', '#8c2f39', (420, 90, 860))
def _():
    rows = label_rows([('Empresas', '3'), ('Produtos', 'recolhimento'), ('Resolução', 'RE 4.500'), ('Data', '16/11/2026')], 46, 170, 408, 64, 20, hl=(2, '#ffe3e3'))
    return (
        g(100, 150, -6, 1, supplement_bottle('#1d7a8c', 'CÁPSULAS'))
        + g(380, 230, 5, 1, supplement_bottle('#7a4fa3', 'SPRAY'))
        + g(760, 100, 3, 1, doc(500, 580, 'ANVISA RESOLUÇÃO', '#8c2f39', rows))
        + g(1290, 110, 6, 1, box(260, 200))
        + g(1230, 600, -6, 1, stamp('SUSPENSO', 330, '#fff3bf', -8))
    )


@scene('fies-pre-selecionados-validacao', '#5b4b8a', (60, 100, 740))
def _():
    rows = label_rows([('Resultado', '16/11'), ('Validar dados até', '18/11'), ('Lista de espera', '25 a 30/11'), ('Vagas', '50 mil')], 46, 170, 408, 64, 21, hl=(1, '#e6def5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FIES: PRÉ-SELECIONADOS', '#4a3b78', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (18,), w=470, h=500, accent='#4a3b78', mark_color='#e8590c'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Acesso Único', 'Fies', 'pré-selecionado', '#4a3b78')))
        + g(1000, 660, -4, 1, stamp('VALIDAR', 300, '#ffe8a3', -6))
    )


@scene('dosimetria-pedido-pauta-stf-2026', '#355c5a', (60, 100, 740))
def _():
    rows = label_rows([('Lei', '15.402/2026'), ('Ações', 'ADI 7966 e 7967'), ('Relator', 'Moraes'), ('Situação', 'suspensa'), ('Pedido', '17/11/2026')], 46, 170, 408, 62, 20, hl=(3, '#ffe3d6'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'LEI DA DOSIMETRIA', '#2b4a48', rows))
        + g(660, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (17,), w=470, h=500, accent='#2b4a48', mark_color='#e8590c'))
        + g(1230, 170, 6, 1, sheet(300, 400, 'PAUTA DO PLENÁRIO', '#2b4a48', seed=4, extra=lines(30, 130, 240, 6, seed=5)))
        + g(960, 640, -4, 1, stamp('SUSPENSA', 320, '#ffe8a3', -6))
    )


@scene('mp-1379-credito-exportadores-sancao-2026', '#1f5f7a', (60, 100, 760))
def _():
    rows = label_rows([('Plano', 'Brasil Soberano'), ('Acréscimo', 'R$ 13,5 bi'), ('Valor original', 'R$ 15 bi'), ('Aprovada em', '17/11'), ('Próximo passo', 'sanção')], 46, 170, 408, 62, 20, hl=(1, '#d5e8f0'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'MP 1.379/2026', '#164a5f', rows))
        + g(660, 150, 4, 1, box(420, 320))
        + g(1230, 130, 6, 1, tag('VAI À SANÇÃO', 320, '#2b8a3e'))
        + g(1000, 560, -4, 1, coins_stack(5), 'sh')
        + g(1180, 690, -5, 1, stamp('PLV 15/2026', 320, '#d63031', -6))
    )


@scene('fechamento-dolar-5-78-2026', '#2d4a6b', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,78'), ('Alta no dia', '0,09%'), ('Ibovespa', '169.817'), ('Alta no dia', '0,31%')], 46, 170, 408, 64, 21, hl=(2, '#d9e4f2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 17/11', '#1f3650', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.4, 0.3, 0.35, 0.5, 0.45, 0.55), color='#2b8a3e', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,78', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('AJUSTE FISCAL: 18/11', 600, '#f4e3c3', -4))
    )


@scene('cbs-8-5-cae-senado-2026', '#4a3f6b', (60, 100, 760))
def _():
    rows = label_rows([('Alíquota efetiva (Fazenda)', '8,5%'), ('Referência do TCU', '11,3%'), ('Prazo do Senado', '15/12'), ('Cashback em 2027', 'R$ 10 bi'), ('Início da CBS', 'jan/2027')], 46, 170, 408, 62, 19, hl=(0, '#e4defa'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'CBS NO SENADO', '#33295a', rows))
        + g(660, 130, 4, 1, calendar_month('DEZEMBRO', 2, 31, (15,), w=470, h=500, accent='#33295a', mark_color='#e8590c'))
        + g(1230, 120, 6, 1, calculator(260, 360))
        + g(1020, 640, -4, 1, tag('EFETIVA 8,5%', 380, '#e8590c'))
    )


@scene('prisma-fiscal-novembro-2026', '#3d5a80', (60, 100, 760))
def _():
    rows = label_rows([('Déficit 2026 (mediana)', 'R$ 53,369 bi'), ('Déficit 2027 (mediana)', 'R$ 45,288 bi'), ('Dívida bruta 2026', '83,41% do PIB'), ('Dívida bruta 2027', '87,31% do PIB'), ('Divulgado em', '16/11')], 46, 170, 408, 62, 19, hl=(0, '#dbe6f4'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'PRISMA FISCAL', '#2c4468', rows))
        + g(660, 130, 4, 1, chart_paper(480, 360, pts=(0.3, 0.4, 0.5, 0.55, 0.7, 0.8), color='#e03131', title='DÍVIDA / PIB'))
        + g(1230, 120, 6, 1, calculator(260, 360))
        + g(1000, 640, -4, 1, tag('DÉFICIT R$ 53,4 BI', 420, '#e8590c'))
    )


@scene('implantes-cirurgicos-lei-sancao-2026', '#2f7a72', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 6.683/2025'), ('Aprovado no Senado', '12/11'), ('Relatora', 'Mara Gabrilli'), ('Fiscalização', 'Anvisa'), ('Próximo passo', 'sanção')], 46, 170, 408, 62, 19, hl=(4, '#d6efe9'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'IMPLANTES CIRÚRGICOS', '#1f5c55', rows))
        + g(660, 150, 4, 1, box(420, 320))
        + g(1230, 130, 6, 1, tag('VAI À SANÇÃO', 320, '#2b8a3e'))
        + g(1040, 600, -4, 1, pen(360, '#1f5c55'))
        + g(1200, 690, -5, 1, stamp('AUTORIZAÇÃO PRÉVIA', 460, '#d63031', -6))
    )


@scene('dino-5x2-julgamento-merito-2026', '#2f6b5b', (60, 100, 760))
def _():
    rows = label_rows([('Relator', 'Dino'), ('Julgamento', 'Direto no mérito'), ('Liminar', 'Em vigor'), ('Plenário físico', 'Sem data'), ('Início 5x2', '16/12')], 46, 170, 408, 62, 19, hl=(1, '#d8eee6'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'ESCALA 5X2 NO STF', '#1f4f43', rows))
        + g(660, 130, 4, 1, calendar_month('DEZEMBRO', 2, 31, (16,), w=470, h=500, accent='#1f4f43', mark_color='#e8590c'))
        + g(1230, 120, 6, 1, clock(130, 10, 40))
        + g(1020, 640, -4, 1, tag('NO MÉRITO', 300, '#e8590c'))
    )


@scene('ajuste-fiscal-destaques-remarcados-2026', '#6b4f2f', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PLP 299/2026'), ('Texto principal', '12/11'), ('Placar', '45 a 31'), ('Pontos pendentes', '4'), ('Nova data', '18/11')], 46, 170, 408, 62, 19, hl=(4, '#efe3d0'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'AJUSTE FISCAL', '#4a3519', rows))
        + g(660, 130, 4, 1, calendar_month('NOVEMBRO', 0, 30, (18,), w=470, h=500, accent='#4a3519', mark_color='#e8590c'))
        + g(1230, 120, 6, 1, clock(130, 10, 40))
        + g(1020, 640, -4, 1, tag('DESTAQUES 18/11', 360, '#e8590c'))
    )


@scene('enem-2026-gabarito-oficial', '#2f6f5e', (60, 100, 760))
def _():
    rows = label_rows([('Questões no 1º dia', '90'), ('Questões no 2º dia', '90'), ('Pedido de reaplicação', 'até 20/11'), ('Notas', '18/01/2027')], 46, 170, 408, 64, 21, hl=(3, '#d9efe6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ENEM 2026: GABARITO', '#1f4f42', rows))
        + g(690, 120, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(18,), w=520, h=520, accent='#1f4f42', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('notas 18/01', 300, '#e8590c'))
        + g(1200, 520, 4, 1, pen(300))
        + g(1000, 720, -4, 1, stamp('GABARITO LIBERADO', 460, '#d9efe6', -4))
    )


@scene('bancos-fecham-20-novembro-2026', '#2f4f7f', (50, 100, 740))
def _():
    rows = label_rows([('Agências', 'fechadas 20/11'), ('Boleto de 20/11', 'paga em 23/11'), ('Pix', '24 horas'), ('Tributos', 'pagar antes')], 46, 170, 408, 64, 21, hl=(0, '#d9e3f2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FERIADO BANCÁRIO', '#2f4f7f', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (20,), w=470, h=500, accent='#2f4f7f', mark_color='#d9643a'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Pix', '24 horas', 'inclusive no feriado', '#2f4f7f')))
        + g(1000, 640, -4, 1, boleto(400, 190, 'BOLETO', '#2f4f7f', 'vence 20/11'))
    )


@scene('dolar-fecha-5-87-18-novembro-2026', '#7a2e1d', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (venda)', 'R$ 5,8667'), ('Alta no dia', '1,46%'), ('Fechamento de 17/11', 'R$ 5,782'), ('Maior desde', '15/04/2025')], 46, 170, 408, 64, 21, hl=(0, '#f2d9d0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 18/11', '#7a2e1d', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.2, 0.25, 0.3, 0.4, 0.55, 0.9), color='#c0392b', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('R$ 5,87', 280, '#2b6cb0'))
        + g(1300, 480, -4, 1, banknote(300, 150))
    )


@scene('pe-de-meia-parcela-extra-enem-2026', '#3d6b4f', (50, 100, 740))
def _():
    rows = label_rows([('Parcela extra', 'R$ 200'), ('Beneficiários', '1,2 milhão'), ('Provas do Enem', '8 e 15/11'), ('Repasse previsto', '22/02 a 1/03')], 46, 170, 408, 64, 21, hl=(0, '#dcebe1'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PÉ-DE-MEIA', '#3d6b4f', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (8, 15), w=470, h=500, accent='#3d6b4f', mark_color='#d9643a'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Parcela extra', 'R$ 200', 'previsão para 2027', '#3d6b4f')))
        + g(1000, 640, -4, 1, banknote(330, 160, value='R$ 200'))
        + g(1480, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('senado-conclui-ajuste-fiscal-18-11-2026', '#2d5a6b', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PLP 299/2026'), ('Destaques rejeitados', '3'), ('Lei Kandir 2028 a 2030', 'R$ 2 bi/ano'), ('Teto de gastos', '2% acima da inflação'), ('Próxima etapa', 'Câmara')], 46, 170, 408, 62, 19, hl=(2, '#d6eaf0'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'AJUSTE FISCAL', '#1d3f4c', rows))
        + g(660, 130, 4, 1, chart_paper(480, 360, pts=(0.9, 0.8, 0.7, 0.55, 0.45, 0.35), color='#2f9e44', title='DESPESAS'))
        + g(1260, 120, 6, 1, tag('VAI À CÂMARA', 320, '#e8590c'))
        + g(1300, 500, -4, 1, coin(70))
        + g(1000, 700, -5, 1, stamp('SENADO CONCLUI', 460, '#d6eaf0', -4))
    )


@scene('camara-sessao-ajuste-fiscal-23-11-2026', '#4b5a3a', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PLP 299/2026'), ('Relator', 'Mauro Benevides Filho'), ('Sessão extraordinária', 'segunda-feira'), ('Origem', 'aprovado no Senado'), ('Depois da Câmara', 'sanção')], 46, 170, 408, 62, 19, hl=(2, '#e3ead8'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'AJUSTE FISCAL NA CÂMARA', '#2f3b23', rows))
        + g(660, 110, 4, 1, calendar_month('NOVEMBRO', 0, 30, (23,), w=470, h=500, accent='#4b5a3a', mark_color='#e8590c'))
        + g(1260, 120, 6, 1, tag('VOTAÇÃO', 320, '#e8590c'))
        + g(1000, 700, -5, 1, stamp('VAI A PLENÁRIO', 460, '#e3ead8', -4))
    )


def utility_pole(h=620):
    out = f'<rect x="-14" y="0" width="28" height="{h}" rx="6" fill="#8a6a45"/>'
    out += '<rect x="-150" y="70" width="300" height="20" rx="6" fill="#7a5c3a"/><rect x="-110" y="190" width="220" height="16" rx="6" fill="#7a5c3a"/>'
    for x in (-130, -60, 60, 130):
        out += f'<rect x="{x - 7}" y="52" width="14" height="22" rx="4" fill="#cfd6d3"/>'
    out += '<path d="M-130 52 Q-300 120 -430 70 M-60 52 Q-200 150 -330 110 M60 52 Q200 150 330 110 M130 52 Q300 120 430 70" stroke="#1f2a30" stroke-width="5" fill="none"/>'
    out += '<path d="M-100 198 Q-260 270 -400 230 M100 198 Q260 270 400 230" stroke="#2c7a8c" stroke-width="8" fill="none"/>'
    return out


@scene('postes-pl-3220-2026', '#2f6f8f', (80, 100, 860))
def _():
    rows = label_rows([('Cabos sem contrato', '180 dias'), ('Regularização', 'até 5 anos'), ('Contratos acima do teto', '18 meses'), ('Próxima etapa', 'sanção')], 46, 170, 408, 64, 21, hl=(0, '#d6e8f0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PL 3.220/2019: POSTES', '#2f6f8f', rows))
        + g(1000, 60, 2, 1, utility_pole())
        + g(760, 640, -3, 1, tag('180 dias', 280, '#e8590c'), 'shs')
    )


@scene('previdencia-contribuintes-68-7-milhoes-2026', '#7a5c1e', (80, 100, 860))
def _():
    rows = label_rows([('Contribuintes em set/2026', '68,7 milhões'), ('Melhor resultado desde', '2012'), ('Pesquisa', 'PNAD Contínua'), ('Divulgação', '18/11')], 46, 170, 408, 64, 20, hl=(0, '#f2e6c4'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PREVIDÊNCIA: CONTRIBUINTES', '#7a5c1e', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.6, '#e0cc96'), (0.8, '#c4a24d'), (1.0, '#7a5c1e'))) + '</g>'))
        + g(720, 120, 5, 1, booklet(300, 420))
        + g(1230, 200, 7, 1, phone(250, 500, phone_screen('Meu INSS', '68,7 mi', 'contribuintes', '#7a5c1e')))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('sarampo-brasil-livre-2026', '#7a3b4a', (80, 100, 860))
def _():
    rows = label_rows([('Casos confirmados em 2026', '70'), ('Casos no pico de 2019', '21,7 mil'), ('Vacina tríplice viral', '12 meses a 59 anos'), ('Reconhecimento da OPAS', '17/11')], 46, 170, 408, 64, 19, hl=(0, '#f0d9de'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'SARAMPO: BRASIL', '#7a3b4a', rows))
        + g(720, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (4, 7, 17), w=470, h=500, accent='#7a3b4a', mark_color='#e8590c'))
        + g(1280, 180, 6, 1, phone(250, 500, phone_screen('Vacina grátis', 'SUS', 'tríplice viral', '#7a3b4a')))
        + g(1000, 700, -4, 1, tag('70 casos', 280, '#e8590c'), 'shs')
    )


@scene('pnad-desemprego-ufs-3-trimestre-2026', '#2d6a6a', (80, 100, 860))
def _():
    rows = label_rows([('Pernambuco', '8,6%'), ('Bahia', '7,1%'), ('Brasil', '5,2%'), ('Santa Catarina', '2,2%')], 46, 170, 408, 64, 21, hl=(0, '#d3e8e8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'DESEMPREGO POR UF', '#2d6a6a', rows))
        + g(720, 130, 5, 1, doc(470, 500, '3º TRIMESTRE DE 2026', '#2d6a6a', '<g transform="translate(30 150)">' + chart_paper(410, 280, bars=((0.25, '#a9cfcf'), (0.45, '#6fa8a8'), (0.8, '#2d6a6a'), (1.0, '#e8590c'))) + '</g>'))
        + g(1280, 180, 6, 1, phone(250, 500, phone_screen('IBGE', '8 UFs', 'com queda', '#2d6a6a')))
        + g(1000, 700, -4, 1, tag('5,2%', 280, '#e8590c'), 'shs')
    )


@scene('bc-leilao-us-1-bi-19-novembro-2026', '#4a2d6b', (60, 100, 760))
def _():
    rows = label_rows([('Leilão à vista', 'US$ 1 bilhão'), ('Taxa de corte', 'R$ 5,86'), ('Máxima do dia', 'R$ 5,9287'), ('Dólar às 13h02', 'R$ 5,908')], 46, 170, 408, 64, 21, hl=(0, '#e6dcf0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BC NO CÂMBIO 19/11', '#4a2d6b', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.3, 0.45, 0.9, 0.6, 0.4, 0.55), color='#6c3fa0', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('US$ 1 bi', 280, '#2b6cb0'))
        + g(1300, 480, -4, 1, banknote(300, 150, value='US$'))
    )


@scene('inss-agencias-fechadas-20-novembro-2026', '#256a6a', (50, 100, 740))
def _():
    rows = label_rows([('Agências do INSS', 'fechadas 20/11'), ('Meu INSS', '24 horas'), ('Central 135', 'só eletrônico'), ('Volta do atendimento', '23/11')], 46, 170, 408, 64, 21, hl=(0, '#d6ecec'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FERIADO 20/11', '#256a6a', rows))
        + g(640, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (20,), w=470, h=500, accent='#256a6a', mark_color='#d9643a'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Meu INSS', '24 horas', 'inclusive no feriado', '#256a6a')))
        + g(1000, 640, -4, 1, stamp('FECHADO', 260, '#d63031'))
    )


@scene('decreto-5x2-divisor-hora-extra-19-novembro-2026', '#7a4a1f', (60, 100, 760))
def _():
    rows = label_rows([('Divisor hoje (44h)', '220'), ('Divisor 16/12 (42h)', '210'), ('Divisor dez/2027 (40h)', '200'), ('Hora de R$ 3.000', 'R$ 14,29')], 46, 170, 408, 64, 21, hl=(1, '#f3e0cc'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'HORA EXTRA 5x2', '#7a4a1f', rows))
        + g(690, 130, 5, 1, calendar_month('DEZEMBRO', 2, 31, (16,), w=470, h=500, accent='#7a4a1f', mark_color='#d9643a'))
        + g(1290, 150, 6, 1, tag('42h', 280, '#2b6cb0'))
        + g(1300, 480, -4, 1, banknote(300, 150, value='R$'))
    )


@scene('dolar-fecha-5-93-19-novembro-2026', '#1f4d5c', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (venda)', 'R$ 5,93'), ('Alta no dia', '1,1%'), ('Fechamento de 18/11', 'R$ 5,8677'), ('Ibovespa', '166.231 pts')], 46, 170, 408, 64, 21, hl=(0, '#d3e6ec'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 19/11', '#1f4d5c', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.25, 0.35, 0.45, 0.6, 0.75, 0.95), color='#c0392b', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('R$ 5,93', 280, '#2b6cb0'))
        + g(1300, 480, -4, 1, banknote(300, 150, value='US$'))
    )


@scene('senacon-black-friday-notificacao', '#8a3b2e', (60, 100, 760))
def _():
    rows = label_rows([('Notificados', '5 + IDV'), ('Prazo para responder', '72 horas'), ('Notificação', '16/11'), ('Black Friday', '27/11')], 46, 170, 408, 64, 21, hl=(1, '#f6dcd5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'NOTIFICAÇÃO', '#8a3b2e', rows))
        + g(690, 130, 5, 1, calendar_month('NOVEMBRO', 0, 30, (27,), w=470, h=500, accent='#8a3b2e', mark_color='#f2b134'))
        + g(1290, 150, 6, 1, tag('72 h', 280, '#2b6cb0'))
        + g(1280, 470, -4, 1, box(380, 300))
        + g(1000, 650, -4, 1, stamp('RESPONDER', 280, '#d63031'))
    )


@scene('processo-seletivo-resultado-30-dias-pl-7195', '#2f5d50', (60, 100, 760))
def _():
    rows = label_rows([('Aviso ao candidato', 'até 30 dias'), ('Meio', 'eletrônico'), ('1ª infração', 'advertência'), ('Reincidência', 'multa')], 46, 170, 408, 64, 21, hl=(0, '#d8e8e2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PROCESSO SELETIVO', '#2f5d50', rows))
        + g(690, 130, 5, 1, calendar_month('DEZEMBRO', 2, 31, (10,), w=470, h=500, accent='#2f5d50', mark_color='#d9643a'))
        + g(1290, 150, 6, 1, tag('30 dias', 280, '#2b6cb0'))
        + g(1280, 470, -4, 1, envelope(380, 240))
    )


@scene('orcamento-2027', '#274c77', (120, 120, 820))
def _():
    return (
        g(160, 130, -4, 1, doc(470, 580, 'ORÇAMENTO 2027', '#274c77', label_rows([('Emendas de comissão', 'R$ 85,9 bi'), ('Prazo de emendas', '23/11'), ('Congresso', '17/12')], 46, 150, 378, 54, 19, hl=(0, '#fff3bf')) + lines(46, 330, 378, 7, seed=41)))
        + g(760, 140, 8, 1, calendar_month('DEZEMBRO', 2, 31, marks=(17,), w=440, h=500, accent='#274c77', mark_color='#e63946'))
        + g(1300, 260, 0, 1, coins_stack(5), 'sh')
        + g(1330, 600, -8, 1, folder(300, 220, '#e9b949', 'PLOA'), 'sh')
    )


@scene('mega-da-virada', '#5a3d8a', (90, 110, 760))
def _():
    rows = label_rows([('Aposta simples', 'R$ 6'), ('Apostas até', '31/12'), ('Sorteio', '01/01/2027')], 46, 150, 378, 56, 20, hl=(0, '#ffe9a8'))
    return (
        g(110, 120, -4, 1, doc(480, 580, 'MEGA DA VIRADA', '#5a3d8a', rows + lines(46, 360, 378, 6, seed=52)))
        + g(760, 150, 7, 1, calendar_month('DEZEMBRO', 2, 31, marks=(31,), w=440, h=500, accent='#5a3d8a', mark_color='#e9b949'))
        + g(1320, 230, 0, 1, coins_stack(5), 'sh')
        + g(1360, 560, -10, 1, tag('R$ 6', 230, '#2a9d8f'), 'sh')
    )


@scene('inmet-feriado-20-23-novembro-2026', '#35506b', (60, 100, 760))
def _():
    rows = label_rows([('Período', '20 a 23/11'), ('Aviso laranja (20/11)', 'Sul, SP, MS e BA'), ('Chuva em 24 h', 'acima de 70 mm'), ('Calor', 'todas as regiões')], 46, 170, 408, 64, 20, hl=(1, '#ffe3c2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PREVISÃO DO INMET', '#1d3347', rows))
        + g(690, 130, 4, 1, calendar_month('NOVEMBRO', 0, 30, marks=(20, 21, 22, 23), w=520, h=520, accent='#2f6f9f', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('20 a 23/11', 300, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('TEMPESTADES', 440, '#f4e3c3', -4))
    )


@scene('cannabis-medicinal-1-milhao-2026', '#2f5d50', (60, 100, 760))
def _():
    rows = label_rows([('Pacientes em 2026', '1,1 milhão'), ('Em 2025', '873 mil'), ('Frasco na farmácia', 'R$ 650'), ('Frasco importado', 'R$ 556'), ('Frasco de associação', 'R$ 352')], 46, 170, 408, 62, 19, hl=(0, '#d8f3dc'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'ACESSO À CANNABIS', '#24473d', rows))
        + g(700, 150, 5, 1, supplement_bottle('#2b8a3e', 'ÓLEO'))
        + g(1100, 180, 0, 1, coin(90))
        + g(1020, 520, -5, 1, tag('1,1 MILHÃO', 380, '#e8590c'))
    )


@scene('escolas-ferias-2027-copa-feminina', '#3a6ea5', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 3.481/2026'), ('Senado aprovou', '18/11'), ('Lei de junho', '24/6 a 25/7'), ('Próximo passo', 'sanção')], 46, 170, 408, 64, 20, hl=(0, '#dbe9ff'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CALENDÁRIO ESCOLAR 2027', '#244a75', rows))
        + g(690, 130, 4, 1, calendar_month('JUNHO', 2, 30, marks=(24, 25, 26, 27, 28, 29, 30), w=520, h=520, accent='#3a6ea5', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('24/6 a 25/7', 300, '#2a9d8f'))
        + g(1010, 760, -4, 1, stamp('VAI À SANÇÃO', 440, '#f4e3c3', -4))
    )


@scene('inss-folha-dezembro-2026', '#7a4b8f', (60, 100, 760))
def _():
    rows = label_rows([('Folha de dezembro', 'INSS 2026'), ('Primeira data', '22/12'), ('Última data', '8/1'), ('Até 1 mínimo', 'finais 1 a 0'), ('Acima do mínimo', 'a partir de 4/1')], 46, 170, 408, 62, 19, hl=(1, '#efe1f5'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'PAGAMENTO INSS', '#5b3470', rows))
        + g(690, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(22, 23, 28, 29, 30), w=520, h=520, accent='#7a4b8f', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('22/12 a 8/1', 300, '#2a9d8f'))
        + g(1010, 760, -4, 1, stamp('CALENDÁRIO', 440, '#f4e3c3', -4))
    )


@scene('receita-opcoes-simples-ibs-cbs-2027', '#1f6f78', (60, 100, 760))
def _():
    rows = label_rows([('Pedidos Simples', '657.355'), ('Deferidos', '376.551'), ('Indeferidos', '280.804'), ('Regime regular', '1.090.080'), ('Cancelar até', '20/12')], 46, 170, 408, 62, 19, hl=(4, '#d3f0f2'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'OPÇÕES PARA 2027', '#14525a', rows))
        + g(690, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(20,), w=520, h=520, accent='#1f6f78', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('até 20/12', 300, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('CANCELAMENTO', 440, '#f4e3c3', -4))
    )


@scene('cmn-estatistica-fiscal-bancos-2028', '#3d5a80', (60, 100, 760))
def _():
    rows = label_rows([('Norma', 'Res. CMN 5.345'), ('Aprovada em', '19/11/2026'), ('Envio mensal', 'desde 1/1/2028'), ('Quem envia', 'bancos e afins'), ('Recebe', 'Banco Central')], 46, 170, 408, 62, 19, hl=(2, '#dde7f4'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'DADOS DE TRIBUTOS', '#2b4260', rows))
        + g(690, 130, 4, 1, calendar_month('JANEIRO 2028', 6, 31, marks=(1,), w=520, h=520, accent='#3d5a80', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('1º/1/2028', 300, '#2a9d8f'))
        + g(1010, 760, -4, 1, stamp('ENVIO MENSAL', 440, '#f4e3c3', -4))
    )


@scene('dosimetria-julgamento-4-dezembro-2026', '#3f4f6b', (60, 100, 760))
def _():
    rows = label_rows([('Lei', '15.402/2026'), ('Ações', '4 no STF'), ('Formato', 'plenário virtual'), ('Data', '4/12/2026'), ('Situação', 'suspensa')], 46, 170, 408, 62, 19, hl=(3, '#dde4f2'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'LEI DA DOSIMETRIA', '#2d3a52', rows))
        + g(690, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4,), w=520, h=520, accent='#3f4f6b', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('4/12', 260, '#2a9d8f'))
        + g(1010, 760, -4, 1, stamp('PLENÁRIO VIRTUAL', 440, '#f4e3c3', -4))
    )


@scene('covid-doses-adicionais-estados-2026', '#3f5d7a', (60, 100, 760))
def _():
    rows = label_rows([('São Paulo', '+ de 500 mil'), ('Rio de Janeiro', '350 mil'), ('Minas Gerais', '290 mil'), ('Rio Grande do Sul', '140 mil'), ('Paraná', 'cerca de 50 mil')], 46, 170, 408, 62, 19, hl=(0, '#dce6f1'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'DOSES ADICIONAIS', '#2c4660', rows))
        + g(690, 130, 4, 1, phone(250, 500, phone_screen('Vacina grátis', 'SUS', 'Covid-19', '#3f5d7a')))
        + g(1130, 110, 6, 1, tag('7,6 mi aplicadas', 340, '#2a9d8f'))
        + g(1010, 760, -4, 1, stamp('ENTREGA GRADUAL', 440, '#f4e3c3', -4))
    )


@scene('tupancireta-temporal-calamidade-2026', '#4a5d6e', (60, 100, 760))
def _():
    rows = label_rows([('Pessoas afetadas', '25.123'), ('Desalojadas', '19.854'), ('Feridos', '265'), ('Mortes confirmadas', '5')], 46, 170, 408, 64, 20, hl=(0, '#ffe3c2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BALANÇO DA DEFESA CIVIL', '#2f3f4e', rows))
        + g(1000, 470, 3, 1, house(1.3, '#f1dcc0', '#b5543a'))
        + g(1180, 110, 6, 1, tag('Calamidade', 300, '#e8590c'))
        + g(700, 760, -4, 1, stamp('TUPANCIRETÃ (RS)', 460, '#f4e3c3', -4))
    )


@scene('ipca15-novembro-divulgacao-2026', '#2f6b5e', (60, 100, 760))
def _():
    rows = label_rows([('Divulgação', '26/11/2026'), ('Coleta', '15/10 a 16/11'), ('Mês anterior', '0,32%'), ('12 meses (out.)', '4,62%'), ('Teto da meta', '4,5%')], 46, 170, 408, 62, 19, hl=(0, '#d9efe8'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'IPCA-15 NOVEMBRO', '#1f4d43', rows))
        + g(690, 130, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(26,), w=520, h=520, accent='#2f6b5e', mark_color='#e9b949'))
        + g(1290, 110, 6, 1, tag('26/11', 260, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('PRÉVIA DA INFLAÇÃO', 440, '#f4e3c3', -4))
    )


@scene('reparacao-crime-sexual-20-anos', '#5b4a8a', (80, 100, 860))
def _():
    rows = label_rows([('Prazo atual', '3 anos'), ('Prazo aprovado', '20 anos'), ('Contagem', 'a partir dos 18'), ('Projeto', 'PL 4.186/2021')], 46, 170, 408, 64, 21, hl=(1, '#e6e0f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'REPARAÇÃO CIVIL', '#5b4a8a', rows))
        + g(700, 90, 5, 1, calendar_month('PRAZO', 0, 30, marks=(18,), w=460, h=500, accent='#5b4a8a', mark_color='#e8590c'))
        + g(1320, 210, 6, 1, clock(110, 10, 0))
        + g(1190, 560, -4, 1, tag('20 ANOS', 300, '#e8590c'))
    )


@scene('focus-23-novembro-2026', '#1f5f5b', (50, 100, 740))
def _():
    rows = label_rows([('IPCA 2026', '5,15%'), ('IPCA 2027', '5,12%'), ('Selic fim de 2027', '13,00%'), ('Dólar fim de 2026', 'R$ 5,55')], 46, 170, 408, 64, 21, hl=(3, '#d7ecea'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM FOCUS 23/11', '#174744', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23,), w=520, h=520, accent='#174744', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('R$ 5,55', 260, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('estatuto-do-aprendiz-senado-24-11', '#2b5d8a', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 6.461/2019'), ('Idade', '14 a 24 anos'), ('Cota das empresas', '5% a 15%'), ('Votação no Senado', '24/11, 14h')], 46, 170, 408, 64, 20, hl=(3, '#d6e6f5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ESTATUTO DO APRENDIZ', '#1d4468', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(24,), w=520, h=520, accent='#1d4468', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('24/11', 260, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('boletim-macrofiscal-novembro-2026', '#7a4b2a', (50, 100, 740))
def _():
    rows = label_rows([('PIB 2027', '1,8%'), ('IPCA 2026', '5,3%'), ('IPCA 2027', '4,5%'), ('Brent 2027', 'US$ 95,20')], 46, 170, 408, 64, 21, hl=(0, '#f3e1d0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM MACROFISCAL', '#5a3519', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23,), w=520, h=520, accent='#5a3519', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('PIB 1,8%', 280, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('pe-de-meia-parcela-23-11', '#5a4fa0', (50, 100, 740))
def _():
    rows = label_rows([('Parcela', 'R$ 200'), ('Frequência de', 'setembro'), ('Mínimo de presença', '80%'), ('Depósitos', '23 a 30/11')], 46, 170, 408, 64, 21, hl=(0, '#e4e0f5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PÉ-DE-MEIA', '#3e3580', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23, 30), w=520, h=520, accent='#3e3580', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('R$ 200', 260, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(4), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('pe-de-meia-parcela-21-12', '#3f6f8f', (50, 100, 740))
def _():
    rows = label_rows([('Parcela', 'R$ 200'), ('Parcela do ano', '9ª de 9'), ('Mínimo de presença', '80%'), ('Depósitos', '21 a 28/12')], 46, 170, 408, 64, 21, hl=(3, '#dcebf5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PÉ-DE-MEIA', '#2a526b', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(21, 24, 28), w=520, h=520, accent='#2a526b', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('21 a 28/12', 300, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(4), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('restituicao-ir-lote-residual-30-11', '#2f6f6a', (50, 100, 740))
def _():
    rows = label_rows([('Restituições', '223.793'), ('Valor total', 'R$ 666,3 mi'), ('Consulta', 'desde 23/11'), ('Crédito', '30/11')], 46, 170, 408, 64, 21, hl=(3, '#d4ebe8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'LOTE RESIDUAL IRPF 2026', '#1f4f4b', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(30,), w=520, h=520, accent='#1f4f4b', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('30/11', 260, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('fechamento-dolar-5-92-2026', '#35506b', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,92'), ('Queda no dia', '0,14%'), ('Ibovespa', '164.796'), ('Queda no dia', '0,95%')], 46, 170, 408, 64, 21, hl=(0, '#dde8f2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 23/11', '#223a52', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.5, 0.45, 0.4, 0.3, 0.25, 0.2), color='#c92a2a', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,92', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('DÓLAR TOCOU R$ 6', 560, '#f4e3c3', -4))
    )


@scene('fechamento-dolar-5-91-2026', '#2f5d62', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,91'), ('Queda no dia', '0,26%'), ('Ibovespa', '164.090'), ('Queda no dia', '0,43%')], 46, 170, 408, 64, 21, hl=(0, '#dcecee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 24/11', '#1f4044', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.5, 0.35, 0.4, 0.3, 0.32, 0.25), color='#c92a2a', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,91', 280, '#e8590c'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('VALE CAIU 5,5%', 560, '#f4e3c3', -4))
    )


@scene('camara-aprova-ajuste-fiscal-23-11', '#3d4f7a', (50, 100, 740))
def _():
    rows = label_rows([('Projeto', 'PLP 299/2026'), ('Votos a favor', '353'), ('Votos contra', '128'), ('Próximo passo', 'sanção')], 46, 170, 408, 64, 21, hl=(1, '#dce3f2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'AJUSTE FISCAL', '#2a3a5f', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23,), w=520, h=520, accent='#2a3a5f', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('353 a 128', 290, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('anvisa-xampu-barra-infantil-re-4511', '#8a3d5c', (50, 100, 740))
def _():
    rows = label_rows([('Produto', 'xampu em barra'), ('Tipo', 'anticaspa'), ('Resolução', 'RE 4.511'), ('Lotes', 'todos')], 46, 170, 408, 64, 21, hl=(3, '#f5dde6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ANVISA: PROIBIDO', '#6a2a45', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23,), w=520, h=520, accent='#6a2a45', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('SUSPENSO', 280, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('portaria-mte-2041-5x2-repouso-24-11', '#2d5a4a', (50, 100, 740))
def _():
    rows = label_rows([('Portaria MTE', '2.041'), ('Repouso semanal', '2 dias'), ('Jornada', '42h'), ('Início', '16/12')], 46, 170, 408, 64, 21, hl=(1, '#d9eee5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ESCALA 5X2', '#1f4538', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 1, 31, marks=(16,), w=520, h=520, accent='#1f4538', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('2 FOLGAS', 280, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('cgsn-196-simples-ibs-cbs-24-11', '#5a4a8a', (50, 100, 740))
def _():
    rows = label_rows([('Resolução', 'CGSN 196'), ('Novos tributos', 'IBS e CBS'), ('Vigência', '1/1/2027'), ('Defis 2026', '31/3/2027')], 46, 170, 408, 64, 21, hl=(2, '#e6e0f5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SIMPLES NACIONAL', '#3f326b', rows))
        + g(690, 120, 4, 1, calendar_month('JANEIRO 2027', 4, 31, marks=(1,), w=520, h=520, accent='#3f326b', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('IBS + CBS', 280, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('sarampo-sp-transmissao-encerrada-24-11', '#2b6f77', (50, 100, 740))
def _():
    rows = label_rows([('Casos em 2026', '70'), ('Em 2019', '21.741'), ('Dose zero', '6 a 11 meses'), ('Vacina', 'gratuita no SUS')], 46, 170, 408, 64, 21, hl=(0, '#d8eef0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SARAMPO', '#1d4f56', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(23,), w=520, h=520, accent='#1d4f56', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('SEM NOVOS CASOS', 330, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('gas-do-povo-um-ano-24-11', '#b5532a', (80, 100, 600))
def _():
    rows = label_rows([('Famílias atendidas', '15 milhões'), ('Pessoas', '45 milhões'), ('Investimento', 'R$ 5,5 bi'), ('Revendas', '27.104')], 46, 170, 408, 64, 21, hl=(0, '#f8e1d3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GÁS DO POVO: 1 ANO', '#8a3b12', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.34, '#e8b08c'), (0.67, '#d9803f'), (1.0, '#8a3b12'))) + '</g>'))
        + g(1280, 330, 6, 1, botijao())
        + g(740, 140, 5, 1, tag('desde nov/2025', 360, '#2a7f62'))
        + g(1300, 90, -4, 1, tag('1 ano', 230, '#e8590c'))
        + g(1060, 730, 3, 1, coins_stack(3), 'sh')
    )


@scene('arrecadacao-outubro-2026', '#3b5d3f', (50, 100, 740))
def _():
    rows = label_rows([('Outubro', 'R$ 293,975 bi'), ('Alta real', '7,28%'), ('Jan a out', 'R$ 2,645 tri'), ('Série desde', '1995')], 46, 170, 408, 64, 21, hl=(0, '#dcebdc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ARRECADAÇÃO FEDERAL', '#2b4a2e', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#a9c8ab'), (0.7, '#6f9d73'), (1.0, '#2b4a2e'))) + '</g>'))
        + g(690, 120, 4, 1, calendar_month('OUTUBRO 2026', 4, 31, marks=(), w=520, h=520, accent='#2b4a2e', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('+7,28%', 280, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('petrobras-plano-2027-2031', '#1f4e5f', (50, 100, 740))
def _():
    rows = label_rows([('Investimentos', 'US$ 122 bi'), ('Período', '2027 a 2031'), ('Extra por ação', 'R$ 1,21'), ('Pagamento', '23/12/2026')], 46, 170, 408, 64, 21, hl=(0, '#d9ecf2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLANO 2027-2031', '#123846', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7, 23), w=520, h=520, accent='#123846', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('DIVIDENDO', 290, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('lc-239-ajuste-fiscal-sancionado-24-11', '#7a3d3d', (50, 100, 740))
def _():
    rows = label_rows([('Lei', 'LC 239/2026'), ('Vetos', 'Nenhum'), ('Meta de 2027', 'R$ 18,7 bi'), ('Limite de gastos', '2%')], 46, 170, 408, 64, 21, hl=(0, '#f3dcdc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'AJUSTE FISCAL SANCIONADO', '#5a2424', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(24,), w=520, h=520, accent='#5a2424', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('SEM VETOS', 290, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('plano-nacional-cultura-senado-24-11', '#5b3f7a', (50, 100, 740))
def _():
    rows = label_rows([('Projeto', 'PL 5.894/2025'), ('Vigência', '10 anos'), ('Eixos', '8'), ('Próximo passo', 'Sanção')], 46, 170, 408, 64, 21, hl=(0, '#eadff5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLANO NACIONAL DE CULTURA', '#3d2656', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(24,), w=520, h=520, accent='#3d2656', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('VAI À SANÇÃO', 330, '#e8590c'))
        + g(1230, 640, -4, 1, pen(300))
    )


@scene('orcamento-liberacao-2026', '#2f5d7c', (80, 100, 860))
def _():
    rows = label_rows([('Liberação', 'R$ 3,43 bi'), ('Contenção antes', 'R$ 16,1 bi'), ('Contenção agora', 'R$ 12,63 bi'), ('Déficit previsto', 'R$ 76,98 bi')], 46, 170, 408, 64, 21, hl=(0, '#dbe9f4'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ORÇAMENTO 2026', '#2f5d7c', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(24,), w=460, h=500, accent='#2f5d7c', mark_color='#e8590c'))
        + g(1230, 200, 6, 1, chart_paper(300, 260, bars=((0.9, '#9db9cf'), (0.6, '#5b87a8'), (0.35, '#2f5d7c'))))
        + g(1200, 560, -4, 1, tag('LIBERADO', 300, '#e8590c'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('atendimento-pediatrico-cas', '#3f8f86', (80, 100, 860))
def _():
    rows = label_rows([('Projeto', 'PL 2.107/2026'), ('Comissão', 'CAS, terminativa'), ('Próxima etapa', 'Câmara'), ('Vigência', '365 dias')], 46, 170, 408, 64, 21, hl=(0, '#d7efec'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'SEGURANÇA PEDIÁTRICA', '#3f8f86', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(25,), w=460, h=500, accent='#3f8f86', mark_color='#e8590c'))
        + g(1290, 230, 6, 1, clock(110, 3, 0))
        + g(1190, 560, -4, 1, tag('PROTOCOLOS', 300, '#e8590c'))
    )


@scene('estatuto-aprendiz-adiado', '#8a5a2b', (80, 100, 860))
def _():
    rows = label_rows([('Projeto', 'PL 6.461/2019'), ('Cota', '5% a 15%'), ('Idade', 'Até 24 anos'), ('Votação', 'Adiada')], 46, 170, 408, 64, 21, hl=(3, '#f3e3d0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ESTATUTO DO APRENDIZ', '#6a4220', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(24,), w=460, h=500, accent='#6a4220', mark_color='#e8590c'))
        + g(1290, 230, 6, 1, clock(110, 3, 0))
        + g(1190, 560, -4, 1, tag('ADIADO', 300, '#e8590c'))
    )


@scene('jornadas-especiais-portarias', '#2e6b5f', (80, 100, 860))
def _():
    rows = label_rows([('Escala', '5x2'), ('Portarias', 'Até 30/11'), ('Acordos', 'Até 16/12'), ('Folgas', '8 ou 9 por mês')], 46, 170, 408, 64, 21, hl=(2, '#d6ece6'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'JORNADAS ESPECIAIS', '#1f4d43', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), w=460, h=500, accent='#1f4d43', mark_color='#e8590c'))
        + g(1290, 230, 6, 1, clock(110, 3, 0))
        + g(1190, 560, -4, 1, tag('PORTARIAS', 300, '#e8590c'))
    )


@scene('mpox-rio-suspende-vacinacao', '#3d5a80', (60, 100, 760))
def _():
    rows = label_rows([('Vacinados até 23/11', '8.000'), ('Casos no Rio em 2026', '315'), ('Intervalo entre doses', '28 dias'), ('Estoque', 'Esgotado')], 46, 170, 408, 64, 21, hl=(3, '#dde6f2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MPOX NO RIO', '#2c4264', rows))
        + g(1000, 110, 5, 0.95, box(420, 300))
        + g(1260, 480, 5, 1, tag('8.000', 260, '#2b6cb0'))
        + g(640, 740, -4, 1, pen(300))
        + g(1160, 720, -5, 1, stamp('SUSPENSA', 270, '#d63031', -6))
    )


@scene('open-finance-automacao-contas', '#2a6f77', (60, 100, 760))
def _():
    rows = label_rows([('Saldo mínimo', 'R$ 500'), ('Saldo na conta', 'R$ 320'), ('Reposição', 'R$ 180'), ('Contas', 'Mesma titularidade')], 46, 170, 408, 64, 21, hl=(2, '#d8eeee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'REGRA AUTOMÁTICA', '#1b4f56', rows))
        + g(700, 110, 5, 1, phone(250, 500, phone_screen('Autorizar', 'R$ 180', 'cancele quando quiser', '#1b4f56')))
        + g(1150, 430, 4, 0.85, piggy())
        + g(1330, 700, 3, 1, coins_stack(4), 'sh')
        + g(1190, 110, 6, 1, tag('OPEN FINANCE', 330, '#2b6cb0'))
    )


@scene('fechamento-dolar-5-82-25-novembro-2026', '#1f6f5c', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,82'), ('Queda no dia', 'cerca de 1,5%'), ('Ibovespa', '166.684'), ('Alta no dia', '1,58%')], 46, 170, 408, 64, 21, hl=(0, '#d3ede5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 25/11', '#13483b', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.9, 0.8, 0.82, 0.55, 0.4, 0.25), color='#2f9e44', title='DÓLAR'))
        + g(1290, 110, 6, 1, tag('R$ 5,82', 280, '#2b8a3e'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('IBOVESPA +1,58%', 480, '#f4e3c3', -4))
    )


@scene('stf-acao-trabalhista-valor', '#3d4f7a', (100, 110, 700))
def _():
    rows = label_rows([('Processo', 'ADI 6.002'), ('Pedido', 'com valor'), ('Estimativa', 'se justificada'), ('Valor errado', 'dá para corrigir')], 46, 170, 408, 64, 21, hl=(1, '#dde4f7'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'AÇÃO TRABALHISTA', '#3d4f7a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#a9b7de'), (0.75, '#6d82bd'), (1.0, '#3d4f7a'))) + '</g>'))
        + g(760, 130, 5, 1, doc(420, 500, 'PETIÇÃO INICIAL', '#3d4f7a', label_rows([('Pedido', 'certo'), ('Valor', 'indicado')], 35, 160, 350, 70, 21)))
        + g(1280, 150, 7, 1, tag('ADI 6.002', 300, '#e8590c'))
        + g(1230, 480, -6, 1, pen(360, '#1d2a4d'))
        + g(1450, 650, 0, 1, coins_stack(3), 'sh')
    )


@scene('diesel-subvencao-30-dias', '#6b4a2b', (100, 110, 700))
def _():
    rows = label_rows([('Subvenção', 'R$ 2,12/litro'), ('Prorrogação', 'mais 30 dias'), ('Custo previsto', 'até R$ 10,5 bi'), ('Portaria', 'ainda a validar')], 46, 170, 408, 64, 21, hl=(1, '#f6e3c8'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'SUBVENÇÃO DO DIESEL', '#6b4a2b', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.8, '#d9b98a'), (0.6, '#b08a5a'), (1.0, '#6b4a2b'))) + '</g>'))
        + g(760, 150, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('R$ 2,12', 250, '#2a7f62'))
        + g(1130, 400, -6, 1, jerrycan())
        + g(1480, 640, 0, 1, coins_stack(4), 'sh')
    )


@scene('forca-nacional-sus-sancao', '#2f5d62', (100, 110, 700))
def _():
    rows = label_rows([('Projeto', 'PL 351/2019'), ('Votação', 'Plenário do Senado'), ('Missões', '170 desde 2011'), ('Próximo passo', 'sanção')], 46, 170, 408, 64, 21, hl=(3, '#d8efe6'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'FORÇA NACIONAL DO SUS', '#2f5d62', rows))
        + g(760, 150, 5, 1, tag('PL 351/2019', 300, '#2a7f62'))
        + g(1150, 360, -5, 1, stamp('VAI À SANÇÃO', 330, '#c92a2a', -6))
        + g(1130, 560, 4, 1, pen(360, '#1d2a4d'))
        + g(1480, 650, 0, 1, coins_stack(2), 'sh')
    )


@scene('inss-prova-de-vida-eleicoes', '#5a4a7a', (100, 110, 700))
def _():
    rows = label_rows([('Benefícios', '22,4 milhões'), ('Em dia', '31,2 milhões'), ('Pelo voto', '72%'), ('Maior faixa', '60 a 69 anos')], 46, 170, 408, 64, 21, hl=(0, '#e6dcf5'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'PROVA DE VIDA', '#5a4a7a', rows))
        + g(760, 150, 5, 1, tag('22,4 mi', 250, '#2a7f62'))
        + g(1130, 330, -6, 1, card(340, 214, '#7a5fb0', '#4b3a7a', 'BENEFÍCIO'))
        + g(1230, 600, 6, 1, phone(230, 420))
    )


@scene('vr-va-trf1-regras-voltam-2026', '#2f6f8f', (60, 100, 760))
def _():
    rows = label_rows([('Regra', 'formato aberto'), ('Operadoras', '500 mil+ benef.'), ('Situação', 'Em vigor'), ('Ação', 'segue na Justiça')], 46, 170, 408, 64, 20, hl=(2, '#d6ecf5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VR E VA NAS MAQUININHAS', '#2f6f8f', rows))
        + g(1000, 120, 5, 1, card(340, 214, '#2a9d8f', '#1d6f65', 'VR'))
        + g(1100, 430, -4, 1, stamp('VOLTA A VALER', 330, '#1e7d55', -8))
        + g(1330, 560, 5, 1, coins_stack(3), 'sh')
    )


@scene('ipca15-novembro-2026', '#3f5f2a', (80, 100, 860))
def _():
    rep = doc(500, 660, 'IPCA-15 NOVEMBRO 2026', '#3f5f2a',
              label_rows([('No mês', '0,22%'), ('Outubro', '0,32%'), ('12 meses', '4,64%'), ('Alimentos', '1,51%')], 46, 150, 408, 54, 20, hl=(2, '#fff3bf'))
              + '<g transform="translate(30 350)">' + chart_paper(440, 270, (0.45, 0.3, 0.2, 0.6), '#3f5f2a') + '</g>')
    return (
        g(110, 90, -4, 1, rep)
        + g(720, 130, 7, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">4,64</text>')
        + g(1020, 120, -6, 1, tag('Tomate +38,92%', 420, '#e03131'), 'shs')
        + g(1150, 360, 5, 1, tag('Transportes -0,71%', 380, '#2b8a3e'), 'shs')
        + g(780, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('cmn-cartao-limite-rotativo-2026', '#7a3b3b', (60, 100, 760))
def _():
    rows = label_rows([('Faturas sem pagar', '3 em 6 meses'), ('Efeito', 'limite cai'), ('Fim da regra', '6 faturas pagas'), ('Vigência', '1º/07/2027')], 46, 170, 408, 64, 20, hl=(0, '#f5dede'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CARTÃO E ROTATIVO', '#7a3b3b', rows))
        + g(1000, 120, 5, 1, card(340, 214, '#495057', '#212529', 'CRÉDITO'))
        + g(1100, 430, -4, 1, stamp('LIMITE MENOR', 330, '#c92a2a', -8))
        + g(1330, 560, 5, 1, coins_stack(3), 'sh')
    )


@scene('contas-externas-outubro-2026', '#2b4a6b', (60, 100, 760))
def _():
    rows = label_rows([('Déficit no mês', 'US$ 4 bi'), ('12 meses', 'US$ 60,6 bi'), ('Do PIB', '2,34%'), ('Reservas', 'US$ 365 bi')], 46, 170, 408, 64, 20, hl=(0, '#dbe7f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONTAS EXTERNAS', '#2b4a6b', rows))
        + g(1000, 120, 5, 1, tag('Outubro 2026', 360, '#2a7f62'))
        + g(1100, 430, -4, 1, stamp('DÉFICIT', 330, '#c92a2a', -8))
        + g(1330, 560, 5, 1, coins_stack(4), 'sh')
    )


@scene('ccj-teste-embriaguez-pl-1229-2026', '#3b4a6b', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 1.229/2024'), ('Votação', 'CCJ, 25/11'), ('Teste', 'ar e exame'), ('Próximo passo', 'Câmara')], 46, 170, 408, 64, 20, hl=(1, '#dde3f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'TRÂNSITO E EMBRIAGUEZ', '#3b4a6b', rows))
        + g(1000, 120, 5, 1, tag('Código de Trânsito', 400, '#2a7f62'))
        + g(1100, 430, -4, 1, stamp('APROVADO NA CCJ', 380, '#1e7d55', -8))
        + g(1360, 580, 5, 1, keys(), 'sh')
    )


@scene('ccj-fiador-inquilino-pl-3595-2026', '#6b4a2f', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 3.595/2021'), ('Votação', 'CCJ, 25/11'), ('Lei alterada', '8.009/1990'), ('Próximo passo', 'Plenário')], 46, 170, 408, 64, 20, hl=(1, '#f3e6d6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FIADOR E ALUGUEL', '#6b4a2f', rows))
        + g(1000, 120, 5, 1, house(1))
        + g(1100, 430, -4, 1, stamp('VAI AO PLENÁRIO', 380, '#c92a2a', -8))
        + g(1360, 580, 5, 1, keys(), 'sh')
    )


@scene('cmo-orcamento-2027-corte-2026', '#4a3b6b', (60, 100, 760))
def _():
    rows = label_rows([('Corte previsto', 'R$ 2,09 bi'), ('Das discricionárias', '0,78%'), ('Fundo de Saúde', 'R$ 658,3 mi'), ('Emendas', 'até R$ 57,5 bi')], 46, 170, 408, 64, 20, hl=(0, '#e4dff0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ORÇAMENTO 2027', '#4a3b6b', rows))
        + g(1000, 120, 5, 1, tag('Relatório preliminar', 420, '#2a7f62'))
        + g(1100, 430, -4, 1, stamp('APROVADO NA CMO', 450, '#1e7d55', -8))
        + g(1330, 560, 5, 1, coins_stack(3), 'sh')
    )


@scene('bb-google-falsa-central-2026', '#1f5a6b', (60, 100, 760))
def _():
    scr = ('<rect x="20" y="60" width="190" height="64" rx="10" fill="#fff"/>'
           '<text x="115" y="102" font-size="26" font-weight="800" text-anchor="middle" fill="#c92a2a">4004-0001</text>'
           '<rect x="20" y="150" width="190" height="50" rx="10" fill="#e03131"/>'
           '<text x="115" y="184" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">BLOQUEADA</text>')
    rows = label_rows([('Chamadas bloqueadas', '77 mil+'), ('Prazo', '1ª semana'), ('Golpe', 'falsa central'), ('Sistema', 'Android')], 46, 170, 408, 64, 20, hl=(0, '#d8eaf0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'GOLPE DA FALSA CENTRAL', '#1f5a6b', rows))
        + g(1000, 90, 5, 1, phone(230, 420, scr))
        + g(1130, 520, -4, 1, stamp('NÃO ATENDA', 330, '#c92a2a', -8))
    )


@scene('fechamento-ibovespa-176-mil-26-novembro-2026', '#7a3b2e', (60, 100, 760))
def _():
    rows = label_rows([('Ibovespa (fechamento)', '176.800'), ('Alta no dia', '6,07%'), ('Dólar', 'R$ 5,74'), ('Queda no dia', '1,25%')], 46, 170, 408, 64, 21, hl=(1, '#f3dcd5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 26/11', '#5a2418', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.08, 0.3, 0.55, 0.7, 0.75, 0.9), color='#2f9e44', title='IBOVESPA'))
        + g(1290, 110, 6, 1, tag('R$ 5,74', 280, '#2b8a3e'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('BOLSA +6,07%', 480, '#f4e3c3', -4))
    )


def injector_pen():
    return ('<rect width="380" height="64" rx="30" fill="#f4f1ea" stroke="#c9c2b2" stroke-width="4"/>'
            '<rect x="250" width="130" height="64" rx="30" fill="#e0a82e"/>'
            '<rect x="30" y="16" width="190" height="32" rx="8" fill="#fff" opacity=".85"/>'
            '<path d="M380 22 H430 V42 H380 Z" fill="#9aa3a0"/><path d="M430 30 H470 V34 H430 Z" fill="#6b7570"/>')


@scene('anvisa-canetas-sem-registro-2026', '#2f5d62', (90, 100, 760))
def _():
    rows = label_rows([('Produtos com apreensão', '4'), ('Registro na Anvisa', 'nenhum'), ('Venda e divulgação', 'proibidas')], 46, 170, 408, 64, 21, hl=(1, '#ffd9d4'))
    return (
        g(120, 120, -4, 1, doc(500, 540, 'SEM REGISTRO', '#a8322a', rows))
        + g(760, 170, 6, 1, injector_pen())
        + g(800, 380, -5, 1, injector_pen())
        + g(1150, 130, 8, 1, stamp('PROIBIDO', 300, '#d63031', -8))
        + g(1230, 440, 4, 1, phone(250, 500, phone_screen('Alerta Anvisa', 'sem registro', 'não use', '#a8322a', check=False)))
    )


@scene('pix-2027-agenda-fraude', '#264f8c', (90, 110, 540))
def _():
    conta = payslip([('Fórum Pix', '29ª plenária'), ('Indicador de fraude', 'tempo real'), ('Mensagens ofensivas', 'mascaradas')], hl=(1, '#dbe8ff'), header='PIX EM 2027', accent='#264f8c', w=460, h=360)
    return (
        g(120, 130, -5, 1, conta)
        + g(700, 110, 5, 1, calendar_month('2027', 4, 31, marks=(), w=460, h=500, accent='#264f8c', mark_color='#e67e22'))
        + g(1260, 130, 8, 1, phone(250, 500, phone_screen('Pix', 'mais seguro', 'devolução simples', '#264f8c')))
        + g(250, 600, 3, 1, coins_stack(3), 'sh')
    )


@scene('stf-piso-professores', '#7a3d4f', (100, 110, 700))
def _():
    rows = label_rows([('Piso inicial', 'R$ 5.130,63'), ('Quem paga', 'estados e municípios'), ('Prazo', 'fim do exercício'), ('Carreira', 'sem efeito automático')], 46, 170, 408, 64, 21, hl=(0, '#f7dde4'))
    return (
        g(130, 120, -4, 1, doc(500, 580, 'PISO DO MAGISTÉRIO', '#7a3d4f', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#deaab9'), (0.75, '#bd6d85'), (1.0, '#7a3d4f'))) + '</g>'))
        + g(760, 130, 5, 1, doc(420, 500, 'RECURSO EXTRAORDINÁRIO', '#7a3d4f', label_rows([('Tema', '1.324'), ('Decisão', 'por maioria')], 35, 160, 350, 70, 21)))
        + g(1280, 150, 7, 1, tag('R$ 5.130,63', 320, '#e8590c'))
        + g(1230, 480, -6, 1, pen(360, '#4d1d2a'))
        + g(1450, 650, 0, 1, coins_stack(3), 'sh')
    )


@scene('aposentadoria-2027-regras', '#2f5d8a', (80, 100, 860))
def _():
    rows = label_rows([('Mulheres, idade', '60 anos'), ('Homens, idade', '65 anos'), ('Mulheres, pontos', '94'), ('Homens, pontos', '104')], 46, 170, 408, 64, 21, hl=(2, '#dce9f7'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'APOSENTADORIA 2027', '#2f5d8a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.6, '#9db9d8'), (0.8, '#5d89b8'), (1.0, '#2f5d8a'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), w=460, h=500, accent='#2f5d8a', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, phone(250, 500, phone_screen('Meu INSS', 'SIMULAR', 'aposentadoria', '#2f5d8a')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('bagagem-limites-receita', '#2a7f86', (80, 100, 860))
def _():
    rows = label_rows([('Via aérea e marítima', 'US$ 1.000'), ('Via terrestre', 'US$ 500'), ('Limite de unidades', '20 / 10'), ('Sem declarar', 'multa de 50%')], 46, 170, 408, 64, 20, hl=(0, '#d7eef0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'BAGAGEM NA CHEGADA', '#2a7f86', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#2a7f86'), (0.5, '#8cc7cb'))) + '</g>'))
        + g(700, 90, 5, 1, doc(420, 470, 'CHEGADA AO BRASIL', '#2a7f86', label_rows([('1', 'Declarar a bagagem'), ('2', 'Conferir a cota'), ('3', 'Pagar o excedente')], 35, 160, 350, 70, 21)))
        + g(1280, 230, 6, 1, tag('US$ 1.000', 320, '#e8590c'))
        + g(1230, 470, -4, 1, tag('US$ 500', 280, '#d9480f'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('fazenda-novo-ministro', '#5b4b8a', (80, 100, 860))
def _():
    rows = label_rows([('Convite', 'aceito em 26/11'), ('Cargo', 'ministro da Fazenda'), ('Início', 'próximo mandato'), ('Ibovespa em 26/11', '+6,07%')], 46, 170, 408, 64, 20, hl=(1, '#e6e1f3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'FAZENDA EM 2027', '#5b4b8a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#b9aedb'), (0.75, '#8b7cc0'), (1.0, '#5b4b8a'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(), w=460, h=500, accent='#5b4b8a', mark_color='#e8590c'))
        + g(1280, 250, 6, 1, tag('R$ 5,744', 320, '#e8590c'))
        + g(1230, 480, -6, 1, pen(360, '#2d2552'))
        + g(1450, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('igpm-novembro-aluguel', '#a3562b', (80, 100, 860))
def _():
    rows = label_rows([('IGP-M de novembro', '1,24%'), ('Em 12 meses', '6,26%'), ('Aluguel de R$ 2.000', 'R$ 2.125,20'), ('IGP-M de outubro', '1,47%')], 46, 170, 408, 64, 20, hl=(1, '#f6e1d3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'IGP-M DE NOVEMBRO', '#a3562b', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.55, '#e1b79d'), (0.8, '#c9835a'), (1.0, '#a3562b'))) + '</g>'))
        + g(760, 150, 4, 1, g(250, 250, 0, 1, house(1.1)))
        + g(1280, 200, 7, 1, tag('6,26%', 280, '#2f5d8a'))
        + g(1230, 480, -5, 1, pen(360, '#4a2310'))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('nfse-aluguel-dezembro', '#7a5a2e', (80, 100, 860))
def _():
    rows = label_rows([('Começa em', '01/12/2026'), ('Documento', 'NFS-e de aluguel'), ('Pessoa física', 'mais de 3 imóveis'), ('Receita anual', 'acima de R$ 240 mil')], 46, 170, 408, 64, 20, hl=(0, '#f2e6d2'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'NOTA FISCAL DE ALUGUEL', '#7a5a2e', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.5, '#d8c2a0'), (0.75, '#b58f58'), (1.0, '#7a5a2e'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(1,), w=460, h=500, accent='#7a5a2e', mark_color='#e8590c'))
        + g(1300, 150, 4, 1, g(250, 250, 0, 1, house(1.0)))
        + g(1280, 560, -5, 1, pen(360, '#3d2a10'))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('senado-quarentena-estatais-pl-2896', '#3d4f7c', (80, 100, 860))
def _():
    rows = label_rows([('Projeto', 'PL 2.896/2022'), ('Sessão prevista', '1º/12'), ('Quarentena', '3 anos para 1 mês'), ('Publicidade', 'até 2% da receita')], 46, 170, 408, 64, 21, hl=(2, '#dfe6f7'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'ESTATAIS E AGÊNCIAS', '#3d4f7c', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(1,), w=460, h=500, accent='#3d4f7c', mark_color='#e8590c'))
        + g(1320, 210, 6, 1, clock(110, 10, 0))
        + g(1160, 560, -4, 1, tag('3 ANOS > 1 MÊS', 330, '#e8590c'))
    )


@scene('senado-pauta-2-12-estatais-aprendiz', '#5b3f7a', (80, 100, 860))
def _():
    rows = label_rows([('Sessão', 'quarta, 2/12'), ('Quarentena', '36 meses a 30 dias'), ('MPs somadas', 'R$ 7,785 bi'), ('Itens citados', '7')], 46, 170, 408, 64, 21, hl=(1, '#ebe2f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PAUTA DO PLENÁRIO', '#5b3f7a', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(2,), w=460, h=500, accent='#5b3f7a', mark_color='#e8590c'))
        + g(1320, 210, 6, 1, clock(110, 10, 0))
        + g(1160, 560, -4, 1, tag('MPs E ESTATUTO', 330, '#e8590c'))
    )


@scene('cmn-limite-credito-estados-2026', '#2f6b5f', (80, 100, 860))
def _():
    rows = label_rows([('Limite antes', 'R$ 30,625 bi'), ('Limite agora', 'R$ 31,625 bi'), ('Com garantia da União', 'R$ 11 bi'), ('Reunião do CMN', '26/11')], 46, 170, 408, 64, 20, hl=(1, '#d5efe8'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'CRÉDITO A ESTADOS E MUNICÍPIOS', '#2f6b5f', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(26,), w=460, h=500, accent='#2f6b5f', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, calculator(250, 350) + '<rect x="20" y="22" width="210" height="66" rx="10" fill="#c8d6c0"/><text x="214" y="70" font-size="32" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">31,625</text>')
        + g(1160, 600, -4, 1, tag('+R$ 1 bi', 280, '#e8590c'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('fechamento-dolar-5-51-trabuco-2026', '#1f5f6b', (60, 100, 760))
def _():
    rows = label_rows([('Dólar (fechamento)', 'R$ 5,5156'), ('Queda no dia', '3,97%'), ('Queda na semana', '7,07%'), ('Sessões de baixa', '5 seguidas')], 46, 170, 408, 64, 21, hl=(0, '#d3eaee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 27/11', '#174852', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.9, 0.78, 0.62, 0.45, 0.3, 0.12), color='#2b8a3e', title='DÓLAR NA SEMANA'))
        + g(1290, 110, 6, 1, tag('R$ 5,51', 280, '#2b8a3e'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('DIs EM QUEDA', 440, '#f4e3c3', -4))
    )


@scene('superavit-outubro-52-3-2026', '#2d5a3d', (80, 100, 860))
def _():
    rows = label_rows([('Superávit em outubro', 'R$ 52,3 bi'), ('Projeção do mercado', 'R$ 43,4 bi'), ('Outubro de 2025', 'R$ 36,6 bi'), ('Déficit jan. a out.', 'R$ 37,9 bi')], 46, 170, 408, 64, 21, hl=(0, '#d8efdf'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'RESULTADO FISCAL', '#2d5a3d', rows))
        + g(700, 90, 5, 1, chart_paper(480, 380, bars=((0.55, '#a9d3b6'), (0.75, '#6fb286'), (1.0, '#2d5a3d')), title='OUTUBRO'))
        + g(1330, 250, 6, 1, calculator(250, 350) + '<rect x="20" y="22" width="210" height="66" rx="10" fill="#c8d6c0"/><text x="214" y="70" font-size="32" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">52,3</text>')
        + g(1160, 600, -4, 1, tag('SUPERÁVIT', 300, '#e8590c'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('tarifa-eua-avioes-acucar-2026', '#3a4a6b', (80, 100, 860))
def _():
    rows = label_rows([('Tarifa proposta', '10%'), ('Produtos', 'aviões e açúcar'), ('Projeto na Câmara', 'PL 4.675/2025'), ('Status', 'proposta, não vigora')], 46, 170, 408, 64, 21, hl=(0, '#dde4f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'TARIFA DOS EUA', '#3a4a6b', rows))
        + g(700, 90, 5, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(27,), w=460, h=500, accent='#3a4a6b', mark_color='#e8590c'))
        + g(1280, 160, 5, 1, box(380, 300))
        + g(1160, 600, -4, 1, tag('TARIFA 10%', 300, '#e8590c'))
        + g(1000, 700, 3, 1, coins_stack(3), 'sh')
    )


@scene('covid-mensagens-whatsapp-2-1-milhoes-2026', '#2f6b5e', (60, 100, 760))
def _():
    rows = label_rows([('Doses adicionais', '+ de 2,1 mi'), ('Distribuídas em 2026', '25,7 mi'), ('Aplicadas em 2026', '8,5 mi'), ('SRAG por Covid', '-59,3%')], 46, 170, 408, 64, 21, hl=(0, '#d6ece6'))
    return (
        g(60, 100, -3, 1, doc(500, 600, 'VACINA DA COVID', '#24574c', rows))
        + g(690, 130, 4, 1, phone(250, 500, phone_screen('Mensagem', 'Vacine-se', 'Posto de saúde', '#2f6b5e')))
        + g(1130, 110, 6, 1, tag('Grátis na UBS', 320, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('REFORÇO DA VACINA', 440, '#f4e3c3', -4))
    )


@scene('bandeira-verde-dezembro-2026', '#2f6f73', (50, 100, 740))
def _():
    rows = label_rows([('Verde', 'sem adicional'), ('Amarela', 'R$ 1,885'), ('Vermelha 1', 'R$ 4,463'), ('Vermelha 2', 'R$ 7,877')], 46, 170, 408, 64, 21, hl=(0, '#d6ecea'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BANDEIRA: DEZEMBRO', '#2f6f73', rows))
        + g(660, 130, 5, 1, calendar_month('DEZEMBRO', 2, 31, (23,), w=470, h=500, accent='#2f6f73', mark_color='#2f6f73'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Bandeira tarifária', 'Verde', 'por 100 kWh', '#2f6f73')))
        + g(1000, 640, -4, 1, tag('VERDE', 250, '#3aa564'))
        + g(1480, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('tesouro-direto-outubro-2026', '#4b4a8f', (50, 100, 740))
def _():
    rows = label_rows([('Selic', 'R$ 5,11 bi'), ('Inflação', 'R$ 3,08 bi'), ('Prefixados', 'R$ 2,37 bi'), ('Total vendido', 'R$ 10,56 bi')], 46, 170, 408, 64, 21, hl=(3, '#dddcf2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'TESOURO DIRETO: OUTUBRO', '#4b4a8f', rows))
        + g(660, 150, 5, 1, phone(250, 500, phone_screen('Investidores ativos', '3,99 mi', 'em outubro', '#4b4a8f')))
        + g(1000, 120, -4, 1, banknote(330, 160, value='R$'))
        + g(1000, 400, 8, 1, tag('R$ 285,2 bi', 280, '#2a7f62'))
        + g(1300, 520, 0, 1, coins_stack(3), 'sh')
    )


@scene('inss-mutirao-28-29-novembro-2026', '#7a3f5c', (60, 100, 760))
def _():
    rows = label_rows([('Perícia médica', '13.184'), ('Avaliação social', '4.898'), ('Total de vagas', '18.082'), ('Agendar', 'Meu INSS')], 46, 170, 408, 64, 21, hl=(2, '#f1dce6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MUTIRÃO DO INSS', '#5e2c45', rows))
        + g(690, 130, 4, 1, tag('18.082 vagas', 330, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('NOVEMBRO', 0, 30, marks=(28, 29), accent='#7a3f5c', mark_color='#d63031'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('MEU INSS', 'Central 135', 'agende o horário', '#7a3f5c')))
    )


@scene('salario-quinto-dia-util-dezembro-2026', '#2a6a8a', (60, 100, 760))
def _():
    rows = label_rows([('Salário de novembro', 'a pagar'), ('Prazo legal', '5/12'), ('Dia da semana', 'sábado'), ('Pagar antes', 'sexta, 4/12')], 46, 170, 408, 64, 21, hl=(1, '#d8eaf3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'HOLERITE: NOVEMBRO', '#1d4e6b', rows))
        + g(690, 130, 4, 1, tag('Prazo: 5/12', 330, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZEMBRO', 2, 31, marks=(5,), accent='#2a6a8a', mark_color='#d63031'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('SALÁRIO', 'Conta', 'crédito até 5/12', '#2a6a8a')))
    )


@scene('camara-pl-4675-mercados-digitais', '#355c7d', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 4675/2025'), ('Órgão', 'Cade'), ('Corte mundial', 'R$ 50 bi'), ('Corte no Brasil', 'R$ 5 bi')], 46, 170, 408, 64, 21, hl=(1, '#dbe6f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MERCADOS DIGITAIS', '#274866', rows))
        + g(690, 130, 4, 1, tag('Votação na Câmara', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, phone(250, 500, phone_screen('APLICATIVOS', 'Cade', 'regras de concorrência', '#355c7d')))
        + g(780, 470, -4, 0.9, banknote(330, 160, value='R$'))
        + g(1300, 560, 0, 1, coins_stack(3), 'sh')
    )


@scene('ibge-expectativa-de-vida-2025', '#2f7d6d', (60, 100, 760))
def _():
    rows = label_rows([('Mulheres', '80,1 anos'), ('Homens', '73,5 anos'), ('Total', '76,9 anos'), ('Diferença', '6,6 anos')], 46, 170, 408, 64, 21, hl=(0, '#d8efe9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'EXPECTATIVA DE VIDA', '#1f5c50', rows))
        + g(690, 130, 4, 1, tag('Brasil, 2025', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('2025', 2, 31, marks=(), accent='#1f5c50', mark_color='#1f5c50'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('SAÚDE', 'Idade média', 'ao nascer', '#2f7d6d')))
    )


@scene('stf-dino-emendas-flavio-bolsonaro', '#5a4a7a', (60, 100, 760))
def _():
    rows = label_rows([('Decisão', 'Liminar'), ('Emendas', '14'), ('Total', 'R$ 79,3 mi'), ('Orçamento', 'PLOA 2027')], 46, 170, 408, 64, 21, hl=(2, '#e6e0f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'EMENDAS SUSPENSAS', '#3f3359', rows))
        + g(690, 130, 4, 1, tag('Decisão do STF', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, phone(250, 500, phone_screen('STF', 'Liminar', 'emendas individuais', '#5a4a7a')))
        + g(780, 470, -4, 0.9, banknote(330, 160, value='R$'))
        + g(1300, 560, 0, 1, coins_stack(3), 'sh')
    )


@scene('pnad-desemprego-outubro-2026', '#35577a', (60, 100, 760))
def _():
    rows = label_rows([('Desemprego', '5,1%'), ('Ocupados', '103,7 mi'), ('Renda média', 'R$ 3.812'), ('Massa', 'R$ 390,3 bi')], 46, 170, 408, 64, 21, hl=(0, '#dbe6f2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PNAD ATÉ OUTUBRO', '#274866', rows))
        + g(690, 130, 4, 1, tag('Até outubro', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, booklet(260, 360))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('IBGE', '5,1%', 'desocupação', '#35577a')))
        + g(1300, 560, 0, 1, coins_stack(3), 'sh')
    )


@scene('reforma-tributaria-2027-nanoempreendedor-mei', '#7a5a2f', (60, 100, 760))
def _():
    rows = label_rows([('MEI', 'R$ 110 mil'), ('Nano', 'R$ 55 mil'), ('Aplicativo', 'R$ 220 mil'), ('Início', '1º/1/2027')], 46, 170, 408, 64, 21, hl=(1, '#f1e6d2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'TETOS EM 2027', '#5c431f', rows))
        + g(690, 130, 4, 1, tag('CBS e IBS', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('JAN 2027', 5, 31, marks=(), accent='#5c431f', mark_color='#5c431f'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('MEI', 'Teto', 'R$ 110 mil', '#7a5a2f')))
        + g(1300, 560, 0, 1, coins_stack(3), 'sh')
    )


@scene('dia-d-dengue-28-11', '#2f6f4f', (60, 100, 760))
def _():
    rows = label_rows([('Dia D', '28/11'), ('Estados', '10 e DF'), ('Mensagens', '30 mi'), ('Casos 2026', '489,1 mil')], 46, 170, 408, 64, 21, hl=(0, '#d6eadf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'DIA D CONTRA A DENGUE', '#1f5238', rows))
        + g(690, 130, 4, 1, tag('Combate ao Aedes', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('NOV 2026', 0, 30, marks=(28,), accent='#1f5238', mark_color='#1f5238'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('SAÚDE', 'Dia D', '28 de novembro', '#2f6f4f')))
    )


@scene('pec-fundo-constitucional-df-plenario-1-12', '#4a5a7a', (60, 100, 760))
def _():
    rows = label_rows([('PEC', '1/2025'), ('Plenário', '1º/12'), ('Fundo', 'FCDF'), ('Tema', 'Segurança do DF')], 46, 170, 408, 64, 21, hl=(1, '#dde3f0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PEC DO FUNDO DO DF', '#2f3d5c', rows))
        + g(690, 130, 4, 1, tag('Pauta do Senado', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(1,), accent='#2f3d5c', mark_color='#2f3d5c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('SENADO', 'PEC 1/2025', 'Plenário em 1º/12', '#4a5a7a')))
    )


@scene('enade-2026-prova-29-11', '#35507a', (60, 100, 760))
def _():
    rows = label_rows([('Prova', '29/11'), ('Portões', '12h às 13h'), ('Início', '13h30'), ('Término', '17h30')], 46, 170, 408, 64, 21, hl=(0, '#dce6f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ENADE 2026', '#263b5e', rows))
        + g(690, 130, 4, 1, tag('18 áreas avaliadas', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('NOV 2026', 0, 30, marks=(29,), accent='#263b5e', mark_color='#263b5e'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('ENADE', 'Domingo', 'portões fecham às 13h', '#35507a')))
    )


@scene('endividamento-familias-50-bc-setembro', '#5a4a7a', (60, 100, 760))
def _():
    rows = label_rows([('Endividamento', '50%'), ('Renda comprometida', '29%'), ('Inadimplência livre', '8,2%'), ('Juros do livre', '62,6% a.a.')], 46, 170, 408, 64, 21, hl=(0, '#e4def0'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'DÍVIDAS DAS FAMÍLIAS', '#3d3057', rows))
        + g(690, 130, 4, 1, tag('Dados do BC', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, card(340, 214, '#7c5cbf', '#4b3480', 'CARTÃO'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('CRÉDITO', 'R$ 4,7 tri', 'famílias em outubro', '#5a4a7a')))
    )


@scene('distribuidoras-renegociacao-dividas-luz', '#8a5f1f', (60, 100, 760))
def _():
    rows = label_rows([('Campanhas', 'até 31/12'), ('Energisa', 'até 98%'), ('Parcelas', 'até 36x'), ('Enel', 'até 12x'), ], 46, 170, 408, 64, 21, hl=(0, '#f3e6cc'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'DÍVIDA DE LUZ', '#6b4713', rows))
        + g(690, 130, 4, 1, tag('Negocie a dívida', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, boleto(520, 230, 'CONTA DE LUZ', '#6b4713', 'EM ATRASO'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('ENERGIA', 'Negocie', 'pelo app ou site', '#8a5f1f')))
    )


@scene('inmet-alerta-chuva-29-30-novembro-2026', '#2b4a66', (60, 100, 760))
def _():
    rows = label_rows([('Estados com alerta', '11'), ('Chuva em 24 h', '50 a 100 mm'), ('Vale até', 'manhã de 30/11'), ('Defesa Civil', '199')], 46, 170, 408, 64, 21, hl=(1, '#dbe9f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ALERTA DO INMET', '#1d3347', rows))
        + g(690, 130, 4, 1, calendar_month('NOVEMBRO', 0, 30, marks=(29, 30), w=520, h=520, accent='#2f6f9f', mark_color='#e8590c'))
        + g(1290, 110, 6, 1, tag('29 e 30/11', 300, '#e8590c'))
        + g(1010, 760, -4, 1, stamp('CHUVA FORTE', 440, '#dbe9f5', -4))
    )


@scene('pib-3o-trimestre-2-12-agenda-semana', '#2f5d62', (60, 100, 760))
def _():
    rows = label_rows([('PIB do 3º tri', '2/12'), ('Horário', '9h'), ('Projeção Bradesco', '-0,2%'), ('Produção industrial', '3/12')], 46, 170, 408, 64, 21, hl=(0, '#d9ecee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AGENDA DA SEMANA', '#1f4448', rows))
        + g(690, 130, 4, 1, tag('PIB sai em 2/12', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(2,), accent='#1f4448', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('PIB', '3º trimestre', 'IBGE divulga às 9h', '#2f5d62')))
    )


@scene('focus-30-novembro-2026', '#6a3d7c', (50, 100, 740))
def _():
    rows = label_rows([('IPCA 2026', '5,17%'), ('IPCA 2027', '5,19%'), ('PIB 2027', '0,90%'), ('Dólar fim de 2026', 'R$ 5,60')], 46, 170, 408, 64, 21, hl=(3, '#eadcf0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM FOCUS 30/11', '#4d2a5c', rows))
        + g(690, 120, 4, 1, calendar_month('NOVEMBRO 2026', 0, 30, marks=(30,), w=520, h=520, accent='#4d2a5c', mark_color='#e8590c'))
        + g(1270, 110, 6, 1, tag('R$ 5,60', 260, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('stf-eleicao-rio-plenario-virtual-4-12', '#4a4f7a', (50, 100, 740))
def _():
    rows = label_rows([('Ação', 'PSD'), ('Relator', 'Zanin'), ('Sessão virtual', 'a partir de 4/12'), ('Votação até', '15/12')], 46, 170, 408, 64, 21, hl=(2, '#dfe1f2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLENÁRIO VIRTUAL', '#2f3359', rows))
        + g(690, 130, 4, 1, tag('Julgamento em 4/12', 400, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(4, 15), accent='#2f3359', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Rio', '2º turno?', 'STF analisa pedido', '#4a4f7a', check=False)))
    )


@scene('camara-maioridade-penal-comissao-2-12', '#6b3f3a', (50, 100, 740))
def _():
    rows = label_rows([('Proposta', 'PEC 32/2015'), ('Relator', 'Mendonça Filho'), ('Reunião', '2/12, 14h30'), ('Depois', 'Plenário, 2 turnos')], 46, 170, 408, 64, 21, hl=(2, '#f3dfdc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'COMISSÃO ESPECIAL', '#4a2623', rows))
        + g(690, 130, 4, 1, tag('Adiada para 2/12', 380, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(2,), accent='#4a2623', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('2/12', 'Comissão', 'Votação adiada', '#6b3f3a', check=False)))
    )


@scene('hpv-resgate-vacinal-ate-31-12', '#2f6b63', (50, 100, 740))
def _():
    rows = label_rows([('Idade', '15 a 19 anos'), ('Prazo', 'até 31/12'), ('Onde', 'Unidade de saúde'), ('Doses aplicadas', '287 mil')], 46, 170, 408, 64, 21, hl=(1, '#d8efe9'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'RESGATE CONTRA HPV', '#1d4a44', rows))
        + g(690, 130, 4, 1, tag('Prazo: 31/12', 340, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(31,), accent='#1d4a44', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('HPV', 'Vacina no SUS', 'Leve a carteira', '#2f6b63', check=True)))
    )


@scene('caged-outubro-2026', '#1f6a5a', (50, 100, 740))
def _():
    rows = label_rows([('Saldo em outubro', '3.271'), ('Setembro de 2026', '121,3 mil'), ('Acumulado 2026', '1,26 mi'), ('Salário de admissão', 'R$ 2.420')], 46, 170, 408, 64, 21, hl=(0, '#d3ebe4'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CAGED: OUTUBRO 2026', '#14463b', rows))
        + g(660, 150, 5, 1, booklet(260, 360))
        + g(1000, 120, 8, 1, tag('3.271 vagas', 290, '#e8590c'))
        + g(1230, 330, 6, 1, phone(250, 500, phone_screen('Salário médio', 'R$ 2.420,63', 'de admissão em out/2026', '#14463b')))
        + g(700, 640, -4, 1, banknote(330, 160, value='R$'))
    )


@scene('fechamento-ibovespa-178-mil-30-novembro-2026', '#2c5a7a', (60, 100, 760))
def _():
    rows = label_rows([('Ibovespa (fechamento)', '178.348'), ('Alta no dia', '1,01%'), ('Alta em novembro', '6,21%'), ('Dólar', 'R$ 5,57')], 46, 170, 408, 64, 21, hl=(2, '#d6e6f1'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FECHAMENTO 30/11', '#1d3f57', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.1, 0.35, 0.3, 0.6, 0.75, 0.9), color='#2f9e44', title='IBOVESPA EM NOVEMBRO'))
        + g(1290, 110, 6, 1, tag('+6,21% no mês', 330, '#2b8a3e'))
        + g(1330, 500, -4, 1, coin(70))
        + g(1010, 700, -5, 1, stamp('MELHOR MÊS DESDE JAN', 520, '#f4e3c3', -4))
    )


@scene('alckmin-ministerio-seguranca-publica-2026', '#3f4f6e', (50, 100, 740))
def _():
    rows = label_rows([('Convite de Lula', '30/11'), ('Cargo', 'Ministro'), ('Pasta', 'Segurança Pública'), ('Novo mandato', 'a partir de 5/1')], 46, 170, 408, 64, 21, hl=(2, '#dde3f0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MINISTÉRIO NOVO', '#26324a', rows))
        + g(690, 130, 4, 1, tag('Alckmin convidado', 400, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('JAN 2027', 5, 31, marks=(5,), accent='#26324a', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Segurança', 'Pública', 'Pasta será criada', '#3f4f6e', check=False)))
    )


@scene('decreto-536-nomeacoes-2026', '#5a4a6e', (50, 100, 740))
def _():
    rows = label_rows([('Total autorizado', '536'), ('Ibama', '150'), ('Fiocruz', '137'), ('ICMBio', '110')], 46, 170, 408, 64, 21, hl=(0, '#e4dcef'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'DECRETO 13.176/2026', '#3a2d4d', rows))
        + g(690, 130, 4, 1, tag('536 nomeações', 360, '#e8590c'))
        + g(1130, 100, 5, 1, envelope(430, 270))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Nomeações', '536', 'sete órgãos federais', '#4b3b63', check=True)))
        + g(1260, 560, 6, 1, pen(360))
    )


@scene('confaz-icms-combustiveis', '#2f5d62', (80, 100, 860))
def _():
    rows = label_rows([('Vigência', '1º/12/2026'), ('Etanol no DF', 'R$ 4,58/L'), ('GNV no DF', 'R$ 6,78/m³'), ('QAV em TO', 'R$ 11,52/L')], 46, 170, 408, 64, 21, hl=(0, '#d6ebec'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'PREÇOS PARA O ICMS', '#2f5d62', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.6, '#9cc7ca'), (0.8, '#5f9ca1'), (1.0, '#2f5d62'))) + '</g>'))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(1,), w=460, h=500, accent='#2f5d62', mark_color='#e8590c'))
        + g(1290, 150, 7, 1, fuel_pump())
        + g(1130, 640, -4, 1, tag('1º/12', 240, '#e8590c'))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('esocial-jornada-prazo-2026', '#2d5b7a', (50, 100, 740))
def _():
    rows = label_rows([('Novas regras', '16/12'), ('Jornada máxima', '42h'), ('Descanso', '2 dias'), ('Prazo eSocial', '15/01')], 46, 170, 408, 64, 21, hl=(3, '#d9e8f2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'JORNADA NO ESOCIAL', '#1f4560', rows))
        + g(690, 130, 4, 1, tag('Prazo: 15/01', 330, '#e8590c'))
        + g(1130, 90, 5, 0.9, calendar_month('JAN 2027', 5, 31, marks=(15,), accent='#1f4560', mark_color='#e8590c'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('eSocial', '42h', 'dados contratuais', '#2d5b7a', check=True)))
    )


@scene('decreto-orcamento', '#3d5a80', (140, 120, 800))
def _():
    return (
        g(150, 130, -5, 1, doc(500, 600, 'DECRETO', '#3d5a80', label_rows([('Contenção', 'R$ 12,6 bi'), ('Liberado', 'R$ 3,43 bi'), ('Prazo', '2 dias úteis')], 46, 150, 408, 56, 20, hl=(0, '#fff3bf')) + lines(46, 360, 408, 8, seed=52)))
        + g(760, 200, 6, 1, chart_paper(460, 330, bars=[(0.9, '#e07a5f'), (0.7, '#e07a5f'), (0.5, '#81b29a'), (0.35, '#81b29a'), (0.3, '#81b29a')], title='LIMITES'))
        + g(1290, 150, -8, 1, calculator())
        + g(980, 600, 0, 1, coins_stack(4), 'sh')
        + g(1250, 640, -6, 1, stamp('PUBLICADO', 240, '#2b8a3e'))
    )


@scene('ipca-nova-cesta-2027', '#7a4b2d', (60, 100, 740))
def _():
    rows = label_rows([('Subitens IPCA', '377 → 353'), ('Plano de saúde', '5,95%'), ('Gasolina', '4,97%'), ('Cidades', '16 → 17')], 46, 170, 408, 64, 21, hl=(1, '#f3e1d3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CESTA DO IPCA', '#5a3419', rows))
        + g(690, 130, 4, 1, tag('A partir de 2027', 360, '#2b8a3e'))
        + g(1130, 90, 5, 0.95, chart_paper(430, 330, bars=[(0.9, '#c9915f'), (0.7, '#c9915f'), (0.5, '#e9b949'), (0.35, '#e9b949'), (0.3, '#e9b949')], title='PESOS'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('IPCA', '353', 'subitens pesquisados', '#7a4b2d', check=True)))
        + g(1280, 560, 6, 1, calculator())
    )


def id_card(w=460, h=290, accent='#0b6e6e'):
    b = f'<rect width="{w}" height="{h}" rx="20" fill="#f7fbfa"/><rect width="{w}" height="62" rx="20" fill="{accent}"/><rect y="40" width="{w}" height="22" fill="{accent}"/>'
    b += '<text x="26" y="42" font-size="24" font-weight="800" letter-spacing="2" fill="#fff">IDENTIDADE</text>'
    b += '<rect x="26" y="88" width="120" height="150" rx="10" fill="#cfe3df"/><circle cx="86" cy="140" r="26" fill="#9bbdb6"/><path d="M40 238 Q86 170 132 238 Z" fill="#9bbdb6"/>'
    b += lines(170, 104, 250, 5, gap=30, h=11, color='#c3cfcb', seed=7)
    for r in (12, 22, 32, 42):
        b += f'<path d="M{w - 80 - r} 250 a{r} {r} 0 0 1 {r * 2} 0" fill="none" stroke="{accent}" stroke-width="4" opacity=".5"/>'
    return b


@scene('cin-biometria', '#2f5d62', (60, 100, 740))
def _():
    rows = label_rows([('Prazo', '31/12/2026'), ('Primeira via em papel', 'Grátis'), ('Só a CIN vale', 'desde 2028'), ('Coleta', 'Digitais e foto')], 46, 170, 408, 64, 21, hl=(0, '#d8f3dc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BIOMETRIA', '#1f4e52', rows))
        + g(690, 130, 4, 1, tag('Agende a coleta', 340, '#e8590c'))
        + g(1060, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(31,), accent='#1f4e52', mark_color='#e8590c'))
        + g(700, 470, -4, 0.95, id_card())
        + g(1280, 560, 6, 0.9, phone(250, 500, phone_screen('Agendamento', '31/12', 'prazo da biometria', '#2f5d62', check=True)))
    )


@scene('ibovespa-queda-primeiro-pregao-dezembro-2026', '#4a3a6b', (80, 100, 860))
def _():
    rows = label_rows([('Ibovespa', '174.631 pts'), ('Queda no dia', '-2,08%'), ('Dólar', 'R$ 5,58'), ('Alta no dia', '+0,33%')], 46, 170, 408, 64, 21, hl=(1, '#e4dcf3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MERCADO 1/12/2026', '#3a2c5c', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#c9bde6'), (0.7, '#8d78c4'), (0.45, '#3a2c5c'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#7f6bb8', '#5a4891', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,58</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Ibovespa', '174.631', 'fechamento de 1/12', '#3a2c5c', check=False)))
        + g(1060, 640, -4, 1, tag('Queda de 2,08%', 300, '#e03131'), 'shs')
    )


@scene('aviso-vermelho-sul-1-dezembro-2026', '#3a4f6b', (60, 100, 760))
def _():
    rows = label_rows([('Aviso', 'Vermelho'), ('Estados', 'RS, SC e PR'), ('Risco', 'Granizo e vento'), ('Defesa Civil', '199')], 46, 170, 408, 64, 21, hl=(0, '#f6dcdc'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AVISO DO INMET', '#7a1f1f', rows))
        + g(690, 130, 4, 1, tag('Tempestade no Sul', 380, '#e03131'))
        + g(1130, 90, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(1,), accent='#7a1f1f', mark_color='#e03131'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('ALERTA', 'CEP 40199', 'Defesa Civil por SMS', '#a52a2a', check=False)))
        + g(1160, 600, 4, 1, stamp('GRANDE PERIGO', 360, '#e03131', 4))
    )


@scene('firjan-el-nino-pib-2026', '#7a4b2d', (60, 100, 760))
def _():
    rows = label_rows([('Perda do PIB', 'até 1,1%'), ('Em reais', 'R$ 143 bi'), ('Empregos em risco', '694 mil'), ('Mato Grosso', '-6,4%')], 46, 170, 408, 64, 21, hl=(0, '#f3e1cf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'EL NIÑO E O PIB', '#5a3319', rows))
        + g(690, 130, 4, 1, tag('Estudo da Firjan', 340, '#e8590c'))
        + g(1130, 110, 5, 0.9, banknote(380, 190, '#b88a5e', '#7a4b2d', 'R$'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('El Niño', '-1,1%', 'do PIB, segundo a Firjan', '#7a4b2d', check=False)))
    )


@scene('trabuco-febraban-fala-fiscal-2026', '#2f4858', (80, 100, 860))
def _():
    rows = label_rows([('Evento', 'Almoço da Febraban'), ('Data', '01/12'), ('Compromisso', 'Metas fiscais'), ('Gasto', 'Conter alta'), ('Dívida', 'Estabilizar')], 46, 170, 408, 64, 21, hl=(2, '#d8e6ee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FALA FISCAL', '#1f3340', rows))
        + g(690, 130, 4, 1, tag('Fazenda 2027', 300, '#e8a317'))
        + g(1180, 110, 5, 0.9, coin(70, '#e9b949', '#b8862b', 'R$'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Meta fiscal', '01/12', 'primeira fala pública', '#2f4858', check=False)))
    )


@scene('pib-3t-2026-queda', '#5b3a46', (60, 100, 620))
def _():
    rows = label_rows([('PIB no trimestre', '-0,4%'), ('Contra 3T de 2025', '+1,1%'), ('Em 4 trimestres', '+2,0%'), ('Serviços', '-0,4%'), ('Comércio', '-1,3%')], 46, 170, 408, 64, 21, hl=(0, '#f1dde3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PIB DO 3º TRIMESTRE', '#4a2a37', rows))
        + g(690, 130, 4, 1, tag('Dado do IBGE', 320, '#e8590c'))
        + g(1110, 90, 5, 0.95, chart_paper(430, 330, bars=[(0.9, '#c98a9d'), (0.8, '#c98a9d'), (0.85, '#c98a9d'), (0.6, '#e03131')], title='PIB'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('PIB 3T', '-0,4%', 'primeira queda desde 2021', '#5b3a46', check=False)))
        + g(1280, 560, 6, 1, calculator())
    )


@scene('meu-sus-digital-qr-code', '#1f5f7a', (60, 100, 620))
def _():
    rows = label_rows([('Documento', 'IPS Brasil'), ('Validade do QR', '72 horas'), ('Tentativas de senha', '4'), ('Acesso', 'CPF e gov.br'), ('Previsão', 'até 15 dias')], 46, 170, 408, 64, 21, hl=(1, '#d3ebf5'))
    qr = ''.join(f'<rect x="{20 + (i % 7) * 30}" y="{20 + (i // 7) * 30}" width="26" height="26" fill="#102a36"/>' for i in range(49) if (i * 7 + i // 3) % 3 != 0)
    return (
        g(60, 100, -3, 1, doc(500, 580, 'HISTÓRICO DE SAÚDE', '#144659', rows))
        + g(690, 130, 4, 1, tag('QR Code', 230, '#2b8a3e'))
        + g(1100, 90, 5, 0.95, '<rect width="250" height="250" rx="16" fill="#fff"/>' + qr)
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Meu SUS Digital', '72 h', 'validade do QR Code', '#1f5f7a', check=True)))
    )


@scene('pec-seguranca-promulgacao-3-12', '#3b4a6b', (60, 100, 620))
def _():
    rows = label_rows([('Proposta', 'PEC 18/2025'), ('Sessão', '3/12, 10h'), ('Local', 'Plenário do Senado'), ('Votação no Senado', 'Unânime'), ('Cria na Constituição', 'Susp')], 46, 170, 408, 64, 21, hl=(1, '#dde3f0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROMULGAÇÃO DA PEC', '#2b3752', rows))
        + g(690, 130, 4, 1, tag('Congresso', 280, '#e8590c'))
        + g(1130, 110, 5, 0.9, stamp('SESSÃO 3/12', 300, '#c0392b', -8))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Congresso', '3/12', 'sessão às 10h', '#3b4a6b', check=False)))
    )


@scene('comef-renda-comprometida-recorde', '#37594f', (60, 100, 620))
def _():
    rows = label_rows([('Documento', 'Ata do Comef'), ('Divulgação', '2/12'), ('Renda com dívidas', 'Máxima em 21 anos'), ('Pesa mais', 'Cartão de crédito'), ('Concessão', 'Mais cautela')], 46, 170, 408, 64, 21, hl=(2, '#d9ebe5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PRESSÃO SOBRE AS FAMÍLIAS', '#264238', rows))
        + g(690, 130, 4, 1, tag('Banco Central', 290, '#e8a317'))
        + g(1110, 90, 5, 0.95, chart_paper(430, 330, bars=[(0.45, '#8fb8aa'), (0.55, '#8fb8aa'), (0.7, '#8fb8aa'), (0.95, '#e03131')], title='Renda comprometida'))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Comef', '21 anos', 'máxima da série', '#37594f', check=False)))
    )


@scene('inss-afastamento-protetivo-5-mil', '#6b3b5e', (60, 100, 620))
def _():
    rows = label_rows([('Benefício', 'Afastamento protetivo'), ('Pedidos até 2/12', '5 mil'), ('Duração', 'Até 6 meses'), ('Carência', 'Nenhuma'), ('Perícia', 'Dispensada')], 46, 170, 408, 64, 21, hl=(1, '#f3e1ee'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEDIDOS AO INSS', '#4b2742', rows))
        + g(690, 130, 4, 1, tag('Meu INSS', 280, '#e8590c'))
        + g(1130, 110, 5, 0.9, stamp('SEM PERÍCIA', 300, '#c0392b', -8))
        + g(780, 470, -4, 0.9, phone(250, 500, phone_screen('Meu INSS', '5 mil', 'pedidos feitos', '#6b3b5e', check=True)))
    )


@scene('ibovespa-pib-fechamento-2-dezembro-2026', '#1f5c5a', (80, 100, 860))
def _():
    rows = label_rows([('Ibovespa', '172.625 pts'), ('Queda no dia', '-1,15%'), ('Dólar', 'R$ 5,59'), ('Alta no dia', '+0,01%')], 46, 170, 408, 64, 21, hl=(1, '#d7ece9'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MERCADO 2/12/2026', '#174543', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#b9dcd8'), (0.7, '#6fb3ac'), (0.45, '#174543'))) + '</g>'))
        + g(700, 110, 5, 1, banknote(380, 190, '#5fa8a1', '#2f7d76', 'US$'))
        + g(760, 380, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,59</text>')
        + g(1250, 120, 7, 1, phone(250, 500, phone_screen('Ibovespa', '172.625', 'fechamento de 2/12', '#174543', check=False)))
        + g(1060, 640, -4, 1, tag('Queda de 1,15%', 300, '#e03131'), 'shs')
    )


@scene('ipc-fipe-novembro-2026', '#7a4b2a', (30, 130, 840))
def _():
    rows = label_rows([('Índice', 'IPC-Fipe'), ('Novembro', '0,50%'), ('12 meses', '3,90%'), ('Alimentação', '1,16%'), ('Cidade', 'São Paulo')], 46, 170, 408, 64, 21, hl=(1, '#f6e3d2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PREÇOS EM NOVEMBRO', '#5a361d', rows))
        + g(700, 100, 4, 0.95, chart_paper(430, 330, bars=[(0.55, '#e3b58f'), (0.63, '#c9824f'), (0.9, '#8a4f28')], title='IPC-Fipe'))
        + g(780, 480, -4, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">0,50</text>')
        + g(1190, 400, 6, 0.9, phone(250, 500, phone_screen('IPC-Fipe', '0,50%', 'em novembro', '#7a4b2a', check=False)))
    )


@scene('ultraprocessados-escolas-cas', '#2f6b45', (30, 130, 840))
def _():
    rows = label_rows([('Projeto', 'PL 4.501/2020'), ('Comissão', 'CAS, 1º turno'), ('Escolas', 'Públicas e privadas'), ('Lanche saudável', '1 por dia'), ('Adaptação', '12 meses')], 46, 170, 408, 64, 21, hl=(3, '#dcefe0'))
    fruit = lambda c: f'<circle r="86" fill="{c}"/><ellipse cx="-26" cy="-30" rx="24" ry="16" fill="#fff" opacity=".35"/><path d="M0 -80 q4 -34 22 -46" stroke="#5b3a24" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 -110 q38 -22 62 4 q-36 24 -62 -4" fill="#8ccf5f"/>'
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ALIMENTAÇÃO ESCOLAR', '#214d31', rows))
        + g(800, 250, -6, 1, fruit('#e0483b'))
        + g(1010, 320, 8, 0.95, fruit('#f29f2e'))
        + g(700, 460, -4, 1, box(420, 300))
        + g(1190, 150, 6, 0.95, phone(250, 500, phone_screen('Senado', '12 meses', 'para adaptar', '#2f6b45', check=False)))
    )


@scene('estatuto-aprendiz-senado-aprova', '#274b7a', (30, 130, 840))
def _():
    rows = label_rows([('Projeto', 'PL 6.461/2019'), ('Cota', '5% a 15%'), ('Contrato', 'até 2 anos'), ('Emenda', '35 a 33'), ('Próximo passo', 'Câmara')], 46, 170, 408, 64, 21, hl=(1, '#dbe6f6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ESTATUTO DO APRENDIZ', '#1b3557', rows))
        + g(720, 120, 6, 1, booklet(260, 360))
        + g(780, 540, -5, 1, id_card(420, 265, '#274b7a'))
        + g(1190, 150, 5, 0.95, phone(250, 500, phone_screen('Senado', '5% a 15%', 'cota de aprendizes', '#274b7a', check=False)))
    )


@scene('maioridade-penal-parecer-vista', '#4a4458', (30, 130, 840))
def _():
    rows = label_rows([('Proposta', 'PEC 32/2015'), ('Leitura', '2/12'), ('Idade proposta', '16 anos'), ('Votação', 'Adiada (vista)'), ('Hoje', '18 anos')], 46, 170, 408, 64, 21, hl=(3, '#e6e1f0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PARECER NA COMISSÃO', '#342f40', rows))
        + g(690, 140, 4, 0.95, calendar_month('DEZEMBRO 2026', 2, 31, marks=(2,), accent='#4a4458', mark_color='#e8590c'))
        + g(1280, 200, 6, 0.9, phone(250, 500, phone_screen('Comissão', 'Vista', 'votação adiada', '#4a4458', check=False)))
        + g(800, 720, -4, 1, pen(360))
    )


@scene('fgts-saque-aniversario-calendario-2027', '#1d5c8a', (30, 130, 840))
def _():
    rows = label_rows([('Saldo', 'Saque'), ('R$ 400', 'R$ 200'), ('R$ 2.000', 'R$ 750'), ('R$ 8.000', 'R$ 2.250'), ('R$ 25.000', 'R$ 4.150')], 46, 170, 408, 64, 21, hl=(2, '#d8e9f6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SAQUE-ANIVERSÁRIO', '#15446a', rows))
        + g(690, 140, 4, 0.95, calendar_month('JANEIRO 2027', 5, 31, marks=(4,), accent='#15446a', mark_color='#e8590c'))
        + g(1250, 170, 6, 0.95, cake(120, 1) if False else booklet(260, 360, '#15446a'))
        + g(820, 700, -4, 1, banknote(330, 160, '#5fb37a', '#3c8f5a', 'R$'))
        + g(1310, 700, 0, 1, coin(60))
    )


@scene('pec-fundo-df-senado-aprova', '#5c3d6e', (30, 130, 840))
def _():
    rows = label_rows([('Proposta', 'PEC 1/2025'), ('1º turno', '59 a 1'), ('2º turno', '63 a 0'), ('Fundo', 'FCDF'), ('Próximo passo', 'Câmara')], 46, 170, 408, 64, 21, hl=(2, '#ebdff2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'APROVADA NO SENADO', '#432b52', rows))
        + g(700, 140, 4, 0.95, calendar_month('DEZEMBRO 2026', 2, 31, marks=(2,), accent='#432b52', mark_color='#e8590c'))
        + g(1280, 190, 6, 0.9, phone(250, 500, phone_screen('Senado', '63 a 0', '2º turno', '#5c3d6e', check=True)))
        + g(800, 720, -4, 1, pen(360))
    )


@scene('bc-leilao-de-linha-2-bilhoes', '#17514a', (30, 130, 840))
def _():
    rows = label_rows([('Data', '2/12/2026'), ('Total vendido', 'US$ 2 bi'), ('Leilão A', 'US$ 1,25 bi'), ('Leilão B', 'US$ 750 mi'), ('Entrega', '4/1/2027')], 46, 170, 408, 64, 21, hl=(1, '#d5ece7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'LEILÕES DE LINHA', '#103a35', rows))
        + g(720, 130, 6, 1, banknote(400, 200, '#5fa8a1', '#2f7d76', 'US$'))
        + g(750, 400, -5, 1, banknote(400, 200, '#6fbf8c', '#3c8f5a', 'US$'))
        + g(1230, 150, 5, 0.95, phone(250, 500, phone_screen('Banco Central', 'US$ 2 bi', 'com recompra', '#17514a', check=False)))
        + g(1130, 690, -4, 1, tag('Com recompra', 380, '#e8a317'))
    )


@scene('app-caixa-saldos', '#1f5f8b', (60, 100, 780))
def _():
    rows = label_rows([('FGTS', 'ver contas'), ('Abono salarial', 'consultar'), ('Seguro-desemprego', 'consultar'), ('Conta e poupança', 'saldo')], 46, 170, 408, 64, 21, hl=(0, '#d9ecf7'))
    return (
        g(80, 110, -3, 1, doc(500, 580, 'SALDOS NO CPF', '#143f5e', rows))
        + g(690, 120, 5, 1.1, phone(250, 500, phone_screen('Consulta', 'Grátis', 'só em loja oficial', '#1f5f8b', check=True)))
        + g(1250, 230, -5, 1, magnifier(120))
        + g(1120, 500, 6, 1, banknote(value='R$'))
        + g(1000, 640, -4, 1, coins_stack(5, 50))
    )


@scene('industria-outubro-2026', '#7a4a26', (60, 100, 800))
def _():
    rows = label_rows([('Outubro x setembro', '-0,2%'), ('Contra out/2025', '-2,8%'), ('Desde maio', '-4,5%'), ('Janeiro a outubro', '+0,1%')], 46, 170, 408, 64, 21, hl=(0, '#f6e3d3'))
    return (
        g(80, 110, -3, 1, doc(500, 580, 'INDÚSTRIA: IBGE', '#4d2c14', rows))
        + g(670, 130, 4, 1, chart_paper(500, 360, bars=((0.95, '#e8c3a0'), (0.86, '#d9a273'), (0.86, '#c98250'), (0.8, '#b86a36'), (0.73, '#9a5427'), (0.71, '#6d3a18'))))
        + g(1240, 170, 7, 0.85, calculator())
        + g(800, 540, -5, 1, box(360, 260))
        + g(1280, 620, 0, 1, coins_stack(4, 48))
    )


@scene('amazonia-queimadas-novembro-2026', '#2f4a36', (60, 100, 800))
def _():
    rows = label_rows([('Focos em novembro', '21.638'), ('Ano de 2026', '70.125'), ('Todo 2025', '43.131'), ('Pará no mês', '14.582')], 46, 170, 408, 64, 21, hl=(0, '#fbe0cf'))
    return (
        g(80, 110, -3, 1, doc(500, 580, 'QUEIMADAS: INPE', '#1d3324', rows))
        + g(670, 120, 4, 1, chart_paper(500, 350, bars=((0.6, '#f6b48a'), (0.97, '#d9480f'))))
        + g(1180, 130, 5, 0.7, calendar_month('NOV 2026', 0, 30, accent='#b23b0e', mark_color='#b23b0e'))
        + g(700, 580, -4, 1, tag('Áreas embargadas', 420, '#e8590c'))
        + g(1320, 630, 5, 0.9, magnifier(100))
    )


@scene('pec-seguranca-emenda-142-promulgada', '#24505c', (60, 100, 620))
def _():
    rows = label_rows([('Emenda', 'nº 142/2026'), ('Origem', 'PEC 18/2025'), ('Promulgação', '3/12'), ('Susp', 'na Constituição'), ('Fundos', '50% repassados')], 46, 170, 408, 64, 21, hl=(0, '#d6eaee'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'EMENDA PROMULGADA', '#17363f', rows))
        + g(660, 130, 4, 1, tag('Em vigor', 270, '#e8a317'))
        + g(1100, 150, 5, 0.95, stamp('PROMULGADA', 340, '#c0392b', -8))
        + g(760, 330, -4, 1, booklet(280, 390, '#17363f', 'CONSTITUIÇÃO', 'FEDERAL'))
        + g(1180, 350, 6, 0.95, phone(250, 500, phone_screen('Congresso', '3/12', 'sessão no Senado', '#24505c', check=True)))
        + g(790, 790, -3, 1, pen(330))
    )


@scene('inss-idade-minima-prazos-ministro', '#8a5a1f', (60, 100, 620))
def _():
    rows = label_rows([('Análise de pedido', '23 dias'), ('Espera por perícia', '16 dias'), ('Prazo legal', '45 dias'), ('Mulher em 2027', '60 anos'), ('Homem em 2027', '65 anos')], 46, 170, 408, 64, 21, hl=(0, '#f7ead3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'INSS: PRAZOS E IDADE', '#5e3c12', rows))
        + g(690, 130, 4, 0.95, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), accent='#5e3c12', mark_color='#e8590c'))
        + g(1270, 160, 6, 0.95, phone(250, 500, phone_screen('Meu INSS', '23 dias', 'análise média', '#8a5a1f', check=True)))
        + g(760, 700, -4, 1, glasses(0.9) if False else pen(340))
        + g(1130, 700, 0, 1, coins_stack(4, 48))
    )


@scene('bolsa-familia-dezembro-dia-10', '#6b2f5c', (60, 100, 620))
def _():
    rows = label_rows([('Pagamento', '10/12'), ('Finais de NIS', '1 a 0'), ('Antes: final 1', '10/12'), ('Antes: final 2', '11/12'), ('Antes: finais 3 a 0', '14/12')], 46, 170, 408, 64, 21, hl=(0, '#f4dcee'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLSA FAMÍLIA', '#4a1d40', rows))
        + g(660, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#4a1d40', mark_color='#e8590c'))
        + g(1240, 160, 6, 0.95, phone(250, 500, phone_screen('Caixa Tem', '10/12', 'todos os finais', '#6b2f5c', check=True)))
        + g(700, 690, -5, 1, banknote())
        + g(1130, 720, 0, 1, coins_stack(4, 48))
    )


@scene('filiacao-abandono-afetivo-pl-4909', '#2f4858', (60, 100, 620))
def _():
    rows = label_rows([('Decisão', 'só judicial'), ('Pensão entre ambos', 'acaba'), ('Herança do filho', 'mantida'), ('Sobrenome', 'pode sair'), ('Próxima etapa', 'Senado')], 46, 170, 408, 64, 21, hl=(0, '#dbe9f1'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 4909/2026', '#1c2f3b', rows))
        + g(670, 130, 4, 1, sheet(430, 560, 'CERTIDÃO DE NASCIMENTO', '#3d6478', seed=7))
        + g(1130, 160, 5, 0.95, stamp('AVERBAÇÃO', 330, '#c0392b', -8))
        + g(1180, 370, 6, 0.9, booklet(280, 390, '#1c2f3b', 'CÓDIGO', 'CIVIL'))
        + g(760, 760, -4, 1, pen(340))
    )


@scene('mutirao-cancer-de-pele-5-12', '#c9661a', (20, 205, 650))
def _():
    rows = label_rows([('Data', '5/12'), ('Horário', '9h às 15h'), ('Postos', 'mais de 100'), ('Custo', 'gratuito'), ('Levar', 'identidade')], 46, 170, 408, 64, 21, hl=(0, '#fde3cc'))
    bottle = ('<rect x="40" y="0" width="90" height="60" rx="10" fill="#e8590c"/><rect y="50" width="170" height="300" rx="42" fill="#fff"/>'
              '<rect x="20" y="140" width="130" height="120" rx="14" fill="#ffd8a8"/>'
              '<text x="85" y="195" font-size="26" font-weight="900" text-anchor="middle" fill="#7a3a0a">PROTETOR</text>'
              '<text x="85" y="232" font-size="26" font-weight="900" text-anchor="middle" fill="#7a3a0a">SOLAR</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MUTIRÃO DA PELE', '#8a3f0b', rows))
        + g(660, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(5,), accent='#8a3f0b', mark_color='#1864ab'))
        + g(1290, 150, 8, 1.1, bottle)
        + g(930, 620, -6, 1, magnifier(110))
        + g(1300, 690, -5, 0.8, glasses())
    )


@scene('compras-internacionais-imposto-natal-2026', '#1f5c4a', (20, 205, 650))
def _():
    rows = label_rows([('Compra (US$ 40)', 'R$ 224,00'), ('Importação', 'R$ 0,00'), ('ICMS 17%', 'R$ 45,88'), ('Total', 'R$ 269,88'), ('Dólar usado', 'R$ 5,60')], 46, 170, 408, 64, 21, hl=(3, '#d3f9d8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SITE CERTIFICADO', '#123b2f', rows))
        + g(670, 150, 5, 1, box(420, 320))
        + g(1200, 120, 8, 1, gift())
        + g(1220, 450, -5, 0.8, phone(250, 500, phone_screen('Receita', 'IA', 'tira dúvidas', '#1f5c4a', check=True)))
        + g(720, 600, -6, 1, banknote(value='US$'))
        + g(1110, 760, 0, 1, coins_stack(4, 48))
    )


@scene('reforma-tributaria-decreto-13194', '#3c3f7a', (20, 205, 650))
def _():
    rows = label_rows([('CBS', 'Decreto 13.194'), ('IBS', 'Resolução 23'), ('Notas fiscais', 'correção'), ('Imóveis', 'permuta'), ('Cooperativas', 'até 15/12')], 46, 170, 408, 64, 21, hl=(4, '#e0e3ff'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'REGULAMENTO AJUSTADO', '#25275a', rows))
        + g(670, 130, 4, 1, sheet(420, 560, 'NOTA FISCAL', '#3c3f7a', seed=5))
        + g(1160, 130, 5, 0.7, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#25275a', mark_color='#e8590c'))
        + g(1210, 540, 7, 0.72, booklet(280, 390, '#25275a', 'REFORMA', 'TRIBUTÁRIA'))
        + g(780, 770, -5, 1, pen(340))
    )


@scene('cpnu-1-sexta-convocacao-1388', '#1f4a7a', (30, 80, 1180))
def _():
    rows = label_rows([('Convocados', '1.388'), ('Cargos', '122'), ('Órgãos', '18'), ('Remanescentes', '1.333'), ('Adicionais', '55')], 46, 170, 408, 64, 21, hl=(0, '#dbe8f8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CPNU 1: 6ª CHAMADA', '#12304f', rows))
        + g(670, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(3,), accent='#12304f', mark_color='#e8590c'))
        + g(1240, 140, 6, 0.95, sheet(330, 520, 'DIÁRIO OFICIAL', '#12304f', seed=8))
        + g(930, 700, -4, 1, pen(340))
        + g(1380, 650, 0, 0.9, magnifier(105))
    )


@scene('stf-indicacao-fica-para-2027', '#3a3047', (30, 80, 1180))
def _():
    rows = label_rows([('Indicação', '2027'), ('Vaga desde', 'out/2025'), ('Etapa 1', 'CCJ'), ('Etapa 2', 'Plenário'), ('Mínimo', '41 de 81')], 46, 170, 408, 64, 21, hl=(0, '#e9e0f5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'VAGA NO SUPREMO', '#251d30', rows))
        + g(670, 130, 4, 1, calendar_month('JANEIRO 2027', 5, 31, accent='#251d30', mark_color='#e8590c'))
        + g(1230, 150, 6, 1.1, booklet(280, 390, '#251d30', 'CONSTITUIÇÃO', 'FEDERAL'))
        + g(790, 750, -4, 1, pen(340))
        + g(1400, 660, 0, 0.9, glasses())
    )


@scene('contrata-brasil-mei-100-milhoes', '#1d6a63', (30, 80, 1180))
def _():
    rows = label_rows([('Contratações', '+ R$ 100 mi'), ('Serviços', 'R$ 48,6 mi'), ('Agric. familiar', 'R$ 50,5 mi'), ('Fornecedores', '45 mil'), ('Ocupações', '272')], 46, 170, 408, 64, 21, hl=(0, '#d5f0ec'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BALANÇO ATÉ OUTUBRO', '#10433e', rows))
        + g(680, 140, 5, 1.05, phone(250, 500, phone_screen('MEI', '13.098', 'R$ por contrato', '#1d6a63', check=True)))
        + g(1080, 150, -4, 1, booklet(280, 390, '#10433e', 'PEQUENOS', 'REPAROS'))
        + g(1370, 470, 6, 1, banknote())
        + g(1040, 640, -6, 1, pen(340))
        + g(1360, 720, 0, 1, coins_stack(4, 48))
    )


@scene('dolar-3-12-quarta-alta', '#12324a', (30, 80, 1180))
def _():
    rows = label_rows([('Dólar em 3/12', '≈ R$ 5,68'), ('Dólar em 2/12', 'R$ 5,5873'), ('Altas seguidas', '4'), ('Ibovespa à tarde', '≈ -1,1%'), ('Pontos', '≈ 170,7 mil')], 46, 170, 408, 64, 21, hl=(0, '#d8e9f6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MERCADO EM 3/12', '#0c2234', rows))
        + g(660, 140, 4, 1.05, chart_paper(500, 360, pts=(0.2, 0.3, 0.42, 0.55, 0.9)))
        + g(1230, 180, 6, 1, banknote(value='US$'))
        + g(1260, 420, -5, 1, banknote(value="R$"))
        + g(880, 690, -5, 1, pen(340))
        + g(1360, 690, 0, 1, coins_stack(4, 48))
    )


@scene('big-techs-pl-4675-aprovado', '#243b6b', (30, 80, 1180))
def _():
    rows = label_rows([('A favor', '311'), ('Contra', '160'), ('Mundo', 'R$ 50 bi'), ('Brasil', 'R$ 5 bi'), ('Próxima etapa', 'Senado')], 46, 170, 408, 64, 21, hl=(0, '#dbe4fa'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 4675/2025', '#152444', rows))
        + g(690, 130, 4, 1.1, phone(250, 500, phone_screen('Apps', '6', 'requisitos', '#243b6b', check=True)))
        + g(1070, 150, -4, 1.05, booklet(280, 390, '#152444', 'LEI DA', 'CONCORRÊNCIA'))
        + g(1420, 200, 6, 0.9, sheet(320, 480, 'CADE', '#243b6b', seed=4))
        + g(990, 750, -5, 1, pen(340))
        + g(1400, 700, 0, 0.9, magnifier(105))
    )


@scene('adicional-de-fronteira-veto', '#4d5a2a', (30, 80, 1180))
def _():
    rows = label_rows([('Lei', '15.563'), ('Valor por dia', 'R$ 91'), ('Reajuste R$ 191', 'vetado'), ('Origem', 'MP 1.375'), ('Vetos', 'ao Congresso')], 46, 170, 408, 64, 21, hl=(2, '#f6dede'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ADICIONAL DE FRONTEIRA', '#323b1a', rows))
        + g(670, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(3,), accent='#323b1a', mark_color='#e8590c'))
        + g(1400, 230, 8, 1, stamp('VETO PARCIAL', 340, '#c0392b', -6))
        + g(1240, 400, 5, 1, banknote())
        + g(790, 750, -4, 1, pen(340))
        + g(1370, 700, 0, 1, coins_stack(4, 48))
    )


@scene('aereas-credito-3-bi', '#1b5578', (30, 80, 1180))
def _():
    rows = label_rows([('Crédito até', 'R$ 3 bi'), ('Operador', 'BB'), ('Leasing 2027', '3%'), ('Sem a MP', '15%'), ('Tarifas até', '28/12')], 46, 170, 408, 64, 21, hl=(0, '#d8ecf8'))
    plane = ('<g fill="#f4f7f9"><path d="M-22 -190 Q0 -225 22 -190 L26 -50 L210 55 L210 92 L24 40 L18 130 L80 175 L80 200 L0 180 L-80 200 L-80 175 L-18 130 L-24 40 L-210 92 L-210 55 L-26 -50 Z"/></g>'
             '<rect x="-8" y="-180" width="16" height="22" rx="7" fill="#35566b"/>')
    ticket = ('<rect width="520" height="220" rx="18" fill="#fff"/><rect width="520" height="62" rx="18" fill="#e8590c"/>'
              '<text x="28" y="42" font-size="24" font-weight="800" fill="#fff" letter-spacing="2">CARTÃO DE EMBARQUE</text>'
              '<circle cx="385" cy="62" r="12" fill="#1b5578"/><circle cx="385" cy="220" r="12" fill="#1b5578"/>'
              + lines(28, 96, 320, 4, gap=28, h=10, seed=21) + lines(405, 96, 90, 4, gap=28, h=10, seed=22))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SETOR AÉREO', '#103a54', rows))
        + g(880, 290, 32, 1.05, plane)
        + g(1370, 240, 0, 1.1, magnifier(115))
        + g(700, 580, -6, 1, ticket)
        + g(1280, 590, 6, 1, banknote())
        + g(1450, 760, 0, 1, coins_stack(4, 48))
    )


@scene('ministerio-seguranca-mp', '#6b2b3d', (30, 80, 1180))
def _():
    rows = label_rows([('PF', 'Segurança'), ('PRF', 'Segurança'), ('Polícia Penal', 'Segurança'), ('Abin', 'Justiça'), ('Assinatura', '3/12')], 46, 170, 408, 64, 21, hl=(0, '#f5dee4'))
    folder = lambda c, t: (f'<path d="M0 30 Q0 12 18 12 L120 12 L150 42 L330 42 Q348 42 348 60 L348 250 Q348 268 330 268 L18 268 Q0 268 0 250 Z" fill="{c}"/>'
                           f'<rect x="36" y="110" width="276" height="66" rx="10" fill="#fff"/><text x="174" y="153" font-size="28" font-weight="900" text-anchor="middle" fill="#2d3436">{t}</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'NOVA DIVISÃO', '#3f1621', rows))
        + g(690, 110, 5, 1, folder('#e9b949', 'SEGURANÇA'))
        + g(700, 450, -5, 1, folder('#7fb3c8', 'JUSTIÇA'))
        + g(1130, 160, 5, 1.05, phone(250, 500, phone_screen('MP', '3/12', 'assinada', '#6b2b3d', check=True)))
        + g(1450, 300, 12, 1, pen(340))
        + g(1420, 720, 0, 0.9, glasses())
    )


@scene('planalto-bpc-previdencia-pacote-fiscal', '#5a3d7a', (30, 80, 1180))
def _():
    rows = label_rows([('BPC', 'sem mudança'), ('Previdência', 'sem cortes'), ('Pacote até', '7/12'), ('PEC', '3/5 dos votos'), ('Texto', 'a enviar')], 46, 170, 408, 64, 21, hl=(0, '#e9def5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'NOTA DE 3/12', '#2e1c45', rows))
        + g(670, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7,), accent='#2e1c45', mark_color='#e8590c'))
        + g(1230, 190, 7, 1.1, card(c1='#3aa6a0', c2='#1f6f78', label='BENEFÍCIO'))
        + g(1260, 480, -6, 1, banknote())
        + g(790, 750, -4, 1, pen(340))
        + g(1400, 710, 0, 1, coins_stack(4, 48))
    )


@scene('vacina-hpv-sem-limite-hiv-prep', '#1f6f6a', (30, 80, 1180))
def _():
    rows = label_rows([('Idade máxima', 'sem limite'), ('Grupos', 'HIV e PrEP'), ('1ª dose', 'início'), ('2ª dose', '2 meses'), ('3ª dose', '6 meses')], 46, 170, 408, 64, 21, hl=(0, '#d6f0ec'))
    syringe = ('<rect x="0" y="0" width="300" height="70" rx="12" fill="#f4fbfd" stroke="#9cc4cf" stroke-width="5"/>'
               '<rect x="12" y="12" width="170" height="46" rx="6" fill="#8fd3f4" opacity=".8"/>'
               + ''.join(f'<rect x="{40 + i * 34}" y="4" width="4" height="22" fill="#547a85"/>' for i in range(7))
               + '<rect x="-90" y="26" width="92" height="18" fill="#c9d6da"/><rect x="-104" y="-4" width="20" height="78" rx="8" fill="#e8590c"/>'
               '<rect x="298" y="20" width="34" height="30" rx="6" fill="#e8590c"/><rect x="330" y="32" width="110" height="6" fill="#8a9a9f"/>')
    vial = ('<rect x="20" y="0" width="90" height="44" rx="8" fill="#e8590c"/><rect x="0" y="38" width="130" height="190" rx="22" fill="#eef8fa" stroke="#a9ccd4" stroke-width="5"/>'
            '<rect x="0" y="90" width="130" height="86" fill="#fff"/><text x="65" y="145" font-size="30" font-weight="900" text-anchor="middle" fill="#124a46">HPV</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'VACINA CONTRA HPV', '#10413e', rows))
        + g(700, 160, 5, 1.05, booklet(280, 390, '#10413e', 'CADERNETA DE', 'VACINAÇÃO'))
        + g(1130, 170, 8, 1.15, vial)
        + g(1370, 220, -6, 1.1, vial)
        + g(830, 650, -9, 1.15, syringe)
        + g(1380, 700, 0, 0.9, glasses())
    )


@scene('justificativa-eleitoral-prazos', '#2f4a73', (30, 80, 1180))
def _():
    rows = label_rows([('1º turno', '4/10'), ('Prazo', 'encerrado'), ('2º turno', '25/10'), ('Justificar até', '8/1'), ('Multa/turno', 'R$ 3,51')], 46, 170, 408, 64, 21, hl=(3, '#dde7f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'JUSTIFICATIVA', '#1b2d4a', rows))
        + g(670, 130, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(8,), accent='#1b2d4a', mark_color='#e8590c'))
        + g(1230, 160, 6, 1.05, phone(250, 500, phone_screen('2º turno', '8/1', 'prazo', '#2f4a73', check=True)))
        + g(790, 750, -4, 1, pen(340))
        + g(1450, 720, 0, 0.9, glasses())
    )


@scene('escala-5x2-stf-quatro-acoes', '#7a4a1f', (30, 80, 1180))
def _():
    rows = label_rows([('ADI 8041', 'CNC'), ('ADI 8042', 'CNI'), ('ADI 8051', 'CNI'), ('ADI 8052', 'CACB'), ('Julgamento', 'conjunto')], 46, 170, 408, 64, 21, hl=(2, '#f7e8d6'))
    clock = ('<circle r="150" fill="#2d3436"/><circle r="128" fill="#fffaf2"/>'
             + ''.join(f'<rect x="-4" y="-118" width="8" height="22" rx="4" fill="#4a3320" transform="rotate({i * 30})"/>' for i in range(12))
             + '<rect x="-6" y="-80" width="12" height="90" rx="6" fill="#2d3436"/><rect x="-5" y="-5" width="98" height="10" rx="5" fill="#e8590c"/><circle r="12" fill="#2d3436"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ESCALA 5x2 NO STF', '#4a2c12', rows))
        + g(670, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#4a2c12', mark_color='#e8590c'))
        + g(1370, 340, 0, 1.1, clock)
        + g(790, 750, -4, 1, pen(340))
        + g(1340, 710, 0, 1, coins_stack(4, 48))
    )


@scene('bancos-fim-de-ano-2026', '#1d6b4f', (330, 80, 1270))
def _():
    rows = label_rows([('8/12', 'feriado local'), ('24/12', 'reduzido'), ('25/12', 'fechado'), ('31/12', 'sem público'), ('Retorno', '4/1/2027')], 46, 170, 408, 64, 21, hl=(3, '#daf0e6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'AGÊNCIAS', '#0f3f2e', rows))
        + g(690, 120, 3, 1.15, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8, 25, 31), accent='#0f3f2e', mark_color='#e8590c'))
        + g(1340, 210, 7, 1.05, card(c1='#3b6fb5', c2='#223f6e', label='DÉBITO'))
        + g(1320, 480, -6, 1, banknote())
        + g(790, 770, -4, 1, pen(340))
        + g(1450, 740, 0, 1, coins_stack(4, 48))
    )


@scene('bc-liquidacao-tres-instituicoes', '#5b2333', (30, 80, 1180))
def _():
    rows = label_rows([('BMP SCMEPP', 'liquidada'), ('BMP SCD', 'liquidada'), ('Conta Pronta', 'liquidada'), ('Data', '4/12'), ('Cobertura FGC', 'não havia')], 46, 170, 408, 64, 21, hl=(4, '#f6dde3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'LIQUIDAÇÃO', '#3d0f1d', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4,), accent='#3d0f1d', mark_color='#e8590c'))
        + g(1300, 160, 6, 1.05, phone(250, 500, phone_screen('Conta digital', 'saldo', 'confira o extrato', '#5b2333', check=False)))
        + g(790, 760, -4, 1, pen(340))
        + g(1520, 640, 12, 1, keys())
        + g(1230, 760, 0, 1, coins_stack(4, 48))
    )


@scene('ocde-projecoes-brasil-2027', '#1f5a73', (30, 80, 1180))
def _():
    rows = label_rows([('PIB 2026', '1,8%'), ('PIB 2027', '1,6%'), ('PIB 2028', '2,0%'), ('Selic fim 2027', '12%'), ('IPCA 2027', '4,5%')], 46, 170, 408, 64, 21, hl=(1, '#d8ecf3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROJEÇÕES: BRASIL', '#0e3545', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='PIB (% ao ano)', bars=[(0.72, '#2a9d8f'), (0.64, '#e8590c'), (0.80, '#2a9d8f')])
            + '<text x="108" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">2026</text><text x="260" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">2027</text><text x="412" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">2028</text>')
        + g(1390, 300, 0, 1.1, cup(), 'sh')
        + g(790, 760, -4, 1, pen(340))
        + g(1360, 690, 0, 1, coins_stack(5, 48))
        + g(1540, 640, 0, 0.9, glasses())
    )


@scene('ibge-pobreza-2025', '#8a4b2a', (30, 80, 1180))
def _():
    rows = label_rows([('Pobreza 2025', '24,8%'), ('Pobreza 2024', '26,5%'), ('Extrema', '4,6%'), ('Linha/pessoa', 'R$ 773'), ('Renda média', 'R$ 2.264')], 46, 170, 408, 64, 21, hl=(0, '#f7e6da'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'RENDA E POBREZA', '#52270f', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='Pobreza (% da população)', bars=[(0.82, '#c9cfcc'), (0.76, '#2a9d8f')])
            + '<text x="145" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">2024</text><text x="375" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">2025</text>')
        + g(1360, 190, 5, 1.1, house())
        + g(790, 770, -4, 1, pen(340))
        + g(1360, 700, 0, 1, coins_stack(5, 48))
        + g(1560, 640, 0, 0.9, glasses())
    )


@scene('portaria-jornadas-especiais-telemarketing', '#3d3a7a', (30, 80, 1180))
def _():
    rows = label_rows([('16/12/2026', '36 h'), ('16/12/2027', '34 h'), ('16/12/2028', '30 h'), ('Folgas', '2 por semana'), ('Categorias', '7')], 46, 170, 408, 64, 21, hl=(0, '#e6e4f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'TELEATENDIMENTO', '#25225a', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#25225a', mark_color='#e8590c'))
        + g(1380, 330, 0, 1.05, clock(150, 7, 12, '#fff', '#e8590c'))
        + g(790, 770, -4, 1, pen(340))
        + g(1300, 640, -6, 1, cup())
        + g(1560, 720, 0, 0.9, glasses())
    )


@scene('fenabrave-emplacamentos-novembro-2026', '#2f4a3f', (30, 80, 1180))
def _():
    rows = label_rows([('Carros e leves', '262.876'), ('Sobre nov/2025', '+15,7%'), ('Todos os tipos', '485.966'), ('Acumulado', '5,2 milhões'), ('Motos no ano', '2,18 milhões')], 46, 170, 408, 64, 21, hl=(0, '#dcefe6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'EMPLACAMENTOS NOV', '#15302a', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='Carros e leves em novembro', bars=[(0.70, '#c9cfcc'), (0.81, '#e8590c')])
            + '<text x="145" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">nov/2025</text><text x="375" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">nov/2026</text>')
        + g(1420, 330, 8, 1, glasses())
        + g(790, 770, -4, 1, pen(340))
        + g(1320, 700, 0, 1.2, keys())
        + g(1570, 700, 0, 1, coins_stack(4, 48))
    )


@scene('payroll-eua-novembro-2026', '#1f3f63', (30, 80, 1180))
def _():
    rows = label_rows([('Vagas nov', '-6 mil'), ('Desemprego', '4,0%'), ('Revisões', '-78 mil'), ('Salário/hora', '+3% ano'), ('Dólar 13h46', 'R$ 5,682')], 46, 170, 408, 64, 21, hl=(0, '#dde9f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'EMPREGO NOS EUA', '#102642', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='Vagas revisadas (mil)', bars=[(0.05, '#c9cfcc'), (0.85, '#2a9d8f'), (0.03, '#e8590c')])
            + '<text x="108" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">set: +3</text><text x="260" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">out: +144</text><text x="412" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">nov: -6</text>')
        + g(1330, 190, 8, 1.05, banknote(c1='#6aa585', c2='#3f7a5c', value='US$'))
        + g(1300, 450, -6, 1.05, banknote(c1='#5a86b8', c2='#37608c', value='R$'))
        + g(790, 770, -4, 1, pen(340))
        + g(1360, 720, 0, 1, coins_stack(5, 48))
        + g(1560, 680, 0, 0.9, glasses())
    )


@scene('stf-dosimetria-sessao-4-a-15-12', '#4b3b2c', (30, 80, 1180))
def _():
    rows = label_rows([('ADI 7966', 'ABI'), ('ADI 7967', 'PSOL-Rede'), ('ADI 7968', 'PDT'), ('ADI 7969', 'PT, PCdoB, PV'), ('Lei', '15.402/2026')], 46, 170, 408, 64, 21, hl=(4, '#efe6da'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'JULGAMENTO NO STF', '#2b1f14', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 15), accent='#2b1f14', mark_color='#e8590c'))
        + g(1380, 330, 0, 1.05, clock(150, 10, 10, '#fff', '#b08d57'))
        + g(790, 770, -4, 1, pen(340))
        + g(1300, 640, -6, 1, cup())
        + g(1560, 720, 0, 0.9, glasses())
    )


@scene('sabesp-reajuste-janeiro-2027', '#0f6674', (30, 80, 1180))
def _():
    rows = label_rows([('Residencial', 'R$ 80,05'), ('Social', 'R$ 22,70'), ('Vulnerável', 'R$ 17,31'), ('Reajuste', '6,2%'), ('Municípios', '371')], 46, 170, 408, 64, 21, hl=(3, '#d9f0f3'))
    tap = ('<rect x="-190" y="-130" width="220" height="70" rx="18" fill="#c7d0d4"/><path d="M0 -130 H70 Q150 -130 150 -40 V20 H78 V-40 Q78 -60 56 -60 H0 Z" fill="#c7d0d4"/>'
           '<rect x="-110" y="-200" width="40" height="80" rx="10" fill="#8f9ba1"/><rect x="-160" y="-225" width="140" height="38" rx="19" fill="#e8590c"/>'
           '<rect x="68" y="14" width="92" height="26" rx="8" fill="#8f9ba1"/>'
           '<path d="M114 70 Q150 130 150 155 A36 36 0 0 1 78 155 Q78 130 114 70 Z" fill="#7fd0f0"/>'
           '<path d="M114 220 Q136 258 136 273 A22 22 0 0 1 92 273 Q92 258 114 220 Z" fill="#7fd0f0"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CONTA DE ÁGUA', '#06353d', rows))
        + g(670, 130, 4, 1.05, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), accent='#06353d', mark_color='#e8590c'))
        + g(1360, 330, 0, 1.1, tap)
        + g(790, 770, -4, 1, pen(340))
        + g(1330, 720, 0, 1, coins_stack(5, 48))
        + g(1560, 700, 0, 1, coins_stack(3, 48))
    )


@scene('balanca-comercial-novembro-2026', '#1d5c46', (30, 80, 1180))
def _():
    rows = label_rows([('Exportações', 'US$ 35,04 bi'), ('Importações', 'US$ 27,37 bi'), ('Saldo nov', 'US$ 7,66 bi'), ('No ano', 'US$ 78,47 bi'), ('Petróleo', '+126,9%')], 46, 170, 408, 64, 21, hl=(2, '#dcefe6'))
    ribs = ''.join(f'<rect x="{x}" y="14" width="14" height="172" fill="#000" opacity=".16"/>' for x in range(24, 380, 40))
    container = f'<rect width="400" height="200" rx="8" fill="#e8590c"/>{ribs}'
    container2 = f'<rect width="400" height="200" rx="8" fill="#2d6cdf"/>{ribs}'
    return (
        g(60, 100, -3, 1, doc(500, 580, 'COMÉRCIO EXTERIOR', '#0e3326', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='Novembro (US$ bi)', bars=[(0.88, '#2a9d8f'), (0.69, '#e8590c'), (0.19, '#1d5c46')])
            + '<text x="108" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">vendas</text><text x="260" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">compras</text><text x="412" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">saldo</text>')
        + g(1300, 150, 5, 1, container)
        + g(1270, 390, -4, 1, container2)
        + g(790, 770, -4, 1, pen(340))
        + g(1340, 720, 0, 1, coins_stack(5, 48))
        + g(1560, 700, 0, 1, coins_stack(3, 48))
    )


@scene('dosimetria-votos-moraes-toffoli', '#5a2f3a', (30, 80, 1180))
def _():
    rows = label_rows([('Moraes (relator)', 'validar'), ('Toffoli', 'validar'), ('Votos até 4/12', '2'), ('Mínimo', '6'), ('Lei', '15.402/2026')], 46, 170, 408, 64, 21, hl=(2, '#f3e3e7'))
    gavel = ('<g transform="rotate(-35)"><rect x="-130" y="-55" width="260" height="110" rx="26" fill="#8a5a36"/><rect x="-95" y="-62" width="28" height="124" rx="8" fill="#c9a227"/>'
             '<rect x="67" y="-62" width="28" height="124" rx="8" fill="#c9a227"/><rect x="-22" y="50" width="44" height="260" rx="20" fill="#6e4528"/></g>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLACAR PARCIAL NO STF', '#3a1620', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 15), accent='#3a1620', mark_color='#e8590c'))
        + g(1400, 300, 0, 1.1, gavel)
        + g(790, 770, -4, 1, pen(340))
        + g(1300, 680, 6, 1, glasses())
        + g(1560, 720, 0, 0.9, cup())
    )


@scene('enamed-2026-resultado', '#245c78', (30, 80, 1180))
def _():
    rows = label_rows([('Nota de corte', '60'), ('Inscritos', '152,9 mil'), ('Prova', '13/9'), ('Conceito cursos', '14/12'), ('4º ano', '12/1/2027')], 46, 170, 408, 64, 21, hl=(0, '#dcebf4'))
    steth = ('<path d="M-130 -160 C-150 40 -90 110 0 110 C90 110 150 40 130 -160" fill="none" stroke="#1d2b36" stroke-width="24" stroke-linecap="round"/>'
             '<path d="M0 110 C0 230 150 270 190 160" fill="none" stroke="#1d2b36" stroke-width="22" stroke-linecap="round"/>'
             '<circle cx="195" cy="120" r="62" fill="#c7d0d4"/><circle cx="195" cy="120" r="36" fill="#8f9ba1"/>'
             '<circle cx="-130" cy="-170" r="20" fill="#c7d0d4"/><circle cx="130" cy="-170" r="20" fill="#c7d0d4"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM ENAMED 2026', '#10364a', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 14), accent='#10364a', mark_color='#e8590c'))
        + g(1400, 330, 0, 1.1, steth)
        + g(790, 770, -4, 1, pen(340))
        + g(1250, 700, -6, 1, cup())
        + g(1540, 720, 0, 0.9, glasses())
    )


@scene('dosimetria-placar-4-a-0', '#2e3a66', (30, 80, 1180))
def _():
    rows = label_rows([('Moraes (relator)', 'validar'), ('Toffoli', 'validar'), ('Gilmar Mendes', 'validar'), ('Zanin', 'validar'), ('Placar 4/12', '4 a 0')], 46, 170, 408, 64, 21, hl=(4, '#e2e7f7'))
    gavel = ('<g transform="rotate(-35)"><rect x="-130" y="-55" width="260" height="110" rx="26" fill="#a06a40"/><rect x="-95" y="-62" width="28" height="124" rx="8" fill="#c9a227"/>'
             '<rect x="67" y="-62" width="28" height="124" rx="8" fill="#c9a227"/><rect x="-22" y="50" width="44" height="260" rx="20" fill="#7d5030"/></g>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLACAR NO STF', '#151d3d', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 15), accent='#151d3d', mark_color='#e8590c'))
        + g(1400, 300, 0, 1.1, gavel)
        + g(790, 770, -4, 1, pen(340))
        + g(1300, 640, -6, 1, cup())
        + g(1560, 720, 0, 0.9, glasses())
    )


@scene('dolar-fechamento-4-12', '#14503f', (30, 80, 1180))
def _():
    rows = label_rows([('Dólar 4/12', 'R$ 5,708'), ('Semana', '+3,5%'), ('No ano', '+3,99%'), ('Ibovespa', '~170,6 mil'), ('PETR4', '+0,92%')], 46, 170, 408, 64, 21, hl=(0, '#dcefe6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MERCADO 4/12', '#0a2c22', rows))
        + g(660, 130, 4, 1.15, chart_paper(520, 400, title='Dólar comercial (R$)', bars=[(0.74, '#c9cfcc'), (0.80, '#e8590c')])
            + '<text x="145" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">3/12: 5,679</text><text x="375" y="392" font-size="18" font-weight="800" text-anchor="middle" fill="#2d3436">4/12: 5,708</text>')
        + g(1330, 190, 8, 1.05, banknote(c1='#6aa585', c2='#3f7a5c', value='US$'))
        + g(1300, 450, -6, 1.05, banknote(c1='#5a86b8', c2='#37608c', value='R$'))
        + g(790, 770, -4, 1, pen(340))
        + g(1360, 720, 0, 1, coins_stack(5, 48))
        + g(1560, 680, 0, 0.9, glasses())
    )


@scene('stf-rio-votos-4-12', '#6b3f2a', (30, 80, 1180))
def _():
    rows = label_rows([('Zanin (relator)', 'encerrar'), ('Moraes', 'encerrar'), ('Placar 4/12', '2 a 0'), ('Antes da anulação', '49,27%'), ('Depois', '50,88%')], 46, 170, 408, 64, 21, hl=(2, '#f6e7dd'))
    urn = ('<rect x="-170" y="-60" width="340" height="250" rx="22" fill="#e9e4da"/><rect x="-190" y="-110" width="380" height="76" rx="18" fill="#cfc7b8"/>'
           '<rect x="-90" y="-82" width="180" height="20" rx="10" fill="#3a2a20"/><g transform="rotate(-6)"><rect x="-70" y="-220" width="140" height="150" rx="6" fill="#fff"/>'
           '<rect x="-45" y="-190" width="90" height="10" rx="5" fill="#b9b3a8"/><rect x="-45" y="-160" width="90" height="10" rx="5" fill="#b9b3a8"/></g>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ELEIÇÃO NO RIO', '#3b2015', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 15), accent='#3b2015', mark_color='#1e7d55'))
        + g(1410, 360, 3, 1, urn)
        + g(790, 770, -4, 1, pen(340))
        + g(1440, 790, 6, 0.85, glasses())
        + g(1190, 760, 0, 0.7, cup())
    )


@scene('inss-mutirao-5-6-12', '#4a5a8a', (30, 80, 1180))
def _():
    rows = label_rows([('Datas', '5 e 6/12'), ('Total de vagas', '8.547'), ('Estados', '16 e DF'), ('Agendar', 'Meu INSS'), ('Telefone', '135')], 46, 170, 408, 64, 21, hl=(1, '#e1e7f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MUTIRÃO DO INSS', '#26325a', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(5, 6), accent='#26325a', mark_color='#e8590c'))
        + g(1280, 130, 5, 0.9, phone(250, 500, phone_screen('MEU INSS', 'Central 135', 'agende o horário', '#4a5a8a')))
        + g(790, 770, -4, 1, pen(340))
        + g(1450, 720, 0, 0.9, glasses())
        + g(1190, 750, 0, 0.7, cup())
    )


@scene('anp-precos-semana-29-11', '#7a3b2e', (30, 80, 1180))
def _():
    rows = label_rows([('Gasolina (litro)', 'R$ 6,47'), ('Diesel S-10', 'R$ 7,19'), ('Gás 13 kg', 'R$ 115,11'), ('Semana', '29/11 a 5/12'), ('Prazo tributos', '9/12')], 46, 170, 408, 64, 21, hl=(0, '#f7e2dc'))
    pump = ('<rect x="-130" y="-190" width="260" height="420" rx="28" fill="#e9ecef"/><rect x="-95" y="-150" width="190" height="130" rx="12" fill="#1d2b2a"/>'
            '<text x="0" y="-68" font-size="52" font-weight="900" text-anchor="middle" fill="#8ce99a">6,47</text>'
            '<rect x="-95" y="20" width="190" height="60" rx="10" fill="#e8590c"/><rect x="-150" y="225" width="300" height="40" rx="10" fill="#868e96"/>'
            '<path d="M130 -60 C230 -60 230 180 190 180 C150 180 180 40 130 40" stroke="#2d3436" stroke-width="20" fill="none" stroke-linecap="round"/>')
    cyl = ('<rect x="-45" y="-200" width="90" height="60" rx="14" fill="none" stroke="#495057" stroke-width="18"/>'
           '<rect x="-110" y="-160" width="220" height="330" rx="80" fill="#4c6ef5"/><rect x="-110" y="-30" width="220" height="90" fill="#dbe4ff"/>'
           '<text x="0" y="30" font-size="42" font-weight="900" text-anchor="middle" fill="#1c2f7a">13 kg</text><rect x="-80" y="160" width="160" height="30" rx="8" fill="#364fc7"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PREÇO MÉDIO NA ANP', '#4a1f17', rows))
        + g(850, 330, 3, 1.05, pump)
        + g(1340, 370, -3, 1.05, cyl)
        + g(700, 780, -4, 1, pen(340))
        + g(1180, 720, 0, 1, coins_stack(4, 48))
        + g(1520, 750, 0, 0.8, glasses())
    )


@scene('cibercrime-pib-4-12', '#3d2a5c', (30, 80, 1180))
def _():
    rows = label_rows([('PIB não gerado', 'até R$ 57,8 bi'), ('Vítimas', '16,5 milhões'), ('Perda média', 'R$ 1.287'), ('Mediana', 'R$ 296'), ('Pix: MED', '80 dias')], 46, 170, 408, 64, 21, hl=(0, '#ece3fa'))
    alert = ('<rect width="250" height="500" fill="#fdf2f2"/><rect width="250" height="130" fill="#c92a2a"/>'
             '<text x="125" y="92" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">MENSAGEM</text>'
             '<path d="M125 180 L190 295 H60 Z" fill="#fab005"/><rect x="117" y="215" width="16" height="42" rx="8" fill="#3d2a00"/><circle cx="125" cy="274" r="9" fill="#3d2a00"/>'
             '<text x="125" y="355" font-size="34" font-weight="900" text-anchor="middle" fill="#7a1414">Suspeita!</text>'
             '<text x="125" y="395" font-size="19" font-weight="700" text-anchor="middle" fill="#5c4a4a">não clique no link</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'GOLPES DIGITAIS', '#26173f', rows))
        + g(710, 150, 6, 1.1, phone(250, 500, alert))
        + g(1100, 190, -8, 1.1, card(340, 214, '#5c7cfa', '#364fc7', 'CARTÃO'))
        + g(1270, 520, 0, 0.9, magnifier(120))
        + g(770, 780, -4, 1, pen(340))
        + g(1120, 740, 0, 1, coins_stack(4, 48))
    )


@scene('queimadas-reforco-4-12', '#8a3b12', (30, 80, 1180))
def _():
    rows = label_rows([('Brigadistas', '2.038'), ('Kits de proteção', '2.335'), ('Aviões no Amapá', '2'), ('Cestas (Santarém)', '2,5 mil'), ('Emergência', '192 e 193')], 46, 170, 408, 64, 21, hl=(0, '#fbe5d6'))
    plane = ('<rect x="-200" y="-34" width="400" height="68" rx="34" fill="#ffd43b"/><path d="M-40 -20 L-90 -210 L-20 -210 L70 -20 Z" fill="#fab005"/>'
             '<path d="M-40 20 L-90 210 L-20 210 L70 20 Z" fill="#fab005"/><path d="M-185 -10 L-235 -100 L-190 -100 L-130 -10 Z" fill="#e67700"/>'
             '<path d="M-185 10 L-235 100 L-190 100 L-130 10 Z" fill="#e67700"/><ellipse cx="110" cy="0" rx="46" ry="22" fill="#a5d8ff"/><rect x="200" y="-70" width="14" height="140" rx="7" fill="#495057"/>')
    mask = ('<path d="M-150 -70 Q0 -130 150 -70 L120 70 Q0 130 -120 70 Z" fill="#f8f9fa"/><path d="M-120 -20 H120 M-105 25 H105" stroke="#ced4da" stroke-width="8"/>'
            '<path d="M-150 -70 C-250 -60 -240 60 -120 70 M150 -70 C250 -60 240 60 120 70" stroke="#e9ecef" stroke-width="10" fill="none"/>'
            '<text x="0" y="8" font-size="34" font-weight="900" text-anchor="middle" fill="#495057">PFF2</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'COMBATE AO FOGO', '#4a1d08', rows))
        + g(860, 520, -18, 0.95, plane)
        + g(1140, 130, 4, 0.75, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#4a1d08', mark_color='#1e7d55'))
        + g(1290, 720, -6, 1, mask)
        + g(690, 780, -4, 1, pen(340))
    )


@scene('chuva-sp-5-12', '#1f4a6b', (30, 80, 1180))
def _():
    rows = label_rows([('Dias', '5 e 6/12'), ('Maiores volumes', 'Campinas'), ('Também', 'Mantiqueira'), ('Alerta por SMS', '40199'), ('Defesa Civil', '199')], 46, 170, 408, 64, 21, hl=(0, '#dcebf7'))
    umbrella = ('<path d="M0 -188 V190 C0 245 -75 245 -75 195" stroke="#ced4da" stroke-width="18" fill="none" stroke-linecap="round"/>'
                '<path d="M-210 0 C-200 -250 200 -250 210 0 C170 -45 110 -45 70 0 C40 -45 -40 -45 -70 0 C-110 -45 -170 -45 -210 0 Z" fill="#f59f00"/>'
                '<rect x="-7" y="-215" width="14" height="35" rx="7" fill="#ced4da"/>')
    drops = ''.join(f'<path d="M{x} {y} q24 36 0 50 q-24 -14 0 -50 Z" fill="#a5d8ff"/>' for x, y in ((650, 120), (790, 70), (930, 150), (1480, 530), (1540, 120), (610, 640)))
    sms = ('<rect width="250" height="500" fill="#eef6fd"/><rect width="250" height="120" fill="#1864ab"/>'
           '<text x="125" y="82" font-size="30" font-weight="800" text-anchor="middle" fill="#fff">SMS</text>'
           '<rect x="22" y="160" width="206" height="90" rx="18" fill="#fff"/><text x="125" y="217" font-size="26" font-weight="800" text-anchor="middle" fill="#33414d">seu CEP</text>'
           '<text x="125" y="340" font-size="24" font-weight="700" text-anchor="middle" fill="#5c6b77">enviar para</text>'
           '<text x="125" y="405" font-size="56" font-weight="900" text-anchor="middle" fill="#0b3d66">40199</text>')
    return (
        drops
        + g(60, 100, -3, 1, doc(500, 580, 'CHUVA EM SP', '#0f2d45', rows))
        + g(820, 430, -14, 1, umbrella)
        + g(1080, 120, 5, 0.75, calendar_month('DEZEMBRO 2026', 2, 31, marks=(5, 6), accent='#0f2d45', mark_color='#1971c2'))
        + g(1200, 500, 7, 0.62, phone(250, 500, sms))
        + g(670, 780, -4, 1, pen(340))
    )


@scene('tse-contas-diplomacao-4-12', '#1f5c4a', (30, 80, 1180))
def _():
    rows = label_rows([('Contas', 'aprovadas'), ('Data', '4/12'), ('Diplomação', 'até 18/12'), ('Posse presidente', '5/1/2027'), ('Congresso', '1/2/2027')], 46, 170, 408, 64, 21, hl=(0, '#dff1e8'))
    diploma = ('<rect x="-250" y="-90" width="500" height="180" rx="30" fill="#f6ecd2"/><ellipse cx="-250" cy="0" rx="42" ry="90" fill="#e6d6ad"/>'
               '<ellipse cx="250" cy="0" rx="42" ry="90" fill="#fbf4e2"/><rect x="-45" y="-92" width="90" height="184" fill="#c92a2a"/>'
               '<path d="M-35 90 L-80 220 L-35 195 L-5 230 L15 90 Z" fill="#a61e1e"/><circle cx="0" cy="0" r="58" fill="#e9b949"/><circle cx="0" cy="0" r="38" fill="#f5d27a"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ATÉ A POSSE', '#10382d', rows))
        + g(900, 330, -10, 0.95, diploma)
        + g(1180, 120, 5, 0.75, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), accent='#10382d', mark_color='#c92a2a'))
        + g(700, 740, -4, 1, pen(340))
        + g(1320, 700, 0, 1, glasses())
    )


@scene('copom-ipca-semana-9-12', '#2b3a67', (30, 80, 1180))
def _():
    rows = label_rows([('Selic atual', '13,75%'), ('Copom', '8 e 9/12'), ('IPCA nov.', '11/12'), ('IPCA-15 12 meses', '4,64%'), ('Focus 2026', '13,75%')], 46, 170, 408, 64, 21, hl=(0, '#e3e8f8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SEMANA DOS JUROS', '#16204a', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8, 9, 11), accent='#16204a', mark_color='#e8590c'))
        + g(1280, 250, 7, 1, calculator())
        + g(1020, 720, 0, 1, coins_stack(5, 52))
        + g(660, 770, -4, 1, pen(300))
        + g(1280, 740, -6, 0.9, glasses())
    )


@scene('idosos-trabalho-ibge-4-12', '#6b3f5b', (30, 80, 1180))
def _():
    rows = label_rows([('Ocupados 60+', '24,8%'), ('Pessoas', '8,7 milhões'), ('Conta própria', '42,2%'), ('Desocupação', '2,4%'), ('Ano', '2025')], 46, 170, 408, 64, 21, hl=(0, '#f6e3ee'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'TRABALHO APÓS OS 60', '#4a2340', rows))
        + g(740, 170, 6, 1.15, booklet())
        + g(1260, 260, 0, 1, clock(150, 8, 0))
        + g(940, 700, -8, 1, glasses(1.2))
        + g(1220, 660, 5, 0.9, banknote(value='R$'))
        + g(1450, 520, 0, 0.9, plant(110))
        + g(560, 780, -4, 1, pen(300))
    )


@scene('conformidade-reforma-ato-9', '#0f5257', (30, 80, 1180))
def _():
    rows = label_rows([('Dúvida relevante', '✓'), ('Fundamento técnico', '✓'), ('Sem intenção indevida', '✓'), ('Sem omissão', '✓'), ('Sem obstáculo ao fisco', '✓')], 46, 170, 408, 64, 21, hl=(0, '#d9f0ee'))
    nf = doc(380, 460, 'NOTA FISCAL', '#0f5257', label_rows([('Serviço', 'R$ 10.000'), ('CBS ref.', '11,3%'), ('Valor', 'R$ 1.130')], 36, 150, 308, 60, 20) + lines(36, 340, 308, 4, seed=9))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOA-FÉ EM 2027', '#0f5257', rows))
        + g(680, 190, 5, 1, nf)
        + g(1230, 150, 8, 1, calculator())
        + g(1180, 690, 0, 1.2, stamp('BOA-FÉ', 250, '#ffe066'))
        + g(640, 780, -4, 1, pen(340))
        + g(1450, 720, 0, 0.9, coins_stack(4, 46))
    )


@scene('simples-receitas-anteriores', '#3d4f1f', (30, 80, 1180))
def _():
    rows = label_rows([('Dez/25 a nov/26', 'até 20/12'), ('Dez/2026', 'até 20/1'), ('Receita bruta', 'conferir'), ('Folha', 'conferir'), ('Opção vale em', '1/1/2027')], 46, 170, 408, 64, 21, hl=(0, '#eaf2d3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SIMPLES 2027', '#26330f', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(20,), accent='#26330f', mark_color='#e8590c'))
        + g(1270, 150, 7, 1, booklet(color='#26330f', title='RECEITA', title2='E FOLHA'))
        + g(1000, 720, 0, 1, coins_stack(5, 52))
        + g(660, 780, -4, 1, pen(300))
        + g(1270, 710, -6, 1, banknote(value='R$'))
    )


@scene('anvisa-cosmeticos-4-12', '#4b2a63', (30, 80, 1180))
def _():
    rows = label_rows([('Publicação', '4/12'), ('Resolução', '4.732/2026'), ('Spray corporal', '250 ml'), ('CNPJ final', '0001-64'), ('Sérum clareador', 'recolher')], 46, 170, 408, 64, 21, hl=(0, '#eee3f6'))
    spray = ('<rect x="-75" y="-170" width="150" height="380" rx="40" fill="#74c0fc"/><rect x="-35" y="-230" width="70" height="70" rx="8" fill="#ced4da"/>'
             '<rect x="-48" y="-262" width="96" height="38" rx="10" fill="#495057"/><rect x="-75" y="-50" width="150" height="150" fill="#fff"/>'
             '<text y="20" font-size="30" font-weight="900" text-anchor="middle" fill="#364fc7">SPRAY</text><text y="66" font-size="26" font-weight="700" text-anchor="middle" fill="#364fc7">250 ml</text>')
    serum = ('<rect x="-62" y="-80" width="124" height="230" rx="26" fill="#ffc9c9"/><rect x="-30" y="-140" width="60" height="65" fill="#f1f3f5"/>'
             '<ellipse cx="0" cy="-165" rx="30" ry="42" fill="#343a40"/><rect x="-62" y="-5" width="124" height="90" fill="#fff"/>'
             '<text y="52" font-size="28" font-weight="900" text-anchor="middle" fill="#a61e4d">SÉRUM</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ANVISA: PROIBIÇÃO', '#2f1740', rows))
        + g(790, 390, -9, 1.1, spray)
        + g(1070, 470, 8, 1.1, serum)
        + g(1330, 260, 20, 1, magnifier(130))
        + g(1180, 750, 0, 1.2, stamp('PROIBIDO', 280, '#ff8787'))
        + g(620, 790, -4, 1, pen(300))
    )


@scene('dosimetria-5a0-5-12', '#3a2e5c', (30, 80, 1180))
def _():
    rows = label_rows([('Pela validade', '5'), ('Contra', '0'), ('Mínimo', '6 votos'), ('Sem voto', '5'), ('Fim previsto', '15/12')], 46, 170, 408, 64, 21, hl=(0, '#e6e0f5'))
    gavel = ('<rect x="-170" y="-70" width="340" height="140" rx="30" fill="#8d5524"/><rect x="-120" y="-70" width="26" height="140" fill="#e9b949"/>'
             '<rect x="94" y="-70" width="26" height="140" fill="#e9b949"/><rect x="-25" y="70" width="50" height="280" rx="20" fill="#a86b32"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLACAR NO STF: 5 A 0', '#241a42', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4, 15), accent='#241a42', mark_color='#e8590c'))
        + g(1330, 330, 35, 1, gavel)
        + g(1330, 760, 0, 1, glasses())
        + g(610, 790, -4, 1, pen(300))
    )


@scene('mercosul-cupula-4-12', '#1d4d63', (30, 80, 1180))
def _():
    rows = label_rows([('Cúpula', '4/12'), ('Canadá e Japão', 'interesse'), ('Vietnã e Coreia', 'interesse'), ('China', 'diálogo'), ('No bloco', 'continua')], 46, 170, 408, 64, 21, hl=(0, '#dcedf5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'COMÉRCIO EXTERIOR', '#0f2f40', rows))
        + g(720, 180, 5, 0.9, box())
        + g(1260, 150, 8, 1, booklet(color='#0f2f40', title='ACORDOS', title2='COMERCIAIS'))
        + g(1060, 700, 0, 1.1, coins_stack(6, 52))
        + g(1260, 660, -7, 1, banknote(value='US$'))
        + g(640, 780, -4, 1, pen(320))
    )


@scene('concurso-receita-146', '#5a2f45', (30, 80, 1180))
def _():
    rows = label_rows([('Vagas', '146'), ('Analista', '116'), ('Auditor', '30'), ('Inicial analista', 'R$ 13.927,99'), ('Inicial auditor', 'R$ 24.113,71')], 46, 170, 408, 64, 21, hl=(0, '#f5e0ea'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CONCURSO RECEITA', '#3a1b2c', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, accent='#3a1b2c', mark_color='#e8590c'))
        + g(1300, 190, 8, 1, sheet(330, 440, 'EDITAL', '#3a1b2c', seed=21))
        + g(900, 730, -6, 1, pen(360, '#1d4e89'))
        + g(1310, 740, 0, 1, glasses())
    )


@scene('roaming-prazos-anatel', '#2f5d3a', (30, 80, 1180))
def _():
    rows = label_rows([('Cidades pequenas', '90 dias'), ('Localidades', '150 dias'), ('Rodovias', '210 dias'), ('Início', 'dez/2026'), ('Acesso', 'automático')], 46, 170, 408, 64, 21, hl=(0, '#e0f2e4'))
    bars = ''.join(f'<rect x="{50 + i * 40}" y="{270 - i * 38}" width="26" height="{40 + i * 38}" rx="6" fill="#2f9e44"/>' for i in range(4))
    screen = bars + '<text x="125" y="380" font-size="30" font-weight="800" text-anchor="middle" fill="#1b4332">ROAMING</text>'
    road = ('<rect x="-90" y="-300" width="180" height="640" rx="14" fill="#495057"/>'
            + ''.join(f'<rect x="-7" y="{-270 + i * 100}" width="14" height="56" fill="#ffd43b"/>' for i in range(6)))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SINAL NO CELULAR', '#17361f', rows))
        + g(1430, 480, 18, 1, road)
        + g(790, 220, -7, 1.15, phone(screen=screen))
        + g(1230, 750, 0, 0.85, cup())
        + g(610, 790, -4, 1, pen(300))
    )


@scene('mpox-segunda-morte-5-12', '#6a3b4f', (30, 80, 1180))
def _():
    rows = label_rows([('Casos no Brasil', '2.205'), ('Mortes no ano', '2'), ('Casos no RJ', '634'), ('Em apuração', '666'), ('Doses', '2 em 28 dias')], 46, 170, 408, 64, 21, hl=(0, '#f5e0e8'))
    vial = ('<rect x="-55" y="-70" width="110" height="220" rx="22" fill="#d0ebff"/><rect x="-35" y="-120" width="70" height="55" fill="#ced4da"/>'
            '<rect x="-48" y="-150" width="96" height="34" rx="8" fill="#495057"/><rect x="-55" y="-10" width="110" height="90" fill="#fff"/>'
            '<text y="46" font-size="26" font-weight="900" text-anchor="middle" fill="#862e9c">VACINA</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MPOX EM 2026', '#3d1f2d', rows))
        + g(720, 150, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4,), accent='#3d1f2d', mark_color='#e8590c'))
        + g(1340, 320, 12, 1.15, vial)
        + g(1280, 700, 0, 1, magnifier(120))
        + g(900, 750, -6, 1, pen(340, '#862e9c'))
    )


@scene('itaipu-anexo-c-4-12', '#1f4a5c', (30, 80, 1180))
def _():
    rows = label_rows([('Tarifa 2026', 'US$ 17,66'), ('Média até 2022', 'US$ 27,86'), ('Unidade', 'kW ao mês'), ('Cota por país', '50%'), ('Anexo C', 'em negociação')], 46, 170, 408, 64, 21, hl=(0, '#dcedf5'))
    dam = ('<rect width="520" height="380" rx="18" fill="#a5d8ff"/><rect y="250" width="520" height="130" rx="18" fill="#1971c2"/>'
           '<path d="M20 110 L500 110 L470 290 L50 290 Z" fill="#adb5bd"/><rect x="20" y="86" width="480" height="30" fill="#868e96"/>'
           + ''.join(f'<rect x="{80 + i * 75}" y="130" width="30" height="150" rx="8" fill="#e7f5ff"/>' for i in range(5))
           + '<path d="M40 320 q40 -20 80 0 t80 0 t80 0 t80 0 t80 0" stroke="#d0ebff" stroke-width="8" fill="none"/>')
    bulb = ('<circle r="85" fill="#ffe066"/><rect x="-38" y="70" width="76" height="70" rx="12" fill="#868e96"/>'
            '<path d="M-30 20 L-10 -25 L10 20 L30 -25" stroke="#e67700" stroke-width="9" fill="none"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ENERGIA DE ITAIPU', '#0f2c38', rows))
        + g(690, 90, 3, 1, dam)
        + g(1380, 260, 12, 1, bulb)
        + g(760, 540, -6, 1, boleto(420, 200, 'CONTA DE LUZ', '#0f2c38', 'kWh'))
        + g(1230, 480, 8, 0.95, calculator().replace('1.621,00', '17,66'))
        + g(610, 790, -4, 1, pen(300))
    )


@scene('gas-do-povo-lote-10-12', '#47611f', (80, 100, 860))
def _():
    rows = label_rows([('Último lote', '10/12'), ('Botijão', '13 kg'), ('Média ANP', 'R$ 115,11'), ('Renda por pessoa', 'até R$ 810,50')], 46, 170, 408, 64, 21, hl=(0, '#e6f0d3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GÁS DO POVO', '#2f4214', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), w=460, h=500, accent='#2f4214', mark_color='#e8590c'))
        + g(1280, 330, 6, 1, botijao())
        + g(1300, 90, -4, 1, tag('R$ 115,11', 290, '#e8590c'))
        + g(1060, 730, 3, 1, coins_stack(3), 'sh')
        + g(520, 780, -5, 1, pen(320))
    )


@scene('gas-do-povo-precos-2027', '#6b2d5c', (80, 100, 860))
def _():
    rows = label_rows([('Janeiro', 'sete estados'), ('Fevereiro', '+ R$ 0,91'), ('Março', '+ R$ 2,39'), ('Botijão', '13 kg'), ('Famílias', '15 milhões')], 46, 170, 408, 64, 21, hl=(1, '#f6e3f1'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'GÁS DO POVO', '#3d1a35', rows))
        + g(700, 90, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(), w=460, h=500, accent='#3d1a35', mark_color='#e8590c'))
        + g(1280, 330, 6, 1, botijao())
        + g(1300, 90, -4, 1, tag('R$ 0,91', 290, '#e8590c'))
        + g(1060, 730, 3, 1, coins_stack(3), 'sh')
        + g(520, 780, -5, 1, pen(320))
    )


@scene('petrobras-data-com-7-12', '#14532d', (80, 100, 860))
def _():
    rows = label_rows([('Por ação', 'R$ 1,21'), ('Data de corte', '7/12'), ('Data ex', '8/12'), ('Pagamento', '23/12'), ('100 ações', 'R$ 121,04')], 46, 170, 408, 64, 21, hl=(1, '#fff3bf'))
    return (
        g(110, 110, -4, 1, doc(500, 580, 'DIVIDENDO EXTRA', '#0b2e19', rows))
        + g(700, 90, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7, 23), w=460, h=500, accent='#0b2e19', mark_color='#e8590c'))
        + g(1260, 130, 8, 1, calculator().replace('1.621,00', '121,04'))
        + g(1180, 560, -6, 1, chart_paper(360, 240, (0.35, 0.5, 0.45, 0.7), '#2b8a3e'))
        + g(800, 720, 0, 1, coins_stack(3), 'sh')
        + g(1030, 770, -8, 1, pen(300))
    )


@scene('minimo-2027-1744', '#274b6d', (30, 80, 1180))
def _():
    rows = label_rows([('Piso em 2026', 'R$ 1.621'), ('PIB 2025', '2,5%'), ('Projeção 2027', 'R$ 1.744'), ('INPC sai em', '11/12'), ('Vale desde', '1/1/2027')], 46, 170, 408, 64, 21, hl=(2, '#fff3bf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SALÁRIO MÍNIMO', '#14304a', rows))
        + g(720, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(11,), accent='#14304a', mark_color='#e8590c'))
        + g(1290, 130, 8, 1, calculator().replace('1.621,00', '1.744,00'))
        + g(1250, 620, -8, 1.1, banknote())
        + g(1000, 750, 0, 1.1, coins_stack(5, 52))
        + g(640, 790, -4, 1, pen(300))
    )


@scene('pec-ajuste-fiscal-7-12', '#5c3327', (30, 80, 1180))
def _():
    rows = label_rows([('Envio esperado', '7/12'), ('Começa no', 'Senado'), ('Votos no Senado', '49'), ('Votos na Câmara', '308'), ('Orçamento', '17/12')], 46, 170, 408, 64, 21, hl=(0, '#f5e6e0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEC DO AJUSTE', '#33190f', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7, 17), accent='#33190f', mark_color='#e8590c'))
        + g(1290, 150, 8, 1, chart_paper(420, 300, (0.25, 0.4, 0.55, 0.75), '#c92a2a'))
        + g(1230, 560, -6, 1, calculator().replace('1.621,00', '80 bi'))
        + g(900, 740, -6, 1, pen(340, '#1d4e89'))
        + g(600, 790, 0, 0.8, glasses())
    )


@scene('feirao-ultimo-dia-6-12', '#1f4a5e', (30, 80, 1180))
def _():
    rows = label_rows([('Prazo', '6/12'), ('Até', '23h59'), ('Desconto', 'até 99%'), ('Cupom à vista', 'até R$ 500'), ('Baixa do nome', '5 dias úteis')], 46, 170, 408, 64, 21, hl=(0, '#fff3bf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ACORDO DE DÍVIDA', '#0f2c38', rows))
        + g(720, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(6,), accent='#0f2c38', mark_color='#e8590c'))
        + g(1300, 90, 9, 1, phone(250, 500, '<rect x="30" y="80" width="190" height="130" rx="14" fill="#e8f6ee"/><text x="125" y="157" font-size="38" font-weight="900" text-anchor="middle" fill="#1e7d55">R$ 400</text>' + lines(34, 240, 182, 6, seed=5)))
        + g(760, 710, -7, 0.9, boleto(520, 230, 'BOLETO DO ACORDO', '#0f2c38', 'R$ 400,00'))
        + g(1360, 720, 0, 1, coins_stack(3), 'sh')
        + g(520, 790, -4, 1, pen(300))
    )


@scene('stf-sumula-pautas-bomba', '#4a2a4f', (30, 80, 1180))
def _():
    rows = label_rows([('Início', '11/12, 11h'), ('Votos até', '18/12'), ('Formato', 'virtual'), ('Regra', 'art. 113 ADCT'), ('Para aprovar', '2/3')], 46, 170, 408, 64, 21, hl=(0, '#efe2f2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROPOSTA DE SÚMULA', '#2c1630', rows))
        + g(720, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(11, 18), accent='#2c1630', mark_color='#e8590c'))
        + g(1290, 140, 8, 1, calculator().replace('1.621,00', '140 bi'))
        + g(1210, 590, -6, 1, chart_paper(380, 260, (0.2, 0.35, 0.5, 0.8), '#862e9c', 'DESPESAS'))
        + g(880, 730, -6, 1, pen(320, '#1d4e89'))
        + g(600, 790, 0, 0.8, glasses())
    )


@scene('temporais-6-7-12', '#243b6b', (30, 80, 1180))
def _():
    rows = label_rows([('Alerta laranja', '6/12'), ('Estados', '6'), ('Municípios', '1.256'), ('Chuva no dia', '50 a 100 mm'), ('Vento', '60 a 100 km/h')], 46, 170, 408, 64, 21, hl=(0, '#ffe8cc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'AVISO DE TEMPESTADE', '#14264a', rows))
        + g(720, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(6, 7), accent='#14264a', mark_color='#e8590c'))
        + g(1300, 90, 9, 1, phone(250, 500, '<rect x="30" y="80" width="190" height="130" rx="14" fill="#fff4e6"/><text x="125" y="162" font-size="52" font-weight="900" text-anchor="middle" fill="#d9480f">199</text>' + lines(34, 240, 182, 6, seed=9)))
        + g(920, 740, -12, 1, '<path d="M-230 0 Q0 -210 230 0 Q172 -34 115 0 Q57 -34 0 0 Q-57 -34 -115 0 Q-172 -34 -230 0Z" fill="#f59f00"/><rect x="-6" y="-8" width="12" height="150" rx="6" fill="#3b2a20"/>')
        + g(1370, 740, 0, 1, cup())
        + g(520, 790, -4, 1, pen(300))
    )


@scene('fumaca-amazonas-stf', '#1e4d3a', (30, 80, 1180))
def _():
    rows = label_rows([('Emergência', '36 cidades'), ('Focos no Pará', '12.075'), ('Focos no AM', '709'), ('Período', '1 a 25/11'), ('Processo', 'ADPF 743')], 46, 170, 408, 64, 21, hl=(0, '#fff3bf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'RESPOSTA AO STF', '#0f2f22', rows))
        + g(730, 140, 4, 1, chart_paper(480, 360, color='#e8590c', title='FOCOS DE CALOR', bars=((0.95, '#e8590c'), (0.07, '#2b8a3e'))))
        + g(1300, 130, 8, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(1,), accent='#0f2f22', mark_color='#e8590c'))
        + g(960, 720, 0, 1, magnifier(120))
        + g(1390, 720, 0, 1, plant(130))
        + g(600, 790, 0, 0.8, glasses())
    )


@scene('cae-cbs-8-12', '#5a4a1f', (30, 80, 1180))
def _():
    rows = label_rows([('Reunião da CAE', '8/12, 10h'), ('Alíquota CBS', '11,3%'), ('Valor exato', '11,3468%'), ('Redutor público', '44,16%'), ('Prazo do Senado', '15/12')], 46, 170, 408, 64, 21, hl=(0, '#fff3bf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ALÍQUOTA DE REFERÊNCIA', '#2e2510', rows))
        + g(720, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8, 15), accent='#2e2510', mark_color='#e8590c'))
        + g(1300, 130, 8, 1, calculator().replace('1.621,00', '11,3%'))
        + g(960, 740, 0, 1, cup())
        + g(1390, 760, -4, 1, pen(300))
        + g(600, 790, 0, 0.8, glasses())
    )


@scene('mais-medicos-especialistas', '#1f5a5e', (30, 80, 1180))
def _():
    rows = label_rows([('Médicos em atuação', '2.036'), ('Municípios', '425'), ('Estabelecimentos', '730'), ('Nordeste', '61%'), ('Fora das capitais', '72%')], 46, 170, 408, 64, 21, hl=(0, '#d8f5e8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MAIS MÉDICOS ESPECIALISTAS', '#0f3a3d', rows))
        + g(730, 140, 4, 1, chart_paper(480, 360, color='#0b7285', title='MÉDICOS POR REGIÃO', bars=((0.61, '#0b7285'), (0.22, '#3bc9db'), (0.11, '#74c0fc'), (0.04, '#a5d8ff'), (0.014, '#d0ebff'))))
        + g(1300, 130, 8, 1, phone(250, 500, '<rect x="30" y="80" width="190" height="130" rx="14" fill="#e3fafc"/><text x="125" y="162" font-size="46" font-weight="900" text-anchor="middle" fill="#0b7285">2.036</text>' + lines(34, 240, 182, 6, seed=5)))
        + g(960, 740, 0, 1, magnifier(120))
        + g(1390, 740, 0, 1, plant(130))
        + g(600, 790, 0, 0.8, glasses())
    )


@scene('dosimetria-maioria-6a0-6-12', '#2f4a4f', (30, 80, 1180))
def _():
    rows = label_rows([('Pela validade', '6'), ('Contra', '0'), ('Sem voto', '4'), ('Relator', 'Moraes'), ('Fim previsto', '15/12')], 46, 170, 408, 64, 21, hl=(0, '#dcefee'))
    gavel = ('<rect x="-170" y="-70" width="340" height="140" rx="30" fill="#8d5524"/><rect x="-120" y="-70" width="26" height="140" fill="#e9b949"/>'
             '<rect x="94" y="-70" width="26" height="140" fill="#e9b949"/><rect x="-25" y="70" width="50" height="280" rx="20" fill="#a86b32"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PLACAR NO STF: 6 A 0', '#17313a', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(6, 15), accent='#17313a', mark_color='#e8590c'))
        + g(1330, 330, 35, 1, gavel)
        + g(1330, 760, 0, 1, glasses())
        + g(610, 790, -4, 1, pen(300))
    )


@scene('ipva-sp-2027-calendario', '#2b5d7a', (30, 80, 1180))
def _():
    rows = label_rows([('Desconto', '3%'), ('Final 1', '11/01'), ('Final 0', '22/01'), ('Parcelas', 'até 5')], 46, 170, 408, 64, 21, hl=(0, '#d9edf7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'IPVA 2027 SÃO PAULO', '#1d3f55', rows))
        + g(720, 140, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(11, 22), accent='#1d3f55', mark_color='#e8590c'))
        + g(1330, 300, 20, 1, keys())
        + g(1230, 700, -4, 1, tag('3% À VISTA', 300, '#e8590c'))
    )


@scene('ans-consulta-publica-18-12', '#5b4a7a', (30, 80, 1180))
def _():
    rows = label_rows([('Serviços em consulta', '4'), ('Prazo', '18/12'), ('Quem pode', 'qualquer pessoa'), ('Participação', 'voluntária')], 46, 170, 408, 64, 21, hl=(1, '#ece6f7'))
    form = ('<rect x="30" y="80" width="190" height="60" rx="12" fill="#ece6f7"/>'
            '<circle cx="62" cy="110" r="14" fill="#6741d9"/><path d="M55 110 L60 116 L70 103" stroke="#fff" stroke-width="4" fill="none"/>'
            + lines(86, 104, 120, 2, seed=2)
            + '<rect x="30" y="160" width="190" height="60" rx="12" fill="#ece6f7"/>'
            '<circle cx="62" cy="190" r="14" fill="#6741d9"/><path d="M55 190 L60 196 L70 183" stroke="#fff" stroke-width="4" fill="none"/>'
            + lines(86, 184, 120, 2, seed=4)
            + '<rect x="40" y="260" width="170" height="54" rx="27" fill="#6741d9"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'CONSULTA PÚBLICA ANS', '#3b2a63', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), accent='#3b2a63', mark_color='#e8590c'))
        + g(1300, 130, 8, 1, phone(250, 500, form))
        + g(1000, 740, 0, 1, magnifier(110))
        + g(650, 790, -4, 1, pen(300))
    )


@scene('streaming-senado-9-12', '#3a3f6b', (30, 80, 1180))
def _():
    rows = label_rows([('Votação no Plenário', '9/12'), ('Condecine', '0,1% a 4%'), ('Isenção até', 'R$ 4,8 mi'), ('Janela do cinema', '9 semanas')], 46, 170, 408, 64, 21, hl=(0, '#e3e6fb'))
    screen = ('<rect x="30" y="90" width="190" height="130" rx="14" fill="#1b1f3a"/>'
              '<path d="M105 125 L105 185 L160 155 Z" fill="#fff"/>'
              '<rect x="30" y="245" width="190" height="14" rx="7" fill="#e3e6fb"/>'
              '<rect x="30" y="245" width="90" height="14" rx="7" fill="#e8590c"/>'
              + lines(30, 290, 190, 2, seed=5))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'STREAMING NO SENADO', '#23284f', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), accent='#23284f', mark_color='#e8590c'))
        + g(1300, 130, 8, 1, phone(250, 500, screen))
        + g(650, 790, -4, 1, pen(300))
    )


@scene('maioridade-comissao-8-12', '#4f3a2f', (30, 80, 1180))
def _():
    rows = label_rows([('Votação na comissão', '8/12'), ('Idade no parecer', '16 anos'), ('Votos no plenário', '308'), ('Votos no Senado', '49')], 46, 170, 408, 64, 21, hl=(0, '#f3e6dc'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEC 32/2015 NA CÂMARA', '#4a2f20', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), accent='#4a2f20', mark_color='#e8590c'))
        + g(1000, 740, 0, 1, magnifier(110))
        + g(650, 790, -4, 1, pen(300))
    )


@scene('focus-7-dezembro-2026', '#2f5a3d', (50, 100, 740))
def _():
    rows = label_rows([('IPCA 2026', '5,18%'), ('IPCA 2027', '5,32%'), ('PIB 2027', '0,71%'), ('Selic fim de 2026', '13,75%')], 46, 170, 408, 64, 21, hl=(1, '#dcefe2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLETIM FOCUS 7/12', '#1f4a31', rows))
        + g(690, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7, 9), w=520, h=520, accent='#1f4a31', mark_color='#e8590c'))
        + g(1320, 110, 6, 1, tag('5,32%', 200, '#e8590c'))
        + g(1300, 480, 5, 1, coins_stack(5), 'sh')
        + g(1180, 700, -4, 1, pen(300))
    )


@scene('anvisa-semaglutida-ozivy-glinovy', '#3a5f7a', (90, 100, 760))
def _():
    rows = label_rows([('Ozivy', 'controle de peso'), ('Glinovy', 'diabetes tipo 2'), ('Princípio ativo', 'semaglutida'), ('Resoluções-RE', '4.779 e 4.793')], 46, 170, 408, 64, 21, hl=(0, '#d9e8f2'))
    return (
        g(120, 120, -4, 1, doc(500, 540, 'NOVOS REGISTROS', '#1f3f57', rows))
        + g(760, 170, 6, 1, injector_pen())
        + g(800, 380, -5, 1, injector_pen())
        + g(1240, 130, 6, 1, tag('Com prescrição', 280, '#e8590c'))
        + g(1230, 440, 4, 1, phone(250, 500, phone_screen('Anvisa', 'novos registros', 'siga a bula', '#1f3f57')))
    )


@scene('igp-di-novembro-2026', '#7a3f2c', (60, 100, 740))
def _():
    rows = label_rows([('IGP-DI', '1,70%'), ('IPA (produtor)', '2,28%'), ('IPC (consumidor)', '0,48%'), ('INCC (obra)', '0,19%'), ('12 meses', '6,80%')], 46, 170, 408, 64, 21, hl=(0, '#f6e0d6'))
    return (
        g(80, 110, -3, 1, doc(500, 570, 'IGP-DI NOVEMBRO', '#5a2a1b', rows))
        + g(700, 150, 4, 1, chart_paper(480, 360, title='OUTUBRO E NOVEMBRO', bars=((0.6, '#c9a28f'), (0.9, '#e8590c'))))
        + g(1260, 470, 5, 1, house(1.1))
        + g(1300, 130, 7, 1, tag('6,80%', 200, '#e8590c'))
        + g(800, 700, -6, 1, pen(300))
    )


@scene('pix-recorde-4-dezembro-2026', '#1f6f6a', (540, 90, 1020))
def _():
    rows = label_rows([('6/11', '319,7 milhões'), ('4/12', '330,5 milhões'), ('Valor em 4/12', 'R$ 188,2 bi')], 46, 170, 348, 70, 22, hl=(1, '#d5efec'))
    return (
        g(110, 140, -6, 1, phone(250, 500, phone_screen('Pix em 4/12', '330,5 mi', 'transações', '#14504c')))
        + g(580, 130, -3, 1, doc(440, 420, 'RECORDE DO PIX', '#14504c', rows))
        + g(1080, 150, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(4,), w=440, h=500, accent='#14504c', mark_color='#e8590c'))
        + g(760, 720, 0, 1, coins_stack(5), 'sh')
        + g(920, 740, 0, 1, coins_stack(3), 'sh')
    )


@scene('senai-mapa-trabalho-industrial-2030', '#34495e', (530, 110, 1000))
def _():
    helmet = ('<ellipse cx="0" cy="20" rx="190" ry="165" fill="#e0a100"/><ellipse cx="0" cy="0" rx="150" ry="132" fill="#ffc21a"/>'
              '<rect x="-26" y="-135" width="52" height="265" rx="24" fill="#ffd65c"/>')
    badge = ('<rect width="300" height="190" rx="18" fill="#fff"/><rect width="300" height="54" rx="18" fill="#e8590c"/>'
             '<text x="150" y="37" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">CURSO TÉCNICO</text>'
             '<circle cx="62" cy="120" r="34" fill="#9aa8b5"/>' + lines(120, 100, 150, 3, seed=4))
    rows = label_rows([('Logística e transporte', '5,2 mi'), ('Construção', '2,1 mi'), ('Operação industrial', '1,9 mi'), ('Metalmecânica', '1,7 mi'), ('Alimentos e bebidas', '1,3 mi')], 46, 170, 448, 66, 22, hl=(0, '#fdeccb'))
    return (
        g(300, 300, -12, 1, helmet)
        + g(130, 570, 7, 1, badge)
        + g(760, 130, 3, 1, doc(540, 560, 'QUALIFICAÇÃO ATÉ 2030', '#26384a', rows))
        + g(1330, 130, 8, 1, pen(330, '#c0392b'), 'shs')
        + g(1440, 640, 0, 1, cup(), 'sh')
    )


@scene('senado-contas-politicos-8-12', '#3d3a6b', (50, 90, 760))
def _():
    rows = label_rows([('Votação prevista', '8/12'), ('Pena no texto', '2 a 4 anos'), ('Justificativa', '5 dias úteis'), ('Multa por dia', 'R$ 10 mil')], 46, 170, 408, 64, 22, hl=(2, '#e4e2f4'))
    return (
        g(80, 100, -3, 1, doc(500, 560, 'PL 2.720/2023', '#25234a', rows))
        + g(690, 130, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), accent='#25234a', mark_color='#e8590c'))
        + g(1230, 180, 7, 1, card(label='CONTA', c1='#5b8def', c2='#2f5fc4'))
        + g(1250, 470, -6, 1, card(label='CRÉDITO'))
        + g(760, 760, -5, 1, pen(300))
    )


@scene('feirao-correios-ate-18-12', '#1f5c45', (60, 90, 760))
def _():
    rows = label_rows([('Prazo nas agências', '18/12'), ('Desconto máximo', 'até 99%'), ('Agências', '7 mil+'), ('Taxa', 'sem custo')], 46, 170, 408, 64, 22, hl=(0, '#d8efe3'))
    return (
        g(90, 110, -4, 1, doc(500, 540, 'ACORDO DE DÍVIDA', '#12402f', rows))
        + g(700, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), accent='#12402f', mark_color='#e8590c'))
        + g(1240, 140, 6, 1, envelope())
        + g(1370, 600, 0, 1, magnifier(110))
        + g(760, 730, 0, 1, coins_stack(4), 'sh')
        + g(920, 750, 0, 1, coins_stack(2), 'sh')
    )


@scene('ventania-sp-falta-de-luz', '#27374d', (30, 90, 960))
def _():
    rows = label_rows([('Prazo para pedir', '5 anos'), ('Vistoria geladeira', '1 dia útil'), ('Demais aparelhos', '10 dias'), ('Resposta', '15 dias'), ('Pagamento', '20 dias')], 46, 170, 448, 66, 22, hl=(0, '#dde6f3'))
    bulb = ('<circle cx="0" cy="0" r="120" fill="#dfe6ee"/><circle cx="-38" cy="-42" r="26" fill="#fff" opacity=".8"/>'
            '<path d="M-36 20 L-14 -22 L2 22 L18 -22 L38 20" stroke="#6b7685" stroke-width="7" fill="none" stroke-linejoin="round"/>'
            '<rect x="-52" y="108" width="104" height="92" rx="14" fill="#9aa4b1"/>'
            '<path d="M-52 134 H52 M-52 160 H52" stroke="#6b7685" stroke-width="8"/><rect x="-24" y="198" width="48" height="24" rx="10" fill="#4d5663"/>')
    plug = ('<path d="M-70 0 C-200 20 -190 170 -330 150" stroke="#1b1f27" stroke-width="22" fill="none" stroke-linecap="round"/>'
            '<rect x="-80" y="-55" width="130" height="110" rx="28" fill="#2f343d"/>'
            '<rect x="50" y="-34" width="66" height="18" rx="9" fill="#c9ced6"/><rect x="50" y="16" width="66" height="18" rx="9" fill="#c9ced6"/>')
    return (
        g(70, 100, -3, 1, doc(540, 560, 'RESSARCIMENTO', '#16263f', rows))
        + g(790, 230, -12, 1, bulb)
        + g(1010, 120, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7,), w=480, h=500, accent='#16263f', mark_color='#e8590c'))
        + g(1090, 725, -6, 1, plug)
        + g(1290, 690, 5, 1, tag('SEM LUZ', 220, '#e8590c'))
        + g(300, 750, -4, 1, pen(300))
    )


@scene('pec-fiscal-anuncio-teto-18', '#3b2f63', (50, 90, 900))
def _():
    rows = label_rows([('Alta real dos gastos', 'até 1,8%'), ('Emendas e fundos', 'corte de 30%'), ('CSLL dos bancos', '20% para 25%'), ('Regras do INSS e BPC', 'sem mudança'), ('Efeito estimado 2027', 'R$ 100 bi')], 46, 170, 488, 66, 22, hl=(0, '#e4ddf5'))
    return (
        g(80, 100, -3, 1, doc(580, 560, 'PEC DO AJUSTE FISCAL', '#241b45', rows))
        + g(740, 140, 3, 1, chart_paper(470, 360, bars=[(0.62, '#c7b9ea'), (0.67, '#a995de'), (0.72, '#8a71d1'), (0.77, '#6c4fc4')], title='GASTOS COM FREIO'))
        + g(1270, 110, 8, 1, calculator())
        + g(760, 720, -8, 1, pen(360, '#c0392b'))
        + g(1240, 720, 0, 1, coins_stack(5), 'sh')
        + g(1390, 740, 0, 1, coins_stack(3), 'sh')
        + g(900, 530, 4, 1, tag('SENADO', 220, '#e9b949'))
    )


@scene('dolar-fecha-569-pacote-fiscal-7-12', '#123f57', (40, 90, 920))
def _():
    rows = label_rows([('Fechamento 7/12', 'R$ 5,6914'), ('Variação no dia', '-0,30%'), ('Mínima do dia', 'R$ 5,6340'), ('Fechamento 4/12', 'R$ 5,7084')], 46, 170, 468, 70, 24, hl=(0, '#d5ecf5'))
    return (
        g(80, 120, -3, 1, doc(560, 500, 'DÓLAR À VISTA', '#0d2c3d', rows))
        + g(730, 130, 3, 1, chart_paper(500, 370, pts=[0.7, 0.68, 0.3, 0.2, 0.45, 0.55], title='PREGÃO DE 7/12', color='#1c7ed6'))
        + g(1230, 120, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7, 9), w=355, h=500, accent='#0d2c3d', mark_color='#e8590c'))
        + g(780, 600, -10, 1, banknote(value='US$'))
        + g(980, 650, 7, 1, banknote(c1='#e9b949', c2='#b8862b', value='R$'))
        + g(1420, 730, 0, 1, coins_stack(4), 'sh')
        + g(260, 740, -5, 1, pen(300))
    )


@scene('iof-lci-lca-novas-aplicacoes', '#0f5257', (40, 90, 920))
def _():
    rows = label_rows([('Novas aplicações', 'com IOF'), ('Já aplicado', 'fica fora'), ('Peso anunciado', '5% do IR'), ('Data de início', 'sem data'), ('Decreto', 'a publicar')], 46, 170, 468, 66, 22, hl=(2, '#d3efee'))
    return (
        g(80, 100, -3, 1, doc(560, 560, 'LCI E LCA', '#093538', rows))
        + g(730, 140, 3, 1, chart_paper(470, 360, bars=[(0.45, '#bfe3e0'), (0.56, '#8fcfca'), (0.67, '#4fb0aa'), (0.78, '#1f8c86')], title='RENDIMENTO'))
        + g(1270, 110, 7, 1, calculator().replace('1.621,00', '10.000,00'))
        + g(760, 600, -9, 1, banknote(value='R$'))
        + g(1040, 700, 0, 1, coins_stack(3), 'sh')
        + g(1200, 700, 0, 1, coins_stack(5), 'sh')
        + g(1360, 730, -6, 1, tag('IOF', 160, '#e8590c'))
        + g(240, 750, -5, 1, pen(300))
    )


@scene('transpetro-gabarito-recurso-8-12', '#5a3d2b', (40, 90, 920))
def _():
    rows = label_rows([('Prova', '6/12'), ('Recurso', 'até 8/12'), ('Notas previstas', '14/1/2027'), ('Vagas imediatas', '281')], 46, 170, 448, 70, 24, hl=(1, '#f6e2d3'))
    answers = '<rect width="360" height="500" rx="14" fill="#fff"/><text x="180" y="52" font-size="26" font-weight="800" text-anchor="middle" fill="#2b2f36">CARTÃO DE RESPOSTAS</text>'
    for r in range(8):
        y = 108 + r * 48
        answers += f'<text x="42" y="{y + 7}" font-size="20" font-weight="700" fill="#6b7280">{r + 1}</text>'
        for c in range(5):
            fill = '#2b2f36' if c == (r * 3 + 1) % 5 else '#fff'
            answers += f'<circle cx="{100 + c * 52}" cy="{y}" r="15" fill="{fill}" stroke="#9aa19d" stroke-width="3"/>'
    return (
        g(80, 120, -3, 1, doc(540, 500, 'CONCURSO TRANSPETRO', '#3b2418', rows))
        + g(700, 140, 5, 1, answers)
        + g(1130, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=420, h=500, accent='#3b2418', mark_color='#e8590c'))
        + g(1010, 700, -14, 1, pen(340, '#1d4e89'), 'shs')
        + g(1440, 660, 0, 1, cup(), 'sh')
        + g(250, 700, -4, 1, tag('RECURSO', 220, '#e8590c'))
    )


@scene('lei-dos-postes-15570', '#8a4b2a', (60, 90, 920))
def _():
    rows = label_rows([('Publicação no DOU', '7/12/2026'), ('Passa a valer em', '180 dias'), ('Teto na área rural', 'metade'), ('Regularização', 'até 5 anos')], 46, 170, 448, 70, 24, hl=(1, '#f3dccd'))
    return (
        g(90, 120, -3, 1, doc(540, 500, 'LEI 15.570/2026', '#4a2412', rows))
        + g(1330, 90, 3, 0.8, utility_pole())
        + g(660, 150, 4, 1, calendar_month('JUNHO 2027', 2, 30, marks=(5,), w=420, h=500, accent='#4a2412', mark_color='#e8590c'))
        + g(300, 700, -4, 1, tag('POSTES', 220, '#e8590c'))
    )


@scene('anvisa-lotes-antibioticos', '#1f6f78', (40, 90, 920))
def _():
    rows = label_rows([('Amoxicilina + clav.', 'DFF4088A'), ('Hytamicina', '4 lotes'), ('Dobutamina', '26081432'), ('Publicação', '7/12/2026')], 46, 170, 468, 70, 24, hl=(0, '#d3efee'))
    medbox = ('<rect width="360" height="230" rx="14" fill="#fff"/><rect width="360" height="58" rx="14" fill="#c0392b"/>'
              '<text x="180" y="39" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">ANTIBIÓTICO</text>'
              + lines(30, 90, 300, 3, seed=4)
              + '<text x="30" y="200" font-size="24" font-weight="800" fill="#2b2f36">LOTE DFF4088A</text>')
    blister = '<rect width="300" height="150" rx="18" fill="#cfd6da"/>'
    for r in range(2):
        for c in range(5):
            blister += f'<ellipse cx="{38 + c * 56}" cy="{42 + r * 66}" rx="22" ry="27" fill="#f6f1e6" stroke="#aab3b8" stroke-width="3"/>'
    vial = ('<rect x="18" y="0" width="34" height="46" rx="8" fill="#d9edf5"/><rect y="40" width="70" height="190" rx="22" fill="#e3f4fa"/>'
            '<rect y="100" width="70" height="80" fill="#fff"/>' + lines(10, 120, 50, 3, gap=18, h=6, seed=2))
    return (
        g(80, 120, -3, 1, doc(560, 500, 'LOTES RECOLHIDOS', '#10393e', rows))
        + g(740, 130, 4, 1, medbox)
        + g(780, 450, -7, 1, blister)
        + g(1190, 130, 5, 1, vial)
        + g(1320, 150, -4, 1, vial)
        + g(1250, 600, 0, 1, magnifier(120))
        + g(300, 710, -4, 1, tag('ANVISA', 220, '#e8590c'))
        + g(860, 720, -8, 1, pen(300))
    )


@scene('desenrola-mp-1393-comissao-8-12', '#3d3a7c', (40, 90, 920))
def _():
    rows = label_rows([('Dívida original', 'até R$ 10 mil'), ('Atraso', '720 a 1.645 dias'), ('Desconto na compra', 'mínimo 90%'), ('Limite da União', 'R$ 15 bi')], 46, 170, 488, 70, 24, hl=(2, '#e0defa'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'MP 1.393/2026', '#222052', rows))
        + g(720, 130, 3, 1, boleto(450, 230, 'DÍVIDA ANTIGA', '#2d3436', 'R$ 5.000,00'))
        + g(1225, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=355, h=500, accent='#222052', mark_color='#e8590c'))
        + g(760, 460, -7, 1, calculator().replace('1.621,00', '500,00'))
        + g(1060, 520, 8, 1, banknote(value='R$'))
        + g(1130, 700, 0, 1, coins_stack(4), 'sh')
        + g(290, 710, -4, 1, tag('DESENROLA', 310, '#e8590c'))
    )


@scene('enem-reaplicacao-cartao-15-16-12', '#1f6f8b', (40, 90, 920))
def _():
    rows = label_rows([('Provas', '15 e 16/12'), ('Local e horário', 'no cartão'), ('Acesso', 'conta gov.br'), ('Liberado em', '7/12/2026')], 46, 170, 488, 70, 24, hl=(0, '#d6edf5'))
    answers = '<rect width="330" height="420" rx="12" fill="url(#paper)"/><rect x="26" y="24" width="278" height="46" rx="6" fill="#1f6f8b" opacity=".15"/><text x="165" y="55" font-size="20" font-weight="800" text-anchor="middle" fill="#154c60">FOLHA DE RESPOSTAS</text>'
    for r in range(9):
        answers += f'<text x="46" y="{112 + r * 34}" font-size="17" font-weight="700" fill="#46504c">{r + 1}</text>'
        for c in range(5):
            fill = '#2b2f36' if c == (r * 3) % 5 else 'none'
            answers += f'<circle cx="{92 + c * 44}" cy="{106 + r * 34}" r="12" fill="{fill}" stroke="#9aa19d" stroke-width="3"/>'
    return (
        g(80, 120, -3, 1, doc(580, 500, 'CARTÃO DE CONFIRMAÇÃO', '#154c60', rows))
        + g(720, 110, 5, 1, answers)
        + g(1150, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15, 16), w=390, h=500, accent='#154c60', mark_color='#e8590c'))
        + g(560, 720, -9, 1, pen(320, '#1c1c1c'))
        + g(1020, 690, 0, 1, clock(95, 13, 0), 'sh')
        + g(290, 710, -4, 1, tag('ENEM 2026', 300, '#f4a261'))
    )


@scene('superquarta-fed-copom-9-12', '#7a2e3b', (40, 90, 1050))
def _():
    eua = label_rows([('Faixa atual', '3,75% a 4%'), ('Esperado', '+0,25 ponto'), ('Anúncio', '9/12, 16h')], 40, 170, 420, 80, 24, hl=(1, '#f6dde1'))
    br = label_rows([('Selic atual', '13,75%'), ('Esperado', 'manutenção'), ('Anúncio', '9/12, 18h30')], 40, 170, 420, 80, 24, hl=(0, '#d9f0e2'))
    return (
        g(70, 130, -3, 1, doc(500, 440, 'JUROS NOS EUA', '#541a24', eua))
        + g(610, 150, 3, 1, doc(500, 440, 'JUROS NO BRASIL', '#14503a', br))
        + g(1180, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=370, h=500, accent='#541a24', mark_color='#e8590c'))
        + g(180, 640, -6, 1, banknote(value='US$'))
        + g(620, 660, 5, 1, banknote(c1='#6c9bd1', c2='#3f6ea8', value='R$'))
        + g(1060, 720, 0, 1, coins_stack(4), 'sh')
        + g(1230, 690, -5, 1, tag('SUPERQUARTA', 370, '#f4a261'))
    )


@scene('lei-15577-dividas-rurais', '#4b6b2f', (40, 90, 920))
def _():
    rows = label_rows([('Pronaf', '5% e 6% ao ano'), ('Pronamp', '8% e 9% ao ano'), ('Demais', '11% e 12% ao ano'), ('Prazo', 'até 10 anos')], 46, 170, 488, 70, 24, hl=(0, '#e3efd3'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'LEI 15.577/2026', '#2f451c', rows))
        + g(730, 130, 4, 1, boleto(470, 230, 'DÍVIDA RURAL', '#2f451c', 'R$ 100.000,00'))
        + g(1420, 220, -3, 1, house(1))
        + g(830, 460, -7, 1, calculator().replace('1.621,00', '6.000,00'))
        + g(1280, 570, 0, 1, plant(120), 'sh')
        + g(1480, 700, 0, 1, coins_stack(5), 'sh')
        + g(290, 710, -4, 1, tag('SANCIONADA', 330, '#e8590c'))
    )


@scene('varejo-outubro-2026', '#245c73', (40, 90, 1000))
def _():
    rows = label_rows([('Mês', '+0,1%'), ('Em um ano', '+1,7%'), ('Supermercados', '+1,1%'), ('Móveis em um ano', '-13,6%')], 46, 170, 408, 70, 24, hl=(2, '#d6ecf3'))
    chart = chart_paper(520, 380, title='OUTUBRO SOBRE SETEMBRO', bars=[(0.17, '#2a9d8f'), (0.11, '#e76f51'), (0.22, '#e76f51'), (0.34, '#e76f51'), (0.94, '#e76f51')])
    return (
        g(70, 130, -3, 1, doc(500, 460, 'COMÉRCIO VAREJISTA', '#143a4a', rows))
        + g(620, 150, 3, 1, chart)
        + g(1210, 130, 6, 1, card(340, 214))
        + g(1190, 440, -8, 1, banknote(value='R$'))
        + g(700, 650, 0, 1, coins_stack(4), 'sh')
        + g(1290, 690, -5, 1, tag('VAREJO', 260, '#f4a261'))
        + g(300, 720, -9, 1, pen(300))
    )


@scene('pix-contestacao-golpe', '#8a3b12', (480, 220, 960))
def _():
    screen = ('<rect x="14" y="40" width="262" height="500" rx="14" fill="#f4f7f6"/>'
              '<text x="145" y="100" font-size="24" font-weight="800" text-anchor="middle" fill="#24302b">Pix enviado</text>'
              '<text x="145" y="160" font-size="38" font-weight="900" text-anchor="middle" fill="#24302b">R$ 2.270</text>'
              + lines(40, 200, 210, 5, gap=32, seed=4) +
              '<rect x="34" y="400" width="222" height="66" rx="14" fill="#d63031"/>'
              '<text x="145" y="442" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">Contestar</text>')
    rows = label_rows([('Prazo', '80 dias'), ('Onde pedir', 'app do banco'), ('Cobre', 'golpe e fraude')], 40, 170, 400, 80, 24, hl=(0, '#fbe3d6'))
    return (
        g(90, 130, -3, 1, doc(490, 430, 'DEVOLUÇÃO DO PIX', '#5c2408', rows))
        + g(690, 90, 4, 1, phone(290, 580, screen))
        + g(1140, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=390, h=500, accent='#5c2408', mark_color='#e8590c'))
        + g(1060, 680, 0, 1, magnifier(105))
        + g(200, 660, -6, 1, banknote(value='R$'))
        + g(1250, 700, -4, 1, tag('GOLPE', 240, '#d63031'))
    )


@scene('ipc-s-feira-dezembro', '#3d6b35', (60, 90, 1000))
def _():
    rows = label_rows([('IPC-S', '0,66%'), ('Alimentação', '2,25%'), ('Tomate', '42,48%'), ('Energia', '3,23%')], 46, 170, 408, 70, 26, hl=(1, '#e5f0dc'))
    tomato = ('<circle r="78" fill="#e03131"/><circle cx="-24" cy="-24" r="18" fill="#ff8787" opacity=".7"/>'
              '<path d="M0 -70 L-34 -88 L-6 -84 L0 -112 L8 -84 L36 -90 Z" fill="#2b8a3e"/>')
    onion = ('<path d="M0 -92 C20 -60 76 -40 70 14 C64 70 -64 70 -70 14 C-76 -40 -20 -60 0 -92 Z" fill="#c98a4b"/>'
             '<path d="M0 -80 C-30 -30 -30 30 -8 54 M0 -80 C30 -30 30 30 8 54" stroke="#a86b32" stroke-width="5" fill="none"/>')
    return (
        g(90, 130, -3, 1, doc(500, 450, 'PRÉVIA DE DEZEMBRO', '#24401f', rows))
        + g(760, 260, 0, 1.25, tomato)
        + g(930, 390, 12, 1.05, tomato)
        + g(760, 500, -8, 1.15, onion)
        + g(1060, 150, 4, 1, boleto(480, 230, 'CONTA DE LUZ', '#1d4e89', 'R$ 200,00'))
        + g(1250, 570, 0, 1, magnifier(125))
        + g(300, 640, -5, 1, banknote(value='R$'))
        + g(1000, 700, 0, 1, coins_stack(4), 'sh')
    )


@scene('receita-contrato-fgv', '#4a3a78', (50, 80, 1000))
def _():
    rows = label_rows([('Banca', 'FGV'), ('Analista', '116 vagas'), ('Auditor', '30 vagas'), ('Edital', 'a publicar')], 46, 170, 408, 70, 26, hl=(0, '#e7e0f7'))
    sign = '<path d="M60 430 C90 390 100 450 130 420 S170 395 190 425 S250 440 300 405" stroke="#1d4ed8" stroke-width="6" fill="none"/>'
    return (
        g(90, 120, -3, 1, doc(500, 480, 'CONTRATO 34/2026', '#2c2150', rows + sign))
        + g(300, 740, -8, 1, pen(360))
        + g(680, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7,), w=440, h=500, accent='#2c2150', mark_color='#e8590c'))
        + g(1230, 70, 6, 1, booklet(270, 370, '#c2410c', 'DIREITO', 'TRIBUTÁRIO'))
        + g(1180, 500, -7, 1, booklet(260, 340, '#0f766e', 'CONTABI-', 'LIDADE'))
        + g(900, 730, 0, 1, tag('146 VAGAS', 300, '#f4a261'))
    )


@scene('panda-bonds-yuan', '#9b2226', (40, 80, 1000))
def _():
    rows = label_rows([('Moeda', 'yuan'), ('Até', '5 bilhões'), ('Prazos', '3 e 5 anos'), ('Liquidação', '17/12')], 46, 170, 408, 70, 26, hl=(1, '#fbe3d6'))
    return (
        g(90, 130, -3, 1, doc(500, 460, 'TÍTULO PÚBLICO', '#5f0f12', rows))
        + g(680, 100, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10, 17), w=440, h=500, accent='#5f0f12', mark_color='#e8590c'))
        + g(1290, 230, 0, 1.7, coin(60, mark='¥'))
        + g(1420, 430, 0, 1.4, coin(60, mark='R$'))
        + g(1160, 520, -9, 1.2, banknote(c1='#e8908a', c2='#b5443f', value='¥'))
        + g(420, 690, -8, 1, pen(360))
        + g(1000, 710, 0, 1, coins_stack(4), 'sh')
    )


@scene('cbs-relatorio-adiado', '#1f5673', (40, 80, 1000))
def _():
    rows = label_rows([('Tributo', 'CBS'), ('Cálculo do TCU', '11,3%'), ('Relatório', '9/12, 12h'), ('Votação', 'pendente')], 46, 170, 408, 70, 26, hl=(2, '#dcecf5'))
    return (
        g(90, 130, 3, 1, doc(500, 460, 'ALÍQUOTA DA CBS', '#123a50', rows))
        + g(680, 110, -3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9, 22), w=440, h=500, accent='#123a50', mark_color='#e8590c'))
        + g(1240, 190, 6, 1, boleto(300, 200, 'NOTA FISCAL', '#123a50', 'CBS'))
        + g(1400, 520, 0, 1, coins_stack(5), 'sh')
        + g(1130, 620, 0, 1, clock(120, 12, 0))
        + g(250, 680, -4, 1, tag('ADIADO', 260, '#f4a261'))
        + g(640, 720, -12, 1, pen(340, '#c0392b'))
    )


@scene('cnh-prorrogacao-9-dezembro', '#2d4a8a', (40, 80, 1000))
def _():
    rows = label_rows([('Venceu de', '5/6 a 8/12'), ('Vale até', '9/12'), ('Para renovar', '30 dias'), ('Multa', 'R$ 293,47')], 46, 170, 408, 70, 26, hl=(1, '#dde6fa'))
    license_card = ('<rect width="420" height="270" rx="22" fill="#e9f2ea"/><rect width="420" height="62" rx="22" fill="#2f6d55"/><rect y="40" width="420" height="22" fill="#2f6d55"/>'
                    '<text x="210" y="43" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">HABILITAÇÃO</text>'
                    '<rect x="28" y="88" width="110" height="140" rx="10" fill="#b9c9c0"/><circle cx="83" cy="135" r="28" fill="#7d958a"/><path d="M42 228 q41 -80 82 0z" fill="#7d958a"/>'
                    + lines(162, 100, 220, 4, gap=34, h=11, color='#a9bcb1', seed=6))
    return (
        g(90, 130, -3, 1, doc(500, 460, 'PRORROGAÇÃO DA CNH', '#1b2f5e', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=440, h=500, accent='#1b2f5e', mark_color='#e8590c'))
        + g(1130, 160, 7, 1, license_card)
        + g(1330, 590, 0, 1.3, keys())
        + g(820, 690, -5, 1, tag('RENOVE', 260, '#f4a261'))
        + g(300, 720, -9, 1, pen(320))
    )


@scene('valores-a-receber-dezembro', '#0f6b5c', (40, 80, 1000))
def _():
    rows = label_rows([('Total', 'R$ 6,3 bi'), ('Pessoas', 'R$ 4,62 bi'), ('Empresas', 'R$ 1,68 bi'), ('Já devolvido', 'R$ 17,04 bi')], 46, 170, 408, 70, 26, hl=(0, '#d5efe9'))
    screen = ('<rect x="14" y="40" width="262" height="500" rx="14" fill="#f4f7f6"/>'
              '<text x="145" y="110" font-size="23" font-weight="800" text-anchor="middle" fill="#24302b">Valores a Receber</text>'
              '<rect x="34" y="150" width="222" height="60" rx="12" fill="#fff" stroke="#c9cfcc"/><text x="54" y="188" font-size="22" font-weight="700" fill="#7b8581">CPF</text>'
              '<rect x="34" y="230" width="222" height="60" rx="12" fill="#fff" stroke="#c9cfcc"/><text x="54" y="268" font-size="22" font-weight="700" fill="#7b8581">Nascimento</text>'
              '<rect x="34" y="330" width="222" height="66" rx="14" fill="#0f6b5c"/><text x="145" y="372" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">Consultar</text>'
              + lines(40, 440, 210, 3, gap=28, seed=7))
    return (
        g(90, 130, -3, 1, doc(500, 460, 'VALORES A RECEBER', '#08453b', rows))
        + g(690, 90, 4, 1, phone(290, 580, screen))
        + g(1180, 200, 0, 1, jar(250, 330, 0.7))
        + g(1080, 620, -8, 1, banknote(value='R$'))
        + g(250, 680, -4, 1, tag('GRÁTIS', 240, '#f4a261'))
        + g(1480, 700, 0, 1, coins_stack(5), 'sh')
    )


@scene('hotel-decreto-turismo', '#7a4a2b', (40, 80, 1000))
def _():
    rows = label_rows([('Preços', 'visíveis'), ('Taxas', 'informadas'), ('Entrada e saída', 'horário claro'), ('Diária', '24 horas')], 46, 170, 408, 70, 26, hl=(0, '#f6e4d4'))
    bed = ('<rect width="360" height="240" rx="24" fill="#5b3a24"/><rect x="18" y="18" width="324" height="204" rx="16" fill="#fff"/>'
           '<rect x="36" y="40" width="80" height="70" rx="18" fill="#e7ecef"/><rect x="36" y="130" width="80" height="70" rx="18" fill="#e7ecef"/>'
           '<rect x="140" y="18" width="202" height="204" rx="16" fill="#4a7fa8"/><rect x="140" y="18" width="36" height="204" fill="#86b0cf"/>')
    return (
        g(90, 130, -3, 1, doc(500, 460, 'HOSPEDAGEM', '#4a2a16', rows))
        + g(660, 140, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(7,), w=420, h=500, accent='#4a2a16', mark_color='#e8590c'))
        + g(1150, 130, 5, 1, bed)
        + g(1230, 540, 0, 1.2, keys())
        + g(800, 700, -5, 1, tag('DECRETO 13.197', 380, '#f4a261'))
        + g(250, 700, -6, 1, banknote(value='R$'))
    )


@scene('temporais-sul-9-a-13-12', '#33475f', (40, 80, 1000))
def _():
    rows = label_rows([('Quarta 9', 'granizo e vento'), ('Quinta 10', 'PR e SC'), ('Sexta 11', 'RS e oeste'), ('Sábado 12', 'três estados'), ('Domingo 13', 'mais no RS')], 46, 160, 408, 60, 24, hl=(0, '#ffe3c9'))
    storm = ('<path d="M70 170 q-70 0 -70 -60 q0 -55 62 -58 q10 -52 80 -52 q58 0 78 40 q80 -14 92 52 q8 78 -66 78z" fill="#dfe7ef"/>'
             '<path d="M150 180 l-45 80 h38 l-24 76 l92 -104 h-42 l30 -52z" fill="#ffd43b"/>'
             '<path d="M60 200 l-18 44 M100 270 l-18 44 M240 200 l-18 44 M290 250 l-18 44" stroke="#8ec5ff" stroke-width="12" stroke-linecap="round"/>')
    screen = ('<rect x="14" y="40" width="262" height="500" rx="14" fill="#f4f7f6"/>'
              '<text x="145" y="120" font-size="25" font-weight="800" text-anchor="middle" fill="#24302b">SMS</text>'
              '<rect x="34" y="150" width="222" height="70" rx="14" fill="#fff" stroke="#c9cfcc"/><text x="145" y="194" font-size="26" font-weight="800" text-anchor="middle" fill="#33475f">Para: 40199</text>'
              '<rect x="64" y="260" width="192" height="64" rx="18" fill="#2f9e44"/><text x="160" y="301" font-size="23" font-weight="800" text-anchor="middle" fill="#fff">seu CEP</text>'
              + lines(40, 370, 210, 5, gap=28, seed=5))
    return (
        g(90, 130, -3, 1, doc(500, 480, 'TEMPORAIS NO SUL', '#1b2a44', rows))
        + g(680, 80, 0, 1.1, storm)
        + g(1150, 130, 5, 1, phone(290, 580, screen))
        + g(680, 520, -4, 1, tag('ATÉ 13/12', 300, '#e8590c'))
        + g(1000, 700, -12, 1, pen(300))
        + g(330, 700, 0, 0.9, cup(), 'sh')
    )


@scene('capacitacao-ti-incentivo-ir', '#4b3b8f', (40, 80, 1000))
def _():
    rows = label_rows([('Idade', '18 a 29 anos'), ('Dedução', 'até 5% do IR'), ('Empresa', 'lucro real'), ('Teto anual', 'R$ 100 mi'), ('Próximo passo', 'Câmara')], 46, 160, 408, 60, 24, hl=(1, '#e5dbff'))
    laptop = ('<rect width="470" height="300" rx="20" fill="#2b2f36"/><rect x="20" y="20" width="430" height="260" rx="8" fill="#10151c"/>'
              + ''.join(f'<rect x="{44 + (i % 3) * 28}" y="{50 + i * 30}" width="{150 + (i * 47) % 180}" height="12" rx="6" fill="{c}"/>' for i, c in enumerate(['#74c0fc', '#8ce99a', '#ffd43b', '#e599f7', '#74c0fc', '#8ce99a', '#ffd43b']))
              + '<path d="M-50 304 H520 L496 340 H-26 Z" fill="#aeb4ba"/>')
    return (
        g(90, 130, -3, 1, doc(500, 480, 'CAPACITAÇÃO EM TI', '#2b2059', rows))
        + g(720, 140, 3, 1, laptop)
        + g(1400, 290, 0, 1.1, cup(), 'sh')
        + g(720, 600, -6, 1, tag('PL 3.040/2025', 380, '#e8590c'))
        + g(1180, 640, -8, 1, banknote(value='R$'))
        + g(330, 730, -5, 1, pen(320))
    )


@scene('dolar-8-12-vespera-copom', '#145a4a', (40, 80, 1000))
def _():
    rows = label_rows([('Fechamento 8/12', 'R$ 5,7245'), ('Variação', '+0,53%'), ('Máxima', 'R$ 5,8015'), ('Mínima', 'R$ 5,6998'), ('Em 7/12', 'R$ 5,6941')], 46, 160, 408, 60, 24, hl=(0, '#d5efe3'))
    chart = chart_paper(460, 340, pts=(0.08, 0.45, 0.93, 0.6, 0.42, 0.33, 0.29), color='#e8590c', title='DÓLAR EM 8/12')
    return (
        g(90, 130, -3, 1, doc(500, 480, 'CÂMBIO', '#0b3b30', rows))
        + g(660, 110, 3, 1, chart)
        + g(1170, 120, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=380, h=480, accent='#0b3b30', mark_color='#e8590c'))
        + g(720, 570, -8, 1, banknote(value='US$'))
        + g(1150, 660, 6, 1, banknote(value='R$'))
        + g(330, 730, -5, 1, pen(320))
    )


@scene('veto-tourette-deficiencia', '#1f5f7a', (40, 80, 1000))
def _():
    rows = label_rows([('Projeto', 'PL 4.767/2020'), ('Veto', 'integral'), ('Lei em vigor', '15.492/2026'), ('Avaliação', 'biopsicossocial'), ('Próximo passo', 'Congresso')], 46, 160, 408, 60, 24, hl=(1, '#ffe3c9'))
    law = label_rows([('Escola', 'matrícula'), ('Trabalho', 'adaptação'), ('Saúde', 'atendimento')], 40, 160, 340, 74, 25, hl=(1, '#d7ebf5'))
    return (
        g(90, 130, -3, 1, doc(500, 480, 'VETO PRESIDENCIAL', '#123d52', rows))
        + g(700, 150, 3, 1, doc(420, 420, 'O QUE JÁ VALE', '#2b6b4f', law))
        + g(1170, 130, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=380, h=480, accent='#123d52', mark_color='#e8590c'))
        + g(720, 640, -5, 1, tag('VETADO', 260, '#e8590c'))
        + g(1150, 690, -10, 1, pen(320))
        + g(330, 730, 0, 0.9, cup(), 'sh')
    )


@scene('motoristas-profissionais-padrao-fabricante', '#8a5a12', (40, 80, 1000))
def _():
    rows = label_rows([('Projeto', 'PL 1.134/2025'), ('Parâmetro', 'fabricante'), ('Exigência', 'homologação'), ('Normas do trabalho', 'continuam'), ('Próximo passo', 'sanção')], 46, 160, 408, 60, 24, hl=(1, '#ffe8bd'))
    truck = ('<rect width="360" height="230" rx="18" fill="#2f6f8f"/>'
             + ''.join(f'<rect x="{24 + i * 66}" y="20" width="10" height="190" rx="5" fill="#4d8aa8"/>' for i in range(6))
             + '<path d="M376 60 h90 q50 6 66 60 l14 50 v60 h-170z" fill="#e8590c"/><path d="M398 80 h66 q30 4 42 40 l4 16 h-112z" fill="#cfe8f5"/>'
             '<rect y="230" width="546" height="22" fill="#2b2f36"/>'
             + ''.join(f'<circle cx="{x}" cy="262" r="46" fill="#1d2025"/><circle cx="{x}" cy="262" r="18" fill="#aeb4ba"/>' for x in (80, 190, 470)))
    return (
        g(90, 130, -3, 1, doc(500, 480, 'SEGURANÇA AO VOLANTE', '#4f3206', rows))
        + g(720, 190, 2, 1.15, truck)
        + g(1380, 600, 0, 1.2, keys())
        + g(720, 630, -5, 1, tag('VAI À SANÇÃO', 340, '#1e7d55'))
        + g(1140, 700, -10, 1, pen(320))
        + g(330, 730, 0, 0.9, cup(), 'sh')
    )


@scene('pacote-fiscal-pl-6155-urgencia', '#2f3e75', (40, 80, 1000))
def _():
    rows = label_rows([('Projeto', 'PL 6.155/2026'), ('Urgência', '318 a 153'), ('CSLL bancos', '20% > 25%'), ('Cide big techs', '5%'), ('Mérito', 'a votar')], 46, 160, 408, 60, 24, hl=(2, '#ffe8bd'))
    return (
        g(90, 130, -3, 1, doc(500, 480, 'PACOTE FISCAL', '#1b2550', rows))
        + g(700, 160, 4, 1, calculator().replace('1.621,00', '25%'))
        + g(1170, 130, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=380, h=480, accent='#1b2550', mark_color='#e8590c'))
        + g(650, 640, -7, 1, banknote(value='R$'))
        + g(1080, 690, 8, 1, banknote(value='R$'))
        + g(1010, 330, 0, 1.4, coin())
        + g(330, 730, -5, 1, pen(320))
    )


@scene('rede-dados-saude-pl-5875', '#14706b', (40, 80, 1000))
def _():
    rows = label_rows([('Projeto', 'PL 5.875/2013'), ('Cópia dos dados', 'gratuita'), ('Acessos', 'rastreáveis'), ('Venda de dados', 'proibida'), ('Próximo passo', 'Senado')], 46, 160, 408, 60, 24, hl=(1, '#d3f0e6'))
    screen = ('<rect width="250" height="110" fill="#14706b"/>'
              '<rect x="114" y="44" width="22" height="54" rx="5" fill="#fff"/><rect x="98" y="60" width="54" height="22" rx="5" fill="#fff"/>'
              + ''.join(f'<rect x="24" y="{150 + i * 80}" width="202" height="58" rx="10" fill="#e7f2ef"/><circle cx="52" cy="{179 + i * 80}" r="13" fill="#14706b"/><rect x="76" y="{167 + i * 80}" width="126" height="9" rx="4" fill="#8aa39e"/><rect x="76" y="{185 + i * 80}" width="90" height="9" rx="4" fill="#c3d3cf"/>' for i in range(4)))
    return (
        g(90, 130, -3, 1, doc(500, 480, 'DADOS DE SAÚDE', '#0b4440', rows))
        + g(750, 150, 4, 1.15, phone(screen=screen))
        + g(1130, 150, 4, 1, doc(420, 420, 'PRONTUÁRIO', '#1d4e89', lines(40, 150, 340, 7, seed=4)))
        + g(1150, 690, -10, 1, pen(320))
        + g(640, 740, -5, 1, tag('VOLTA AO SENADO', 380, '#e8590c'))
        + g(330, 730, 0, 0.9, cup(), 'sh')
    )


@scene('maioridade-comissao-aprova-22-a-7', '#3f3a52', (30, 80, 1180))
def _():
    rows = label_rows([('Comissão especial', 'aprovou'), ('A favor', '22'), ('Contra', '7'), ('Idade no parecer', '16 anos'), ('Próximo passo', 'destaques')], 46, 160, 408, 60, 22, hl=(1, '#e6e1f0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEC 32/2015 NA CÂMARA', '#2e2a40', rows))
        + g(720, 140, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), accent='#2e2a40', mark_color='#e8590c'))
        + g(1000, 740, 0, 1, tag('22 A 7', 260, '#1e7d55'))
        + g(650, 790, -4, 1, pen(300))
    )


@scene('mp-defesa-civil-1398', '#2b5f8a', (80, 100, 860))
def _():
    rows = label_rows([('Crédito extraordinário', 'R$ 300 mi'), ('Já reservado', 'R$ 129 mi'), ('Medida provisória', '1.398/2026'), ('Próximo passo', 'promulgação')], 46, 170, 408, 64, 20, hl=(0, '#d9e8f5'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'DEFESA CIVIL', '#2b5f8a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.43, '#e8590c'), (1.0, '#9cbbd8'))) + '</g>'))
        + g(700, 110, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=460, h=500, accent='#2b5f8a', mark_color='#e8590c'))
        + g(1300, 230, 6, 1, phone(250, 500, phone_screen('Defesa Civil', 'R$ 300 mi', 'chuva e seca', '#2b5f8a', check=False)))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('senado-nove-emprestimos-2026', '#3f5f45', (80, 100, 860))
def _():
    rows = label_rows([('Projetos aprovados', '9'), ('Maior valor', 'US$ 585 mi'), ('Caixa e Bird', 'US$ 500 mi'), ('Próximo passo', 'promulgação')], 46, 170, 408, 64, 20, hl=(0, '#dcebdf'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'EMPRÉSTIMOS EXTERNOS', '#3f5f45', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((0.4, '#a9c9b0'), (0.6, '#6f9c79'), (1.0, '#3f5f45'))) + '</g>'))
        + g(700, 110, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), w=460, h=500, accent='#3f5f45', mark_color='#e8590c'))
        + g(1300, 230, 6, 1, phone(250, 500, phone_screen('Senado', '9 projetos', 'crédito externo', '#3f5f45')))
        + g(1000, 690, 3, 1, coins_stack(4), 'sh')
    )


@scene('inss-calendario-2027', '#35607a', (80, 100, 860))
def _():
    rows = label_rows([('Primeiro pagamento', '25/01'), ('Até 1 mínimo', '25/01 a 5/02'), ('Acima do mínimo', '1º a 5/02'), ('Final do benefício', 'antes do traço')], 46, 170, 408, 64, 20, hl=(0, '#d9e8f2'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'INSS: CALENDÁRIO 2027', '#35607a', rows + lines(40, 450, 420, 4, seed=5)))
        + g(700, 110, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(25,), w=460, h=500, accent='#35607a', mark_color='#e8590c'))
        + g(1300, 230, 6, 1, phone(250, 500, phone_screen('Meu INSS', '25/01', 'primeiro dia', '#35607a')))
        + g(1000, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('receita-consulta-altas-rendas-dividendos', '#5b4b7a', (80, 100, 860))
def _():
    rows = label_rows([('Consulta pública', 'IRPF mínimo'), ('Também trata de', 'dividendos'), ('Novo prazo', '13/12'), ('Prazo anterior', '9/12')], 46, 170, 408, 64, 20, hl=(2, '#e6e0f0'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MINUTA DE INSTRUÇÃO NORMATIVA', '#5b4b7a', rows + lines(40, 450, 420, 4, seed=7)))
        + g(700, 110, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(13,), w=460, h=500, accent='#5b4b7a', mark_color='#e8590c'))
        + g(1300, 230, 6, 1, phone(250, 500, phone_screen('Consulta', 'até 13/12', 'Brasil Participativo', '#5b4b7a', check=False)))
        + g(1000, 690, 3, 1, pen(300))
    )


@scene('poupanca-saques-novembro-2026', '#5b3a8c', (60, 100, 760))
def _():
    rows = label_rows([('Depósitos', 'R$ 344,43 bi'), ('Saques', 'R$ 359,17 bi'), ('Saída líquida', 'R$ 14,74 bi'), ('Acumulado 2026', 'R$ 90,05 bi')], 46, 170, 408, 64, 21, hl=(2, '#e4d8f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'POUPANÇA EM NOVEMBRO', '#3f2466', rows))
        + g(1000, 400, 4, 1, piggy())
        + g(1260, 100, 6, 1, tag('-R$ 14,74 bi', 300, '#e8590c'))
        + g(700, 130, -3, 1, coins_stack(5), 'sh')
        + g(1230, 690, -5, 1, stamp('RECORDE', 240, '#d63031', -6))
    )


@scene('hpv-pl-4829-ate-25-anos', '#44558a', (50, 100, 740))
def _():
    rows = label_rows([('Hoje no SUS', '9 a 14 anos'), ('Proposta', '9 a 25 anos'), ('Comissão', 'aprovou'), ('Próxima etapa', 'Câmara')], 46, 170, 408, 64, 21, hl=(1, '#dfe6fb'))
    vial = ('<rect x="20" y="0" width="90" height="44" rx="8" fill="#e8590c"/><rect x="0" y="38" width="130" height="190" rx="22" fill="#eef8fa" stroke="#a9ccd4" stroke-width="5"/>'
            '<rect x="0" y="90" width="130" height="86" fill="#fff"/><text x="65" y="145" font-size="30" font-weight="900" text-anchor="middle" fill="#2b3a6b">HPV</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROJETO DE LEI', '#2b3a6b', rows))
        + g(700, 160, 5, 1.05, booklet(280, 390, '#2b3a6b', 'CADERNETA DE', 'VACINAÇÃO'))
        + g(1130, 170, 8, 1.15, vial)
        + g(1370, 220, -6, 1.1, vial)
        + g(900, 640, -4, 1, tag('9 a 25 anos', 300, '#2f9e8f'), 'shs')
    )


@scene('cbs-cae-aliquota-10-5', '#14595c', (50, 100, 740))
def _():
    rows = label_rows([('Aprovada na CAE', '10,5%'), ('Cálculo do TCU', '11,3%'), ('Próxima etapa', 'Plenário'), ('Prazo', '22/12')], 46, 170, 408, 64, 21, hl=(0, '#d4ecec'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PARECER DA CBS', '#0b3b3d', rows))
        + g(660, 150, 5, 1, boleto(480, 240, 'NOTA FISCAL', '#2d3436', 'R$ 100,00'))
        + g(1190, 130, 6, 1.1, calculator().replace('1.621,00', '10,50'))
        + g(760, 500, -6, 1, banknote(value='R$'))
        + g(1310, 700, 0, 1, coins_stack(4), 'sh')
        + g(920, 720, -4, 1, tag('CBS 10,5%', 260, '#e8590c'), 'shs')
        + g(560, 740, -5, 1, pen(300), 'shs')
    )


@scene('professor-secretaria-pl-2709', '#9a4d62', (50, 100, 740))
def _():
    rows = label_rows([('Função', 'pedagógica'), ('Local', 'secretaria'), ('Comissão', 'aprovou'), ('Próxima etapa', 'Plenário')], 46, 170, 408, 64, 21, hl=(0, '#f6dde4'))
    apple = ('<path d="M0 -70 C-50 -110 -125 -70 -115 10 C-105 90 -45 130 0 105 C45 130 105 90 115 10 C125 -70 50 -110 0 -70Z" fill="#d63031"/>'
             '<path d="M0 -70 Q4 -110 22 -128" stroke="#5a3a22" stroke-width="10" fill="none" stroke-linecap="round"/>'
             '<ellipse cx="52" cy="-118" rx="34" ry="16" transform="rotate(-25 52 -118)" fill="#2f8f5b"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 2.709/2022', '#5c2437', rows))
        + g(700, 130, 5, 1.1, booklet(300, 400, '#2b3a6b', 'DIÁRIO DE', 'CLASSE'))
        + g(1230, 280, 0, 1.2, apple)
        + g(1130, 690, -8, 0.8, glasses())
        + g(620, 730, -6, 1, pen(300), 'shs')
        + g(1440, 640, 0, 1, cup(), 'sh')
    )


@scene('cantinas-sem-ultraprocessados-pl-4501', '#2f7d5c', (50, 100, 740))
def _():
    rows = label_rows([('Comissão', 'aprovou'), ('Alcance', 'educação básica'), ('Adaptação', '12 meses'), ('Próxima etapa', 'Câmara')], 46, 170, 408, 64, 21, hl=(0, '#dcf1e4'))
    apple = ('<path d="M0 -70 C-50 -110 -125 -70 -115 10 C-105 90 -45 130 0 105 C45 130 105 90 115 10 C125 -70 50 -110 0 -70Z" fill="#d63031"/>'
             '<path d="M0 -70 Q4 -110 22 -128" stroke="#5a3a22" stroke-width="10" fill="none" stroke-linecap="round"/>'
             '<ellipse cx="52" cy="-118" rx="34" ry="16" transform="rotate(-25 52 -118)" fill="#7ac74f"/>')
    banana = ('<path d="M-130 -40 C-90 90 70 110 150 10 C70 55 -50 40 -100 -55 Z" fill="#f6c945" stroke="#c99a1d" stroke-width="6" stroke-linejoin="round"/>'
              '<rect x="-132" y="-62" width="26" height="30" rx="6" fill="#6b4a22" transform="rotate(-20 -119 -47)"/>')
    sandwich = ('<path d="M-150 60 L150 60 L0 -110 Z" fill="#f1d29a" stroke="#b9863f" stroke-width="10" stroke-linejoin="round"/>'
                '<rect x="-158" y="58" width="316" height="26" rx="13" fill="#4f9d45"/><rect x="-150" y="82" width="300" height="22" rx="11" fill="#e0533d"/>'
                '<rect x="-150" y="102" width="300" height="34" rx="12" fill="#e9bf7c" stroke="#b9863f" stroke-width="6"/>')
    tray = '<rect width="600" height="520" rx="54" fill="#e7ecea" stroke="#b9c3bf" stroke-width="10"/><circle cx="170" cy="170" r="130" fill="#fff"/>'
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 4.501/2020', '#1d5a41', rows))
        + g(660, 150, 4, 1, tray)
        + g(840, 330, 0, 1, apple)
        + g(1100, 300, 8, 1, banana)
        + g(960, 540, -3, 1, sandwich)
        + g(1330, 250, 6, 1.1, booklet(220, 320, '#2b3a6b', 'CADERNO', 'ESCOLAR'))
        + g(1330, 700, -6, 1, pen(250), 'shs')
        + g(620, 730, -4, 1, tag('Lanche saudável', 330, '#e8590c'), 'shs')
    )


@scene('fed-4-a-4-25-dolar-9-12', '#1f3f66', (50, 100, 740))
def _():
    rows = label_rows([('Juros nos EUA', '4% a 4,25%'), ('Alta', '0,25 ponto'), ('Votação', '12 a 0'), ('Previsto para 2027', '4,6%')], 46, 170, 408, 64, 21, hl=(0, '#dbe7f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FED: DECISÃO DE 9/12', '#13294a', rows))
        + g(660, 130, 4, 1, chart_paper(480, 340, pts=(.25, .4, .55, .75, .85, .72), title='DÓLAR EM DEZEMBRO'))
        + g(1210, 220, 6, 1, phone(260, 520, phone_screen('Dólar 9/12', 'R$ 5,68', 'fechamento', '#1f3f66', check=False)))
        + g(720, 540, -6, 1, banknote(value='US$', c1='#7fae8c', c2='#4c7c5c'))
        + g(920, 640, 5, 1, banknote(value='R$'))
        + g(1470, 700, 0, 1, coins_stack(4), 'sh')
        + g(540, 740, -5, 1, pen(300), 'shs')
    )


@scene('copom-selic-13-75-dezembro', '#6b3324', (50, 100, 740))
def _():
    rows = label_rows([('Selic', '13,75% ao ano'), ('Decisão', 'mantida'), ('Seguidas', '2ª vez'), ('Próxima reunião', '26 e 27/1')], 46, 170, 408, 64, 21, hl=(0, '#f7e1d8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'COPOM: 9 DE DEZEMBRO', '#4a2016', rows))
        + g(700, 110, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), w=460, h=500, accent='#a5482f', mark_color='#1e7d55'))
        + g(1300, 220, 6, 1.1, calculator().replace('1.621,00', '13,75'))
        + g(900, 640, -4, 1, banknote(value='R$'))
        + g(1330, 700, 0, 1, coins_stack(5), 'sh')
        + g(600, 740, -5, 1, tag('Selic 13,75%', 300, '#e8590c'), 'shs')
    )


@scene('pacote-relator-lci-lca-9-12', '#3d2f63', (50, 100, 740))
def _():
    rows = label_rows([('IR em LCI e LCA', '5%'), ('Agro', 'fora do texto'), ('CSLL bancos', '25%'), ('Big techs', '5%')], 46, 170, 408, 64, 21, hl=(0, '#ebe3f8'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 6.155: PARECER', '#33254f', rows))
        + g(700, 130, 5, 1, sheet(440, 520, 'LCI E LCA NOVAS', '#2b5d3a', seed=5))
        + g(1250, 190, 6, 1.1, calculator().replace('1.621,00', '5%'))
        + g(760, 650, -6, 1, banknote(value='R$'))
        + g(1000, 700, 5, 1, banknote(value='R$', c1='#7fae8c', c2='#4c7c5c'))
        + g(1420, 700, 0, 1, coins_stack(5), 'sh')
        + g(520, 750, -5, 1, pen(300), 'shs')
    )


@scene('mec-vagas-federais-9-12', '#0f5c5a', (50, 100, 740))
def _():
    rows = label_rows([('Total', '13.522 vagas'), ('Professor', '3.531'), ('Técnico', '9,9 mil'), ('Edital', 'sem data')], 46, 170, 408, 64, 21, hl=(0, '#d8f0ec'))
    cap = ('<path d="M0 -110 L220 -30 L0 50 L-220 -30 Z" fill="#23272b"/>'
           '<path d="M-120 12 L-120 100 C-60 150 60 150 120 100 L120 12 L0 56 Z" fill="#343a40"/>'
           '<path d="M0 -30 L170 6 L170 110" stroke="#f6c945" stroke-width="9" fill="none"/>'
           '<rect x="156" y="104" width="28" height="56" rx="8" fill="#f6c945"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MEC: FEDERAIS', '#0b3f3e', rows))
        + g(660, 160, 6, 1.1, booklet(240, 340, '#7a2e3a', 'EDITAL DE', 'CONCURSO'))
        + g(1190, 330, -4, 1.2, cap)
        + g(960, 520, -5, 1, booklet(300, 220, '#2b3a6b', 'APOSTILA', ''))
        + g(1330, 640, 5, 1, cup(), 'sh')
        + g(640, 740, -5, 1, pen(300), 'shs')
    )


@scene('cbs-plenario-10-5-9-12', '#1d5a63', (50, 100, 740))
def _():
    rows = label_rows([('Teto em 2027', '10,5%'), ('Alíquota-padrão', '10,4%'), ('IBS', '0,1%'), ('Votação', 'simbólica')], 46, 170, 408, 64, 21, hl=(0, '#d9eef0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PRS 76/2026', '#123f46', rows))
        + g(700, 120, 5, 1, sheet(440, 520, 'NOTA FISCAL 2027', '#1d4e89', seed=6))
        + g(1250, 180, 6, 1.1, calculator().replace('1.621,00', '10,5%'))
        + g(760, 660, -6, 1, banknote(value='R$'))
        + g(1050, 700, 5, 1, banknote(value='R$', c1='#7fae8c', c2='#4c7c5c'))
        + g(1430, 700, 0, 1, coins_stack(5), 'sh')
        + g(520, 750, -5, 1, pen(300), 'shs')
    )


@scene('assento-menor-voo-pl-624', '#2b6ca3', (50, 100, 740))
def _():
    rows = label_rows([('Idade', 'menos de 16'), ('Assento', 'ao lado'), ('Taxa extra', 'proibida'), ('Próxima etapa', 'comissão')], 46, 170, 408, 64, 21, hl=(0, '#dcebf8'))
    seat = ('<rect x="0" y="0" width="210" height="250" rx="60" fill="#25344d"/>'
            '<rect x="45" y="22" width="120" height="70" rx="30" fill="#e9eef5"/>'
            '<rect x="-12" y="230" width="234" height="130" rx="34" fill="#34476a"/>'
            '<rect x="-34" y="190" width="30" height="150" rx="15" fill="#18233a"/><rect x="214" y="190" width="30" height="150" rx="15" fill="#18233a"/>'
            '<rect x="55" y="262" width="100" height="22" rx="11" fill="#c9d2de"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 624/2025', '#16456b', rows))
        + g(690, 220, 0, 1, seat)
        + g(960, 220, 0, 1, seat)
        + g(1240, 130, 8, 1, booklet(230, 320, '#7a2e3a', 'PASSA', 'PORTE'))
        + g(700, 660, -5, 1, tag('Assentos juntos', 340, '#e8590c'), 'shs')
        + g(1350, 640, 0, 1, cup(), 'sh')
        + g(1100, 740, -5, 1, pen(300), 'shs')
    )


@scene('bpc-renda-cuidador-sug-26', '#6a4b86', (50, 100, 740))
def _():
    rows = label_rows([('Comissão', 'aprovou'), ('Fora da renda', 'até 1 mínimo'), ('Idoso', '65 anos ou mais'), ('Em vigor', 'ainda não')], 46, 170, 408, 64, 21, hl=(0, '#ece2f5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SUG 26/2026: BPC', '#432d59', rows))
        + g(700, 130, 5, 1, sheet(440, 520, 'RENDA DA FAMÍLIA', '#2b5d3a', seed=8))
        + g(1280, 190, 6, 1.1, calculator().replace('1.621,00', '405,25'))
        + g(960, 640, -6, 0.9, glasses())
        + g(700, 700, -6, 1, banknote(value='R$'))
        + g(1420, 700, 0, 1, cup(), 'sh')
        + g(520, 750, -5, 1, pen(300), 'shs')
    )


@scene('pacote-camara-aprova-10-12', '#274690', (50, 100, 740))
def _():
    rows = label_rows([('IR em LCI e LCA', '5%'), ('Big techs', '5%'), ('CSLL bancos', '25%'), ('Próxima etapa', 'Senado')], 46, 170, 408, 64, 21, hl=(0, '#dde6fb'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 6.155: APROVADO', '#1b2f63', rows))
        + g(700, 150, 5, 1.05, phone(260, 500, '<rect x="30" y="80" width="200" height="90" rx="14" fill="#e8eefc"/>' + lines(36, 200, 188, 8, seed=11)))
        + g(1060, 130, -4, 1, sheet(420, 500, 'LCI E LCA NOVAS', '#2b5d3a', seed=12))
        + g(980, 660, -6, 1, banknote(value='R$'))
        + g(1420, 690, 0, 1, coins_stack(5), 'sh')
        + g(1480, 220, 0, 1, cup(), 'sh')
        + g(540, 750, -5, 1, pen(300), 'shs')
    )


@scene('abono-2027-calendario', '#1f6f50', (600, 110, 760))
def _():
    rows = label_rows([('Início', '15/2/2027'), ('Último lote', '16/8/2027'), ('Consulta', '5/2/2027'), ('Ano-base', '2025')], 46, 170, 408, 64, 21, hl=(0, '#daf1e5'))
    return (
        g(80, 110, -4, 1, calendar_month('FEVEREIRO 2027', 1, 28, marks=(15,), w=520, h=500, accent='#145239', mark_color='#e8590c'))
        + g(670, 110, 4, 1, doc(500, 580, 'ABONO 2027', '#145239', rows))
        + g(1260, 130, 7, 1.05, booklet(240, 340, '#1f4e99', 'CARTEIRA DE', 'TRABALHO'))
        + g(1190, 610, -6, 1, banknote(value='R$'))
        + g(1430, 700, 0, 1, coins_stack(5), 'sh')
        + g(430, 720, -5, 1, tag('PIS/Pasep', 280, '#e8590c'), 'shs')
    )


@scene('endividamento-81-8-novembro', '#8a3b2e', (60, 90, 760))
def _():
    rows = label_rows([('Endividadas', '81,8%'), ('Com atraso', '29,2%'), ('Sem como pagar', '12%'), ('No cartão', '85,7%')], 46, 170, 408, 64, 21, hl=(0, '#f8e0da'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FAMÍLIAS: NOVEMBRO', '#5d2419', rows))
        + g(660, 120, 5, 1, boleto(520, 230, 'BOLETO', '#2d3436', 'VENCE EM BREVE'))
        + g(690, 420, -7, 1.25, card(c1='#4263eb', c2='#243a9a', label='CRÉDITO'))
        + g(1260, 150, 6, 1.1, calculator().replace('1.621,00', '81,8'))
        + g(1160, 650, -5, 1, banknote(value='R$'))
        + g(1460, 720, 0, 1, coins_stack(4), 'sh')
        + g(520, 750, -5, 1, pen(300), 'shs')
    )


@scene('streaming-aprovado-senado-9-12', '#201b3a', (60, 90, 760))
def _():
    rows = label_rows([('Taxa no streaming', 'até 3%'), ('Vídeos', 'até 0,8%'), ('Cota nacional', '10%'), ('Próxima etapa', 'sanção')], 46, 170, 408, 64, 21, hl=(0, '#e4e0f7'))
    tv = ('<rect width="640" height="390" rx="22" fill="#111319"/><rect x="18" y="18" width="604" height="354" rx="10" fill="#3b2f77"/>'
          '<circle cx="320" cy="195" r="70" fill="#fff" opacity=".92"/><path d="M296 155 L368 195 L296 235 Z" fill="#e8590c"/>'
          '<rect x="260" y="390" width="120" height="34" fill="#2b2e36"/><rect x="200" y="420" width="240" height="18" rx="9" fill="#2b2e36"/>')
    remote = ('<rect width="90" height="320" rx="40" fill="#2b2e36"/><circle cx="45" cy="55" r="18" fill="#e63946"/>'
              '<circle cx="45" cy="125" r="30" fill="#555b66"/><rect x="24" y="180" width="42" height="18" rx="9" fill="#9aa0a8"/>'
              '<rect x="24" y="215" width="42" height="18" rx="9" fill="#9aa0a8"/><rect x="24" y="250" width="42" height="18" rx="9" fill="#9aa0a8"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 2.331/2022', '#2e2560', rows))
        + g(680, 110, 3, 1, tv)
        + g(1390, 300, 12, 1, remote)
        + g(850, 670, 0, 0.85, cup())
        + g(1080, 650, -5, 1, banknote(value='R$'))
        + g(540, 750, -5, 1, pen(300), 'shs')
    )


@scene('gasolina-ate-31-dezembro-2026', '#1f5c46', (50, 100, 740))
def _():
    rows = label_rows([('Gasolina A', 'R$ 0,89/L'), ('Etanol (subsídio)', 'R$ 0,428/L'), ('Decreto', '13.200'), ('Vale até', '31/12')], 46, 170, 408, 64, 21, hl=(3, '#daf1e5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'GASOLINA E ETANOL', '#123f30', rows))
        + g(700, 190, 4, 1.15, fuel_pump())
        + g(1110, 100, 5, 0.95, calendar_month('DEZEMBRO 2026', 2, 31, marks=(31,), accent='#123f30', mark_color='#e8590c'))
        + g(780, 720, -6, 1, banknote(value='R$'))
        + g(1280, 700, 0, 1, coins_stack(5), 'sh')
        + g(1480, 690, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('pec-26-ajuste-fiscal-10-12', '#7a2f4f', (50, 100, 740))
def _():
    rows = label_rows([('Emendas', 'corte de 10%'), ('Fundo eleitoral', 'corte de 30%'), ('Despesa real', 'até 1,8%'), ('Votação', '10/12')], 46, 170, 408, 64, 21, hl=(0, '#f6dde7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEC 26/2026', '#4f1c32', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.35, 0.45, 0.55, 0.68, 0.8, 0.9), color='#e03131', title='DÍVIDA E PIB'))
        + g(1230, 120, 6, 0.9, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#4f1c32', mark_color='#e8590c'))
        + g(800, 660, -6, 1, banknote(value='R$'))
        + g(1180, 700, 0, 1, coins_stack(5), 'sh')
        + g(1450, 690, 0, 1, cup(), 'sh')
        + g(450, 750, -5, 1, pen(300), 'shs')
    )


@scene('chuvas-sp-emergencia-10-cidades', '#2b4c6f', (50, 100, 740))
def _():
    rows = label_rows([('Cidades', '10'), ('Por família', 'R$ 1.000'), ('Crédito', 'R$ 100 mi'), ('Validade', '180 dias')], 46, 170, 408, 64, 21, hl=(1, '#dbe8f6'))
    alert = ('<rect x="30" y="90" width="200" height="130" rx="14" fill="#fff0d9"/>'
             '<text x="130" y="140" font-size="24" font-weight="800" text-anchor="middle" fill="#a8560a">TEMPORAL</text>'
             '<text x="130" y="188" font-size="34" font-weight="800" text-anchor="middle" fill="#1d3557">40199</text>' + lines(36, 260, 188, 6, seed=21))
    umbrella = ('<path d="M-210 0 A210 190 0 0 1 210 0 Q158 -34 105 0 Q52 -34 0 0 Q-52 -34 -105 0 Q-158 -34 -210 0 Z" fill="#f4a261"/>'
                '<path d="M0 -4 L0 190 Q0 232 -42 222" stroke="#2b2e36" stroke-width="16" fill="none" stroke-linecap="round"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'EMERGÊNCIA EM SP', '#1b3553', rows))
        + g(690, 150, 5, 1.05, phone(260, 500, alert))
        + g(1230, 330, 12, 1.1, umbrella)
        + g(1060, 650, -6, 1, banknote(value='R$'))
        + g(1450, 690, 0, 1, coins_stack(4), 'sh')
        + g(1020, 120, 4, 0.8, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), accent='#1b3553', mark_color='#e8590c'))
        + g(530, 750, -5, 1, pen(300), 'shs')
    )


@scene('servicos-outubro-2026-ibge', '#5b3a7a', (50, 100, 740))
def _():
    rows = label_rows([('Total do setor', '-0,3%'), ('Famílias', '-1,7%'), ('Informação', '-1,2%'), ('Profissionais', '-1,1%')], 46, 170, 408, 64, 21, hl=(0, '#ece3f7'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SERVIÇOS: OUTUBRO', '#3d2456', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.8, 0.78, 0.72, 0.7, 0.62, 0.55), color='#e03131', title='VOLUME DE SERVIÇOS'))
        + g(1230, 120, 6, 0.9, calendar_month('OUTUBRO 2026', 4, 31, accent='#3d2456'))
        + g(800, 660, -6, 1, banknote(value='R$'))
        + g(1180, 700, 0, 1, coins_stack(5), 'sh')
        + g(1450, 690, 0, 1, cup(), 'sh')
        + g(450, 750, -5, 1, pen(300), 'shs')
    )


@scene('ldo-2027-comissao-aprova', '#3d5a3a', (50, 100, 740))
def _():
    rows = label_rows([('Meta (superávit)', 'R$ 73,2 bi'), ('Margem', 'R$ 36,6 bi'), ('Limite de gasto', 'R$ 2,56 tri'), ('Comissão', 'aprovada 9/12')], 46, 170, 408, 64, 21, hl=(0, '#e2f0de'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'LDO 2027', '#243b22', rows))
        + g(690, 140, 4, 1.15, calculator().replace('1.621,00', '73,2'))
        + g(1060, 110, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(9,), accent='#243b22', mark_color='#e8590c'))
        + g(760, 680, -6, 1, banknote(value='R$'))
        + g(1230, 720, 0, 1, coins_stack(5), 'sh')
        + g(1460, 700, 0, 1, cup(), 'sh')
        + g(440, 750, -5, 1, pen(300), 'shs')
    )


@scene('tesouro-direto-10-12', '#14505c', (50, 100, 740))
def _():
    rows = label_rows([('Prefixado 2029', '13,86%'), ('Prefixado 2032', '14,41%'), ('Juros sem. 2037', '14,53%'), ('IPCA+ 2032', '7,53% + IPCA')], 46, 170, 408, 64, 21, hl=(2, '#d9eef0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'TAXAS EM 10/12', '#0c3239', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.4, 0.45, 0.43, 0.55, 0.62, 0.78), color='#2b8a3e', title='PREFIXADOS'))
        + g(1080, 100, 5, 0.9, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#0c3239', mark_color='#e8590c'))
        + g(800, 540, -5, 1, jar(200, 260, 0.65, 'RESERVA'))
        + g(1180, 690, 0, 1, coins_stack(5), 'sh')
        + g(1430, 680, 0, 1, cup(), 'sh')
        + g(450, 750, -5, 1, pen(300), 'shs')
    )


@scene('stf-aposentadoria-pcd-tema-1497', '#4a3b6b', (50, 100, 740))
def _():
    rows = label_rows([('Tese do TRF4', '80% maiores'), ('Tese do INSS', '100%'), ('Mérito', 'sem data'), ('Recurso', 'RE 1.597.638')], 46, 170, 408, 64, 21, hl=(0, '#e8e1f6'))
    scales = ('<rect width="400" height="400" rx="20" fill="#fbf7ee"/>'
              '<path d="M200 70 L200 320 M90 110 L310 110 M130 330 L270 330" stroke="#6b5420" stroke-width="14" stroke-linecap="round" fill="none"/>'
              '<path d="M90 110 L50 210 M90 110 L130 210 M310 110 L270 210 M310 110 L350 210" stroke="#6b5420" stroke-width="5" fill="none"/>'
              '<path d="M40 210 Q90 265 140 210 Z" fill="#e9b949"/><path d="M260 210 Q310 265 360 210 Z" fill="#e9b949"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'STF: TEMA 1.497', '#2b2145', rows))
        + g(680, 120, 4, 1, scales)
        + g(1200, 130, 7, 1.05, booklet(240, 340, '#1f4e99', 'CARTEIRA DE', 'TRABALHO'))
        + g(760, 500, -4, 0.85, calculator().replace('1.621,00', '3.400'))
        + g(1180, 680, -6, 1, banknote(value='R$'))
        + g(1470, 690, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('bolsa-familia-trabalho-temporario', '#9a5a12', (50, 100, 740))
def _():
    rows = label_rows([('Salário temporário', 'R$ 1.621'), ('Pessoas', '4'), ('Por pessoa', 'R$ 405,25'), ('Teto da regra', 'R$ 706')], 46, 170, 408, 64, 21, hl=(2, '#fdebd0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'RENDA DA FAMÍLIA', '#5f3608', rows))
        + g(690, 140, 5, 1.2, booklet(240, 340, '#1f4e99', 'CARTEIRA DE', 'TRABALHO'))
        + g(1040, 200, -6, 1.3, card(c1='#2b8a3e', c2='#1b5e2a', label='BENEFÍCIO'))
        + g(1070, 440, 4, 0.7, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#5f3608', mark_color='#2b8a3e'))
        + g(720, 700, -6, 1, banknote(value='R$'))
        + g(1470, 700, 0, 1, coins_stack(4), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('saude-759-vagas-temporarias', '#1d6a73', (50, 100, 740))
def _():
    rows = label_rows([('Imediatas', '300'), ('Reserva', '459'), ('Maior salário', 'R$ 10.354,29'), ('Inscrição até', '14/12')], 46, 170, 408, 64, 21, hl=(3, '#d8f0f2'))
    stet = ('<path d="M-130 -190 C-150 -20 -110 70 0 70 C110 70 150 -20 130 -190 M0 70 C0 220 150 240 190 140" stroke="#20242b" stroke-width="20" fill="none" stroke-linecap="round"/>'
            '<circle cx="-130" cy="-195" r="20" fill="#9aa0a8"/><circle cx="130" cy="-195" r="20" fill="#9aa0a8"/>'
            '<circle cx="190" cy="120" r="55" fill="#cfd4da"/><circle cx="190" cy="120" r="30" fill="#8b939c"/>')
    badge = ('<rect width="230" height="320" rx="20" fill="#fff"/><rect width="230" height="80" rx="20" fill="#0f4147"/>'
             '<text x="115" y="52" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">CANDIDATO</text>'
             '<circle cx="115" cy="155" r="45" fill="#c9d6d8"/><path d="M45 270 Q115 180 185 270 Z" fill="#c9d6d8"/>' + lines(40, 286, 150, 1, seed=4))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SELEÇÃO MS 2026', '#0f4147', rows))
        + g(850, 330, -8, 1, stet)
        + g(1140, 110, 6, 1, badge)
        + g(1100, 480, -3, 0.68, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14,), accent='#0f4147', mark_color='#e8590c'))
        + g(740, 720, -6, 1, banknote(value='R$'))
        + g(1470, 700, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('senado-pec-26-aprovada', '#7b2d3a', (50, 100, 740))
def _():
    rows = label_rows([('1º turno', '68 a 7'), ('2º turno', '66 a 8'), ('Emendas', 'corte de 10%'), ('Próximo passo', 'Câmara')], 46, 170, 408, 64, 21, hl=(0, '#f6e1e4'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PEC 26/2026', '#5a1a26', rows))
        + g(690, 130, 4, 1, chart_paper(480, 360, pts=(0.35, 0.42, 0.5, 0.6, 0.7, 0.8), color='#c92a2a', title='DÍVIDA E PIB'))
        + g(1130, 130, 5, 0.9, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#5a1a26', mark_color='#e8590c'))
        + g(780, 560, -4, 0.7, calculator().replace('1.621,00', '90,00'))
        + g(1180, 680, -6, 1, banknote(value='R$'))
        + g(1470, 690, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('ipva-2027-parana', '#2f6b45', (50, 100, 740))
def _():
    rows = label_rows([('Alíquota', '1,9%'), ('Desconto à vista', '6%'), ('Cota única', '12 a 18/01'), ('Parcelas', 'até 5')], 46, 170, 408, 64, 21, hl=(1, '#dcefe2'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'IPVA 2027: PARANÁ', '#1d4a2e', rows))
        + g(690, 120, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(12, 13, 14, 15, 18), accent='#1d4a2e', mark_color='#e8590c'))
        + g(1340, 250, -10, 1.5, keys())
        + g(1280, 420, 6, 0.8, calculator().replace('1.621,00', '893,00'))
        + g(780, 720, -6, 1, banknote(value='R$'))
        + g(1190, 700, 0, 1, coins_stack(4), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('turismo-viagens-2025', '#0f6e8c', (50, 100, 740))
def _():
    rows = label_rows([('Viagens', '21,5 milhões'), ('Gasto total', 'R$ 25,8 bi'), ('Média por viagem', 'R$ 1.964'), ('Ano', '2025')], 46, 170, 408, 64, 21, hl=(2, '#d9eef5'))
    suitcase = ('<path d="M150 0 v-50 q0 -30 30 -30 h100 q30 0 30 30 v50" stroke="#5a3a22" stroke-width="22" fill="none"/>'
                '<rect width="460" height="330" rx="42" fill="#d9822b"/>'
                '<rect x="80" width="34" height="330" fill="#8a5526"/><rect x="346" width="34" height="330" fill="#8a5526"/>'
                '<rect x="150" y="110" width="160" height="96" rx="14" fill="#fff7e8"/>'
                '<text x="230" y="170" font-size="34" font-weight="800" text-anchor="middle" fill="#5a3a22">BRASIL</text>')
    camera = ('<rect width="270" height="180" rx="26" fill="#2b2f36"/><rect x="30" y="-24" width="80" height="34" rx="8" fill="#2b2f36"/>'
              '<circle cx="150" cy="94" r="62" fill="#cfd4da"/><circle cx="150" cy="94" r="42" fill="#1d3a4a"/><circle cx="134" cy="78" r="11" fill="#9fd3ea"/>'
              '<rect x="22" y="24" width="48" height="24" rx="6" fill="#f1c40f"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'IBGE: TURISMO', '#0a4558', rows))
        + g(720, 230, 5, 1, suitcase)
        + g(1250, 130, 10, 1, camera)
        + g(1260, 420, -7, 1.5, keys())
        + g(750, 690, -6, 1, banknote(value='R$'))
        + g(1190, 700, 0, 1, coins_stack(5), 'sh')
        + g(1470, 700, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('cancelamento-assinaturas', '#4b3a8f', (50, 100, 740))
def _():
    rows = label_rows([('Cancelamento', 'imediato'), ('Aviso de renovação', '30 dias antes'), ('Fim do teste grátis', 'aviso 3 dias'), ('Próximo passo', 'Senado')], 46, 170, 408, 64, 21, hl=(0, '#e8e3fa'))
    screen = ('<text x="115" y="70" font-size="26" font-weight="800" text-anchor="middle" fill="#2d2458">ASSINATURA</text>'
              '<text x="115" y="150" font-size="40" font-weight="800" text-anchor="middle" fill="#2d2458">R$ 39,90</text>'
              '<text x="115" y="185" font-size="20" text-anchor="middle" fill="#6b6785">por mês</text>'
              '<rect x="20" y="300" width="190" height="64" rx="32" fill="#e03131"/>'
              '<text x="115" y="342" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">CANCELAR</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 4734/2024', '#2d2458', rows))
        + g(720, 140, 6, 1, phone(270, 540, screen))
        + g(1110, 170, 10, 1, card(340, 214, '#ff8a4c', '#d9480f', 'CARTÃO'))
        + g(1100, 480, -4, 0.7, calendar_month('DEZEMBRO 2026', 2, 31, marks=(8,), accent='#2d2458', mark_color='#e8590c'))
        + g(1480, 620, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('senado-pl-6155-volta-camara', '#24505e', (50, 100, 740))
def _():
    rows = label_rows([('Senado', '47 a 25'), ('LCI e LCA', 'IR de 5%'), ('Bancos (CSLL)', '25%'), ('Próximo passo', 'Câmara')], 46, 170, 408, 64, 21, hl=(0, '#d9edf2'))
    screen = ('<text x="115" y="80" font-size="26" font-weight="800" text-anchor="middle" fill="#123540">PLATAFORMA</text>'
              '<text x="115" y="180" font-size="54" font-weight="800" text-anchor="middle" fill="#123540">5%</text>'
              '<text x="115" y="220" font-size="20" text-anchor="middle" fill="#5a747c">Cide-Digital</text>'
              + lines(30, 290, 170, 4, gap=30, h=10, color='#c8dadf', seed=7))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 6155/2026', '#123540', rows))
        + g(720, 140, 6, 1, phone(270, 540, screen))
        + g(1110, 180, 8, 0.8, calculator().replace('1.621,00', '150,00'))
        + g(1070, 650, -7, 1, banknote(value='R$'))
        + g(1450, 560, 0, 1, coins_stack(5), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('diplomacao-posse-2027', '#6b3b24', (50, 100, 740))
def _():
    rows = label_rows([('Diplomação', '10/12'), ('Posse', '5/1/2027'), ('2º turno', '51,79%'), ('Local', 'TSE')], 46, 170, 408, 64, 21, hl=(1, '#f4e5da'))
    diploma = ('<rect width="520" height="110" rx="55" fill="#f6ecd4"/><ellipse cx="465" cy="55" rx="40" ry="55" fill="#e6d6b0"/>'
               '<rect x="230" width="60" height="110" fill="#b02a37"/><path d="M240 110 l-30 80 l35 -20 l20 30 l10 -90z" fill="#b02a37"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'ELEIÇÕES 2026', '#4a2616', rows))
        + g(760, 130, 8, 1, diploma)
        + g(720, 380, -6, 1, diploma)
        + g(1130, 360, 4, 0.8, calendar_month('JANEIRO 2027', 5, 31, marks=(5,), accent='#4a2616', mark_color='#e8590c'))
        + g(1050, 720, -8, 1, glasses(1))
        + g(1480, 120, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('bolsa-familia-dezembro-numeros', '#c2571f', (50, 100, 740))
def _():
    rows = label_rows([('Famílias', '19,02 milhões'), ('Valor médio', 'R$ 782,99'), ('Pagamento', '10/12'), ('Total', 'R$ 14,8 bi')], 46, 170, 408, 64, 21, hl=(1, '#fde8da'))
    screen = ('<text x="115" y="80" font-size="26" font-weight="800" text-anchor="middle" fill="#6b2c0c">BENEFÍCIO</text>'
              '<text x="115" y="180" font-size="34" font-weight="800" text-anchor="middle" fill="#1e7d55">R$ 782,99</text>'
              '<text x="115" y="215" font-size="20" text-anchor="middle" fill="#7a6a60">média</text>'
              + lines(30, 290, 170, 4, gap=30, h=10, color='#ecd9cc', seed=8))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'BOLSA FAMÍLIA', '#6b2c0c', rows))
        + g(720, 140, 6, 1, phone(270, 540, screen))
        + g(1130, 130, 5, 0.9, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), accent='#6b2c0c', mark_color='#1e7d55'))
        + g(1070, 680, -7, 1, banknote(value='R$'))
        + g(1450, 600, 0, 1, coins_stack(5), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('mercado-dolar-578-bolsa', '#143d36', (50, 100, 740))
def _():
    rows = label_rows([('Dólar em 10/12', 'R$ 5,782'), ('Alta no dia', '1,69%'), ('Ibovespa', '165.566'), ('Variação', '-1,51%')], 46, 170, 408, 64, 21, hl=(0, '#dcefe8'))
    screen = ('<text x="115" y="80" font-size="26" font-weight="800" text-anchor="middle" fill="#0f2f29">DÓLAR</text>'
              '<text x="115" y="170" font-size="46" font-weight="800" text-anchor="middle" fill="#0f2f29">R$ 5,78</text>'
              '<path d="M30 340 L70 320 L105 330 L140 280 L170 295 L200 230" fill="none" stroke="#e03131" stroke-width="9" stroke-linecap="round"/>'
              + lines(30, 380, 170, 3, gap=28, h=10, color='#cfe0da', seed=4))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FECHAMENTO', '#0f2f29', rows))
        + g(720, 140, 6, 1, phone(270, 540, screen))
        + g(1070, 150, 5, 1, chart_paper(430, 320, pts=(0.9, 0.82, 0.86, 0.58, 0.46, 0.2), title='IBOVESPA'))
        + g(1060, 600, -8, 1, banknote(value='US$'))
        + g(1190, 660, 6, 1, banknote(value='R$'))
        + g(1490, 570, 0, 1, coins_stack(5), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('inss-golpe-prova-de-vida', '#35406b', (50, 100, 740))
def _():
    rows = label_rows([('Ligação do INSS?', 'Não faz'), ('Link por SMS?', 'Não envia'), ('Visita para senha?', 'Não faz'), ('Dúvida', 'Central 135')], 46, 170, 408, 64, 21, hl=(3, '#e2e6f6'))
    screen = ('<text x="115" y="80" font-size="19" font-weight="800" text-anchor="middle" fill="#8f1d1d">MENSAGEM FALSA</text>'
              '<rect x="20" y="120" width="190" height="200" rx="18" fill="#fdeaea"/>'
              + lines(36, 150, 158, 5, gap=26, h=10, color='#d9a3a3', seed=6)
              + '<rect x="36" y="280" width="158" height="22" rx="6" fill="#4c6ef5"/>'
              '<circle cx="115" cy="400" r="52" fill="#e03131"/>'
              '<path d="M92 377 L138 423 M138 377 L92 423" stroke="#fff" stroke-width="12" stroke-linecap="round"/>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PROVA DE VIDA', '#232b52', rows))
        + g(720, 130, 7, 1, phone(270, 540, screen))
        + g(1110, 180, -6, 1, card(340, 214, '#4c6ef5', '#364fc7', 'BENEFÍCIO'))
        + g(1230, 530, 0, 1, magnifier(120))
        + g(1050, 700, -8, 1, glasses(0.9))
        + g(1480, 130, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('rotulo-leite-iogurte', '#2f6f8f', (50, 100, 740))
def _():
    rows = label_rows([('Leite', 'só lácteo'), ('Iogurte', 'só lácteo'), ('Leite de coco', 'liberado'), ('Prazo', '180 dias')], 46, 170, 408, 64, 21, hl=(3, '#dcecf3'))
    carton = ('<path d="M0 90 L60 0 L190 0 L250 90 Z" fill="#dfeaf0"/><rect y="90" width="250" height="330" rx="8" fill="#ffffff"/>'
              '<rect y="190" width="250" height="120" fill="#2b8ac0"/>'
              '<text x="125" y="268" font-size="52" font-weight="800" text-anchor="middle" fill="#fff">LEITE</text>')
    cup_y = ('<path d="M10 40 L210 40 L185 250 Q110 275 35 250 Z" fill="#fff"/><rect width="220" height="46" rx="20" fill="#c9d6dd"/>'
             '<rect x="26" y="105" width="168" height="80" rx="10" fill="#e8590c"/>'
             '<text x="110" y="157" font-size="34" font-weight="800" text-anchor="middle" fill="#fff">IOGURTE</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PL 1.030/2026', '#173f55', rows))
        + g(700, 170, 4, 1, carton)
        + g(1010, 330, -5, 1, cup_y)
        + g(1250, 130, 6, 0.9, sheet(300, 380, 'RÓTULO', '#173f55', seed=12))
        + g(1350, 640, 0, 1, magnifier(100))
        + g(1050, 720, -8, 1, glasses(0.8))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('inss-pericia-externa-casa-hospital', '#2d6a73', (50, 90, 1110))
def _():
    rows = label_rows([('Regra', 'Portaria 1.678'), ('Onde', 'Casa ou hospital'), ('Para quem', 'Locomoção difícil'), ('Acamado?', 'Não é exigido'), ('Decide', 'Médico perito')], 46, 170, 408, 64, 21, hl=(1, '#d6edf0'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PERÍCIA EXTERNA', '#1f4d54', rows))
        + g(700, 130, 4, 1, house(0.9))
        + g(1140, 100, 6, 0.95, phone(250, 500, phone_screen('INSS', '135', 'central de atendimento', '#2d6a73', check=False)))
        + g(760, 650, -5, 1, tag('Peça com laudos', 360, '#e8590c'), 'shs')
        + g(1450, 720, 0, 1, cup(), 'sh')
    )


@scene('titulos-china-resultado-10-12', '#8a2f3a', (50, 90, 1110))
def _():
    rows = label_rows([('Prazo', '3 e 5 anos'), ('Em 3 anos', '3,9 bi de yuans'), ('Em 5 anos', '600 mi de yuans'), ('Juro (3 anos)', '2,60% ao ano'), ('Juro (5 anos)', '2,99% ao ano')], 46, 170, 408, 64, 21, hl=(3, '#f7dcdf'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'TÍTULOS EM YUAN', '#5e1d26', rows))
        + g(690, 120, 6, 1, banknote(400, 200, '#c9606b', '#a53c48', '¥'))
        + g(780, 400, -5, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">2,60%</text>')
        + g(1160, 330, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(17,), accent='#5e1d26', mark_color='#e8590c'))
        + g(1130, 130, -4, 1, tag('Liquidação 17/12', 340, '#e8a317'), 'shs')
    )


@scene('cpnu-409-nomeados-posse', '#34507a', (50, 90, 1110))
def _():
    rows = label_rows([('Nomeados', '409'), ('Diário Oficial', '9/12'), ('Gestão (MGI)', '139'), ('AGU', '117'), ('Posse', 'em até 30 dias')], 46, 170, 408, 64, 21, hl=(4, '#dbe5f6'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'NOMEAÇÕES CPNU 1', '#233859', rows))
        + g(700, 120, 5, 0.95, calendar_month('DEZ 2026', 2, 31, marks=(9,), accent='#233859', mark_color='#e8590c'))
        + g(760, 660, -5, 1, id_card(420, 265, '#34507a'))
        + g(1240, 170, 6, 0.95, phone(250, 500, phone_screen('Posse digital', '30 dias', 'conta gov.br prata ou ouro', '#34507a', check=True)))
        + g(1300, 740, -22, 1, pen(300), 'shs')
    )


@scene('desenrola-mp-1393-votacao-14-12', '#7a4a1f', (50, 90, 1110))
def _():
    rows = label_rows([('Nova data', '14/12'), ('Horário', '14h30'), ('Dívida original', 'até R$ 10 mil'), ('Desconto mínimo', '90%'), ('Compra', 'até R$ 15 bi')], 46, 170, 408, 64, 21, hl=(0, '#f6e6d3'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'DESENROLA 3.0', '#4f2f12', rows))
        + g(700, 110, 5, 0.95, calendar_month('DEZ 2026', 2, 31, marks=(14,), accent='#4f2f12', mark_color='#e8590c'))
        + g(720, 600, -4, 1, boleto(520, 230, 'BOLETO EM ATRASO', '#4f2f12', 'R$ 3.000,00'))
        + g(1300, 130, 7, 1, calculator() + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">300,00</text>')
        + g(1330, 640, -20, 1, pen(320), 'shs')
    )


@scene('supersalarios-projeto-teto', '#3d4452', (50, 90, 1110))
def _():
    rows = label_rows([('Teto mensal', 'R$ 46.366,19'), ('Referência', 'ministro do STF'), ('Alvo', 'verbas extras'), ('Anúncio', '10/12'), ('Próximo passo', 'Congresso')], 46, 170, 408, 64, 21, hl=(0, '#e3e6ee'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'SUPERSALÁRIOS', '#262b36', rows))
        + g(700, 130, 5, 1, sheet(380, 500, 'CONTRACHEQUE', '#262b36', seed=7))
        + g(1130, 150, -6, 1, calculator() + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">46.366,19</text>')
        + g(1130, 620, 8, 1, banknote())
        + g(1440, 360, 0, 1, coins_stack(6), 'sh')
        + g(900, 660, 0, 1, magnifier(110))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('mpox-doses-chegam-sus', '#1f6b5c', (50, 90, 1110))
def _():
    rows = label_rows([('Doses recebidas', '25 mil'), ('Pessoas', 'mais de 60 mil'), ('Esquema', '2 doses'), ('Intervalo', '28 dias'), ('Público', 'grupos de risco')], 46, 170, 408, 64, 21, hl=(0, '#d9eee8'))
    vial = ('<rect x="30" width="90" height="46" rx="10" fill="#8a949c"/><rect x="44" y="40" width="62" height="40" fill="#cfe3ec"/>'
            '<rect y="76" width="150" height="260" rx="26" fill="#e6f4fa" opacity=".95"/>'
            '<rect y="150" width="150" height="110" fill="#fff"/>'
            '<text x="75" y="198" font-size="30" font-weight="800" text-anchor="middle" fill="#134a40">VACINA</text>'
            '<text x="75" y="236" font-size="26" font-weight="700" text-anchor="middle" fill="#134a40">mpox</text>')
    return (
        g(60, 100, -3, 1, doc(500, 580, 'VACINA CONTRA MPOX', '#134a40', rows))
        + g(700, 190, -6, 1, vial)
        + g(890, 230, 7, 0.9, vial)
        + g(1120, 110, 5, 0.95, calendar_month('DEZ 2026', 2, 31, marks=(15,), accent='#134a40', mark_color='#e8590c'))
        + g(740, 640, -5, 1, box(420, 220))
        + g(1450, 720, 0, 1, cup(), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('pl-6155-sancao-lci-lca', '#14532d', (40, 90, 920))
def _():
    rows = label_rows([('IR em LCI e LCA', '5%'), ('Isentos', 'emitidos até 31/12'), ('CSLL dos bancos', '25% em abril/2027'), ('Próximo passo', 'sanção')], 46, 170, 488, 70, 24, hl=(0, '#dcefe0'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'PL 6.155/2026', '#0c3a1f', rows))
        + g(730, 130, 4, 1, boleto(470, 230, 'LCI DE UM ANO', '#0c3a1f', 'R$ 10.000,00'))
        + g(1245, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(31,), w=350, h=500, accent='#0c3a1f', mark_color='#e8590c'))
        + g(760, 450, -7, 1, calculator().replace('1.621,00', '55,00'))
        + g(1070, 560, 8, 1, banknote(value='R$'))
        + g(1130, 710, 0, 1, coins_stack(4), 'sh')
        + g(290, 710, -4, 1, tag('VAI À SANÇÃO', 360, '#f4a261'))
    )


@scene('pec-26-camara-1-turno', '#1e3a8a', (40, 90, 920))
def _():
    rows = label_rows([('A favor', '356'), ('Contra', '116'), ('Abstenções', '3'), ('Mínimo exigido', '308')], 46, 170, 488, 70, 24, hl=(0, '#dde4fa'))
    chart = chart_paper(520, 380, title='PLACAR NO 1º TURNO', bars=[(0.89, '#2a9d8f'), (0.29, '#e76f51'), (0.03, '#9aa19d')])
    return (
        g(70, 120, -3, 1, doc(580, 500, 'PEC 26/2026', '#13265e', rows))
        + g(700, 140, 3, 1, chart)
        + g(1245, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10, 11), w=350, h=500, accent='#13265e', mark_color='#e8590c'))
        + g(780, 590, -8, 1, pen(340, '#c0392b'))
        + g(1180, 710, 0, 1, coins_stack(4), 'sh')
        + g(290, 710, -4, 1, tag('1º TURNO', 300, '#f4a261'))
    )


@scene('gas-do-povo-4-6-milhoes-vales', '#9a3412', (40, 90, 920))
def _():
    rows = label_rows([('Vales liberados', '4,6 milhões'), ('Famílias novas', '131,6 mil'), ('2 ou 3 pessoas', 'validade 3 meses'), ('4 pessoas ou mais', 'validade 2 meses')], 46, 170, 488, 70, 24, hl=(0, '#fbe3d6'))
    botijao = ('<rect x="55" y="0" width="150" height="50" rx="14" fill="none" stroke="#2b2f36" stroke-width="18"/>'
               '<rect x="115" y="22" width="30" height="40" rx="6" fill="#8a918e"/>'
               '<rect x="0" y="55" width="260" height="310" rx="90" fill="#2563eb"/>'
               '<rect x="35" y="360" width="190" height="34" rx="12" fill="#1e3a8a"/>'
               '<rect x="40" y="170" width="180" height="76" rx="12" fill="#fff"/>'
               '<text x="130" y="221" font-size="38" font-weight="900" text-anchor="middle" fill="#1e3a8a">13 kg</text>')
    return (
        g(80, 120, -3, 1, doc(580, 500, 'GÁS DO POVO', '#6b240d', rows))
        + g(780, 150, 0, 1, botijao)
        + g(1170, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(10,), w=390, h=500, accent='#6b240d', mark_color='#1e7d55'))
        + g(700, 660, -7, 1, banknote(value='R$'))
        + g(1130, 710, 0, 1, coins_stack(4), 'sh')
        + g(290, 710, -4, 1, tag('RECARGA', 300, '#f4a261'))
    )


@scene('ipca-novembro-0-36', '#7c2d12', (40, 90, 920))
def _():
    rows = label_rows([('No mês', '0,36%'), ('Em 12 meses', '4,82%'), ('No ano', '4,47%'), ('Alimentação', '1,70%')], 46, 170, 488, 70, 24, hl=(1, '#fbe3d6'))
    tomate = ('<circle r="120" fill="#dc2626"/><circle cx="-40" cy="-42" r="26" fill="#fff" opacity=".28"/>'
              '<path d="M0 -112 L22 -150 L18 -112 L66 -122 L30 -96 L52 -72 L6 -92 L-28 -66 L-22 -96 L-66 -108 L-18 -114 L-20 -150 Z" fill="#2f7d32"/>')
    return (
        g(80, 120, -3, 1, doc(580, 500, 'IPCA DE NOVEMBRO', '#5a1f0c', rows))
        + g(880, 270, -8, 1, tomate)
        + g(1120, 340, 10, 0.8, tomate)
        + g(1230, 130, 4, 1, sheet(320, 420, 'LISTA DE COMPRAS', '#5a1f0c', seed=5))
        + g(740, 520, -4, 1, chart_paper(460, 300, title='12 MESES: 4,82%', pts=(0.35, 0.45, 0.5, 0.72)))
        + g(1270, 610, 8, 1, banknote(value='R$'))
        + g(1340, 760, 0, 1, coins_stack(4), 'sh')
        + g(290, 710, -4, 1, tag('+0,36%', 300, '#f4a261'))
    )


@scene('salario-minimo-2027-inpc-4-89', '#0f5e56', (40, 90, 920))
def _():
    rows = label_rows([('Piso em 2026', 'R$ 1.621'), ('INPC em 12 meses', '4,89%'), ('Ganho real', '2,5%'), ('Conta para 2027', 'R$ 1.743')], 46, 170, 488, 70, 24, hl=(3, '#d9efe9'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'SALÁRIO MÍNIMO 2027', '#0a403a', rows))
        + g(720, 140, 4, 1, calculator().replace('1.621,00', '1.743,00'))
        + g(1080, 120, 3, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), w=440, h=500, accent='#0a403a', mark_color='#e8590c'))
        + g(720, 590, -7, 1, banknote(value='R$'))
        + g(960, 650, 6, 1, banknote(value='R$', c1='#e9c46a', c2='#c99a2e'))
        + g(1420, 700, 0, 1, coins_stack(6), 'sh')
        + g(290, 710, -4, 1, tag('+ R$ 122', 320, '#f4a261'))
    )


@scene('onda-de-calor-nordeste', '#c2410c', (40, 90, 920))
def _():
    rows = label_rows([('Nível', 'vermelho'), ('Início', '9/12'), ('Pelo menos até', '14/12'), ('Acima da média', '5 °C')], 46, 170, 488, 70, 24, hl=(0, '#fde2e1'))
    sol = ('<circle r="105" fill="#fde047"/>' + ''.join(
        f'<rect x="130" y="-11" width="70" height="22" rx="11" fill="#fde047" transform="rotate({a})"/>' for a in range(0, 360, 45)))
    termometro = ('<rect x="0" y="0" width="90" height="360" rx="45" fill="#fff"/><circle cx="45" cy="380" r="78" fill="#fff"/>'
                  '<rect x="28" y="70" width="34" height="300" rx="17" fill="#dc2626"/><circle cx="45" cy="380" r="52" fill="#dc2626"/>'
                  + ''.join(f'<rect x="70" y="{y}" width="34" height="7" rx="3" fill="#7c2d12"/>' for y in range(60, 300, 40)))
    garrafa = ('<rect x="42" y="0" width="76" height="46" rx="10" fill="#1d4ed8"/><rect x="0" y="46" width="160" height="300" rx="44" fill="#bfe3ff"/>'
               '<rect x="0" y="150" width="160" height="90" fill="#fff"/><text x="80" y="208" font-size="38" font-weight="900" text-anchor="middle" fill="#1d4ed8">ÁGUA</text>')
    return (
        g(80, 120, -3, 1, doc(580, 500, 'ALERTA DE CALOR', '#7c2208', rows))
        + g(880, 260, 0, 1, sol)
        + g(1170, 130, 6, 1, termometro)
        + g(1340, 200, 8, 1, garrafa)
        + g(730, 520, -6, 1, calendar_month('DEZ 2026', 2, 31, marks=(9, 10, 11, 12, 13, 14), w=380, h=480, accent='#7c2208', mark_color='#dc2626'))
        + g(1290, 700, 0, 1, glasses(0.9), 'shs')
        + g(290, 710, -4, 1, tag('ATÉ 14/12', 320, '#f4a261'))
    )


@scene('stf-5x2-sessao-virtual-14-15', '#312e81', (40, 90, 920))
def _():
    rows = label_rows([('Plenário virtual', '14 e 15/12'), ('Jornada em 16/12', '42h'), ('Dias de folga', '2'), ('Limite diário', '8h24')], 46, 170, 488, 70, 24, hl=(0, '#e4e3fb'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'ESCALA 5X2 NO STF', '#1e1b4b', rows))
        + g(720, 140, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16), w=520, h=520, accent='#1e1b4b', mark_color='#e8590c'))
        + g(1420, 300, 0, 0.9, clock(r=150, h=5, m=24))
        + g(1290, 560, 6, 1, sheet(260, 320, 'MINHA ESCALA', '#1e1b4b', seed=7))
        + g(760, 720, -6, 1, pen(360, '#c0392b'))
        + g(290, 710, -4, 1, tag('14 E 15/12', 320, '#f4a261'))
    )


@scene('anvisa-coxinha-lote-e-suplementos', '#065f46', (40, 90, 920))
def _():
    rows = label_rows([('Lote', 'L02102026'), ('Validade', '2/1/2027'), ('Problema', 'bactérias'), ('Medida', 'não consumir')], 46, 170, 488, 70, 24, hl=(0, '#d9efe9'))
    coxinha = ('<path d="M0 -140 C30 -95 105 -30 105 40 C105 105 55 135 0 135 C-55 135 -105 105 -105 40 C-105 -30 -30 -95 0 -140 Z" fill="#d98c2b"/>'
               + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#b86d17"/>' for x, y in ((-40, -20), (25, -45), (50, 30), (-55, 55), (5, 75), (-5, 15), (55, 80))))
    prato = '<circle r="250" fill="#fff"/><circle r="205" fill="none" stroke="#d7dedb" stroke-width="8"/>'
    pote = ('<rect x="30" y="0" width="180" height="56" rx="12" fill="#2d3436"/><rect x="0" y="56" width="240" height="300" rx="34" fill="#f4efe4"/>'
            '<rect x="0" y="140" width="240" height="120" fill="#7c3aed"/><text x="120" y="212" font-size="34" font-weight="900" text-anchor="middle" fill="#fff">SUPLEMENTO</text>')
    return (
        g(80, 120, -3, 1, doc(580, 500, 'RECOLHIMENTO', '#043d2d', rows))
        + g(960, 390, 0, 1, prato)
        + g(895, 400, -18, 1, coxinha, 'shs')
        + g(1050, 395, 20, 0.9, coxinha, 'shs')
        + g(1270, 190, 5, 1, pote)
        + g(1210, 640, -8, 1, magnifier(110))
        + g(290, 710, -4, 1, tag('CONFIRA O LOTE', 380, '#f4a261'))
    )


@scene('pec-26-segundo-turno-promulgacao', '#7c2d12', (40, 90, 920))
def _():
    rows = label_rows([('2º turno', '362 a 121'), ('Trava de gastos', '1,8% real'), ('Emendas', 'corte de 10%'), ('Próximo passo', 'promulgação')], 46, 170, 488, 70, 24, hl=(0, '#fbe9dc'))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'PEC 26/2026', '#431407', rows))
        + g(720, 150, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(11,), w=520, h=520, accent='#431407', mark_color='#e8590c'))
        + g(1390, 470, 0, 1, magnifier(110))
        + g(1220, 90, 6, 0.9, banknote())
        + g(760, 720, -6, 1, pen(360, '#1f4e99'))
        + g(290, 710, -4, 1, tag('APROVADA', 320, '#f4a261'))
    )


@scene('covid-alerta-dezembro-reforco', '#0e7490', (40, 90, 920))
def _():
    rows = label_rows([('60 anos ou mais', '1 por ano'), ('Imunocomprometidos', 'a cada 6 meses'), ('Gestantes', 'por gestação'), ('6 meses a 4 anos', '2 ou 3 doses')], 46, 170, 488, 70, 24, hl=(0, '#d8f0f5'))
    frasco = ('<rect x="40" y="0" width="100" height="46" rx="8" fill="#64748b"/><rect x="0" y="40" width="180" height="270" rx="30" fill="#eef7fb"/>'
              '<rect x="0" y="120" width="180" height="110" fill="#0e7490"/><text x="90" y="188" font-size="32" font-weight="900" text-anchor="middle" fill="#fff">VACINA</text>')
    seringa = ('<rect x="0" y="0" width="330" height="70" rx="10" fill="#fff"/><rect x="0" y="0" width="190" height="70" rx="10" fill="#9fd8e6"/>'
               '<rect x="-80" y="26" width="90" height="18" fill="#94a3b8"/><rect x="-92" y="-6" width="22" height="82" rx="8" fill="#475569"/>'
               '<rect x="330" y="22" width="34" height="26" fill="#475569"/><rect x="362" y="32" width="120" height="6" fill="#cbd5e1"/>'
               + ''.join(f'<rect x="{x}" y="0" width="5" height="26" fill="#475569"/>' for x in range(50, 310, 40)))
    return (
        g(80, 120, -3, 1, doc(580, 500, 'VACINA COVID-19 NO SUS', '#083344', rows))
        + g(750, 130, 4, 1, frasco)
        + g(960, 150, -5, 1, frasco)
        + g(790, 700, -9, 1, seringa)
        + g(1200, 120, 4, 0.85, calendar_month('DEZEMBRO 2026', 2, 31, marks=(), w=420, h=520, accent='#083344'))
        + g(290, 710, -4, 1, tag('EM DIA?', 300, '#f4a261'))
    )


@scene('ibc-br-outubro-2026', '#4a3f6b', (60, 100, 760))
def _():
    rows = label_rows([('Outubro', '+0,1%'), ('Em 12 meses', '+1,3%'), ('No ano', '+1,2%'), ('Ago a out', '-0,4%')], 46, 170, 408, 64, 21, hl=(0, '#e4def2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'IBC-BR: OUTUBRO', '#2f2750', rows))
        + g(690, 120, 4, 1, chart_paper(520, 360, pts=(0.4, 0.5, 0.45, 0.35, 0.5, 0.52), color='#2f9e44', title='OUTUBRO'))
        + g(1290, 110, 6, 1, tag('+0,1%', 260, '#2f9e44'))
        + g(1200, 480, 4, 1, coins_stack(3), 'sh')
        + g(1000, 720, -4, 1, stamp('ATIVIDADE ESTÁVEL', 440, '#f4e3c3', -4))
    )


@scene('icei-dezembro-2026', '#2f5d62', (60, 100, 760))
def _():
    rows = label_rows([('Dezembro', '42,2'), ('Novembro', '40,2'), ('Linha de confiança', '50,0'), ('Último otimismo', '50,1')], 46, 170, 408, 64, 21, hl=(0, '#d8ece9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONFIANÇA DA INDÚSTRIA', '#1f3f43', rows))
        + g(690, 120, 4, 1, chart_paper(520, 360, pts=(0.3, 0.28, 0.3, 0.27, 0.33, 0.36), color='#e8590c', title='ICEI'))
        + g(1290, 110, 6, 1, tag('42,2', 260, '#e8590c'))
        + g(1180, 470, 4, 1, gauge(170, 0.42, 'ICEI'))
        + g(1000, 720, -4, 1, stamp('ABAIXO DE 50', 400, '#f4e3c3', -4))
    )


@scene('bets-sites-bloqueados-2026', '#3b3355', (60, 100, 760))
def _():
    rows = label_rows([('Sites bloqueados', '126 mil'), ('Aplicativos', '383'), ('Notificações a bancos', '1,6 mil'), ('MP', '1.394/2026')], 46, 170, 408, 64, 21, hl=(0, '#e4def2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'APOSTAS ILEGAIS: BALANÇO', '#2a2347', rows))
        + g(690, 130, 4, 1, phone(250, 500, lines(30, 120, 190, 6, seed=4)))
        + g(1290, 110, 6, 1, tag('126 MIL', 280, '#d63031'))
        + g(1050, 560, 4, 1, coins_stack(3), 'sh')
        + g(1000, 730, -4, 1, stamp('SITES FORA DO AR', 420, '#f4e3c3', -4))
    )


@scene('inss-mutirao-12-13-12', '#2f6f6a', (30, 80, 1180))
def _():
    rows = label_rows([('Datas', '12 e 13/12'), ('Vagas de perícia', '7.522'), ('Ainda livres', '4.352'), ('Estados', '11'), ('Telefone', '135')], 46, 170, 408, 64, 21, hl=(1, '#dcefed'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'MUTIRÃO DO INSS', '#1d4a46', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(12, 13), accent='#1d4a46', mark_color='#e8590c'))
        + g(1280, 130, 5, 0.9, phone(250, 500, phone_screen('MEU INSS', 'Central 135', 'agende a perícia', '#2f6f6a')))
        + g(790, 770, -4, 1, pen(340))
        + g(1450, 720, 0, 0.9, glasses())
        + g(1190, 750, 0, 0.7, cup())
    )


@scene('mercado-dolar-575-semana-11-12', '#3a3f63', (50, 100, 740))
def _():
    rows = label_rows([('Dólar em 11/12', 'R$ 5,75'), ('Queda no dia', '0,54%'), ('Ibovespa', '165.174'), ('Na semana', '-3,00%')], 46, 170, 408, 64, 21, hl=(0, '#e0e3f4'))
    screen = ('<text x="115" y="80" font-size="26" font-weight="800" text-anchor="middle" fill="#23264a">DÓLAR</text>'
              '<text x="115" y="170" font-size="46" font-weight="800" text-anchor="middle" fill="#23264a">R$ 5,75</text>'
              '<path d="M30 230 L70 250 L105 240 L140 290 L170 280 L200 330" fill="none" stroke="#2f9e44" stroke-width="9" stroke-linecap="round"/>'
              + lines(30, 380, 170, 3, gap=28, h=10, color='#d3d6ea', seed=4))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'FECHAMENTO DA SEMANA', '#23264a', rows))
        + g(720, 140, 6, 1, phone(270, 540, screen))
        + g(1070, 150, 5, 1, chart_paper(430, 320, pts=(0.75, 0.7, 0.66, 0.5, 0.4, 0.3), title='IBOVESPA'))
        + g(1060, 600, -8, 1, banknote(value='US$'))
        + g(1190, 660, 6, 1, banknote(value='R$'))
        + g(1490, 570, 0, 1, coins_stack(5), 'sh')
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('portaria-2184-horista', '#8a4b2d', (60, 100, 760))
def _():
    rows = label_rows([('42 horas', '16/12'), ('Hora de R$ 15', 'R$ 15,72'), ('Diária e peça', 'ajustadas'), ('Salário do mês', 'mantido')], 46, 170, 408, 64, 21, hl=(1, '#f6e1d3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PORTARIA 2.184', '#5a2f1c', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#5a2f1c', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, calculator().replace('1.621,00', '15,72'))
        + g(1000, 750, -4, 1, stamp('SEM PERDA NO SALÁRIO', 520, '#f4e3c3', -4))
        + g(420, 760, -5, 1, pen(300), 'shs')
        + g(1480, 700, 0, 0.8, cup())
    )


@scene('anp-2a-semana-dezembro-2026', '#1f5b4c', (60, 100, 760))
def _():
    rows = label_rows([('Gasolina', 'R$ 6,46'), ('Diesel S-10', 'R$ 7,11'), ('Gás 13 kg', 'R$ 115,62'), ('Semana', '6 a 12/12')], 46, 170, 408, 64, 21, hl=(0, '#dcefe6'))
    pump = ('<rect width="330" height="520" rx="28" fill="#d63031"/><rect x="34" y="40" width="262" height="160" rx="14" fill="#fff"/>'
            '<text x="165" y="92" font-size="26" font-weight="800" text-anchor="middle" fill="#46504c">GASOLINA</text>'
            '<text x="165" y="170" font-size="66" font-weight="800" text-anchor="middle" fill="#1f3f36">6,46</text>'
            '<path d="M330 120 Q410 130 400 260 L396 400" fill="none" stroke="#222" stroke-width="20" stroke-linecap="round"/>'
            '<rect x="370" y="380" width="54" height="100" rx="12" fill="#2b2b2b"/>')
    gas = ('<rect x="60" y="0" width="140" height="60" rx="18" fill="none" stroke="#2c5aa0" stroke-width="18"/>'
           '<rect x="0" y="50" width="260" height="310" rx="80" fill="#3773c4"/><rect x="20" y="360" width="220" height="30" rx="10" fill="#2c5aa0"/>'
           '<text x="130" y="220" font-size="40" font-weight="800" text-anchor="middle" fill="#fff">13 kg</text>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PREÇOS MÉDIOS: ANP', '#163f35', rows))
        + g(700, 130, 3, 1, pump)
        + g(1220, 260, 4, 1, gas)
        + g(1180, 100, 6, 1, tag('R$ 6,46', 300, '#e8590c'))
        + g(1100, 700, -4, 1, coins_stack(4), 'sh')
        + g(420, 760, -5, 1, pen(300), 'shs')
    )


@scene('anp-3a-semana-dezembro-2026', '#5a3e8c', (60, 100, 760))
def _():
    rows = label_rows([('Gasolina', 'R$ 6,45'), ('Diesel S-10', 'R$ 7,05'), ('Gás 13 kg', 'R$ 116,06'), ('Semana', '13 a 19/12')], 46, 170, 408, 64, 21, hl=(1, '#e6dff5'))
    pump = ('<rect width="330" height="520" rx="28" fill="#e8590c"/><rect x="34" y="40" width="262" height="160" rx="14" fill="#fff"/>'
            '<text x="165" y="92" font-size="26" font-weight="800" text-anchor="middle" fill="#46504c">DIESEL S-10</text>'
            '<text x="165" y="170" font-size="66" font-weight="800" text-anchor="middle" fill="#3b2766">7,05</text>'
            '<path d="M330 120 Q410 130 400 260 L396 400" fill="none" stroke="#222" stroke-width="20" stroke-linecap="round"/>'
            '<rect x="370" y="380" width="54" height="100" rx="12" fill="#2b2b2b"/>')
    gas = ('<rect x="60" y="0" width="140" height="60" rx="18" fill="none" stroke="#c9a227" stroke-width="18"/>'
           '<rect x="0" y="50" width="260" height="310" rx="80" fill="#e9b949"/><rect x="20" y="360" width="220" height="30" rx="10" fill="#c9a227"/>'
           '<text x="130" y="220" font-size="40" font-weight="800" text-anchor="middle" fill="#3b2766">13 kg</text>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PREÇOS MÉDIOS: ANP', '#3b2766', rows))
        + g(700, 130, 3, 1, pump)
        + g(1220, 260, 4, 1, gas)
        + g(1180, 100, 6, 1, tag('R$ 6,45', 300, '#2a7f62'))
        + g(1100, 700, -4, 1, coins_stack(4), 'sh')
        + g(420, 760, -5, 1, pen(300), 'shs')
    )


@scene('emenda-143-promulgada', '#2b3a67', (60, 100, 760))
def _():
    rows = label_rows([('Teto da despesa', '1,8%'), ('Custeio', '-30%'), ('Fundo Eleitoral', '-30%'), ('Incentivos fiscais', '-20%'), ('Emendas', '-10%')], 46, 170, 408, 64, 21, hl=(0, '#e0e5f6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'EMENDA CONSTITUCIONAL 143', '#1d2747', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(11,), accent='#1d2747', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, calculator().replace('1.621,00', '1,8%'))
        + g(1000, 750, -4, 1, stamp('PROMULGADA', 420, '#f4e3c3', -4))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(1490, 680, 0, 1, coins_stack(4), 'sh')
    )


@scene('cesta-basica-novembro-2026', '#7a3440', (60, 100, 760))
def _():
    rows = label_rows([('São Paulo', 'R$ 1.018,49'), ('Rio de Janeiro', 'R$ 1.003,66'), ('Florianópolis', 'R$ 998,47'), ('Aracaju', 'R$ 682,73'), ('Alta', '27 capitais')], 46, 170, 408, 64, 21, hl=(0, '#f6dfe2'))
    tomato = ('<circle r="95" fill="#e03131"/><ellipse cx="-32" cy="-34" rx="26" ry="17" fill="#fff" opacity=".35"/>'
              '<path d="M0 -78 L18 -110 L22 -82 L58 -88 L30 -66 L48 -42 L8 -60 L-24 -38 L-16 -66 L-52 -76 L-16 -84 L-20 -112 Z" fill="#2f7d32"/>')
    bag = ('<path d="M110 90 Q180 -20 250 90" fill="none" stroke="#8a6a3f" stroke-width="20"/>'
           '<path d="M20 80 H340 L310 430 H50 Z" fill="#d9b67c"/><path d="M20 80 H340 L334 140 H26 Z" fill="#c79f62"/>'
           '<text x="180" y="270" font-size="40" font-weight="800" text-anchor="middle" fill="#5a3d1c">CESTA</text>'
           '<text x="180" y="320" font-size="40" font-weight="800" text-anchor="middle" fill="#5a3d1c">BÁSICA</text>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CESTA BÁSICA: NOVEMBRO', '#4d1d26', rows))
        + g(690, 200, 3, 1, bag)
        + g(1190, 560, 0, 1, tomato, 'sh')
        + g(1345, 650, 14, 0.85, tomato, 'sh')
        + g(1130, 140, 5, 1, calculator().replace('1.621,00', '1.018,49'))
        + g(640, 700, -4, 1, coins_stack(4), 'sh')
        + g(820, 665, 4, 1, banknote(value='R$'))
        + g(380, 760, -5, 1, pen(300), 'shs')
    )


@scene('ldo-2027-congresso-15-12', '#2e5560', (60, 100, 760))
def _():
    rows = label_rows([('Sessão', '15/12, 10h'), ('Meta de superávit', 'R$ 73,22 bi'), ('Limite de despesa', 'R$ 2,56 tri'), ('Vetos na pauta', '34')], 46, 170, 408, 64, 21, hl=(0, '#d9ecef'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'LDO 2027: PLN 2/2026', '#173840', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#173840', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, doc(280, 380, 'VETOS', '#8c2f39', lines(30, 120, 220, 7, gap=30, h=10, color='#d9d4cc', seed=6)))
        + g(1010, 750, -4, 1, stamp('34 VETOS NA PAUTA', 440, '#f4e3c3', -4))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(1450, 640, 0, 1, glasses())
    )


@scene('onibus-fim-de-ano-2026-direitos', '#b5651d', (640, 90, 900))
def _():
    rows = label_rows([('Validade', '1 ano'), ('Atraso', 'mais de 1 h'), ('Bagageiro', 'até 30 kg'), ('Porta-embrulhos', 'até 5 kg'), ('Reclamação', '166')], 46, 170, 408, 64, 21, hl=(1, '#fbe6d2'))
    bus = ('<rect width="720" height="300" rx="46" fill="#1f4e79"/><rect y="190" width="720" height="34" fill="#f2c14e"/>'
           + ''.join(f'<rect x="{40 + i * 100}" y="44" width="80" height="110" rx="14" fill="#cfe8ff"/>' for i in range(5))
           + '<rect x="560" y="44" width="120" height="220" rx="16" fill="#cfe8ff"/><rect x="618" y="44" width="5" height="220" fill="#1f4e79"/>'
           + ''.join(f'<circle cx="{x}" cy="300" r="58" fill="#222"/><circle cx="{x}" cy="300" r="24" fill="#c9d1d6"/>' for x in (150, 500))
           + '<rect x="690" y="232" width="30" height="34" rx="8" fill="#ffe66d"/>')
    case = ('<path d="M70 40 V10 Q70 -10 90 -10 H170 Q190 -10 190 10 V40" fill="none" stroke="#3b2a20" stroke-width="18"/>'
            '<rect y="30" width="260" height="200" rx="28" fill="#2f7d5b"/><rect x="50" y="30" width="24" height="200" fill="#256448"/><rect x="186" y="30" width="24" height="200" fill="#256448"/>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PASSAGEM DE ÔNIBUS', '#5e3210', rows))
        + g(690, 200, 2, 1, bus, 'sh')
        + g(1160, 570, 5, 1, case, 'sh')
        + g(720, 640, -5, 1, tag('1 ANO', 260, '#2b8a3e'))
        + g(420, 760, -5, 1, pen(300), 'shs')
        + g(1480, 700, 0, 0.8, cup())
    )


@scene('receita-transacao-30-12', '#3d5a3a', (60, 100, 760))
def _():
    rows = label_rows([('Prazo', '30/12'), ('Desconto', 'até 50%'), ('Parcelas', 'até 55'), ('Parcela mínima', 'R$ 200'), ('Teto por processo', 'R$ 97.260')], 46, 170, 408, 64, 21, hl=(0, '#dfead9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'RECEITA: EDITAL 10/2026', '#24381f', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(30,), accent='#24381f', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, calculator().replace('1.621,00', '6.000,00'))
        + g(1010, 750, -4, 1, tag('-50%', 260, '#e8590c'))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(1450, 660, 0, 1, coins_stack(4), 'sh')
    )


@scene('agenda-copom-ata-15-12', '#35406f', (60, 100, 760))
def _():
    rows = label_rows([('Boletim Focus', '14/12'), ('Ata do Copom', '15/12'), ('Relatório do BC', '17/12'), ('Selic', '13,75%'), ('Dólar em 11/12', 'R$ 5,75')], 46, 170, 408, 64, 21, hl=(1, '#e2e5f7'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AGENDA DO BANCO CENTRAL', '#232b52', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 17), accent='#232b52', mark_color='#e8590c'))
        + g(1250, 110, 5, 1, chart_paper(320, 260, pts=(0.7, 0.62, 0.66, 0.5, 0.42, 0.3), title='IBOVESPA'))
        + g(1330, 620, 0, 1, magnifier(110, '<text y="16" font-size="48" font-weight="800" text-anchor="middle" fill="#232b52">13,75</text>'))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(990, 740, 0, 0.8, cup())
    )


@scene('pgr-escala-5x2-adiamento', '#6b2d5c', (60, 100, 760))
def _():
    rows = label_rows([('Pedido da PGR', 'adiar'), ('Início previsto', '16/12'), ('Nova data', 'não fixada'), ('40 horas', '16/12/2027'), ('STF julga', '14 e 15/12')], 46, 170, 408, 64, 21, hl=(0, '#f4ddee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PARECER: ESCALA 5X2', '#461c3c', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16), accent='#461c3c', mark_color='#e8590c'))
        + g(1430, 300, 0, 0.9, clock(r=150, h=10, m=10))
        + g(1270, 530, 6, 1, sheet(260, 320, 'MINHA ESCALA', '#461c3c', seed=8))
        + g(1000, 750, -4, 1, tag('ADIAR?', 280, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('aposentadoria-regras-2027', '#1f4f8b', (60, 100, 760))
def _():
    rows = label_rows([('Pontos, mulheres', '94'), ('Pontos, homens', '104'), ('Idade, mulheres', '60 anos'), ('Idade, homens', '65 anos'), ('Corte', '31/12')], 46, 170, 408, 64, 21, hl=(0, '#dbe8f8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'APOSENTADORIA 2027', '#123459', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(31,), accent='#123459', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, calculator().replace('1.621,00', '2.700,00'))
        + g(1000, 750, -4, 1, tag('94 E 104', 320, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(1450, 640, 0, 1, glasses())
    )


@scene('aneel-tarifa-hora-certa', '#233b4d', (60, 100, 760))
def _():
    rows = label_rows([('Fora de ponta', 'R$ 0,75'), ('Na ponta', 'R$ 1,73'), ('Convencional', 'R$ 0,90'), ('Consumo', '500 kWh ou mais'), ('Começa', 'abril/2028')], 46, 170, 408, 64, 21, hl=(1, '#fde8cf'))
    lamp = ('<circle r="130" fill="#ffd54a"/><circle r="185" fill="#ffd54a" opacity=".22"/>'
            '<path d="M-40 20 Q-20 -40 0 20 Q20 -40 40 20" fill="none" stroke="#b9770e" stroke-width="10"/>'
            '<rect x="-60" y="120" width="120" height="80" rx="14" fill="#9aa3ab"/>'
            '<rect x="-60" y="140" width="120" height="10" fill="#6c757d"/><rect x="-60" y="168" width="120" height="10" fill="#6c757d"/>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONTA DE LUZ: POR HORÁRIO', '#152733', rows))
        + g(860, 330, 8, 1, lamp)
        + g(1250, 300, 0, 0.9, clock(r=150, h=7, m=0))
        + g(1090, 520, 4, 0.8, calendar_month('ABRIL 2028', 6, 30, accent='#152733', w=420, h=480))
        + g(690, 700, -5, 1, coins_stack(4), 'sh')
        + g(420, 760, -5, 1, pen(300), 'shs')
    )


@scene('stf-psv150-placar-3-votos', '#4a3b63', (60, 100, 760))
def _():
    rows = label_rows([('Proposta', 'PSV 150'), ('Votos a favor', '3'), ('Para aprovar', '8'), ('Início', '11/12'), ('Fim dos votos', '18/12')], 46, 170, 408, 64, 21, hl=(1, '#e8e0f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'SÚMULA: IMPACTO FISCAL', '#30244a', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(11, 18), accent='#30244a', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, calculator().replace('1.621,00', '111,00'))
        + g(1000, 750, -4, 1, tag('3 DE 8', 300, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
        + g(1450, 640, 0, 1, glasses())
    )


@scene('pix-marcacao-fraude-revisao', '#0f6b63', (60, 100, 760))
def _():
    rows = label_rows([('Resposta', 'até 7 dias'), ('Aviso obrigatório', '1/2/2027'), ('Registro fica', '5 anos'), ('Revisão', 'já vale'), ('Canal', 'do seu banco')], 46, 170, 408, 64, 21, hl=(0, '#d8f0ec'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CHAVE PIX MARCADA', '#0a4640', rows))
        + g(690, 130, 4, 1.05, calendar_month('FEVEREIRO 2027', 1, 28, marks=(1,), accent='#0a4640', mark_color='#e8590c'))
        + g(1270, 130, 5, 1, sheet(280, 360, 'PEDIDO DE REVISÃO', '#0a4640', seed=5))
        + g(1330, 640, 0, 1, magnifier(110, '<text y="20" font-size="60" font-weight="800" text-anchor="middle" fill="#0a4640">7</text>'))
        + g(1000, 750, -4, 1, tag('REVISAR', 290, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('temporais-sp-e-sul-13-14-12', '#263b5e', (40, 80, 1000))
def _():
    rows = label_rows([('São Paulo', 'até 13/12'), ('Capital e litoral', '40 a 60 mm'), ('Sul: aviso laranja', '14/12'), ('Horário no Sul', '0h às 12h'), ('Vento no Sul', '60 a 100 km/h')], 46, 160, 408, 60, 21, hl=(2, '#ffe3c9'))
    storm = ('<path d="M70 170 q-70 0 -70 -60 q0 -55 62 -58 q10 -52 80 -52 q58 0 78 40 q80 -14 92 52 q8 78 -66 78z" fill="#dfe7ef"/>'
             '<path d="M150 180 l-45 80 h38 l-24 76 l92 -104 h-42 l30 -52z" fill="#ffd43b"/>'
             '<path d="M60 200 l-18 44 M100 270 l-18 44 M240 200 l-18 44 M290 250 l-18 44" stroke="#8ec5ff" stroke-width="12" stroke-linecap="round"/>')
    return (
        g(90, 130, -3, 1, doc(500, 480, 'ALERTA DE TEMPORAIS', '#1b2a44', rows))
        + g(680, 90, 0, 1.1, storm)
        + g(1150, 130, 5, 1, phone(290, 580, phone_screen('Defesa Civil', '199', 'em emergência', '#263b5e', check=False)))
        + g(700, 520, -4, 1, tag('BOMBEIROS 193', 360, '#e8590c'))
        + g(960, 710, -12, 1, pen(300))
        + g(330, 720, 0, 0.9, cup(), 'sh')
    )


@scene('agu-escala-5x2-stf', '#1f5a52', (60, 100, 760))
def _():
    rows = label_rows([('Ação da CNI', 'ADI 8.051'), ('Pedido do governo', 'rejeitar'), ('Julgamento', '14 e 15/12'), ('42 horas', '16/12'), ('40 horas', 'dez/2027')], 46, 170, 408, 64, 21, hl=(1, '#d9efe9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AGU AO STF: ESCALA 5X2', '#133b35', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16), accent='#133b35', mark_color='#e8590c'))
        + g(1430, 300, 0, 0.9, clock(r=150, h=10, m=10))
        + g(1270, 530, 6, 1, sheet(260, 320, 'MINHA ESCALA', '#133b35', seed=11))
        + g(1000, 750, -4, 1, tag('5 X 2', 240, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('golpes-compras-de-natal', '#8c2f39', (40, 70, 960))
def _():
    rows = label_rows([('Link recebido', 'não clicar'), ('Cartão', 'virtual'), ('Pix', 'conferir nome'), ('Loja', 'ver o CNPJ'), ('Desistência', '7 dias')], 46, 170, 408, 64, 21, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ANTES DE PAGAR', '#1f4d3a', rows))
        + g(660, 110, 5, 1.05, phone(290, 580, phone_screen('Oferta por link', '80% OFF', 'desconfie', '#8c2f39', check=False)))
        + g(1050, 120, -6, 1.2, gift(260, '#e63946', '#2a9d8f'))
        + g(1420, 200, 8, 1.1, gift(230, '#f4a261', '#1f4d3a'))
        + g(1100, 560, -7, 1.15, card(340, 214, '#2b2f36', '#11141a', 'CARTÃO VIRTUAL'))
        + g(1560, 640, 0, 1, magnifier(105, '<text y="22" font-size="66" font-weight="800" text-anchor="middle" fill="#8c2f39">?</text>'))
        + g(520, 770, -4, 1, pen(300), 'shs')
    )


@scene('baterias-custo-conta-de-luz-pl-3716', '#1d5c4a', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 3.716'), ('Hoje quem paga', 'geradoras'), ('Proposta', 'ratear'), ('Leilões', '2 e 4/12'), ('Fornecimento', 'ago/2028')], 46, 170, 408, 64, 21, hl=(2, '#d9efe5'))
    cell = ('<rect x="55" y="-28" width="70" height="30" rx="8" fill="#9aa3ab"/><rect width="180" height="330" rx="28" fill="#eef2f4"/>'
            '<rect x="22" y="232" width="136" height="74" rx="12" fill="#2ecc71"/><rect x="22" y="146" width="136" height="74" rx="12" fill="#2ecc71"/>'
            '<rect x="22" y="60" width="136" height="74" rx="12" fill="#f4a261"/>'
            '<path d="M100 22 l-32 46 h24 l-10 36 l40 -54 h-24 l14 -28z" fill="#ffd43b"/>')
    lamp = ('<circle r="100" fill="#ffd54a"/><circle r="145" fill="#ffd54a" opacity=".22"/>'
            '<path d="M-32 16 Q-16 -32 0 16 Q16 -32 32 16" fill="none" stroke="#b9770e" stroke-width="9"/>'
            '<rect x="-48" y="94" width="96" height="62" rx="12" fill="#9aa3ab"/>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONTA DE LUZ: BATERIAS', '#10392d', rows))
        + g(660, 150, 4, 1, cell)
        + g(880, 190, -5, 0.9, cell)
        + g(1130, 110, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16, 17), accent='#10392d', mark_color='#e8590c'))
        + g(1400, 670, 0, 0.9, lamp)
        + g(720, 650, -4, 1, tag('QUEM PAGA?', 360, '#e8590c'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('orcamento-2027-pedido-26-7-bi', '#43356b', (30, 110, 900))
def _():
    rows = label_rows([('Bolsa Família', 'R$ 16,7 bi'), ('Desenrola 3.0', 'R$ 5 bi'), ('Pé-de-Meia Univ.', 'R$ 3,75 bi'), ('Pix MEI', 'R$ 1,25 bi'), ('Total a mais', 'R$ 26,7 bi')], 46, 170, 408, 64, 21, hl=(4, '#e8e2f6'))
    money = coin(78) + '<g transform="translate(130 40)">' + coin(62) + '</g><g transform="translate(40 135)">' + coin(54) + '</g>'
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ORÇAMENTO 2027: PEDIDO', '#2b1f4d', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16, 17), accent='#2b1f4d', mark_color='#e8590c'))
        + g(1430, 250, 0, 1.3, money)
        + g(1420, 660, 0, 1, glasses())
        + g(940, 740, -4, 1, tag('VOTAÇÃO', 320, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('temporal-amarelo-11-estados-15-12', '#2f4a6d', (40, 90, 1080))
def _():
    rows = label_rows([('Minas Gerais', '711 cidades'), ('São Paulo', '645 cidades'), ('Rio Grande do Sul', '497 cidades'), ('Paraná', '399 cidades'), ('Outros 7 estados', '747 cidades')], 46, 170, 408, 64, 21, hl=(0, '#fff3bf'))
    storm = ('<path d="M70 170 q-70 0 -70 -60 q0 -55 62 -58 q10 -52 80 -52 q58 0 78 40 q80 -14 92 52 q8 78 -66 78z" fill="#dfe7ef"/>'
             '<path d="M150 180 l-45 80 h38 l-24 76 l92 -104 h-42 l30 -52z" fill="#ffd43b"/>'
             '<circle cx="50" cy="220" r="14" fill="#cfeaff"/><circle cx="90" cy="290" r="11" fill="#cfeaff"/><circle cx="250" cy="220" r="12" fill="#cfeaff"/><circle cx="290" cy="290" r="15" fill="#cfeaff"/>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'AVISO DE TEMPORAL', '#1b2a44', rows))
        + g(660, 100, 0, 1.1, storm)
        + g(1110, 120, 5, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(13, 14, 15), accent='#1b2a44', mark_color='#e8a20c'))
        + g(690, 620, -4, 1, tag('DEFESA CIVIL 199', 420, '#f4a261'))
        + g(1400, 720, 0, 0.9, cup(), 'sh')
        + g(420, 750, -5, 1, pen(300), 'shs')
    )


@scene('13o-segunda-parcela-redutor-ir', '#1e6b55', (40, 90, 1080))
def _():
    rows = label_rows([('Salário R$ 5.000', 'R$ 1.998,49'), ('Salário R$ 5.500', 'R$ 1.978,20'), ('Salário R$ 6.000', 'R$ 1.973,37'), ('Salário R$ 6.500', 'R$ 1.968,55'), ('Salário R$ 7.350', 'R$ 1.960,35')], 46, 170, 408, 64, 21, hl=(2, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, '13º: 2ª PARCELA', '#10392d', rows))
        + g(690, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), accent='#10392d', mark_color='#e8590c'))
        + g(1420, 250, 0, 1.3, coin(78) + '<g transform="translate(90 120)">' + coin(62) + '</g>')
        + g(1180, 640, -8, 1.2, banknote())
        + g(1240, 700, 6, 1.2, banknote())
        + g(740, 730, -4, 1, tag('ATÉ 18/12', 300, '#f4a261'))
        + g(430, 750, -5, 1, pen(300), 'shs')
    )


@scene('b3-fim-de-ano-sem-pregao', '#27466e', (640, 170, 900))
def _():
    rows = label_rows([('Venda 21/12', 'paga 23/12'), ('Venda 22/12', 'paga 28/12'), ('Venda 28/12', 'paga 30/12'), ('Venda 29/12', 'paga 4/1'), ('Venda 30/12', 'paga 5/1')], 46, 170, 428, 64, 22, hl=(1, '#ffe3c9'))
    screen = chart_paper(210, 190, pts=(0.3, 0.55, 0.45, 0.7, 0.62), color='#1e7d55')
    return (
        g(70, 110, -3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(24, 25, 31), accent='#132a47', mark_color='#c92a2a'))
        + g(660, 120, 2, 1.05, doc(520, 540, 'AÇÕES: D+2', '#132a47', rows))
        + g(1270, 120, 6, 1.05, phone(250, 500, g(20, 120, 0, 1, screen, '')))
        + g(230, 730, 0, 1, coin(70) + '<g transform="translate(110 20)">' + coin(56) + '</g>')
        + g(700, 730, -4, 1, tag('TESOURO ATÉ 13H', 430, '#f4a261'))
        + g(1230, 750, -5, 1, pen(300), 'shs')
    )


@scene('ministros-depois-do-g20', '#5a2f4e', (40, 90, 1060))
def _():
    rows = label_rows([('Fazenda', 'Trabuco'), ('Segurança Pública', 'Alckmin'), ('Saúde', 'a anunciar'), ('Educação', 'a anunciar'), ('Trabalho', 'a anunciar')], 46, 170, 428, 64, 22, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'NOVO GOVERNO', '#3b1d33', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15), accent='#3b1d33', mark_color='#e8590c'))
        + g(1280, 160, 6, 1, doc(270, 420, 'EMBARQUE', '#1b2a44', label_rows([('Destino', 'Miami'), ('Data', '13/12')], 24, 170, 222, 80, 22)))
        + g(720, 720, -4, 1, tag('G20: 14 E 15/12', 420, '#f4a261'))
        + g(1420, 730, 0, 0.9, cup(), 'sh')
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('gps-inss-15-dezembro', '#1f6a5b', (40, 90, 1060))
def _():
    rows = label_rows([('Código 1007: 20%', 'R$ 324,20'), ('Código 1163: 11%', 'R$ 178,31'), ('Código 1929: 5%', 'R$ 81,05'), ('Competência', '11/2026'), ('Vencimento', '15/12')], 46, 170, 428, 64, 22, hl=(4, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'GUIA DO INSS', '#10392d', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#10392d', mark_color='#e8590c'))
        + g(1310, 150, 6, 1.2, calculator())
        + g(1190, 660, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('PAGUE ATÉ 15/12', 430, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('brinquedos-seguros-natal', '#8c2f39', (600, 80, 960))
def _():
    rows = label_rows([('Selo do Inmetro', 'conferir'), ('Faixa etária', 'conferir'), ('Peças pequenas', 'atenção'), ('Pilha botão', 'atenção'), ('Nota fiscal', 'guardar')], 46, 170, 428, 64, 22, hl=(0, '#ffe3c9'))
    blocks = ''.join(f'<rect x="{x}" y="{y}" width="120" height="120" rx="18" fill="{c}"/><text x="{x + 60}" y="{y + 82}" font-size="62" font-weight="800" text-anchor="middle" fill="#fff">{t}</text>'
                     for x, y, c, t in [(0, 130, '#1d70b8', 'A'), (134, 130, '#2a9d8f', 'B'), (66, 0, '#e8a13b', 'C')])
    return (
        g(90, 140, -6, 1.15, gift())
        + g(120, 500, 5, 1.1, blocks)
        + g(660, 110, 2, 1.05, doc(520, 580, 'ANTES DE COMPRAR', '#4a1620', rows))
        + g(1350, 200, 0, 1.2, ornament())
        + g(1260, 480, 8, 1.1, gift(230, '#ffd166', '#1d70b8'))
        + g(460, 160, 0, 1, ornament(48, '#ffd166'))
        + g(700, 750, -3, 1, tag('BRINQUEDO COM SELO', 560, '#f4a261'))
    )


@scene('pgbl-ir-2027', '#1f3a5f', (40, 90, 1060))
def _():
    rows = label_rows([('Renda tributável', 'R$ 120.000'), ('Limite do PGBL', '12%'), ('Aporte', 'R$ 14.400'), ('Imposto a menos', 'R$ 3.960'), ('Modelo', 'completo')], 46, 170, 428, 64, 22, hl=(3, '#d9f2df'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PGBL NO IR 2027', '#14263f', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(31,), accent='#14263f', mark_color='#e8590c'))
        + g(1300, 170, 4, 1.25, jar(200, 260, 0.6, 'PGBL'))
        + g(1200, 620, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('APORTE EM 2026', 430, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ceia-de-natal-precos', '#1e5b43', (40, 90, 1060))
def _():
    rows = label_rows([('Cebola', '+108,21%'), ('Batata-inglesa', '+54,48%'), ('Bacalhau', '+12,7%'), ('Frango inteiro', '-3,01%'), ('Azeite de oliva', '-13,71%')], 46, 170, 428, 64, 22, hl=(4, '#d9f2df'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'LISTA DA CEIA', '#7a1f2b', rows))
        + g(650, 130, 3, 1.1, chart_paper(560, 400, color='#e03131', title='CEBOLA, BATATA, CENOURA, BACALHAU', bars=((1.0, '#e03131'), (0.5, '#f4a261'), (0.19, '#e9b949'), (0.12, '#1d70b8'))))
        + g(1340, 180, 0, 1.3, ornament())
        + g(1250, 470, 8, 1.15, gift(230, '#ffd166', '#8c2f39'))
        + g(1110, 720, -6, 1.2, banknote())
        + g(690, 700, -3, 1, tag('12 MESES', 320, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('domestica-dae-18-dezembro', '#4b3f72', (40, 90, 1060))
def _():
    rows = label_rows([('Patrão: INSS', 'R$ 142,65'), ('FGTS + reserva', 'R$ 181,55'), ('INSS empregado', 'R$ 121,58'), ('Sobre o 13º', 'R$ 90,78'), ('Total', 'R$ 536,56')], 46, 170, 428, 64, 22, hl=(4, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'GUIA DAE: NOVEMBRO', '#2b2350', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(18,), accent='#2b2350', mark_color='#e8590c'))
        + g(1400, 260, 14, 1.3, keys())
        + g(1190, 660, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('PAGUE ATÉ 18/12', 430, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('congresso-semana-14-dezembro', '#7a4a12', (40, 90, 1060))
def _():
    rows = label_rows([('MP das bets', 'quer votar'), ('Supersalários', 'quer votar'), ('LDO 2027', '15/12'), ('Orçamento', '17/12'), ('Recesso', '22/12')], 46, 170, 428, 64, 22, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PAUTA DA SEMANA', '#3d2508', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15, 16, 17), accent='#3d2508', mark_color='#1d70b8'))
        + g(1320, 130, 8, 1.05, phone())
        + g(1190, 660, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('ANTES DO RECESSO', 450, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('das-mei-novembro-21-dezembro', '#135e63', (40, 90, 1060))
def _():
    rows = label_rows([('Comércio e indústria', 'R$ 82,05'), ('Serviços', 'R$ 86,05'), ('Comércio e serviços', 'R$ 87,05'), ('Vencimento', '21/12'), ('Multa por dia', '0,33%')], 46, 170, 428, 64, 22, hl=(3, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'DAS-MEI: NOVEMBRO', '#0b3b3f', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(21,), accent='#0b3b3f', mark_color='#e8590c'))
        + g(1310, 130, 8, 1.05, phone())
        + g(1130, 700, -6, 0.95, boleto(title='GUIA DAS', amount='R$ 86,05'))
        + g(720, 720, -4, 1, tag('PAGUE ATÉ 21/12', 430, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('pe-de-meia-licenciaturas-18-dezembro', '#1f4f8a', (40, 90, 1060))
def _():
    rows = label_rows([('Média no Enem', '650 ou mais'), ('Curso', 'presencial'), ('Bolsa por mês', 'R$ 700'), ('Poupança', 'R$ 350'), ('Pré-inscrição', '14 a 18/12')], 46, 170, 428, 64, 22, hl=(4, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'LICENCIATURA', '#10294a', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16, 17, 18), accent='#10294a', mark_color='#e8590c'))
        + g(1300, 130, 8, 1.05, booklet(title='PLANO DE', title2='AULA', color='#8c2f39'))
        + g(1190, 660, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('ATÉ 18/12', 330, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ipva-2027-ms-28-dezembro', '#2f5d34', (40, 90, 1060))
def _():
    rows = label_rows([('À vista -15%', '28/12'), ('1ª parcela', '29/01'), ('2ª parcela', '26/02'), ('3ª parcela', '31/03'), ('4ª parcela', '30/04'), ('5ª parcela', '31/05')], 46, 170, 428, 64, 22, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'IPVA 2027: MS', '#173318', rows))
        + g(670, 130, 4, 1.05, calendar_month('DEZEMBRO 2026', 2, 31, marks=(28,), accent='#173318', mark_color='#e8590c'))
        + g(1400, 260, 14, 1.3, keys())
        + g(1190, 640, -8, 1.2, banknote())
        + g(720, 720, -4, 1, tag('15% À VISTA', 360, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('temporal-rs-alerta-vermelho-14-12', '#7a1f1f', (40, 90, 1060))
def _():
    rows = label_rows([('Nível', 'vermelho'), ('Início', '13/12, 21h'), ('Fim', '14/12, 9h'), ('Vento', '+100 km/h'), ('Defesa Civil', '199'), ('Bombeiros', '193')], 46, 170, 428, 64, 22, hl=(0, '#ffd6d6'))
    cloud = ('<circle cx="80" cy="110" r="70" fill="#d5dbe0"/><circle cx="180" cy="80" r="90" fill="#e3e8ec"/>'
             '<circle cx="290" cy="115" r="68" fill="#d5dbe0"/><rect x="60" y="110" width="250" height="75" rx="36" fill="#d5dbe0"/>'
             '<path d="M190 170 L140 280 L185 280 L160 370 L250 245 L200 245 L232 170 Z" fill="#ffd43b"/>'
             + ''.join(f'<circle cx="{x}" cy="{y}" r="14" fill="#cfefff"/>' for x, y in ((80, 240), (110, 310), (290, 240), (320, 320), (60, 350))))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'AVISO DO INMET: RS', '#3b0d0d', rows))
        + g(680, 100, 3, 1.15, cloud)
        + g(1250, 130, 8, 1.05, phone())
        + g(690, 560, 4, 0.75, calendar_month('DEZEMBRO 2026', 2, 31, marks=(13, 14), accent='#3b0d0d', mark_color='#c92a2a'))
        + g(1180, 720, -4, 1, tag('GRANDE PERIGO', 430, '#f4a261'))
    )


@scene('cep-digital-portaria-25468', '#3b5b92', (40, 90, 1060))
def _():
    rows = label_rows([('Portaria', '25.468'), ('No Diário Oficial', '10/12'), ('Quem implanta', 'Correios'), ('Data de início', 'sem data'), ('CEP atual', '8 dígitos')], 46, 170, 428, 64, 22, hl=(3, '#ffe3c9'))
    pin = ('<path d="M100 0 C45 0 0 43 0 98 C0 170 100 270 100 270 C100 270 200 170 200 98 C200 43 155 0 100 0 Z" fill="#e8590c"/>'
           '<circle cx="100" cy="98" r="40" fill="#fff"/>')
    city = ('<rect width="520" height="360" rx="14" fill="#eef1ea"/>'
            '<path d="M0 110 H520 M0 250 H520 M140 0 V360 M360 0 V360" stroke="#fff" stroke-width="30"/>'
            '<path d="M0 340 Q200 200 520 40" stroke="#9fd0f0" stroke-width="22" fill="none"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CEP DIGITAL', '#1b2c4d', rows))
        + g(680, 110, 3, 1, city)
        + g(880, 90, 0, 1, pin)
        + g(1300, 130, 8, 1.05, phone())
        + g(700, 580, -5, 1, envelope(430, 270, '#fbf8f1', '#e9e1cf'))
        + g(1190, 720, -4, 1, tag('SEM DATA AINDA', 440, '#f4a261'))
    )


@scene('china-7-frigorificos', '#8c2f39', (40, 90, 1060))
def _():
    rows = label_rows([('Carne bovina', '3'), ('Frango', '3'), ('Suína', '1'), ('Estados', '5'), ('Anúncio', '11/12')], 46, 170, 428, 64, 24, hl=(0, '#ffe3c9'))
    box = lambda c, t: (f'<rect width="230" height="170" rx="14" fill="{c}"/><rect x="95" width="40" height="170" fill="#fff" opacity=".35"/>'
                        f'<rect x="25" y="95" width="180" height="52" rx="8" fill="#fff"/><text x="115" y="130" font-size="28" font-weight="800" text-anchor="middle" fill="#3b2a20">{t}</text>')
    container = ('<rect width="640" height="290" rx="14" fill="#e9eef2"/>'
                 + ''.join(f'<rect x="{x}" y="20" width="18" height="250" rx="6" fill="#c5ced6"/>' for x in range(30, 460, 54))
                 + '<rect x="490" y="45" width="120" height="200" rx="10" fill="#5c6b78"/>'
                 '<circle cx="550" cy="105" r="36" fill="#cfefff"/><rect x="510" y="175" width="80" height="12" rx="6" fill="#cfefff"/><rect x="510" y="200" width="80" height="12" rx="6" fill="#cfefff"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'HABILITADOS', '#4a1218', rows))
        + g(690, 120, 3, 1, container)
        + g(680, 510, -5, 1, box('#c0704a', 'BOVINA'))
        + g(960, 560, 4, 1, box('#d9a441', 'FRANGO'))
        + g(1240, 520, -3, 1, box('#c7797f', 'SUÍNA'))
        + g(1370, 90, 8, 0.6, phone())
    )


@scene('itr-calamidade-15574', '#4f7942', (40, 90, 1100))
def _():
    rows = label_rows([('Lei', '15.574'), ('No Diário Oficial', '7/12'), ('Imposto', 'ITR'), ('Calamidade', 'ano anterior'), ('Efeito', 'área utilizada')], 46, 170, 428, 64, 22, hl=(4, '#dff0d0'))
    farm = ('<rect width="640" height="480" rx="16" fill="#f4efdd"/>'
            '<rect x="30" y="30" width="280" height="200" fill="#9cc069"/><rect x="330" y="30" width="280" height="200" fill="#d9bd6a"/>'
            '<rect x="30" y="250" width="280" height="200" fill="#c99a5b"/><rect x="330" y="250" width="280" height="200" fill="#8fb4d6"/>'
            + ''.join(f'<path d="M45 {y} H295" stroke="#6f9448" stroke-width="8"/>' for y in range(60, 220, 34))
            + ''.join(f'<path d="M350 {y} q30 -18 60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="7" fill="none"/>' for y in range(290, 440, 40))
            + '<rect x="330" y="250" width="280" height="200" fill="none" stroke="#e03131" stroke-width="10" stroke-dasharray="26 16"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'LEI DO ITR', '#24421c', rows))
        + g(660, 130, 3, 1, farm)
        + g(1340, 110, 8, 1, calculator().replace('1.621,00', 'ITR'))
        + g(1100, 690, -20, 1, pen(330, '#c0392b'), 'shs')
        + g(720, 700, -4, 1, tag('SAFRA PERDIDA', 420, '#f4a261'))
    )


@scene('energia-solar-ecr-2027', '#1f6f8b', (40, 90, 1100))
def _():
    rows = label_rows([('Encargo', 'ECR'), ('Começa em', 'jan/2027'), ('Previsão', '52,4%'), ('Situação', 'a aprovar'), ('Teto da CDE', 'R$ 48,7 bi')], 46, 170, 428, 64, 22, hl=(2, '#ffe3c9'))
    panel = ('<rect width="300" height="210" rx="10" fill="#dfe6ea"/><rect x="10" y="10" width="280" height="190" fill="#173a63"/>'
             + ''.join(f'<path d="M{x} 10 V200" stroke="#7fa6d6" stroke-width="4"/>' for x in range(80, 290, 70))
             + ''.join(f'<path d="M10 {y} H290" stroke="#7fa6d6" stroke-width="4"/>' for y in (73, 136)))
    sun = ('<circle r="95" fill="#ffd43b"/>'
           + ''.join(f'<rect x="-9" y="-160" width="18" height="46" rx="9" fill="#ffd43b" transform="rotate({a})"/>' for a in range(0, 360, 45)))
    roof = ('<rect width="660" height="500" rx="18" fill="#b5533c"/>'
            + ''.join(f'<path d="M0 {y} H660" stroke="#9c4430" stroke-width="8"/>' for y in range(60, 500, 60)))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ENERGIA SOLAR 2027', '#0d3442', rows))
        + g(660, 130, 3, 1, roof)
        + g(690, 170, 3, 1, panel) + g(1000, 186, 3, 1, panel)
        + g(682, 395, 3, 1, panel) + g(992, 411, 3, 1, panel)
        + g(1470, 190, 0, 1, sun)
        + g(1380, 440, 10, 1, calculator().replace('1.621,00', '47,60'))
        + g(720, 740, -4, 1, tag('NOVO ENCARGO', 420, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('g20-miami-agenda', '#2b4c7e', (40, 90, 1100))
def _():
    rows = label_rows([('Cúpula', 'G20'), ('Sede', 'Miami'), ('Dias', '14 e 15/12'), ('Conversas', 'China'), ('', 'México e Canadá')], 46, 170, 428, 64, 22, hl=(2, '#ffe3c9'))
    globe = ('<circle r="200" fill="#8ecae6"/><circle r="200" fill="none" stroke="#fff" stroke-width="8"/>'
             '<path d="M-130 -110 q70 -50 120 -10 q-10 60 -60 70 q-10 60 30 90 q-20 70 -60 30 q-40 -90 -30 -180 z" fill="#74a857"/>'
             '<path d="M40 -150 q90 10 130 90 q-30 40 -80 20 q-60 -30 -50 -110 z M50 20 q80 -20 110 40 q-30 90 -80 100 q-50 -60 -30 -140 z" fill="#74a857"/>'
             + ''.join(f'<ellipse rx="{r}" ry="200" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>' for r in (80, 150))
             + '<path d="M-200 0 H200 M-175 -95 H175 M-175 95 H175" stroke="#fff" stroke-width="3" opacity=".55" fill="none"/>')
    ticket = ('<rect width="470" height="200" rx="18" fill="#fffdf7"/><path d="M340 12 V188" stroke="#b8b4a6" stroke-width="4" stroke-dasharray="10 10"/>'
              '<text x="30" y="62" font-size="26" font-weight="800" fill="#2b4c7e">VOLTA PREVISTA</text>'
              '<text x="30" y="122" font-size="48" font-weight="800" fill="#2d3436">16/12</text>'
              '<text x="30" y="166" font-size="24" font-weight="600" fill="#69726e">Miami para o Brasil</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'AGENDA DO G20', '#152a4a', rows))
        + g(660, 110, 4, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15), accent='#c0392b', mark_color='#c0392b'))
        + g(1400, 350, 0, 1, globe)
        + g(760, 660, -5, 1, ticket)
        + g(1330, 660, -18, 1, pen(330, '#c0392b'), 'shs')
    )


@scene('tarifa-social-prazo-2027', '#b7791f', (40, 90, 1100))
def _():
    rows = label_rows([('Programa', 'Tarifa Social'), ('Sem cobrança', 'até 80 kWh'), ('Desconto', '100%'), ('Novo prazo', '30/4/2027'), ('Fazer', 'regularizar')], 46, 170, 428, 64, 22, hl=(3, '#ffe3c9'))
    bulb = ('<circle r="120" fill="#ffe066"/><circle r="120" fill="none" stroke="#fff3bf" stroke-width="16"/>'
            '<path d="M-35 -10 L0 40 L35 -10 M0 40 V110" stroke="#b7791f" stroke-width="12" fill="none" stroke-linecap="round"/>'
            '<rect x="-55" y="105" width="110" height="90" rx="14" fill="#8a918e"/>'
            '<path d="M-55 130 H55 M-55 156 H55" stroke="#c5ced6" stroke-width="8"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CONTA DE LUZ', '#5f370e', rows))
        + g(660, 110, 3, 1, calendar_month('ABRIL 2027', 4, 30, marks=(30,), accent='#1e7d55', mark_color='#e03131'))
        + g(1390, 270, 10, 1, bulb)
        + g(1230, 640, -3, 1, house(1))
        + g(700, 730, -5, 1, tag('PRAZO MAIOR', 420, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('stf-5x2-placar-2-a-0', '#5b3a6e', (40, 90, 1100))
def _():
    rows = label_rows([('Relator', 'Dino'), ('Acompanhou', 'Moraes'), ('Placar', '2 a 0'), ('Prazo', '15/12, 23h59'), ('Começa', '16/12')], 46, 170, 428, 64, 22, hl=(2, '#ffe3c9'))
    week = '<rect width="660" height="250" rx="18" fill="#fffdf7"/><text x="330" y="62" font-size="30" font-weight="800" text-anchor="middle" fill="#3b2450">FOLGAS NA MESMA SEMANA</text>'
    for i, d in enumerate(['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']):
        off = i > 4
        week += (f'<rect x="{26 + i * 88}" y="100" width="80" height="110" rx="10" fill="{"#2f9e6e" if off else "#e4e8e6"}"/>'
                 f'<text x="{66 + i * 88}" y="164" font-size="24" font-weight="800" text-anchor="middle" fill="{"#fff" if off else "#46504c"}">{d}</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'VOTAÇÃO NO STF', '#3b2450', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 15, 16), accent='#1e7d55', mark_color='#e8590c'))
        + g(1370, 270, 0, 0.85, clock(r=150, h=8, m=24))
        + g(770, 655, -1, 0.68, week)
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('focus-14-12-ipca-5-20', '#174c4f', (40, 90, 1100))
def _():
    rows = label_rows([('IPCA 2026', '5,20%'), ('IPCA 2027', '5,32%'), ('Selic 2026', '13,75%'), ('Dólar 2026', 'R$ 5,60'), ('PIB 2027', '0,70%')], 46, 170, 428, 64, 24, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BOLETIM FOCUS 14/12', '#0c2e30', rows))
        + g(660, 120, 3, 1, chart_paper(560, 400, pts=(0.25, 0.4, 0.65, 0.72, 0.85), title='IPCA 2026'))
        + g(1270, 140, 8, 1, calculator().replace('1.621,00', '5,20%'))
        + g(720, 620, -6, 1, banknote(value='R$'))
        + g(1110, 660, 5, 1, coin(64))
        + g(1270, 700, -4, 1, coin(52))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ipva-2027-rs-descontos', '#2f6b4f', (40, 90, 1100))
def _():
    rows = label_rows([('Até 30/12', '26,21%'), ('Até 29/01', '22,40%'), ('Até 26/02', '21,60%'), ('Até 31/03', '20,80%'), ('Até 30/04', '20%')], 46, 170, 428, 64, 24, hl=(0, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'IPVA 2027 RS', '#173f2e', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16, 30), accent='#c0392b', mark_color='#1e7d55'))
        + g(1370, 220, 8, 1, calculator().replace('1.621,00', '1.475,80'))
        + g(1340, 690, -12, 1, keys())
        + g(720, 720, -5, 1, banknote(value='R$'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('temporal-laranja-15-12', '#2c3e63', (40, 90, 1100))
def _():
    rows = label_rows([('Aviso', 'laranja'), ('Vale em', '15/12'), ('Cidades', '872'), ('Vento', 'até 100 km/h'), ('Chuva', 'até 100 mm')], 46, 170, 428, 64, 22, hl=(0, '#ffd8a8'))
    cloud = ('<g fill="#dfe6ee"><circle cx="-90" cy="20" r="80"/><circle cx="10" cy="-30" r="110"/><circle cx="120" cy="20" r="85"/>'
             '<rect x="-150" y="20" width="330" height="85" rx="42"/></g>'
             '<path d="M10 100 L-45 200 H5 L-30 290 L85 160 H30 L65 100 Z" fill="#ffd43b"/>'
             + ''.join(f'<path d="M{x} 130 l-22 55" stroke="#9ec5fe" stroke-width="13" stroke-linecap="round"/>' for x in (-120, -75, 110, 155))
             + ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="#fff"/>' for x, y in ((-105, 230), (110, 235), (160, 215))))
    screen = ('<rect x="14" y="60" width="222" height="380" rx="12" fill="#fff4e6"/>'
              '<text x="125" y="140" font-size="28" font-weight="800" text-anchor="middle" fill="#d9480f">DEFESA CIVIL</text>'
              '<text x="125" y="260" font-size="96" font-weight="800" text-anchor="middle" fill="#2d3436">199</text>'
              '<text x="125" y="340" font-size="24" font-weight="700" text-anchor="middle" fill="#46504c">Bombeiros 193</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'AVISO DE TEMPESTADE', '#d9480f', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#d9480f', mark_color='#e8590c'))
        + g(1400, 230, 0, 1, cloud)
        + g(1250, 560, 8, 0.72, phone(screen=screen))
        + g(720, 730, -5, 1, tag('PERIGO', 320, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('prisma-dezembro-2026', '#3d2f5b', (40, 90, 1100))
def _():
    rows = label_rows([('Déficit 2026', 'R$ 52,8 bi'), ('Déficit 2027', 'R$ 34,7 bi'), ('Dívida 2026', '83,55%'), ('Dívida 2027', '87,80%'), ('Pesquisa', '14/12')], 46, 170, 428, 64, 22, hl=(1, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PRISMA FISCAL', '#2b2041', rows))
        + g(660, 130, 3, 1, chart_paper(560, 400, pts=(0.3, 0.42, 0.55, 0.68, 0.8), title='DÍVIDA / PIB'))
        + g(1270, 150, 8, 1, calculator().replace('1.621,00', '34,7'))
        + g(720, 640, -6, 1, banknote(value='R$'))
        + g(1140, 680, 5, 1, coin(64))
        + g(1310, 730, -4, 1, coin(52))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('desenrola-15-12', '#8a3b2e', (40, 90, 1100))
def _():
    rows = label_rows([('Votação', '15/12'), ('Horário', '14h30'), ('Dívida até', 'R$ 10 mil'), ('Atraso', '720 a 1.645 d'), ('Limite União', 'R$ 15 bi')], 46, 170, 428, 64, 22, hl=(0, '#ffd8a8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'DESENROLA 3.0', '#4f1f17', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#1e7d55', mark_color='#e8590c'))
        + g(1270, 140, 8, 1, calculator().replace('1.621,00', '500,00'))
        + g(1230, 660, -10, 1, envelope(330, 210, '#fbf8f1', '#e9e1cf'))
        + g(720, 720, -5, 1, banknote(value='R$'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('contas-politicos-15-12', '#1f4e5a', (40, 90, 1100))
def _():
    rows = label_rows([('Plenário', '15/12'), ('Justificativa', '5 dias úteis'), ('Recurso', '30 dias úteis'), ('Reanálise', '15 dias úteis'), ('Multa diária', 'R$ 10 mil')], 46, 170, 428, 64, 22, hl=(4, '#c5f6fa'))
    card = lambda c: (f'<rect width="380" height="240" rx="22" fill="{c}"/><rect x="34" y="70" width="66" height="50" rx="8" fill="#e8c35a"/>'
                      '<text x="34" y="180" font-size="30" font-weight="700" fill="#fff" letter-spacing="4">•••• •••• ••••</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 2.720/2023', '#0f2d35', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#c0392b', mark_color='#1e7d55'))
        + g(1240, 200, 10, 1, card('#343a40'))
        + g(1180, 500, -8, 1, card('#5f3dc4'))
        + g(720, 720, -5, 1, envelope(300, 190, '#f6f1e6', '#e6dcc6'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('anvisa-botox-falso-14-12', '#1b5e66', (40, 90, 1100))
def _():
    rows = label_rows([('Letybo 200 UI', 'falsificado'), ('Lote', 'HGB25045'), ('Lote', 'HGA25094'), ('Diário Oficial', '14/12'), ('Uso', 'proibido')], 46, 170, 428, 64, 22, hl=(4, '#ffc9c9'))
    vial = lambda cap, lote: (f'<rect x="-62" y="-150" width="124" height="46" rx="10" fill="{cap}"/><rect x="-44" y="-108" width="88" height="34" fill="#cfd8dc"/>'
                              '<rect x="-80" y="-80" width="160" height="250" rx="30" fill="#e7f5ff" stroke="#9fb8c4" stroke-width="6"/>'
                              '<rect x="-80" y="-20" width="160" height="130" fill="#fff"/>'
                              '<text y="20" font-size="26" font-weight="800" text-anchor="middle" fill="#2d3436">200 UI</text>'
                              f'<text y="72" font-size="21" font-weight="700" text-anchor="middle" fill="#c92a2a">{lote}</text>')
    syringe = ('<rect x="0" y="-22" width="300" height="44" rx="10" fill="#f1f3f5" stroke="#9fb8c4" stroke-width="5"/>'
               '<rect x="-90" y="-8" width="90" height="16" fill="#adb5bd"/><rect x="-104" y="-36" width="18" height="72" rx="8" fill="#868e96"/>'
               '<rect x="300" y="-10" width="36" height="20" fill="#adb5bd"/><rect x="336" y="-3" width="110" height="6" fill="#dee2e6"/>'
               + ''.join(f'<rect x="{x}" y="-22" width="5" height="22" fill="#868e96"/>' for x in (60, 110, 160, 210)))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ALERTA SANITÁRIO', '#0b3d43', rows))
        + g(780, 330, -5, 1.15, vial('#e8590c', 'HGB25045'))
        + g(1030, 350, 6, 1.15, vial('#7048e8', 'HGA25094'))
        + g(1240, 250, 0, 1, '<g transform="translate(120 0)">' + stamp('PROIBIDO', 280) + '</g>')
        + g(820, 690, -12, 1, syringe, 'shs')
        + g(1420, 660, 0, 1, magnifier(125))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('inss-atrasados-dezembro', '#6b4a12', (40, 90, 1100))
def _():
    rows = label_rows([('Correção', '0,41%'), ('Fator', '1,004100'), ('R$ 1.000,00', 'R$ 1.004,10'), ('R$ 5.000,00', 'R$ 5.020,50'), ('Publicação', '14/12')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ATRASADOS DO INSS', '#4a3208', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14,), accent='#1e7d55', mark_color='#e8590c'))
        + g(1270, 140, 8, 1, calculator().replace('1.621,00', '1.004,10'))
        + g(720, 690, -6, 1, banknote(value='R$'))
        + g(1140, 680, 5, 1, coin(64))
        + g(1310, 730, -4, 1, coin(52))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('inss-calendario-2027', '#1f4d3a', (40, 90, 1100))
def _():
    rows = label_rows([('Até 1 salário mínimo', '25/01 a 05/02'), ('Acima do piso', '01/02 a 05/02'), ('Consulta', 'Meu INSS'), ('Central', '135'), ('Ano', '2027')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CALENDÁRIO INSS 2027', '#14382a', rows))
        + g(660, 110, 3, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(25,), accent='#2b7a57', mark_color='#e8590c'))
        + g(1250, 150, 6, 1, card(label='BENEFÍCIO'))
        + g(1180, 640, -4, 1, coin(60))
        + g(720, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('balanca-2a-semana-dezembro', '#155e6e', (40, 90, 1100))
def _():
    rows = label_rows([('Exportações', 'US$ 9,996 bi'), ('Importações', 'US$ 8,537 bi'), ('Saldo', 'US$ 1,459 bi'), ('No mês', 'US$ 2,612 bi'), ('No ano', 'US$ 81,085 bi')], 46, 170, 428, 64, 22, hl=(2, '#c3fae8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BALANÇA: 2ª SEMANA', '#0b3540', rows))
        + g(660, 130, 3, 1, chart_paper(480, 360, bars=((0.35, '#74c69d'), (0.55, '#52b788'), (0.48, '#40916c'), (0.78, '#2d6a4f')), title='Dezembro de 2026'))
        + g(1270, 130, 7, 1, calculator().replace('1.621,00', '1.459'))
        + g(760, 560, -4, 1, box(360, 260))
        + g(1190, 580, 6, 1, box(300, 230))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('brb-sem-compra-pela-caixa', '#4a3f7a', (40, 90, 1100))
def _():
    rows = label_rows([('Compra pela Caixa', 'descartada'), ('Anúncio', '14/12'), ('Fatia do GDF', 'cerca de 53%'), ('Votação no DF', '21/12'), ('FGC por CPF', 'R$ 250 mil')], 46, 170, 428, 64, 22, hl=(0, '#ffe3e3'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BRB: O QUE MUDA', '#2b2350', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14, 21), accent='#1e7d55', mark_color='#e8590c'))
        + g(1250, 150, 9, 1, card(c1='#4dabf7', c2='#1864ab'))
        + g(1230, 420, -5, 1, phone(230, 380))
        + g(720, 720, -5, 1, banknote(value='R$'))
        + g(1080, 720, 0, 1, coin(60))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('dolar-ibovespa-14-12', '#5b1f3d', (40, 90, 1100))
def _():
    rows = label_rows([('Dólar', 'R$ 5,7733'), ('No dia', '+0,40%'), ('Ibovespa', '163.550'), ('No dia', '-0,98%'), ('No mês', '-8,30%')], 46, 170, 428, 64, 22, hl=(0, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO 14/12', '#3a1227', rows))
        + g(660, 120, 3, 1, chart_paper(500, 360, pts=(0.82, 0.74, 0.78, 0.55, 0.5, 0.34, 0.22), title='Ibovespa em dezembro'))
        + g(1270, 130, 7, 1, calculator().replace('1.621,00', '5.773,30'))
        + g(700, 650, -8, 1, banknote(value='US$'))
        + g(1010, 690, 6, 1, banknote(c1='#74c0fc', c2='#1c7ed6', value='R$'))
        + g(1420, 690, 0, 1, coin(60))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('passaporte-gov-br', '#1d4a7a', (40, 90, 1100))
def _():
    rows = label_rows([('Taxa comum', 'R$ 257,25'), ('Urgência', 'R$ 334,42'), ('Anterior perdido', 'R$ 514,50'), ('Emissão', '6 a 10 dias úteis'), ('Retirada', 'até 90 dias')], 46, 170, 428, 64, 22, hl=(0, '#d0ebff'))
    passport = ('<rect width="300" height="420" rx="24" fill="#16325c"/><rect x="0" y="0" width="34" height="420" fill="#0f2443"/>'
                '<text x="168" y="80" font-size="30" font-weight="800" text-anchor="middle" fill="#e8c35a">PASSAPORTE</text>'
                '<circle cx="168" cy="215" r="72" fill="none" stroke="#e8c35a" stroke-width="9"/>'
                '<path d="M96 215 H240 M168 143 C125 180 125 250 168 287 C211 250 211 180 168 143" fill="none" stroke="#e8c35a" stroke-width="7"/>'
                '<rect x="128" y="345" width="80" height="34" rx="8" fill="none" stroke="#e8c35a" stroke-width="6"/>')
    screen = ('<text x="115" y="70" font-size="24" font-weight="800" text-anchor="middle" fill="#1d4a7a">Entrar com</text>'
              '<text x="115" y="104" font-size="28" font-weight="800" text-anchor="middle" fill="#1d4a7a">Gov.br</text>'
              '<rect x="30" y="150" width="170" height="30" rx="8" fill="#dee2e6"/><rect x="30" y="200" width="170" height="30" rx="8" fill="#dee2e6"/>'
              '<rect x="30" y="270" width="170" height="46" rx="23" fill="#1c7ed6"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PASSAPORTE 2026', '#0f2b4a', rows))
        + g(690, 130, -7, 1.1, passport)
        + g(1120, 130, 8, 1, phone(250, 480, screen))
        + g(760, 720, -5, 1, envelope(300, 190, '#f6f1e6', '#e6dcc6'))
        + g(1180, 710, -6, 1, banknote(value='R$'))
        + g(1450, 660, 0, 1, coin(58))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('escala-5x2-3-a-0', '#7a3417', (40, 90, 1100))
def _():
    rows = label_rows([('Placar', '3 a 0'), ('Fim da votação', '15/12, 23h59'), ('42 horas', '16/12'), ('Por dia, sem acordo', '8h24'), ('Folgas', '2 por semana')], 46, 170, 428, 64, 22, hl=(3, '#ffd8a8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ESCALA 5X2 NO STF', '#47200e', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15, 16), accent='#1e7d55', mark_color='#e8590c'))
        + g(1360, 300, 0, 1, clock(150, 18, 24))
        + g(1150, 520, -5, 1, doc(330, 270, 'ACORDO COLETIVO', '#2b5d4a', lines(30, 90, 270, 6)))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('congresso-17-12-vetos', '#1f5c4a', (40, 90, 1100))
def _():
    rows = label_rows([('Sessão', '17/12, 12h'), ('Vetos na pauta', '36'), ('Parciais', '30'), ('Totais', '6'), ('Para derrubar', '257 e 41')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PAUTA DO CONGRESSO', '#123c30', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(17,), accent='#1d4e89', mark_color='#e8590c'))
        + g(1240, 140, 6, 1, doc(300, 400, 'LDO 2027', '#47306b', lines(30, 100, 240, 9)))
        + g(1160, 590, -6, 1, doc(330, 240, 'VETOS', '#7a2e2e', lines(30, 90, 270, 5)))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('orcamento-receita-15-bi', '#5a3d7a', (40, 90, 1100))
def _():
    rows = label_rows([('Cide digital', 'R$ 7 bi'), ('CSLL dos bancos', 'R$ 4 bi'), ('Investimentos', 'R$ 2,5 bi'), ('Sistema S', 'R$ 1,5 bi'), ('Revisão total', 'R$ 15,1 bi')], 46, 170, 428, 64, 22, hl=(4, '#b2f2bb'))
    screen = ('<text x="115" y="90" font-size="28" font-weight="800" text-anchor="middle" fill="#2f1e45">Cide digital</text>'
              '<text x="115" y="200" font-size="72" font-weight="800" text-anchor="middle" fill="#2f9e44">5%</text>'
              '<text x="115" y="260" font-size="22" text-anchor="middle" fill="#555">sobre a receita</text>')
    bancos = '<text x="165" y="170" font-size="54" font-weight="800" text-anchor="middle" fill="#1d4e89">25%</text>'
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ORÇAMENTO 2027', '#2f1e45', rows))
        + g(720, 130, 5, 1, phone(250, 480, screen))
        + g(1100, 150, -7, 1.2, banknote(value='R$'))
        + g(1160, 330, 8, 1.2, banknote(value='R$'))
        + g(1120, 560, -4, 1, doc(330, 260, 'BANCOS: CSLL', '#1d4e89', bancos))
        + g(1500, 650, 0, 1, coin(58))
        + g(820, 720, 0, 1, coin(48))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('quarentena-agencias-16-12', '#2b5f5b', (40, 90, 1100))
def _():
    rows = label_rows([('Sessão', '16/12, 14h'), ('Prazo atual', '36 meses'), ('Texto da Câmara', '30 dias'), ('Em debate', '90 dias'), ('Projeto', 'PL 2.896/2022')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'QUARENTENA EM AGÊNCIAS', '#1d3b5c', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#7a3e8e', mark_color='#e8590c'))
        + g(1240, 150, 6, 1, doc(300, 400, 'SUBSTITUTIVO', '#47306b', lines(30, 100, 240, 9)))
        + g(1160, 590, -6, 1, doc(330, 240, 'AGÊNCIAS', '#7a2e2e', lines(30, 90, 270, 5)))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('rs-aviso-cheias-16-12', '#1f5a73', (40, 90, 1100))
def _():
    rows = label_rows([('Aviso nº', '27/2026'), ('Vale até', '16/12'), ('Rio', 'Uruguai'), ('Chuva no dia', '30 a 80 mm'), ('SMS com CEP', '40199')], 46, 170, 428, 64, 22, hl=(1, '#cfe8ff'))
    cloud = ('<g fill="#dfe6ee"><circle cx="-90" cy="20" r="80"/><circle cx="10" cy="-30" r="110"/><circle cx="120" cy="20" r="85"/>'
             '<rect x="-150" y="20" width="330" height="85" rx="42"/></g>'
             + ''.join(f'<path d="M{x} 130 l-22 55" stroke="#74c0fc" stroke-width="13" stroke-linecap="round"/>' for x in (-120, -75, -30, 20, 70, 115, 160))
             + '<path d="M-150 270 q50 -30 100 0 t100 0 t100 0 t100 0" stroke="#74c0fc" stroke-width="14" fill="none" stroke-linecap="round"/>')
    screen = ('<rect x="14" y="60" width="222" height="380" rx="12" fill="#e7f5ff"/>'
              '<text x="125" y="140" font-size="28" font-weight="800" text-anchor="middle" fill="#1864ab">DEFESA CIVIL</text>'
              '<text x="125" y="260" font-size="96" font-weight="800" text-anchor="middle" fill="#2d3436">199</text>'
              '<text x="125" y="340" font-size="24" font-weight="700" text-anchor="middle" fill="#46504c">Bombeiros 193</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'AVISO DE CHEIAS NO RS', '#1864ab', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#1864ab', mark_color='#e8590c'))
        + g(1400, 230, 0, 1, cloud)
        + g(1250, 560, 8, 0.72, phone(screen=screen))
        + g(720, 730, -5, 1, tag('ATENÇÃO', 320, '#74c0fc'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('stf-delegados-gabinetes', '#3d3a5c', (40, 90, 1100))
def _():
    rows = label_rows([('Placar', '6 a 1'), ('A favor', '6 ministros'), ('Contra', '1 ministro'), ('Faltam votar', '2 ministros'), ('Pedido de vista', '1 ministro')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'REGIMENTO INTERNO DO STF', '#2f2a6b', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(14,), accent='#5a3d7a', mark_color='#e8590c'))
        + g(1240, 150, 6, 1, doc(300, 400, 'PROPOSTA', '#47306b', lines(30, 100, 240, 9)))
        + g(1160, 590, -6, 1, doc(330, 240, 'GABINETES', '#7a2e2e', lines(30, 90, 270, 5)))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ata-copom-15-12', '#34506b', (40, 90, 1100))
def _():
    rows = label_rows([('Selic mantida', '13,75%'), ('Inflação 2026', '5,5%'), ('Inflação 2027', '5,1%'), ('2º tri de 2028', '3,6%'), ('Teto da meta', '4,5%')], 46, 170, 428, 64, 22, hl=(2, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ATA DO COPOM', '#1d3b5c', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#2b5f8a', mark_color='#e8590c'))
        + g(1240, 150, 6, 1, chart_paper(w=300, h=240, pts=(0.3, 0.45, 0.4, 0.6, 0.55, 0.7), color='#e03131', title='INFLAÇÃO'))
        + g(1300, 600, 0, 1.2, coin(58))
        + g(1150, 700, 0, 1, coin(46))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('pnd-resultado-15-12', '#5a3b6e', (40, 90, 1100))
def _():
    rows = label_rows([('Resultado em', '15/12'), ('Inscritos', '625,9 mil'), ('Cidades', '806'), ('Licenciaturas', '21'), ('Entes aderentes', '2.031')], 46, 170, 428, 64, 22, hl=(0, '#ffec99'))
    screen = ('<rect x="14" y="60" width="222" height="380" rx="12" fill="#f3e8ff"/>'
              '<text x="125" y="140" font-size="26" font-weight="800" text-anchor="middle" fill="#5a3b6e">BOLETIM</text>'
              '<text x="125" y="190" font-size="22" font-weight="700" text-anchor="middle" fill="#5a3b6e">DE DESEMPENHO</text>'
              '<text x="125" y="300" font-size="90" font-weight="800" text-anchor="middle" fill="#2d3436">15/12</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PROVA NACIONAL DOCENTE', '#5a3b6e', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#7a4fa0', mark_color='#e8590c'))
        + g(1250, 520, 8, 0.72, phone(screen=screen))
        + g(1240, 130, 6, 1, doc(300, 300, 'PROFESSOR', '#47306b', lines(30, 100, 240, 7)))
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('sistema-s-senai-vagas', '#8a4b12', (40, 90, 1100))
def _():
    rows = label_rows([('Retenção hoje', '3,5%'), ('Retenção em 2027', '7%'), ('Vagas Senai', '300 mil'), ('Impacto 2027', 'R$ 1,5 bi'), ('Perda até 2030', 'R$ 6,4 bi')], 46, 170, 428, 64, 22, hl=(2, '#ffec99'))
    screen = ('<text x="125" y="110" font-size="28" font-weight="800" text-anchor="middle" fill="#8a4b12">Retenção</text>'
              '<text x="125" y="230" font-size="84" font-weight="800" text-anchor="middle" fill="#c92a2a">7%</text>'
              '<text x="125" y="290" font-size="22" text-anchor="middle" fill="#555">a partir de 2027</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'SISTEMA S: 2027', '#6b3a0e', rows))
        + g(720, 130, 5, 1, phone(250, 480, screen))
        + g(1100, 150, -7, 1.2, banknote(value='R$'))
        + g(1120, 400, 6, 1, doc(330, 260, 'CURSOS GRATUITOS', '#1d4e89', '<text x="165" y="170" font-size="54" font-weight="800" text-anchor="middle" fill="#c92a2a">-20%</text>'))
        + g(1500, 650, 0, 1, coin(58))
        + g(820, 720, 0, 1, coin(48))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('pix-comprovante-marco-2027', '#0b5c73', (50, 100, 740))
def _():
    rows = label_rows([('Novas regras do Pix', '1º/03/2027'), ('Prazo para pedir o MED', '80 dias'), ('Resposta do banco', 'até 11 dias'), ('Comprovante', 'sem propaganda')], 46, 170, 408, 64, 21, hl=(0, '#d4eef5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'PIX: REGRAS DE 2027', '#0b5c73', rows))
        + g(640, 130, 5, 1, calendar_month('MARÇO 2027', 1, 31, (1,), w=470, h=500, accent='#0b5c73', mark_color='#e67e22'))
        + g(1230, 150, 7, 1, phone(250, 500, phone_screen('Comprovante Pix', '1º/03', 'sem anúncios', '#0b5c73')))
        + g(1180, 690, 3, 1, coins_stack(3), 'sh')
    )


@scene('bolsa-menor-nivel-15-12', '#2f2a5e', (40, 90, 1100))
def _():
    rows = label_rows([('Ibovespa', '162.466'), ('No dia', '-0,66%'), ('Dólar', 'R$ 5,7730'), ('No dia', '-0,01%'), ('4ª queda', 'seguida')], 46, 170, 428, 64, 22, hl=(0, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO 15/12', '#231f4a', rows))
        + g(660, 120, 3, 1, chart_paper(500, 360, pts=(0.8, 0.7, 0.62, 0.5, 0.4, 0.3, 0.22), title='Ibovespa em queda'))
        + g(1270, 130, 7, 1, calculator().replace('1.621,00', '5.773,00'))
        + g(700, 650, -8, 1, banknote(value='US$'))
        + g(1010, 690, 6, 1, banknote(c1='#74c0fc', c2='#1c7ed6', value='R$'))
        + g(1420, 690, 0, 1, coin(60))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('inss-fila-21-dias', '#25605a', (40, 90, 1100))
def _():
    rows = label_rows([('Espera média', '21 dias'), ('Concessões 2026', '741 mil/mês'), ('Concessões 2023', '501 mil/mês'), ('Alta', '48%'), ('Pedidos 2026', '1,3 mi/mês')], 46, 170, 428, 64, 22, hl=(0, '#c3fae8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BALANÇO DO INSS', '#1b4b46', rows))
        + g(660, 120, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#25605a', mark_color='#e8590c'))
        + g(1270, 130, 7, 1, phone(250, 500, phone_screen('Meu INSS', '21 dias', 'tempo médio de espera', '#25605a')))
        + g(1010, 690, 3, 1, coins_stack(3), 'sh')
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('temporal-laranja-16-12', '#3d4a5c', (40, 90, 1100))
def _():
    rows = label_rows([('Nível', 'laranja'), ('Chuva por hora', '30 a 60 mm'), ('Chuva no dia', '50 a 100 mm'), ('Vento', '60 a 100 km/h'), ('Granizo', 'pode cair')], 46, 170, 428, 64, 22, hl=(0, '#ffd8a8'))
    screen = ('<path d="M55 170 q10-60 70-55 q50-30 80 25 q40 10 20 50 l-170 0 q-20-5 0-20z" fill="#8a97a8"/>'
              '<path d="M130 195 l-30 60 h30 l-15 55 l60-80 h-32 l18-35z" fill="#f59f00"/>'
              '<text x="125" y="370" font-size="54" font-weight="800" text-anchor="middle" fill="#e8590c">16/12</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'AVISO DE TEMPESTADE', '#c2500b', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#3d4a5c', mark_color='#e8590c'))
        + g(1270, 130, 7, 1, phone(250, 500, screen))
        + g(1010, 690, -10, 1, keys())
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('escala-5x2-comeca-16-12', '#1f5c4a', (40, 90, 1100))
def _():
    rows = label_rows([('Jornada semanal', '42 horas'), ('Dias de trabalho', '5'), ('Folgas', '2'), ('Divisor da hora', '210'), ('Salário', 'sem redução')], 46, 170, 428, 64, 22, hl=(0, '#c3fae8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ESCALA 5x2', '#1f5c4a', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#1f5c4a', mark_color='#e8590c'))
        + g(1420, 300, 0, 0.9, clock(150, 8, 24))
        + g(1210, 520, 5, 0.85, booklet())
        + g(740, 710, -6, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('desenrola-camara-365', '#6a2f4f', (40, 90, 1100))
def _():
    rows = label_rows([('A favor', '365'), ('Contra', '105'), ('Abstenção', '1'), ('Próximo passo', 'Senado'), ('Prazo da MP', '4/3/2027')], 46, 170, 428, 64, 22, hl=(0, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MP 1.393: CÂMARA', '#6a2f4f', rows))
        + g(660, 130, 4, 1, boleto(title='DÍVIDA ATRASADA', accent='#6a2f4f', amount='R$ 5.000,00'))
        + g(700, 420, -5, 1, boleto(title='CONTA VENCIDA', amount='R$ 1.200,00'))
        + g(1260, 180, 7, 1, calculator().replace('1.621,00', '500,00'))
        + g(1280, 690, 0, 1, coins_stack(3), 'sh')
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('politica-industrial-sancao', '#7a5b16', (40, 90, 1100))
def _():
    rows = label_rows([('Produto nacional', 'até 20%'), ('Com tecnologia ou', ''), ('sustentabilidade', 'até 30%'), ('Relatórios', 'a cada 2 anos'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(2, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 4.133: PREFERÊNCIA', '#6b4f10', rows))
        + g(660, 130, 4, 1, box())
        + g(1180, 140, -6, 1, doc(340, 420, 'EDITAL', '#1d4e89', lines(30, 110, 280, 11)))
        + g(700, 600, -6, 1, banknote(value='R$'))
        + g(1150, 680, 0, 1, coin(58))
        + g(1270, 710, 0, 1, coin(46))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('cripto-patrimonio-separado', '#3b3066', (40, 90, 1100))
def _():
    rows = label_rows([('Saldo do cliente', 'separado'), ('Dívidas da empresa', 'não usa'), ('Na falência', 'devolve'), ('Registro acima de', 'R$ 10 mil'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(0, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 4.932: CRIPTO', '#2b2150', rows))
        + g(680, 180, 3, 1.4, jar(level=0.6, label='SEU'))
        + g(1220, 130, 7, 1, phone(250, 500, phone_screen('Carteira', 'R$ 5.000', 'ativos virtuais', '#3b3066')))
        + g(1060, 660, 0, 1, coin(62, mark='B'))
        + g(1170, 720, 0, 1, coin(48, mark='R$'))
        + g(700, 690, -6, 1, banknote(value='R$'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('alerta-desaparecidos-celular', '#1d5a70', (40, 90, 1100))
def _():
    rows = label_rows([('Crianças', 'alerta'), ('Idosos', 'alerta'), ('Com deficiência', 'alerta'), ('Custo', 'grátis'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(3, '#c5f6fa'))
    screen = ('<path d="M125 90 l80 140 h-160 z" fill="#f59f00"/><rect x="118" y="135" width="14" height="50" rx="6" fill="#fff"/><circle cx="125" cy="207" r="9" fill="#fff"/>'
              '<text x="125" y="290" font-size="30" font-weight="800" text-anchor="middle" fill="#1d5a70">ALERTA PRI</text>'
              '<text x="125" y="335" font-size="21" text-anchor="middle" fill="#46504c">busca na sua região</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 3.543: ALERTA', '#12414f', rows))
        + g(660, 100, 4, 1.15, phone(250, 500, screen))
        + g(1080, 170, -5, 1, doc(420, 420, 'REGIÃO DA BUSCA', '#2b8a3e', '<path d="M40 150 H380 M40 270 H380 M130 110 V390 M290 110 V390" stroke="#c9cfcc" stroke-width="14"/><circle cx="210" cy="220" r="80" fill="#f59f00" opacity=".25"/><circle cx="210" cy="220" r="18" fill="#e8590c"/>'))
        + g(1100, 690, -10, 1, keys())
        + g(1420, 690, 0, 1, cup(95))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('conta-politicos-42-30', '#5a2d2d', (40, 90, 1100))
def _():
    rows = label_rows([('A favor', '42'), ('Contra', '30'), ('Prisão', 'retirada'), ('Multa por dia', 'R$ 10 mil'), ('Próximo passo', 'Câmara')], 46, 170, 428, 64, 22, hl=(0, '#ffe3e3'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 2.720: PLACAR', '#4a1f1f', rows))
        + g(660, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(15,), accent='#5a2d2d', mark_color='#e8590c'))
        + g(1230, 170, 7, 1, card(c1='#4dabf7', c2='#1c7ed6', label='CONTA'))
        + g(1260, 430, -6, 1, card(label='CRÉDITO'))
        + g(1010, 690, 3, 1, coins_stack(3), 'sh')
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('sistema-pagamentos-marco', '#14503f', (40, 90, 1100))
def _():
    rows = label_rows([('Garantias', 'separadas'), ('Falência', 'não alcança'), ('Plano de crise', 'BC aprova'), ('Lei de 2001', 'revogada'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(0, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 2.926: PAGAMENTOS', '#0e3a2e', rows))
        + g(680, 130, 4, 1.1, phone(250, 500, phone_screen('Transferência', 'enviada', 'em liquidação', '#14503f')))
        + g(1110, 170, 7, 1, card(c1='#4dabf7', c2='#1c7ed6', label='CONTA'))
        + g(1130, 440, -6, 1, banknote(value='R$'))
        + g(1060, 690, 3, 1, coins_stack(3), 'sh')
        + g(1420, 700, 0, 1, cup(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('incentivo-reciclagem', '#3f6b2a', (40, 90, 1100))
def _():
    rows = label_rows([('Empresa hoje', 'até 1%'), ('Empresa no projeto', 'até 4%'), ('Pessoa física', 'até 6%'), ('Validade', 'sem prazo'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(1, '#d8f5a2'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 1.361: RECICLAGEM', '#27461a', rows))
        + g(660, 120, 4, 0.9, box())
        + g(700, 500, -3, 0.9, box())
        + g(1250, 190, 0, 1.5, jar(level=0.55, label='IR'))
        + g(1180, 620, -6, 1, banknote(value='R$'))
        + g(1500, 690, 0, 1, plant(90))
        + g(1130, 690, 0, 1, coin(58))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('camara-plp-321', '#2b3f73', (40, 90, 1100))
def _():
    rows = label_rows([('Catadores', 'crédito +30,76%'), ('Aviação regional', 'alíquota -40%'), ('Cultura e esporte', 'sem corte'), ('Votação', 'Câmara, 15/12'), ('Próximo passo', 'Senado')], 46, 170, 428, 64, 22, hl=(0, '#dbe4ff'))
    plane = ('<path d="M0 -190 C22 -190 30 -150 30 -110 L30 -55 L190 45 L190 85 L30 35 L24 120 L75 160 L75 188 L0 168 '
             'L-75 188 L-75 160 L-24 120 L-30 35 L-190 85 L-190 45 L-30 -55 L-30 -110 C-30 -150 -22 -190 0 -190 Z" fill="#f1f3f5"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PLP 321/2026', '#1c2c57', rows))
        + g(880, 300, 35, 1, plane)
        + g(1150, 130, 5, 0.85, box())
        + g(1230, 500, -6, 1, banknote(value='R$'))
        + g(960, 650, 3, 1, coins_stack(3), 'sh')
        + g(1450, 720, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('trabalho-domestico-pnad', '#8a3b5c', (40, 90, 1100))
def _():
    rows = label_rows([('Mulheres', '19,7 h/semana'), ('Homens', '10,9 h/semana'), ('Diferença', '8,8 h'), ('Fizeram tarefas', '79,5%'), ('Ano dos dados', '2025')], 46, 170, 428, 64, 22, hl=(2, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PNAD CONTÍNUA', '#5c2040', rows))
        + g(850, 280, 0, 1, clock(160))
        + g(1270, 280, 0, 1.3, house())
        + g(760, 640, -4, 1, cup(90))
        + g(1120, 640, 6, 1, calculator())
        + g(1430, 650, -8, 1, keys())
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ibge-entorno-ruas', '#2f7d6d', (40, 90, 1100))
def _():
    rows = label_rows([('Iluminação pública', 'por trecho'), ('Calçada', 'por trecho'), ('Rampa', 'por trecho'), ('Arborização', 'por trecho'), ('Base', 'Censo 2022')], 46, 170, 428, 64, 22, hl=(0, '#d3f9d8'))
    street = ('<rect width="640" height="520" rx="20" fill="#e9ecef"/>'
              '<rect x="0" y="200" width="640" height="120" fill="#495057"/><rect x="270" y="0" width="110" height="520" fill="#495057"/>'
              + ''.join(f'<rect x="{x}" y="256" width="46" height="8" fill="#fff"/>' for x in (30, 110, 190, 410, 490, 570))
              + ''.join(f'<rect x="{x}" y="{y}" width="92" height="120" rx="10" fill="{c}"/>' for x, y, c in [(40, 40, '#f4a261'), (150, 40, '#e9c46a'), (420, 40, '#8ecae6'), (530, 40, '#f28482'), (40, 370, '#90be6d'), (150, 370, '#f4a261'), (420, 370, '#e9c46a'), (530, 370, '#8ecae6')])
              + ''.join(f'<circle cx="{x}" cy="{y}" r="17" fill="#2b9348"/>' for x, y in [(60, 182), (160, 182), (460, 182), (560, 182), (100, 340), (500, 340)])
              + ''.join(f'<circle cx="{x}" cy="{y}" r="10" fill="#ffd43b" stroke="#343a40" stroke-width="4"/>' for x, y in [(250, 182), (400, 182), (250, 340), (400, 340)])
              + '<rect x="36" y="178" width="220" height="26" fill="none" stroke="#e03131" stroke-width="6"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ENTORNO DAS RUAS', '#1b4d43', rows))
        + g(720, 170, 4, 1, street)
        + g(1150, 540, 0, 1, magnifier(110))
        + g(1470, 700, 0, 1, plant(90))
        + g(830, 720, 3, 1, pen(300), 'shs')
    )


@scene('copa-feminina-isencao', '#5b3b8c', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 5.742/2026'), ('Renúncia', 'R$ 123,97 mi'), ('Período', '2026 a 2028'), ('Votação', 'Senado, 15/12'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(1, '#e5dbff'))
    ball = ('<circle r="150" fill="#fff"/><path d="M0 -55 L52 -17 L32 45 L-32 45 L-52 -17 Z" fill="#212529"/>'
            '<path d="M0 -55 L0 -146 M52 -17 L139 -46 M32 45 L86 120 M-32 45 L-86 120 M-52 -17 L-139 -46" stroke="#212529" stroke-width="10"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ISENÇÃO FISCAL', '#3b2462', rows))
        + g(890, 310, 0, 1, ball)
        + g(1140, 180, 3, 1.3, jar(level=0.55, label='IR'))
        + g(1210, 520, -6, 1, banknote(value='R$'))
        + g(900, 640, 3, 1, coins_stack(3), 'sh')
        + g(1470, 720, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('anvisa-canetas-insumos-270', '#1c5d6b', (40, 90, 1100))
def _():
    rows = label_rows([('Importação', 'suspensa'), ('Prazo', '270 dias'), ('Vale para', 'manipulação'), ('Com registro', 'segue venda'), ('Decisão', '16/12')], 46, 170, 428, 64, 22, hl=(1, '#c5f6fa'))
    pen_inj = ('<rect x="-230" y="-42" width="380" height="84" rx="34" fill="#f1f3f5"/><rect x="-130" y="-42" width="150" height="84" fill="#4dabf7"/>'
               '<rect x="150" y="-30" width="60" height="60" rx="10" fill="#adb5bd"/><rect x="210" y="-5" width="70" height="10" rx="5" fill="#868e96"/>'
               '<rect x="-285" y="-30" width="60" height="60" rx="14" fill="#1c7ed6"/>')
    vial = ('<rect x="-60" y="-90" width="120" height="220" rx="24" fill="#e7f5ff"/><rect x="-60" y="10" width="120" height="120" rx="24" fill="#a5d8ff"/>'
            '<rect x="-42" y="-130" width="84" height="46" rx="10" fill="#868e96"/><rect x="-48" y="-40" width="96" height="60" rx="6" fill="#fff"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ANVISA: CANETAS', '#0f3d47', rows))
        + g(960, 270, -18, 1.1, pen_inj)
        + g(1300, 330, 6, 1.2, vial)
        + g(1430, 370, -8, 1, vial)
        + g(750, 500, 3, 0.62, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,), accent='#1c5d6b', mark_color='#e8590c'))
        + g(1230, 700, 0, 1, magnifier(100))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('cbs-ibs-prazos-2027', '#4a4a8c', (40, 90, 1100))
def _():
    rows = label_rows([('Valor estimado', 'mês seguinte'), ('Saldo, jan a mai', '2º mês'), ('Saldo, jun a out', 'dia 15'), ('IBS de jan a mar', '30/04/2027'), ('Alíquotas', 'não mudam')], 46, 170, 428, 64, 22, hl=(0, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CBS E IBS EM 2027', '#2f2f66', rows))
        + g(660, 110, 3, 1, calendar_month('ABRIL 2027', 4, 30, marks=(30,), accent='#4a4a8c', mark_color='#e8590c'))
        + g(1260, 150, 7, 1, calculator().replace('1.621,00', '20.000,00'))
        + g(1190, 600, -6, 1, boleto(w=360, h=200, title='GUIA', accent='#4a4a8c', amount='R$ 20.000,00'))
        + g(760, 690, -6, 1, banknote(value='R$'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('cobranca-limite-mensagens', '#8c3f2b', (40, 90, 1100))
def _():
    rows = label_rows([('Ligação, dia útil', '8h às 20h'), ('Ligação, sábado', '9h às 16h'), ('Mensagens', '2 por dia, por canal'), ('Intervalo', '4 horas'), ('Próximo passo', 'Câmara')], 46, 170, 428, 64, 22, hl=(2, '#ffe3d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 3.221: COBRANÇA', '#5e2417', rows))
        + g(680, 140, 5, 1.1, phone(250, 500, phone_screen('Mensagem', 'Cobrança', 'limite diário', '#8c3f2b')))
        + g(1150, 290, 0, 1, clock(150))
        + g(1080, 530, -5, 1, boleto(w=360, h=200, title='BOLETO', accent='#8c3f2b', amount='R$ 1.200,00'))
        + g(1470, 700, 0, 1, cup(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('fluxo-cambial-dezembro', '#1f4f7a', (40, 90, 1100))
def _():
    rows = label_rows([('Comercial', '+US$ 61,7 bi'), ('Financeiro', '-US$ 36,5 bi'), ('Total no ano', '+US$ 25,3 bi'), ('Semana 7 a 11/12', '-US$ 1,5 bi'), ('Dados até', '11/12')], 46, 170, 428, 64, 22, hl=(2, '#d0ebff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FLUXO CAMBIAL 2026', '#123553', rows))
        + g(700, 190, -8, 1.2, banknote(value='US$'))
        + g(770, 440, 6, 1.2, banknote(c1='#8ecae6', c2='#457b9d', value='R$'))
        + g(1240, 130, 8, 1, calculator().replace('1.621,00', '5.773,00'))
        + g(1190, 650, 0, 1, coins_stack(4), 'sh')
        + g(1470, 720, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('rotulo-ultraprocessados-alerta', '#c77d0e', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 2.722/2025'), ('Aviso', 'rótulo frontal'), ('Comissão CTFC', 'aprovou'), ('Próxima etapa', 'CAS'), ('Se virar lei', '180 dias')], 46, 170, 428, 64, 22, hl=(1, '#fff3bf'))
    pack = ('<path d="M0 30 L20 0 L40 30 L60 0 L80 30 L100 0 L120 30 L140 0 L160 30 L180 0 L200 30 L220 0 L240 30 L260 0 L280 30 L300 0 L320 30 L340 0 L360 30 V520 H0 Z" fill="#c92a2a"/>'
            '<circle cx="180" cy="180" r="85" fill="#ffd43b"/><circle cx="150" cy="165" r="26" fill="#f08c00"/><circle cx="212" cy="200" r="30" fill="#f08c00"/>'
            '<rect x="28" y="330" width="304" height="140" rx="12" fill="#111"/>'
            '<text x="180" y="385" font-size="30" font-weight="900" text-anchor="middle" fill="#fff">ALTO POTENCIAL</text>'
            '<text x="180" y="435" font-size="30" font-weight="900" text-anchor="middle" fill="#fff">CANCERÍGENO</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PROJETO DE LEI', '#7a4a05', rows))
        + g(720, 150, 4, 1, pack)
        + g(1240, 330, 0, 1, magnifier(120))
        + g(1440, 690, 0, 1, plant(90))
        + g(1140, 680, 3, 1, coins_stack(3), 'sh')
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('lei-15588-lci-lca-sancionada', '#155e50', (40, 90, 1100))
def _():
    rows = label_rows([('Lei', '15.588'), ('LCI e LCA novas', 'IR de 5%'), ('Isenção', 'até 31/12/2026'), ('CSLL bancos', '20% para 25%'), ('Vetos', 'nenhum')], 46, 170, 428, 64, 22, hl=(1, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'LEI SANCIONADA', '#0b3d33', rows))
        + g(690, 110, 3, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(31,), mark_color='#e8590c'))
        + g(1240, 150, 7, 1, calculator().replace('1.621,00', '2.280,00'))
        + g(1190, 650, 0, 1, coins_stack(4), 'sh')
        + g(760, 690, -6, 1.1, banknote(value='R$'))
        + g(1470, 720, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('mercados-digitais-cade-sancao', '#3b3b98', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 4.675/2025'), ('Senado', '39 a 34'), ('Fiscal', 'Cade'), ('Próximo passo', 'sanção'), ('Vigência', '60 dias após DOU')], 46, 170, 428, 64, 22, hl=(1, '#dbe4ff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MERCADOS DIGITAIS', '#232366', rows))
        + g(680, 140, 5, 1.1, phone(250, 500, phone_screen('Apps', 'Escolha', 'seu padrão', '#3b3b98')))
        + g(1190, 360, 0, 1, magnifier(125))
        + g(1470, 700, 0, 1, cup(90))
        + g(1090, 690, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('fechamento-mercado-16-dezembro', '#22313f', (40, 90, 1100))
def _():
    rows = label_rows([('Ibovespa', '163.610'), ('No dia', '+0,70%'), ('Dólar', 'R$ 5,777'), ('Volume', 'R$ 64,3 bi'), ('Pregão', '16/12/2026')], 46, 170, 428, 64, 22, hl=(1, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO', '#0f1c28', rows))
        + g(690, 130, 3, 1.1, chart_paper(460, 340, pts=(.8, .65, .5, .3, .2, .45), color='#2b8a3e', title='IBOVESPA'))
        + g(760, 560, -7, 1.2, banknote(value='US$'))
        + g(1270, 180, 8, 1, calculator().replace('1.621,00', '5.777,00'))
        + g(1230, 660, 0, 1, coins_stack(4), 'sh')
        + g(1480, 720, 0, 1, cup(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('aposentadoria-rural-trabalhadora', '#6b7f2a', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 2.047/2023'), ('Comissão CDH', 'aprovou'), ('Próxima etapa', 'CAS'), ('Idade rural, mulher', '55 anos'), ('Atividade no campo', '180 meses')], 46, 170, 428, 64, 22, hl=(1, '#f4fce3'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MULHER DO CAMPO', '#3d4a14', rows))
        + g(850, 330, 4, 1.1, house(1))
        + g(1220, 170, 6, 1, booklet(title='CARTEIRA DE', title2='PRODUTORA'))
        + g(1130, 600, 0, 1, plant(130))
        + g(1420, 660, 0, 1, plant(90))
        + g(760, 680, -5, 1, envelope(360, 220))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('contas-politicos-camara-sancao', '#4a2c6d', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 2.720/2023'), ('Câmara', 'aprovou'), ('Próximo passo', 'sanção'), ('Multa diária', 'R$ 10 mil'), ('Vigência', '180 dias')], 46, 170, 428, 64, 22, hl=(2, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CONTA BANCÁRIA', '#2d1845', rows))
        + g(700, 190, -8, 1.3, card(c1='#4dabf7', c2='#1c7ed6', label='CONTA'))
        + g(790, 470, 7, 1.3, card(label='CRÉDITO'))
        + g(1140, 160, 5, .85, calendar_month('DEZEMBRO 2026', 2, 31, marks=(16,)))
        + g(1450, 700, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('suplementos-potes-rotulo', '#0b7285', (40, 90, 1100))
def _():
    def pote(cor, nome):
        return (f'<rect x="40" y="0" width="200" height="60" rx="12" fill="#212529"/>'
                f'<rect x="0" y="50" width="280" height="370" rx="36" fill="#f1f3f5"/>'
                f'<rect x="0" y="140" width="280" height="190" fill="{cor}"/>'
                f'<text x="140" y="225" font-size="38" font-weight="900" text-anchor="middle" fill="#fff">{nome}</text>'
                f'<text x="140" y="280" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">SUPLEMENTO</text>')
    rows = label_rows([('Projeto', 'PL 5.229/2025'), ('Câmara', 'aprovou'), ('Próximo passo', 'Senado'), ('Rótulo', 'com QR Code'), ('Adaptação', '24 meses')], 46, 170, 428, 64, 22, hl=(2, '#e3fafc'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'SUPLEMENTOS', '#083d47', rows))
        + g(700, 140, -4, 1.1, pote('#e8590c', 'WHEY'))
        + g(1030, 260, 5, 1, pote('#5f3dc4', 'CREATINA'))
        + g(1410, 250, 0, 1, magnifier(100))
        + g(1420, 700, 0, 1, plant(90))
        + g(760, 720, -6, 1, pen(300), 'shs')
    )


@scene('petroleo-imposto-exportacao', '#7f4f24', (40, 90, 1100))
def _():
    def barril(cor):
        return (f'<rect width="230" height="330" rx="30" fill="{cor}"/>'
                '<rect x="-8" y="60" width="246" height="22" rx="8" fill="#161a1d"/>'
                '<rect x="-8" y="245" width="246" height="22" rx="8" fill="#161a1d"/>'
                '<text x="115" y="180" font-size="40" font-weight="900" text-anchor="middle" fill="#fff">12%</text>')
    rows = label_rows([('Imposto', 'exportação'), ('Alíquota', '12%'), ('Prazo', 'até 60 dias'), ('Brent', 'US$ 86,18'), ('Decisão', '16/12/2026')], 46, 170, 428, 64, 22, hl=(1, '#fff3bf'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PETRÓLEO', '#4a2c11', rows))
        + g(680, 250, -3, 1, barril('#1c7ed6'))
        + g(930, 320, 4, 1, barril('#2b8a3e'))
        + g(1200, 90, 5, 1, chart_paper(360, 270, pts=(.3, .4, .35, .55, .6, .8), color='#e8590c', title='BRENT'))
        + g(1270, 450, 7, .9, calculator().replace('1.621,00', '10,34'))
        + g(760, 720, -6, 1, pen(300), 'shs')
    )


@scene('desenrola-sancao-boletos', '#1b6b5a', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'MP 1.393/2026'), ('Congresso', 'aprovou'), ('Próximo passo', 'sanção'), ('Dívida até', 'R$ 10 mil'), ('Quem', 'PF e MEI')], 46, 170, 428, 64, 22, hl=(3, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'DESENROLA 3.0', '#0b3d33', rows))
        + g(660, 130, -5, 1, boleto(title='BOLETO ATRASADO', amount='R$ 3.000,00'))
        + g(720, 420, 4, 1, boleto(title='CONTA VENCIDA', accent='#c92a2a', amount='R$ 850,00'))
        + g(1280, 180, 7, 1, calculator().replace('1.621,00', '300,00'))
        + g(1280, 690, 0, 1, coins_stack(4), 'sh')
        + g(760, 720, -6, 1, pen(300), 'shs')
    )


@scene('cozinha-industrial-jornada', '#9c3d54', (40, 90, 1100))
def _():
    def marmita(x, y, cor):
        return (f'<g transform="translate({x} {y})"><rect width="240" height="180" rx="28" fill="#dee2e6"/>'
                f'<rect x="14" y="14" width="130" height="152" rx="16" fill="#f8f0d8"/>'
                f'<rect x="156" y="14" width="70" height="70" rx="14" fill="{cor}"/>'
                f'<rect x="156" y="96" width="70" height="70" rx="14" fill="#8a4b2a"/></g>')
    rows = label_rows([('Projeto', 'PL 6.601/2025'), ('Senado', 'aprovou'), ('Próximo passo', 'sanção'), ('Jornada mínima', '6 horas'), ('Piso', 'convenção')], 46, 170, 428, 64, 22, hl=(3, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'COZINHA INDUSTRIAL', '#5c1f31', rows))
        + g(680, 160, -5, 1, marmita(0, 0, '#40c057'))
        + g(760, 440, 4, 1, marmita(0, 0, '#fab005'))
        + g(1250, 270, 0, 1, clock(150, h=2, m=0))
        + g(1280, 690, 0, 1, cup(95))
        + g(760, 720, -6, 1, pen(300), 'shs')
    )


@scene('plp321-senado-reciclagem-aereas', '#1c5d99', (40, 90, 1100))
def _():
    def fardo(cor):
        return (f'<rect width="240" height="200" rx="18" fill="{cor}"/>'
                '<rect x="60" y="-6" width="14" height="212" fill="#343a40"/><rect x="166" y="-6" width="14" height="212" fill="#343a40"/>'
                '<path d="M20 60 H220 M20 120 H220" stroke="#fff" stroke-width="6" opacity=".5"/>')
    aviao = ('<path d="M0 90 Q10 60 60 60 L190 60 L120 -50 L165 -50 L280 60 L400 60 L440 10 L475 10 L450 90 L475 170 L440 170 L400 120 L280 120 L165 230 L120 230 L190 120 L60 120 Q10 120 0 90 Z" fill="#f1f3f5"/>')
    rows = label_rows([('Projeto', 'PLP 321/2026'), ('Senado', '61 a 8'), ('Próximo passo', 'sanção'), ('Aéreas regionais', '-40%'), ('Catadores', '+30,76%')], 46, 170, 428, 64, 22, hl=(1, '#d0ebff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'RECICLAGEM E VOOS', '#0c2d4d', rows))
        + g(900, 140, -12, 1, aviao)
        + g(700, 480, -4, 1, fardo('#2b8a3e'))
        + g(970, 520, 3, 1, fardo('#a9713d'))
        + g(1260, 470, 6, 1, fardo('#e8590c'))
        + g(1440, 180, 0, 1, plant(90))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('reajuste-servidores-sancao', '#364fc7', (40, 90, 1100))
def _():
    rows = label_rows([('Câmara', '21,55%'), ('DPU', '44,3%'), ('TCU (funções)', 'até 40%'), ('Próximo passo', 'sanção'), ('Aprovação', '16 e 17/12')], 46, 170, 428, 64, 22, hl=(3, '#dbe4ff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'REAJUSTES', '#1c2a70', rows))
        + g(660, 120, 4, 1, doc(380, 460, 'CONTRACHEQUE', '#2b3a8c', lines(34, 110, 300, 11)))
        + g(1140, 150, 6, 1, chart_paper(380, 290, pts=(.2, .3, .45, .6, .75), color='#2b8a3e', title='SALÁRIO'))
        + g(1230, 500, -5, 1.2, banknote())
        + g(1100, 640, 0, 1, coins_stack(5), 'sh')
        + g(1450, 720, 0, 1, plant(90))
        + g(760, 720, -6, 1, pen(300), 'shs')
    )


@scene('orcamento-2027-votacao', '#0b7285', (40, 90, 1100))
def _():
    rows = label_rows([('Sessão', '17/12, 12h'), ('LDO 2027', 'PLN 2/2026'), ('Orçamento', 'PLN 24/2026'), ('Piso 2027', 'R$ 1.743'), ('Decreto', '23/12')], 46, 170, 428, 64, 22, hl=(3, '#c5f6fa'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ORÇAMENTO 2027', '#08505e', rows))
        + g(660, 130, 5, 1, calendar_month('DEZEMBRO', 2, 31, (17, 23), accent='#c92a2a', mark_color='#c92a2a'))
        + g(1230, 110, 8, 1, calculator())
        + g(1220, 560, -6, 1.1, banknote())
        + g(1080, 690, 0, 1, coins_stack(5), 'sh')
        + g(1480, 730, 0, 1, plant(90))
        + g(720, 760, -6, 1, pen(300), 'shs')
    )


@scene('mcmv-cancer-prioridade', '#f08c00', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 5.621/2023'), ('Programa', 'Minha Casa'), ('Quem', 'jovens com câncer'), ('Próximo passo', 'sanção'), ('Vigência', '180 dias')], 46, 170, 428, 64, 22, hl=(3, '#ffec99'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PRIORIDADE NA FILA', '#8f4a00', rows))
        + g(900, 330, 0, 1.6, house())
        + g(1350, 420, 24, 1, keys())
        + g(1220, 90, 8, 1, calendar_month('DEZEMBRO', 2, 31, (16,), w=330, h=480))
        + g(1440, 730, 0, 1, plant(90))
        + g(720, 750, -6, 1, pen(300), 'shs')
    )


@scene('estatuto-aprendiz-sancao', '#5f3dc4', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 6.461/2019'), ('Idade', '14 a 24'), ('Contrato', 'até 2 anos'), ('Cota', '5% a 15%'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(4, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ESTATUTO DO APRENDIZ', '#3b2a8c', rows))
        + g(700, 150, 7, 1.2, booklet())
        + g(1120, 110, -5, 1, doc(380, 460, 'CURSO', '#2b3a8c', lines(34, 110, 300, 11)))
        + g(1200, 620, -5, 1.1, banknote())
        + g(980, 700, 0, 1, coins_stack(4), 'sh')
        + g(1480, 720, 0, 1, plant(90))
        + g(760, 720, -10, 1, pen(300), 'shs')
    )


@scene('rpm-dezembro-inflacao-pib', '#2f6f4f', (40, 90, 1100))
def _():
    rows = label_rows([('Relatório', 'dezembro/2026'), ('IPCA 2026', '5,5%'), ('IPCA 2027', '5,1%'), ('PIB 2027', '0,7%'), ('Selic', '13,75%')], 46, 170, 428, 64, 22, hl=(3, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BANCO CENTRAL', '#14402c', rows))
        + g(690, 140, 5, 1, chart_paper(480, 340, pts=(.3, .4, .52, .68, .8), color='#c92a2a', title='INFLAÇÃO'))
        + g(1230, 130, 9, 1, calculator())
        + g(820, 610, -6, 1.2, banknote())
        + g(1300, 650, 0, 1, coins_stack(5), 'sh')
        + g(1480, 730, 0, 1, plant(90))
        + g(560, 760, -6, 1, pen(300), 'shs')
    )


@scene('exames-sus-diagnostico', '#1098ad', (40, 90, 1100))
def _():
    def tubo(x, cor):
        return (f'<g transform="translate({x} 0)"><rect width="70" height="330" rx="35" fill="#f1f3f5"/>'
                f'<rect x="8" y="150" width="54" height="172" rx="27" fill="{cor}"/>'
                '<rect x="-6" y="-24" width="82" height="52" rx="10" fill="#495057"/></g>')
    rows = label_rows([('Projeto', 'PL 5.478/2025'), ('Senado', 'aprovou 16/12'), ('Amostras', 'rastreadas'), ('Dados', 'RNDS'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(4, '#c5f6fa'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'EXAMES DO SUS', '#0b5561', rows))
        + g(700, 170, 6, 1, tubo(0, '#e03131') + tubo(110, '#f59f00') + tubo(220, '#7048e8'))
        + g(1180, 270, 0, 1, magnifier(125, '<rect x="-200" y="-200" width="400" height="400" fill="#e7f5ff"/>' + lines(-110, -70, 220, 6, seed=5)))
        + g(1300, 640, 0, 1, cup(95))
        + g(820, 640, -8, 1, envelope(360, 220, '#fbf8f1', '#e9e1cf'))
        + g(720, 780, -6, 1, pen(300), 'shs')
    )


@scene('rnds-senado-sancao', '#364fc7', (40, 90, 1100))
def _():
    rows = label_rows([('Projeto', 'PL 6.285/2026'), ('Cópia', 'grátis'), ('Acessos', 'registrados'), ('Venda', 'proibida'), ('Próximo passo', 'sanção')], 46, 170, 428, 64, 22, hl=(4, '#dbe4ff'))
    cadeado = ('<path d="M-70 0 V-70 A70 70 0 0 1 70 -70 V0" fill="none" stroke="#ced4da" stroke-width="30"/>'
               '<rect x="-115" y="-10" width="230" height="200" rx="30" fill="#f59f00"/>'
               '<circle cy="70" r="28" fill="#5c3b00"/><rect x="-11" y="80" width="22" height="60" rx="11" fill="#5c3b00"/>')
    tela = ('<rect x="24" y="60" width="202" height="90" rx="14" fill="#dbe4ff"/>'
            '<text x="125" y="116" font-size="30" font-weight="800" text-anchor="middle" fill="#2b3a8c">SUS</text>'
            + lines(34, 190, 180, 8, seed=4))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'DADOS DE SAÚDE', '#2b3a8c', rows))
        + g(700, 130, 7, 1, phone(screen=tela))
        + g(1190, 360, -4, 1.3, cadeado)
        + g(1420, 720, 0, 1, plant(90))
        + g(960, 700, 0, 1, cup(95))
        + g(620, 790, -6, 1, pen(300), 'shs')
    )


@scene('escala-5x2-placar-8a2', '#c2255c', (40, 90, 1100))
def _():
    rows = label_rows([('Placar', '8 a 2'), ('Semana', '42 horas'), ('Dias', '5'), ('Por dia', 'até 8h24'), ('Divisor', '210')], 46, 170, 428, 64, 22, hl=(0, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'STF: ESCALA 5x2', '#8a1a43', rows))
        + g(880, 300, 0, 1, clock(170, 5, 24, ring='#8a1a43'))
        + g(1190, 120, 8, 1.2, booklet())
        + g(1230, 620, -6, 1.1, banknote())
        + g(1020, 690, 0, 1, coins_stack(4), 'sh')
        + g(1500, 740, 0, 1, plant(80))
        + g(700, 760, -10, 1, pen(300), 'shs')
    )


@scene('receita-desenhos-sus', '#0ca678', (40, 90, 1100))
def _():
    def sol(y):
        raios = ''.join(f'<rect x="-4" y="-52" width="8" height="18" rx="4" fill="#f59f00" transform="rotate({a})"/>' for a in range(0, 360, 45))
        return f'<g transform="translate(110 {y})">{raios}<circle r="28" fill="#fcc419"/></g>'
    lua = '<g transform="translate(110 430)"><circle r="36" fill="#5c7cfa"/><circle cx="18" cy="-12" r="32" fill="#fff"/></g>'
    pil = lambda y, n: ''.join(f'<ellipse cx="{240 + i * 70}" cy="{y}" rx="26" ry="18" fill="#ff8787"/>' for i in range(n))
    receita = sol(200) + pil(200, 1) + sol(315) + pil(315, 2) + lua + pil(430, 1) + lines(50, 500, 400, 2, seed=8)
    finder = ''.join(f'<rect x="{x}" y="{y}" width="50" height="50" fill="#212529"/><rect x="{x + 10}" y="{y + 10}" width="30" height="30" fill="#fff"/>'
                     f'<rect x="{x + 17}" y="{y + 17}" width="16" height="16" fill="#212529"/>' for x, y in ((18, 18), (132, 18), (18, 132)))
    dados = ''.join(f'<rect x="{18 + 12 * x}" y="{18 + 12 * y}" width="12" height="12" fill="#212529"/>'
                    for x in range(14) for y in range(14)
                    if (x * 73 + y * 151 + x * y * 37) % 11 < 5 and not ((x < 5 and y < 5) or (x > 8 and y < 5) or (x < 5 and y > 8)))
    qr = '<rect width="200" height="200" rx="14" fill="#fff"/>' + finder + dados
    cartela = '<rect width="340" height="200" rx="22" fill="#dee2e6"/>' + ''.join(
        f'<circle cx="{55 + 76 * i}" cy="{60 + 80 * j}" r="28" fill="#f8f9fa" stroke="#adb5bd" stroke-width="6"/>' for i in range(4) for j in range(2))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'RECEITA', '#087f5b', receita))
        + g(700, 160, 6, 1.2, qr)
        + g(1060, 130, -8, 1, cartela)
        + g(820, 560, 5, 1, cartela)
        + g(1330, 420, 8, 0.9, phone(screen=lines(34, 90, 180, 12, seed=6)))
        + g(1240, 740, 0, 1, cup(80))
        + g(660, 800, -6, 1, pen(300), 'shs')
    )


@scene('ministros-defesa-saude', '#5f3dc4', (40, 80, 1260))
def _():
    rows = label_rows([('Fazenda', 'Trabuco'), ('Seg. Pública', 'Alckmin'), ('Defesa', 'Elias Rosa'), ('Saúde', 'Padilha')], 46, 180, 428, 80, 24, hl=(2, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MINISTROS 2027', '#3b2a8c', rows))
        + g(700, 130, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(5,), accent='#3b2a8c', mark_color='#e8590c'))
        + g(1290, 150, 8, 1, booklet(title='PLANO DE', title2='GOVERNO'))
        + g(1350, 660, 0, 1, cup(90))
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('brb-segregacao-24bi', '#1864ab', (40, 80, 1140))
def _():
    rows = label_rows([('Passivo separado', 'R$ 24 bi'), ('Quem assume', 'GDF'), ('Federalização', 'não'), ('Aporte da União', 'não')], 46, 180, 428, 80, 22, hl=(0, '#d0ebff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PLANO PARA O BRB', '#0b3d6e', rows))
        + g(720, 170, -8, 1.3, card(340, 214, '#4dabf7', '#1971c2', 'CARTÃO', ''))
        + g(1190, 130, 8, 1, phone(screen=phone_screen('Sua conta', 'Saldo', 'exemplo', '#0b3d6e')))
        + g(760, 560, 6, 1.2, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(620, 790, -6, 1, pen(300), 'shs')
    )


@scene('stf-cbs-2027', '#2b8a3e', (40, 80, 1260))
def _():
    rows = label_rows([('CBS em 2027', '10,5%'), ('Início', '1º/01/2027'), ('Liminar', 'negada'), ('Votação até', '18/12')], 46, 180, 428, 80, 23, hl=(0, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'STF: REFORMA TRIBUTÁRIA', '#1b5e2a', rows))
        + g(700, 130, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(17, 18), accent='#1b5e2a', mark_color='#e8590c'))
        + g(1300, 150, 8, 1.1, booklet(title='REFORMA', title2='TRIBUTÁRIA'))
        + g(1300, 660, -8, 1.1, banknote())
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('forca-nacional-sus-lei', '#0b7285', (40, 80, 1260))
def _():
    rows = label_rows([('Missões', '170+'), ('Voluntários', '3 mil'), ('Atendimentos', '80 mil'), ('Sanção', '17/12/2026')], 46, 180, 428, 80, 23, hl=(3, '#c5f6fa'))
    kit = ('<rect x="100" y="-50" width="180" height="90" rx="30" fill="none" stroke="#1c3d5a" stroke-width="22"/>'
           '<rect width="380" height="270" rx="34" fill="#1971c2"/><circle cx="190" cy="135" r="78" fill="#fff"/>'
           '<path d="M190 180 C110 128 140 72 190 108 C240 72 270 128 190 180 Z" fill="#1971c2"/>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FORÇA NACIONAL DO SUS', '#08505d', rows))
        + g(700, 130, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(17,), accent='#08505d', mark_color='#e8590c'))
        + g(1270, 170, 7, 1, kit)
        + g(1330, 620, -9, 1, phone(w=200, h=400, screen=lines(30, 80, 140, 9, seed=4)))
        + g(780, 770, -8, 1.2, pen(320), 'shs')
        + g(1180, 760, 0, 1, cup(80))
    )


@scene('bets-outorga-mp1394', '#862e9c', (40, 80, 1260))
def _():
    rows = label_rows([('Outorga por empresa', 'R$ 30 mi'), ('Devolução', 'em debate'), ('Comissão', 'a instalar'), ('MP vale até', '04/03/2027')], 46, 180, 428, 80, 22, hl=(0, '#f3d9fa'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MP 1.394/2026: BETS', '#5f1d70', rows))
        + g(700, 130, 5, 1, calendar_month('MARÇO 2027', 1, 31, marks=(4,), accent='#5f1d70', mark_color='#e8590c'))
        + g(1270, 160, 9, 1.1, banknote())
        + g(1230, 390, -7, 1.1, banknote(value='R$'))
        + g(1470, 680, 0, 1, coins_stack(5), 'sh')
        + g(1090, 660, -6, 1, phone(w=200, h=400, screen=lines(30, 80, 140, 9, seed=5)))
        + g(640, 790, -6, 1, pen(300), 'shs')
    )


@scene('orcamento-2027-cmo', '#c2255c', (40, 80, 1260))
def _():
    rows = label_rows([('Bolsa Família', '+R$ 16,7 bi'), ('Mínimo', 'R$ 1.743'), ('Saúde', 'R$ 282,7 bi'), ('Plenário', 'falta votar')], 46, 180, 428, 80, 22, hl=(0, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ORÇAMENTO 2027', '#8f1845', rows))
        + g(700, 130, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(17,), accent='#8f1845', mark_color='#e8590c'))
        + g(1310, 150, 8, 1, calculator())
        + g(1180, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('credito-2027-bc', '#e8590c', (40, 80, 1140))
def _():
    rows = label_rows([('Crédito 2026', '7,5%'), ('Crédito 2027', '7,1%'), ('Antes', '8,8%'), ('Inadimplência', '5,1%')], 46, 180, 428, 80, 23, hl=(1, '#ffe8cc'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'CRÉDITO: PREVISÃO DO BC', '#8a3a06', rows))
        + g(720, 140, -8, 1.3, card(340, 214, '#4dabf7', '#1971c2', 'CARTÃO', ''))
        + g(1270, 190, 8, 1.1, banknote())
        + g(720, 520, 4, 1.1, boleto(title='PARCELA', amount='R$ 1.450'))
        + g(1470, 690, 0, 1, coins_stack(4), 'sh')
        + g(640, 790, -6, 1, pen(300), 'shs')
    )


@scene('idosos-atendimento-presencial', '#1c7ed6', (40, 80, 1260))
def _():
    rows = label_rows([('Bancos', 'balcão'), ('Saúde e INSS', 'balcão'), ('Água e luz', 'balcão'), ('Situação', 'vai à Câmara')], 46, 180, 428, 80, 23, hl=(3, '#d0ebff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'PL 1.159/2026', '#0b4f8a', rows))
        + g(900, 230, -6, 1.2, glasses())
        + g(1300, 130, 8, 1, phone(screen=lines(34, 90, 180, 12, seed=6)))
        + g(700, 450, 5, 1, boleto(title='CONTA DE LUZ', amount='R$ 120,00'))
        + g(1230, 700, -8, 1, card(340, 214, '#ff7a45', '#e8590c', 'CARTÃO', ''))
        + g(760, 790, -6, 1.2, pen(320), 'shs')
    )


@scene('mcmv-conselho-fgts-2027', '#2b8a3e', (40, 80, 1260))
def _():
    rows = label_rows([('Teto faixas 1 e 2', 'R$ 290 mil'), ('Faixa 3', '7,5% a.a.'), ('Classe média', '9% a.a.'), ('Conselho do FGTS', '17/12')], 46, 180, 428, 80, 22, hl=(0, '#d3f9d8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'MINHA CASA, MINHA VIDA', '#1b5e2a', rows))
        + g(930, 300, -4, 1.3, house())
        + g(1310, 180, 14, 1.3, keys())
        + g(1160, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(730, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('fechamento-17-12', '#0b3d5c', (40, 80, 1260))
def _():
    rows = label_rows([('Ibovespa', '165.026'), ('No dia', '+0,87%'), ('Dólar', 'R$ 5,67'), ('No dia', '-1,59%')], 46, 180, 428, 80, 24, hl=(2, '#d0ebff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO 17/12', '#082c43', rows))
        + g(700, 140, 4, 1.2, chart_paper(pts=(0.2, 0.32, 0.28, 0.55, 0.6, 0.85), color='#2b8a3e'))
        + g(1420, 260, 0, 1, cup(90))
        + g(1100, 650, -8, 1.2, banknote(value='US$'))
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(700, 780, -8, 1.2, pen(320), 'shs')
    )


@scene('vetos-reajuste-17-12', '#5f3dc4', (40, 80, 1260))
def _():
    rows = label_rows([('Vetos derrubados', '17'), ('Vetos mantidos', '23'), ('Julho de 2027', '+8%'), ('Julho de 2028', '+8%')], 46, 180, 428, 80, 23, hl=(2, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'VETOS NO CONGRESSO', '#3b2a8c', rows))
        + g(700, 130, 5, 1, calendar_month('JULHO 2027', 4, 31, marks=(1,), accent='#3b2a8c', mark_color='#e8590c'))
        + g(1300, 150, 8, 1, calculator())
        + g(1180, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('vsr-bebes-vacina-gestante', '#0c8599', (40, 80, 1260))
def _():
    rows = label_rows([('Mortes em 2025', '184'), ('Mortes em 2026', '113'), ('Queda', '38,6%'), ('Vacina', '28ª semana')], 46, 180, 428, 80, 23, hl=(2, '#c5f6fa'))
    vial = ('<rect x="34" y="-44" width="92" height="52" rx="10" fill="#8a918e"/><rect width="160" height="250" rx="30" fill="#fff"/>'
            '<rect y="80" width="160" height="90" fill="#1971c2"/><text x="80" y="138" font-size="40" font-weight="800" text-anchor="middle" fill="#fff">VSR</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'VÍRUS SINCICIAL', '#08505d', rows))
        + g(700, 130, 5, 1, chart_paper(pts=(0.85, 0.7, 0.72, 0.5, 0.4, 0.22), color='#1971c2'))
        + g(1290, 170, 9, 1.2, vial)
        + g(800, 560, -6, 1, booklet(color='#d6336c', title='CADERNETA DA', title2='GESTANTE'))
        + g(1230, 640, -8, 1, phone(w=200, h=400, screen=lines(30, 80, 140, 9, seed=8)))
        + g(1490, 740, 0, 1, cup(80), 'sh')
    )


@scene('ibs-cbs-agro-diferimento', '#5c940d', (40, 80, 1260))
def _():
    rows = label_rows([('Placar no Senado', '48 a 8'), ('PLP', '342/2026'), ('Imposto', 'adiado'), ('Próximo passo', 'Câmara')], 46, 180, 428, 80, 23, hl=(2, '#e9fac8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'IBS E CBS NO CAMPO', '#365c07', rows))
        + g(650, 150, 5, 1, box(420, 320))
        + g(1140, 130, 6, 1, boleto(w=400, title='NOTA FISCAL', amount='R$ 100.000'))
        + g(1220, 480, -8, 1.2, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(760, 720, -8, 1.3, calculator(), 'sh')
        + g(1080, 800, -6, 1, pen(300), 'shs')
    )


@scene('orcamento-2027-aprovado', '#c2255c', (40, 80, 1260))
def _():
    rows = label_rows([('Despesas', 'R$ 7,5 tri'), ('Saúde', 'R$ 282,7 bi'), ('Educação', 'R$ 213,6 bi'), ('Próximo passo', 'sanção')], 46, 180, 428, 80, 23, hl=(2, '#ffdeeb'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'ORÇAMENTO 2027', '#8a1a45', rows))
        + g(700, 130, 5, 1, chart_paper(pts=(0.3, 0.45, 0.4, 0.62, 0.7, 0.88), color='#c2255c'))
        + g(1300, 150, 8, 1, calculator())
        + g(1180, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('ldo-2027-aprovada', '#3d5a80', (40, 80, 1260))
def _():
    rows = label_rows([('Meta de superávit', 'R$ 73,2 bi'), ('Em % do PIB', '0,5%'), ('Corte extra', 'só Executivo'), ('Próximo passo', 'sanção')], 46, 180, 428, 80, 23, hl=(0, '#dce6f2'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'LDO 2027', '#26405f', rows))
        + g(700, 130, 5, 1, chart_paper(pts=(0.35, 0.4, 0.55, 0.5, 0.7, 0.85), color='#3d5a80'))
        + g(1300, 150, 8, 1, calculator())
        + g(1180, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('contas-externas-novembro-2026', '#1f5f5b', (60, 100, 760))
def _():
    rows = label_rows([('Déficit no mês', 'US$ 4,4 bi'), ('Em 12 meses', '2,37% PIB'), ('Investimento', 'US$ 11,3 bi'), ('Previsto', 'US$ 4,3 bi')], 46, 170, 408, 64, 20, hl=(0, '#d8ecea'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONTAS EXTERNAS', '#1f5f5b', rows))
        + g(1000, 120, 5, 1, tag('Novembro 2026', 360, '#2a7f62'))
        + g(1100, 430, -4, 1, stamp('DÉFICIT', 330, '#c92a2a', -8))
        + g(1330, 560, 5, 1, coins_stack(4), 'sh')
    )


@scene('lei-15579-prazo-20-anos', '#2f6f73', (80, 100, 860))
def _():
    rows = label_rows([('Lei', '15.579/2026'), ('Publicada', '10/12'), ('Prazo novo', '20 anos'), ('Vale desde', 'a publicação')], 46, 170, 408, 64, 21, hl=(2, '#d8ecea'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'LEI SANCIONADA', '#1f4f52', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO', 2, 31, marks=(10,), w=460, h=500, accent='#1f4f52', mark_color='#e8590c'))
        + g(1330, 200, 6, 1, clock(110, 10, 0))
        + g(1200, 560, -4, 1, stamp('SANCIONADA', 320, '#c92a2a', -6))
    )


@scene('mais-medicos-46-ciclo', '#2b7a78', (80, 100, 860))
def _():
    rows = label_rows([('Ciclo', '46º'), ('Municípios', '588'), ('Vagas', 'cerca de 700'), ('Inscrição até', '26/12')], 46, 170, 408, 64, 21, hl=(3, '#d3ecea'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'MAIS MÉDICOS', '#1c5654', rows))
        + g(700, 90, 5, 1, calendar_month('DEZEMBRO 2026', 2, 31, marks=(26,), w=460, h=500, accent='#1c5654', mark_color='#e8590c'))
        + g(1330, 250, 6, 1, phone(250, 500, phone_screen('Inscrição', '26/12', 'último dia', '#2b7a78')))
        + g(1210, 640, -4, 1, tag('588', 240, '#e8590c'))
    )


@scene('deficit-2026-durigan', '#4a4e69', (60, 100, 760))
def _():
    rows = label_rows([('Déficit primário', 'R$ 50 a 60 bi'), ('Em % do PIB', '0,4%'), ('Subvenções', 'cerca de R$ 60 bi'), ('Meta', 'positivo desde 2027')], 46, 170, 408, 64, 20, hl=(0, '#e3e4ee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CONTAS 2026', '#2f3249', rows))
        + g(700, 130, 5, 1, chart_paper(pts=(0.8, 0.7, 0.6, 0.45, 0.35, 0.3), color='#4a4e69'))
        + g(1230, 200, 6, 1, tag('0,4% do PIB', 330, '#e8590c'))
        + g(1180, 640, -8, 1.1, banknote())
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
    )


@scene('stf-referenda-reforma-tributaria', '#364fc7', (60, 100, 760))
def _():
    rows = label_rows([('Placar do STF', '7 a 3'), ('CBS em 2027', '10,5%'), ('Início', '1º/01/2027'), ('Decisão', 'referendada')], 46, 170, 408, 64, 21, hl=(0, '#dbe4ff'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'STF: 18/12', '#2b3a8f', rows))
        + g(700, 120, 5, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), w=480, h=500, accent='#2b3a8f', mark_color='#e8590c'))
        + g(1300, 180, 7, 1.1, booklet(title='REFORMA', title2='TRIBUTÁRIA'))
        + g(1200, 640, -6, 1.1, tag('CBS 10,5%', 300, '#e8590c'))
        + g(760, 780, -8, 1.2, pen(320), 'shs')
    )


@scene('fechamento-18-12', '#3b4a1f', (40, 80, 1260))
def _():
    rows = label_rows([('Ibovespa', '165.061'), ('No dia', '+0,02%'), ('Dólar', 'R$ 5,66'), ('Na semana', '-1,58%')], 46, 180, 428, 80, 24, hl=(2, '#e9fac8'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO 18/12', '#26330f', rows))
        + g(700, 140, 4, 1.2, chart_paper(pts=(0.5, 0.45, 0.52, 0.48, 0.5, 0.5), color='#5c940d'))
        + g(1420, 260, 0, 1, cup(90))
        + g(1100, 650, -8, 1.2, banknote(value='US$'))
        + g(1470, 690, 0, 1, coins_stack(5), 'sh')
        + g(700, 780, -8, 1.2, pen(320), 'shs')
    )


@scene('bc-limite-noturno-pix', '#5f3dc4', (60, 100, 760))
def _():
    rows = label_rows([('Limite', 'R$ 7 mil'), ('Horário', '20h às 6h'), ('Também', 'fins de semana'), ('Vale desde', '1º/03/2027')], 46, 170, 408, 64, 21, hl=(0, '#e5dbff'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BANCO CENTRAL', '#3b2a8f', rows))
        + g(700, 120, 5, 1, calendar_month('MARÇO 2027', 1, 31, marks=(1,), w=480, h=500, accent='#3b2a8f', mark_color='#e8590c'))
        + g(1330, 170, 6, 1, clock(110, 8, 0))
        + g(1230, 600, -4, 1, phone(250, 400, phone_screen('Pix recebido', 'R$ 7 mil', 'limite à noite', '#5f3dc4')))
    )


@scene('concurso-receita-edital-18-12', '#244a5e', (30, 80, 1180))
def _():
    rows = label_rows([('Vagas', '146'), ('Inscrição', '21/12 a 4/2'), ('Prova', '21/03/2027'), ('Taxa analista', 'R$ 130'), ('Taxa auditor', 'R$ 230')], 46, 170, 408, 64, 21, hl=(1, '#d9ecf5'))
    return (
        g(60, 100, -3, 1, doc(500, 580, 'EDITAL PUBLICADO', '#12303f', rows))
        + g(720, 140, 4, 1, calendar_month('MARÇO 2027', 1, 31, marks=(21,), accent='#12303f', mark_color='#e8590c'))
        + g(1300, 190, 8, 1, sheet(330, 440, 'INSCRIÇÕES', '#12303f', seed=33))
        + g(900, 730, -6, 1, pen(360, '#c92a2a'))
        + g(1310, 740, 0, 1, glasses())
    )


@scene('arrecadacao-novembro-2026', '#7a4a1f', (50, 100, 740))
def _():
    rows = label_rows([('Novembro', 'R$ 253,9 bi'), ('Alta real', '6,84%'), ('Jan a nov', 'R$ 2,899 tri'), ('Alta no ano', '6,99%')], 46, 170, 408, 64, 21, hl=(0, '#fbe6cf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ARRECADAÇÃO FEDERAL', '#5a3512', rows))
        + g(700, 140, 4, 1.1, chart_paper(pts=(0.3, 0.38, 0.42, 0.5, 0.58, 0.7), color='#e8590c'))
        + g(1400, 220, 0, 1, coins_stack(6), 'sh')
        + g(1150, 640, -8, 1.2, banknote(value='R$'))
        + g(700, 780, -8, 1.2, pen(320), 'shs')
    )


@scene('brb-stf-acordo-18-12', '#3d3a6e', (40, 90, 1100))
def _():
    rows = label_rows([('Caixa ao BRB', 'R$ 3 bi'), ('Prazo', '10 anos'), ('Juros', 'até 100% CDI'), ('Obrigações', 'R$ 24 bi')], 46, 170, 408, 64, 21, hl=(0, '#e3e0fa'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ACORDO HOMOLOGADO', '#26234f', rows))
        + g(700, 150, 5, 1, sheet(380, 480, 'DECISÃO', '#26234f', seed=41))
        + g(1280, 200, 6, 1, banknote(value='R$'))
        + g(1400, 560, 0, 1, coins_stack(5), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('transacao-grandes-empresas-19-12', '#2f5d50', (50, 100, 740))
def _():
    rows = label_rows([('Créditos em acordo', 'R$ 30 bi'), ('Maior caso', 'R$ 22,4 bi'), ('Outro caso', 'R$ 7,48 bi'), ('Pago de imediato', 'R$ 2,5 bi')], 46, 170, 408, 64, 21, hl=(0, '#dcefe8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'TRANSAÇÃO TRIBUTÁRIA', '#1c3f35', rows))
        + g(700, 150, 5, 1, sheet(380, 480, 'TERMO DE ACORDO', '#1c3f35', seed=52))
        + g(1280, 200, 6, 1, banknote(value='R$'))
        + g(1400, 560, 0, 1, coins_stack(6), 'sh')
        + g(760, 770, -8, 1.2, pen(320), 'shs')
    )


@scene('mpox-distribuicao-127-mil-19-12', '#2d5a8a', (60, 100, 760))
def _():
    rows = label_rows([('Doses a distribuir', '25 mil'), ('1ª fase', '13.120'), ('Novo pedido', '127 mil'), ('Lotes a partir de', 'janeiro')], 46, 170, 408, 64, 21, hl=(2, '#d6e4f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VACINA CONTRA MPOX', '#1d3f63', rows))
        + g(1000, 110, 5, 0.95, box(420, 300))
        + g(1260, 480, 5, 1, tag('127 mil', 260, '#2b6cb0'))
        + g(640, 740, -4, 1, pen(300))
        + g(1180, 720, -5, 1, stamp('ESTADOS', 240, '#d63031', -6))
    )


@scene('cartilha-cbs-cashback-19-12', '#8a5522', (60, 100, 760))
def _():
    rows = label_rows([('CBS padrão 2027', '10,4%'), ('IBS em 2027', '0,1%'), ('Cashback gás e luz', '100%'), ('Demais compras', '20%')], 46, 170, 408, 64, 21, hl=(2, '#f6e3c8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CARTILHA DA CBS', '#5c3512', rows))
        + g(1000, 110, 5, 0.95, sheet(380, 480, 'PERGUNTAS E RESPOSTAS', '#5c3512', seed=63))
        + g(1260, 500, 5, 1, tag('100%', 260, '#b45f1b'))
        + g(640, 740, -4, 1, pen(300))
        + g(1180, 720, -5, 1, stamp('SEM CADASTRO', 380, '#d63031', -6))
    )


@scene('paf-2027-divida', '#2d4a6b', (60, 100, 760))
def _():
    rows = label_rows([('Dívida em 2026', 'R$ 9,896 tri'), ('Dívida em 2027', 'até R$ 11,5 tri'), ('Ligada à Selic', '47% a 51%'), ('Prazo médio', '3,7 a 4,1 anos')], 46, 170, 408, 64, 21, hl=(1, '#dbe6f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PLANO DE FINANCIAMENTO 2027', '#1b3350', rows))
        + g(1000, 110, 5, 0.95, chart_paper(420, 320, (0.5, 0.58, 0.66, 0.78, 0.9), '#e8590c', 'DÍVIDA'))
        + g(1260, 500, 5, 1, coins_stack(5), 'sh')
        + g(640, 740, -4, 1, pen(300))
    )


@scene('marco-ia-votacao-21-12', '#3b3f73', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 2338/2023'), ('Votação prevista', '21/12'), ('Multa máxima', '2%'), ('Vigência geral', '12 meses')], 46, 170, 408, 64, 21, hl=(1, '#dfe1f5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MARCO LEGAL DA IA', '#262a55', rows))
        + g(1000, 110, 5, 0.95, sheet(380, 480, 'SUBSTITUTIVO', '#262a55', seed=71))
        + g(1260, 500, 5, 1, tag('21/12', 260, '#5a4fcf'))
        + g(640, 740, -4, 1, pen(300))
        + g(1180, 720, -5, 1, stamp('EM PAUTA', 300, '#d63031', -6))
    )


@scene('lixoes-catadores-2026', '#2f6b4f', (60, 100, 760))
def _():
    rows = label_rows([('Anunciado', 'R$ 274,8 mi'), ('Novo Cataforte', 'R$ 50 mi'), ('Edital Finep', 'R$ 50 mi'), ('Grupo técnico', '30 dias')], 46, 170, 408, 64, 21, hl=(0, '#d6eadf'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'FIM DOS LIXÕES', '#1d4a36', rows))
        + g(1000, 120, 5, 1, box(420, 320))
        + g(1280, 560, 4, 1, plant(110))
        + g(640, 740, -4, 1, pen(300))
        + g(1100, 640, -5, 1, tag('18/12', 240, '#2a9d6f'))
    )


@scene('onda-de-calor-confirmada-barreiras', '#9a3412', (40, 90, 920))
def _():
    rows = label_rows([('Barreiras (BA)', '11 dias'), ('Maior anomalia', '8,6 °C'), ('Locais com 40 °C', '16'), ('Chuva volta', '24/12')], 46, 170, 488, 70, 24, hl=(0, '#fde2e1'))
    termometro = ('<rect x="0" y="0" width="90" height="360" rx="45" fill="#fff"/><circle cx="45" cy="380" r="78" fill="#fff"/>'
                  '<rect x="28" y="40" width="34" height="330" rx="17" fill="#dc2626"/><circle cx="45" cy="380" r="52" fill="#dc2626"/>'
                  + ''.join(f'<rect x="70" y="{y}" width="34" height="7" rx="3" fill="#7c2d12"/>' for y in range(60, 300, 40)))
    garrafa = ('<rect x="42" y="0" width="76" height="46" rx="10" fill="#1d4ed8"/><rect x="0" y="46" width="160" height="300" rx="44" fill="#bfe3ff"/>'
               '<rect x="0" y="150" width="160" height="90" fill="#fff"/><text x="80" y="208" font-size="38" font-weight="900" text-anchor="middle" fill="#1d4ed8">ÁGUA</text>')
    return (
        g(80, 120, 3, 1, doc(580, 500, 'ONDA DE CALOR', '#5c1a07', rows))
        + g(720, 130, -4, 1, calendar_month('DEZ 2026', 2, 31, marks=tuple(range(7, 18)), w=440, h=500, accent='#5c1a07', mark_color='#dc2626'))
        + g(1230, 110, 6, 1, termometro)
        + g(1400, 210, 8, 1, garrafa)
        + g(1190, 690, 0, 1, sunscreen(), 'shs')
        + g(290, 710, -4, 1, tag('CALOR SEGUE', 340, '#f4a261'))
    )


@scene('vagas-temporarias-natal-2026', '#7c3aed', (60, 100, 760))
def _():
    rows = label_rows([('Novas vagas', '130 mil'), ('Manter quadro', '57%'), ('Ampliar equipe', '26%'), ('Reduzir equipe', '3%')], 46, 170, 408, 64, 21, hl=(0, '#e6dcfb'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'VAGAS NO COMÉRCIO', '#4c1d95', rows))
        + g(1000, 110, 5, 0.95, booklet(300, 420, '#2a9d8f', 'CARTEIRA DE', 'TRABALHO'))
        + g(1290, 520, 5, 1, gift(220))
        + g(640, 740, -4, 1, pen(300))
        + g(1130, 700, -5, 1, tag('NATAL', 260, '#e63946'))
    )


@scene('compras-natal-ultima-semana-2026', '#b4232a', (60, 100, 760))
def _():
    rows = label_rows([('Lista aberta', '76,7%'), ('Nem começaram', '40,9%'), ('Compram 21 a 23/12', '33,1%'), ('Lista fechada', '23,3%')], 46, 170, 408, 64, 21, hl=(0, '#fbdcdc'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'COMPRAS DE NATAL', '#7f1d1d', rows))
        + g(1000, 110, 5, 1, gift(260, '#f4c542', '#1e7d55'))
        + g(1300, 470, 6, 1, gift(180, '#ffffff', '#1d4ed8'))
        + g(640, 740, -4, 1, pen(300))
        + g(1050, 660, -5, 1, tag('21 a 23/12', 330, '#1e7d55'))
    )


@scene('focus-21-12-ipca-2027', '#5b3a1e', (40, 90, 1100))
def _():
    rows = label_rows([('IPCA 2026', '5,20%'), ('IPCA 2027', '5,38%'), ('Selic 2027', '12,75%'), ('PIB 2027', '0,60%'), ('Dólar 2026', 'R$ 5,68')], 46, 170, 428, 64, 24, hl=(1, '#ffe3c9'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'BOLETIM FOCUS 21/12', '#33200f', rows))
        + g(660, 120, 3, 1, chart_paper(560, 400, pts=(0.3, 0.4, 0.5, 0.62, 0.78), title='IPCA 2027'))
        + g(1270, 140, 8, 1, calculator().replace('1.621,00', '5,38%'))
        + g(720, 620, -6, 1, banknote(value='R$'))
        + g(1110, 660, 5, 1, coin(64))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('ipca15-dezembro-2026-divulgacao', '#1f4e5f', (80, 100, 860))
def _():
    rep = doc(500, 660, 'IPCA-15 DEZEMBRO 2026', '#1f4e5f',
              label_rows([('Divulgação', '23/12'), ('Coleta', '17/11 a 15/12'), ('12 meses (nov)', '4,64%'), ('Dez de 2025', '0,25%')], 46, 150, 408, 54, 20, hl=(3, '#fff3bf'))
              + '<g transform="translate(30 350)">' + chart_paper(440, 270, (0.5, 0.45, 0.4, 0.5), '#1f4e5f') + '</g>')
    return (
        g(110, 90, -4, 1, rep)
        + g(720, 130, 7, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">4,64</text>')
        + g(1020, 120, -6, 1, tag('Sai em 23/12', 380, '#e8590c'), 'shs')
        + g(1150, 360, 5, 1, tag('Teto da meta 4,5%', 400, '#1971c2'), 'shs')
        + g(780, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('direito-reparo-pl-805', '#0f4c5c', (60, 100, 760))
def _():
    rows = label_rows([('Peças e ferramentas', '5 anos'), ('Multa mínima', 'R$ 10 mil'), ('Multa máxima', 'R$ 50 mi'), ('Vigência', '180 dias')], 46, 170, 408, 64, 21, hl=(0, '#d7eef2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'DIREITO AO REPARO', '#0f4c5c', rows))
        + g(1020, 110, 6, 1, phone(250, 500))
        + g(1330, 520, -5, 1, coin(70))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 690, -5, 1, tag('Pauta de 21/12', 340, '#e8590c'))
    )


@scene('bpc-cadunico-prazo-2027', '#3d5a80', (60, 100, 760))
def _():
    rows = label_rows([('Prazo anterior', '31/12/2026'), ('Novo prazo', '31/12/2027'), ('Afetados', '15.689'), ('Onde regularizar', 'CRAS')], 46, 170, 408, 64, 21, hl=(1, '#dbe7f7'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BPC E CADÚNICO', '#3d5a80', rows))
        + g(1000, 110, 5, 0.9, calendar_month('DEZ 2027', 3, 31, marks=(31,), accent='#3d5a80', mark_color='#e8590c'))
        + g(1330, 560, 5, 1, envelope(300, 190))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Até 31/12/2027', 360, '#1e7d55'))
    )


@scene('reforma-adiada-marco-2027', '#5b3f8c', (60, 100, 760))
def _():
    rows = label_rows([('Início anterior', '01/01/2027'), ('Novo início', '01/03/2027'), ('Custo em 2027', 'R$ 8,8 a 11,3 bi'), ('Sem CBS nas notas', '43%')], 46, 170, 408, 64, 21, hl=(1, '#e6dcf5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'CBS E IBS', '#5b3f8c', rows))
        + g(1000, 110, 5, 0.9, calendar_month('MAR 2027', 1, 31, marks=(1,), accent='#5b3f8c', mark_color='#e8590c'))
        + g(1330, 560, 5, 1, envelope(300, 190))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Adiado 2 meses', 360, '#e8590c'))
    )


@scene('restituicao-lote-residual-30-12', '#8a4b2d', (60, 100, 760))
def _():
    rows = label_rows([('Restituições', '141.594'), ('Valor total', 'R$ 498,5 mi'), ('Consulta', '22/12'), ('Crédito', '30/12')], 46, 170, 408, 64, 21, hl=(3, '#f6e3d8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'LOTE RESIDUAL', '#8a4b2d', rows))
        + g(1000, 110, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(22, 30), accent='#8a4b2d', mark_color='#e8590c'))
        + g(1330, 560, 5, 1, envelope(300, 190))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Crédito em 30/12', 360, '#1e7d55'))
    )


@scene('pl-805-vai-a-sancao', '#2f5d50', (60, 100, 760))
def _():
    rows = label_rows([('Peças e ferramentas', '5 anos'), ('Multa mínima', 'R$ 10 mil'), ('Multa máxima', 'R$ 50 mil'), ('Próxima etapa', 'Sanção')], 46, 170, 408, 64, 21, hl=(2, '#dcebe5'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'DIREITO AO REPARO', '#2f5d50', rows))
        + g(1020, 110, 6, 1, phone(250, 500))
        + g(1330, 520, -5, 1, coin(70))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 690, -5, 1, tag('Aprovado em 21/12', 380, '#1e7d55'))
    )


@scene('encceja-2026-resultados', '#c2410c', (60, 100, 760))
def _():
    rows = label_rows([('Nota mínima por área', '100'), ('Nota mínima na redação', '5'), ('Divulgação', '21/12'), ('Consulta', 'Sistema Encceja')], 46, 170, 408, 64, 21, hl=(0, '#fde6d6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'ENCCEJA 2026', '#c2410c', rows))
        + g(1000, 110, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(21,), accent='#c2410c', mark_color='#1e7d55'))
        + g(1330, 560, 5, 1, envelope(300, 190))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Resultado liberado', 360, '#1e7d55'))
    )


@scene('marco-ia-adiado-2027', '#2b4a6f', (60, 100, 760))
def _():
    rows = label_rows([('Urgência aprovada', '298 a 154'), ('Emendas de plenário', '82'), ('Pedidos de destaque', '12'), ('Votação do mérito', '2027')], 46, 170, 408, 64, 21, hl=(3, '#dbe6f3'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MARCO DA IA', '#2b4a6f', rows))
        + g(1020, 110, 6, 1, phone(250, 500))
        + g(1330, 520, -5, 1, clock(80, 8, 30))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 690, -5, 1, tag('Fica para 2027', 360, '#e8590c'))
    )


@scene('lc-242-passagens-cultura', '#1b5e6b', (60, 100, 760))
def _():
    rows = label_rows([('Publicada no DOU', '18/12'), ('IR e CSLL na cultura', '01/01/2027'), ('Passagem aérea', 'Alíquota da emissão'), ('Remarcação', 'Valor original')], 46, 170, 408, 64, 21, hl=(1, '#d9eef1'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'LEI COMPLEMENTAR 242', '#1b5e6b', rows))
        + g(1000, 110, 5, 0.9, calendar_month('JAN 2027', 5, 31, marks=(1,), accent='#1b5e6b', mark_color='#e8590c'))
        + g(1330, 560, 5, 1, envelope(300, 190))
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Sancionada', 360, '#1e7d55'))
    )


@scene('brigadista-florestal-sancao', '#2f6b3f', (60, 100, 760))
def _():
    rows = label_rows([('Brigadista florestal', 'cargo 1'), ('Chefe de esquadrão', 'cargo 2'), ('Chefe de brigada', 'cargo 3'), ('Coordenador', 'cargo 4')], 46, 170, 408, 64, 21, hl=(0, '#dcefd9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PL 3.485/2024', '#2f6b3f', rows))
        + g(850, 130, 8, 1, booklet(260, 360, '#b5532a', 'CERTIFICADO', 'BRIGADISTA'))
        + g(1230, 150, 0, 1, plant(150), 'sh')
        + g(1000, 640, -6, 1, stamp('VAI À SANÇÃO', 380, '#f4efe4', -6), None)
        + g(640, 740, -4, 1, pen(300))
    )


@scene('negociacao-coletiva-servidores', '#4a4e8f', (60, 100, 760))
def _():
    rows = label_rows([('Rodada anual', 'ao menos 1'), ('Tempo da associação', '10 anos'), ('Integrantes', '25%'), ('Regra do Senado', '"ou"')], 46, 170, 408, 64, 21, hl=(3, '#e1e3f6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'PL 1.893/2026', '#4a4e8f', rows))
        + g(1000, 110, 5, 0.9, envelope(380, 240))
        + g(1230, 520, 0, 1, plant(130), 'sh')
        + g(950, 700, -5, 1, tag('Volta à Câmara', 380, '#e8590c'))
        + g(640, 740, -4, 1, pen(300))
    )


@scene('bombas-combustivel-inmetro', '#4a5d7a', (80, 100, 860))
def _():
    rows = label_rows([('Postos', 'cerca de 45 mil'), ('Bombas', 'cerca de 130 mil'), ('A modernizar', 'cerca de 96%'), ('Prazo final', '2031')], 46, 170, 408, 64, 20, hl=(2, '#dfe6f3'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'BOMBAS DE COMBUSTÍVEL', '#4a5d7a', rows + '<g transform="translate(30 450)">' + chart_paper(440, 100, bars=((1.0, '#a9b6cf'), (0.8, '#7487a9'), (0.2, '#4a5d7a'))) + '</g>'))
        + g(760, 150, 5, 1, fuel_pump())
        + g(1170, 120, 8, 1, tag('2031', 240, '#e8590c'))
        + g(1130, 400, -6, 1, jerrycan())
        + g(1480, 640, 0, 1, coins_stack(4), 'sh')
    )


@scene('brb-mp-1408', '#2b6a6e', (60, 100, 760))
def _():
    rows = label_rows([('Medida provisória', 'nº 1.408'), ('Empréstimo da Caixa', 'R$ 3 bi'), ('Prazo do empréstimo', '10 anos'), ('Contratos com a Caixa', '15 anos ou mais')], 46, 170, 408, 64, 21, hl=(0, '#d9efee'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MP 1.408/2026', '#1f4f52', rows))
        + g(1000, 110, 5, 0.9, envelope(380, 240))
        + g(1230, 520, 0, 1, plant(130), 'sh')
        + g(950, 700, -5, 1, tag('Vale desde 19/12', 380, '#e8590c'))
        + g(640, 740, -4, 1, pen(300))
    )


@scene('mei-perdao-regularize', '#5b4a8a', (60, 100, 760))
def _():
    rows = label_rows([('Código de receita', '1573'), ('Perdão vale desde', '01/01/2027'), ('Conferir até', '10/01/2027'), ('DAS-MEI', 'jan a jun/27')], 46, 170, 408, 64, 21, hl=(0, '#e4def2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'EXTRATO NO REGULARIZE', '#3f3266', rows))
        + g(990, 110, 5, 0.9, boleto(520, 230, 'DAS-MEI', '#3f3266', 'R$ 81,05'))
        + g(1150, 430, -6, 1, tag('Sem taxa', 240, '#e8590c'))
        + g(1300, 640, 0, 1, coins_stack(3), 'sh')
        + g(900, 720, -4, 1, pen(300))
    )


@scene('mais-cultura-escolas', '#c0562e', (60, 100, 760))
def _():
    rows = label_rows([('Projeto', 'PL 533/2024'), ('Aprovado em', '21/12/2026'), ('Eixos de atividades', '4'), ('Destino', 'sanção')], 46, 170, 408, 64, 21, hl=(3, '#fbe3d6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MAIS CULTURA NAS ESCOLAS', '#8c3a1b', rows))
        + g(1010, 110, 5, 1, stamp('VAI À SANÇÃO', 300, '#8c3a1b', -8))
        + g(1250, 480, 0, 1, plant(130), 'sh')
        + g(950, 640, -5, 1, pen(320))
    )


@scene('stf-destaque-reforma-plenario-fisico', '#2f3f66', (60, 100, 760))
def _():
    rows = label_rows([('Acordo homologado', '21/12/2026'), ('Início de CBS e IBS', '01/03/2027'), ('Julgamento virtual', 'interrompido'), ('Próximo passo', 'plenário físico')], 46, 170, 408, 64, 21, hl=(2, '#dde3f2'))
    gavel = ('<g transform="rotate(-35)"><rect x="-130" y="-55" width="260" height="110" rx="26" fill="#8a5a36"/><rect x="-95" y="-62" width="28" height="124" rx="8" fill="#c9a227"/>'
             '<rect x="67" y="-62" width="28" height="124" rx="8" fill="#c9a227"/><rect x="-22" y="50" width="44" height="260" rx="20" fill="#6e4528"/></g>')
    return (
        g(70, 100, -3, 1, doc(500, 580, 'REFORMA TRIBUTÁRIA NO STF', '#2f3f66', rows))
        + g(1000, 110, 5, 0.9, calendar_month('MAR 2027', 1, 31, marks=(1,), accent='#2f3f66', mark_color='#e8590c'))
        + g(1400, 560, 0, 0.9, gavel)
        + g(640, 740, -4, 1, pen(300))
        + g(1000, 720, -5, 1, tag('Segue 1º/03', 300, '#e8590c'))
    )


@scene('fechamento-ibovespa-165-mil-22-dezembro-2026', '#35506b', (40, 90, 1100))
def _():
    rows = label_rows([('Ibovespa', '165.945'), ('No dia', '-0,86%'), ('Dólar', 'R$ 5,6546'), ('No dia', '-0,01%'), ('Brent', 'US$ 93,90')], 46, 170, 428, 64, 22, hl=(0, '#d6e4f2'))
    return (
        g(70, 100, -3, 1, doc(520, 580, 'FECHAMENTO 22/12', '#243a4f', rows))
        + g(660, 120, 3, 1, chart_paper(500, 360, pts=(0.3, 0.45, 0.6, 0.55, 0.5, 0.42, 0.36), title='Ibovespa em leve queda'))
        + g(1270, 130, 7, 1, calculator().replace('1.621,00', '5.654,60'))
        + g(700, 650, -8, 1, banknote(value='US$'))
        + g(1010, 690, 6, 1, banknote(c1='#74c0fc', c2='#1c7ed6', value='R$'))
        + g(1420, 690, 0, 1, coin(60))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('recesso-parlamentar-comissao-representativa', '#4a5d3f', (60, 100, 760))
def _():
    rows = label_rows([('Início do recesso', '23/12/2026'), ('Comissão Representativa', '23 titulares'), ('Deputados titulares', '16'), ('Senadores titulares', '7'), ('Fim da comissão', '01/02/2027')], 46, 170, 408, 64, 21, hl=(0, '#e3ecd9'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'RECESSO PARLAMENTAR', '#3a4a30', rows))
        + g(1000, 110, 5, 0.9, calendar_month('DEZ 2026', 2, 31, marks=(23,), accent='#3a4a30', mark_color='#e8590c'))
        + g(1050, 640, -6, 1, tag('Só urgências', 300, '#e8590c'))
        + g(700, 740, -4, 1, pen(300))
    )


@scene('bolsa-familia-calendario-janeiro-2027', '#2f6f5e', (60, 100, 760))
def _():
    rows = label_rows([('NIS final 1', '18/01'), ('NIS final 2', '19/01'), ('NIS final 3', '20/01'), ('NIS finais 4 a 0', '21/01'), ('Novo modelo', 'março')], 46, 170, 408, 64, 21, hl=(3, '#dcefe8'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'BOLSA FAMÍLIA JAN/2027', '#1f5246', rows))
        + g(1000, 110, 5, 0.9, calendar_month('JAN 2027', 5, 31, marks=(18, 19, 20, 21), accent='#1f5246', mark_color='#e8590c'))
        + g(1050, 640, -6, 1, tag('4 dias úteis', 300, '#e8590c'))
        + g(700, 740, -4, 1, pen(300))
    )


@scene('salario-minimo-decreto-1743', '#6b4a8e', (60, 100, 760))
def _():
    rows = label_rows([('Decreto', '13.219'), ('Valor mensal', 'R$ 1.743'), ('Valor diário', 'R$ 58,10'), ('Valor por hora', 'R$ 8,30'), ('Vale desde', '01/01/2027')], 46, 170, 408, 64, 21, hl=(1, '#e8def2'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'SALÁRIO MÍNIMO 2027', '#4a3166', rows))
        + g(1010, 110, 6, 1, calculator().replace('1.621,00', '1.743,00'))
        + g(1350, 560, 0, 1, coin(70), 'sh')
        + g(950, 700, -6, 1, banknote(value='R$'))
        + g(640, 760, -4, 1, pen(300))
    )


@scene('ipca15-dezembro-2026-resultado', '#7a2f2f', (80, 100, 860))
def _():
    rep = doc(500, 660, 'IPCA-15 DEZEMBRO 2026', '#7a2f2f',
              label_rows([('No mês', '0,67%'), ('Novembro', '0,22%'), ('No ano', '5,08%'), ('Passagens aéreas', '12,47%')], 46, 150, 408, 54, 20, hl=(2, '#ffe3e3'))
              + '<g transform="translate(30 350)">' + chart_paper(440, 270, (0.3, 0.35, 0.3, 0.8), '#7a2f2f') + '</g>')
    return (
        g(110, 90, -4, 1, rep)
        + g(720, 130, 7, 1, calculator(260, 360) + '<rect x="22" y="24" width="216" height="70" rx="10" fill="#c8d6c0"/><text x="224" y="74" font-size="34" font-weight="700" text-anchor="end" fill="#2d3a2a" font-family="DejaVu Sans Mono,monospace">5,08</text>')
        + g(1020, 120, -6, 1, tag('Tomate +16,52%', 420, '#e03131'), 'shs')
        + g(1150, 360, 5, 1, tag('Acima do teto 4,5%', 420, '#1971c2'), 'shs')
        + g(780, 640, 0, 1, coins_stack(3), 'sh')
    )


@scene('licenca-paternidade-10-dias-2027', '#2f5d8a', (60, 100, 760))
def _():
    rows = label_rows([('Em 2027', '10 dias'), ('Em 2028', '15 dias'), ('Em 2029', '20 dias'), ('Vigência', '1º/01/2027')], 46, 170, 408, 64, 21, hl=(0, '#dbe9f6'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'LICENÇA-PATERNIDADE', '#2f5d8a', rows))
        + g(700, 110, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(1,), accent='#2f5d8a', mark_color='#e8590c'))
        + g(1300, 130, 7, 1, tag('10 dias', 300, '#e8590c'), 'shs')
        + g(1230, 600, -5, 1, coins_stack(3), 'sh')
    )


@scene('verao-2027-el-nino', '#1f6f8b', (40, 90, 1100))
def _():
    rows = label_rows([('Período', 'jan a mar/2027'), ('Calor', 'acima da média'), ('Chuva no Sul', 'acima da média'), ('Chuva no Sudeste', 'acima da média'), ('Alerta por SMS', '40199')], 46, 170, 428, 64, 22, hl=(0, '#d0ebff'))
    cloud = ('<g fill="#dfe6ee"><circle cx="-90" cy="20" r="80"/><circle cx="10" cy="-30" r="110"/><circle cx="120" cy="20" r="85"/>'
             '<rect x="-150" y="20" width="330" height="85" rx="42"/></g>'
             + ''.join(f'<path d="M{x} 130 l-22 55" stroke="#9ec5fe" stroke-width="13" stroke-linecap="round"/>' for x in (-120, -75, -20, 30, 110, 155))
             + ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="#fff"/>' for x, y in ((-105, 230), (60, 240), (160, 215))))
    sol = ('<circle r="95" fill="#ffd43b"/>' + ''.join(
        f'<rect x="-9" y="-160" width="18" height="46" rx="9" fill="#ffd43b" transform="rotate({a})"/>' for a in range(0, 360, 45)))
    termometro = ('<rect x="0" y="0" width="90" height="360" rx="45" fill="#fff"/><circle cx="45" cy="380" r="78" fill="#fff"/>'
                  '<rect x="28" y="70" width="34" height="300" rx="17" fill="#dc2626"/><circle cx="45" cy="380" r="52" fill="#dc2626"/>'
                  + ''.join(f'<rect x="70" y="{y}" width="34" height="7" rx="3" fill="#0b3b4d"/>' for y in range(60, 300, 40)))
    screen = ('<rect x="14" y="60" width="222" height="380" rx="12" fill="#e7f5ff"/>'
              '<text x="125" y="140" font-size="28" font-weight="800" text-anchor="middle" fill="#1864ab">DEFESA CIVIL</text>'
              '<text x="125" y="260" font-size="62" font-weight="800" text-anchor="middle" fill="#2d3436">40199</text>'
              '<text x="125" y="340" font-size="24" font-weight="700" text-anchor="middle" fill="#46504c">SMS com o CEP</text>')
    return (
        g(70, 100, -3, 1, doc(520, 580, 'VERÃO 2027', '#0b3b4d', rows))
        + g(1060, 90, 0, 1, sol)
        + g(1440, 300, 6, 0.9, termometro)
        + g(790, 150, 0, 1, cloud)
        + g(1090, 480, 8, 0.72, phone(screen=screen))
        + g(720, 700, -5, 1, tag('EL NIÑO', 320, '#f4a261'))
        + g(200, 760, -5, 1, pen(300), 'shs')
    )


@scene('mei-simei-retorno-29-janeiro-2027', '#5b3f8c', (60, 100, 760))
def _():
    rows = label_rows([('DAS de dezembro', 'vence 20/01'), ('Retorno ao Simei', 'até 29/01'), ('Limite em 2027', 'R$ 110 mil'), ('Limite em 2026', 'R$ 81 mil')], 46, 170, 408, 64, 21, hl=(1, '#e9defa'))
    return (
        g(70, 100, -3, 1, doc(500, 580, 'MEI EM JANEIRO', '#5b3f8c', rows))
        + g(700, 110, 4, 1, calendar_month('JANEIRO 2027', 5, 31, marks=(20, 29), accent='#5b3f8c', mark_color='#e8590c'))
        + g(1300, 130, 7, 1, tag('R$ 110 mil', 330, '#e8590c'), 'shs')
        + g(1230, 600, -5, 1, coins_stack(3), 'sh')
    )


@scene('bc-neon-chaves-pix-2026', '#3d405b', (80, 100, 620))
def _():
    rows = label_rows([('Chaves Pix expostas', '471 mil'), ('Período', '1º/8 a 27/11'), ('Dados expostos', 'cadastrais'), ('Senhas e saldos', 'não acessados')], 46, 170, 408, 64, 21, hl=(0, '#e4e5ee'))
    return (
        g(110, 120, -4, 1, doc(500, 580, 'INCIDENTE COM CHAVES PIX', '#3d405b', rows))
        + g(700, 110, 5, 1, tag('471 mil', 300, '#e8590c'))
        + g(1250, 100, 6, 1, phone(250, 500, phone_screen('Chave Pix', 'Cadastro', 'nome, CPF e conta', '#3d405b', check=False)))
        + g(880, 470, -4, 1, stamp('ATENÇÃO', 320, '#d63031', -7))
    )
