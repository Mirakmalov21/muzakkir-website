import json, re, sys, pathlib
bare = json.load(open('bare.json'))['glyphs']
marked = json.load(open('verse.json'))['glyphs']
num = re.compile(r'-?\d+(?:\.\d+)?')
def shift(dd, dx, dy):
    out, k = [], 0
    for tok in re.findall(r'[MLQCZ]|-?\d+(?:\.\d+)?', dd):
        if tok in 'MLQCZ': out.append(tok); k = 0
        else:
            v = float(tok) + (dx if k % 2 == 0 else dy); k += 1
            out.append(f"{v:.1f}")
    s = ''
    for t in out: s += t if t in 'MLQCZ' else (('' if s[-1] in 'MLQCZ' else ' ') + t)
    return s
def bbox(ds):
    xs, ys = [], []
    for dd in ds:
        v = [float(x) for x in num.findall(dd)]; xs += v[0::2]; ys += v[1::2]
    return min(xs), min(ys), max(xs), max(ys)
# harf indekslari: belgili -> belgisiz
BASE = {0:0, 2:1, 4:2, 7:3, 10:5, 12:6, 15:7, 17:8, 19:10, 21:11, 22:12, 25:14, 27:15, 29:16, 32:17}
MARK_OF = {1:0, 3:2, 5:4, 6:4, 8:7, 11:10, 13:12, 14:12, 16:15, 20:19, 23:22, 26:25, 28:27, 30:29, 31:29, 33:32}
LIG = {3: 2, 17: 16}            # ra ligatura ičida (kaf indeksli glif)
def word_bare(i): return 0 if i <= 3 else 1 if i <= 8 else 2 if i <= 12 else 3
def offsets(G, G3, gz1, gz4, G1=None):
    G1 = G if G1 is None else G1
    # belgisiz glif indeksi -> x siljişi. ذ "ك" ga ulanmaydi: ذ dan öngdagi qism (ف ذ / م ذ) öngga suriladi.
    off = {}
    for i in range(18):
        w = word_bare(i)
        x = [G1 + G + G3, G + G3, G3, 0][w]
        if w in (0, 1, 2): x += gz4
        if w == 3 and i in (14, 15): x += gz4
        if w == 0 and i in (0, 1): x += gz1
        off[i] = x
    return off
def build(G=26, tweak=None, colored=False, G3=46, gz1=0, gz4=0, G1=None):
    tweak = tweak or {}
    OFF = offsets(G, G3, gz1, gz4, G1)
    bpos = {g['index']: g for g in bare}
    mpos = {g['index']: g for g in marked}
    parts = []
    for g in bare:
        if not g['d']: continue
        parts.append(('b', g['index'], shift(g['d'], OFF[g['index']], 0)))
    for mi, bi in MARK_OF.items():
        m = mpos[mi]; b = mpos[bi]
        tb = BASE[bi]
        if tb in LIG: tb_g = bpos[LIG[tb]]; ref = b; key = LIG[tb]
        elif tb in (2, 16):
            tb_g = bpos[tb]; ra = mpos[bi + 3]; ref = {'x': ra['x'], 'y': ra['y']}; key = tb
        else: tb_g = bpos[tb]; ref = b; key = tb
        ox, oy = m['x'] - ref['x'], m['y'] - ref['y']
        nx, ny = tb_g['x'] + ox, tb_g['y'] + oy
        tx, ty = tweak.get(mi, (0, 0))
        dx = nx - m['x'] + OFF[key] + tx
        dy = -(ny - m['y']) + ty
        parts.append(('m', mi, shift(m['d'], dx, dy)))
    return parts
def svg(parts, colored=False, pad=8):
    b = bbox([p[2] for p in parts])
    vb = f"{b[0]-pad:.0f} {b[1]-pad:.0f} {b[2]-b[0]+2*pad:.0f} {b[3]-b[1]+2*pad:.0f}"
    if colored:
        PAL = ['#E0B455', '#E8A08C', '#F3EEDD', '#9DB4FF']
        body = ''.join(f"<path fill='{PAL[i % 4] if k=='b' else '#7FD3C8'}' d='{d}'/>" + (f"<text x='{bbox([d])[0]:.0f}' y='{bbox([d])[1]-1:.0f}' font-size='7' fill='#fff'>{i}</text>" if k=='m' else '') for k, i, d in parts)
        return f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='{vb}' style='width:100%;height:auto;background:#0E1D45'>{body}</svg>"
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><path fill="currentColor" d="{"".join(p[2] for p in parts)}"/></svg>\n'
if __name__ == '__main__':
    cfg = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}
    tw = {int(k): v for k, v in cfg.get('tw', {}).items()}
    parts = build(cfg.get('G', 26), tw, gz1=cfg.get('gz1', 0), gz4=cfg.get('gz4', 0), G1=cfg.get('G1'))
    if cfg.get('final'):
        pathlib.Path('oyat-sulus-qator.svg').write_text(svg(parts)); print('saved')
    else:
        html = "<!doctype html><meta charset=utf-8><body style='margin:0;background:#222'>" + svg(parts, True)
        pathlib.Path(cfg.get('out', '_sulus-preview.html')).write_text(html); print('ok')
