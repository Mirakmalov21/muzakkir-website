#!/bin/sh
# Ulaşiş rasmlarini (public/og.jpg — inglizça, og-ar.jpg, og-tr.jpg, og-ru.jpg, og-uz.jpg; 1200×630) og.html dan Chrome bilan çizadi.
# Sarlavha matnlari saytning özidan olinadi: src/i18n/<til>.ts → hero.title va hero.titleAccent.
# Işlatiş: website papkasidan  sh tools/og/render.sh        (yoki faqat bittasi: sh tools/og/render.sh ru)
set -e
cd "$(dirname "$0")"
ROOT="$(cd ../.. && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
LANGS="${*:-en ar tr ru uz}"
for L in $LANGS; do
  OUT=og-$L.jpg; [ "$L" = en ] && OUT=og.jpg
  DIR=ltr; [ "$L" = ar ] && DIR=rtl
  # Node 22+ TypeScript faylni tuğridan-tuğri öqiy oladi
  TEXT="$(node --input-type=module -e "const d = (await import('$ROOT/src/i18n/$L.ts')).default; process.stdout.write(JSON.stringify([d.hero.title, d.hero.titleAccent]))" 2>/dev/null)"
  python3 -I - og.html ../../src/assets/oyat-sulus.svg _og.html "$L" "$DIR" "$TEXT" <<'PY'
import sys, json, pathlib, html as h
src, svg, out, lang, d, text = sys.argv[1:7]
title, accent = json.loads(text)
page = pathlib.Path(src).read_text(encoding='utf-8')
page = (page.replace('<!--SULUS-->', pathlib.Path(svg).read_text(encoding='utf-8'))
            .replace('<!--LANG-->', lang).replace('<!--DIR-->', d)
            .replace('<!--TITLE-->', h.escape(title)).replace('<!--ACCENT-->', h.escape(accent)))
pathlib.Path(out).write_text(page, encoding='utf-8')
PY
  PROFILE="$(mktemp -d)"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=3000 \
    --screenshot="$PWD/_og.png" "file://$PWD/_og.html" 2>/dev/null
  # JPEG: WhatsApp 300 KB dan katta rasmni körsatmasligi mumkin
  sips -s format jpeg -s formatOptions 90 _og.png --out "../../public/$OUT" >/dev/null
  rm -rf "$PROFILE" _og.html _og.png
  echo "$OUT  $(sips -g pixelWidth -g pixelHeight "../../public/$OUT" | awk '/pixel/{printf "%s ", $2}') $(wc -c < "../../public/$OUT" | tr -d ' ') B"
done
