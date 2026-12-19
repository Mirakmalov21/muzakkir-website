# Bir rangli (ton-ustida-ton) yashil naqş: klassik 8 qirrali yulduz va xoç panjarasi.
# Fon Muzakkir yaşili, yulduzlar sal oçroq, çiziqlar ingiçka — rangli bezaksiz, sokin.
import math, sys, pathlib
T = 200.0
R = T / (2 * math.sqrt(2))
RIN = R * math.cos(math.pi / 4) / math.cos(math.pi / 8)
def star(cx, cy, Ro, Ri):
    pts = []
    for i in range(16):
        a = math.radians(i * 22.5)
        r = Ro if i % 2 == 0 else Ri
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return 'M' + 'L'.join(f"{x:.2f} {y:.2f}" for x, y in pts) + 'Z'
def octagon(cx, cy, r):
    pts = [(cx + r * math.cos(math.radians(22.5 + 45 * k)), cy + r * math.sin(math.radians(22.5 + 45 * k))) for k in range(8)]
    return 'M' + 'L'.join(f"{x:.2f} {y:.2f}" for x, y in pts) + 'Z'
def tile(bg, fill, line, inner, op_line=1.0):
    stars = [(0, 0), (T, 0), (0, T), (T, T), (T / 2, T / 2)]
    crosses = [(T / 2, 0), (0, T / 2), (T, T / 2), (T / 2, T)]
    s_out = ''.join(star(x, y, R, RIN) for x, y in stars)
    s_in = ''.join(star(x, y, R - 10, RIN - 7) for x, y in stars)
    s_core = ''.join(star(x, y, R * 0.34, R * 0.34 * RIN / R) for x, y in stars)
    oc = ''.join(octagon(x, y, R * 0.16) for x, y in crosses)
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{T:g}' height='{T:g}' viewBox='0 0 {T:g} {T:g}'>"
            f"<rect width='{T:g}' height='{T:g}' fill='{bg}'/>"
            f"<path d='{s_out}' fill='{fill}'/>"
            f"<path d='{s_out}' fill='none' stroke='{line}' stroke-width='2.2'/>"
            f"<path d='{s_in}' fill='none' stroke='{inner}' stroke-width='1.4'/>"
            f"<path d='{s_core}' fill='none' stroke='{inner}' stroke-width='1.4'/>"
            f"<path d='{oc}' fill='none' stroke='{inner}' stroke-width='1.4'/>"
            f"</svg>\n")
if __name__ == '__main__':
    # Variantlar: yashil (oyat bölimi, --emerald-deep) va tun (Maxfiylik, --night).
    VARIANTS = {
        'yashil': dict(bg='#06452F', fill='#084C35', line='#11603F', inner='#0C5639'),
        'tun': dict(bg='#102820', fill='#132E25', line='#1E4033', inner='#18372C'),
        'krem': dict(bg='#FFF8EE', fill='#FDF3E4', line='#EEDDC0', inner='#F5E8D2'),
    }
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'naqsh-yashil.svg')
    variant = sys.argv[2] if len(sys.argv) > 2 else 'yashil'
    out.write_text(tile(**VARIANTS[variant]))
    print(out, variant)
