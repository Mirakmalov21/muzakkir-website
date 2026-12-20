#!/bin/sh
# Ulaşiş rasmini (public/og.jpg, 1200×630) og.html dan Chrome bilan çizadi.
# Işlatiş: website papkasidan  sh tools/og/render.sh
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
# Sulus oyat SVG'sini sahifaga joylaymiz (saytdagi faylning özi)
python3 -I - og.html ../../src/assets/oyat-sulus.svg _og.html <<'PY'
import sys, pathlib
html = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
svg = pathlib.Path(sys.argv[2]).read_text(encoding='utf-8')
pathlib.Path(sys.argv[3]).write_text(html.replace('<!--SULUS-->', svg), encoding='utf-8')
PY
PROFILE="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$PWD/_og.png" "file://$PWD/_og.html" 2>/dev/null
# JPEG: WhatsApp 300 KB dan katta rasmni körsatmasligi mumkin
sips -s format jpeg -s formatOptions 90 _og.png --out ../../public/og.jpg >/dev/null
rm -rf "$PROFILE" _og.html _og.png
sips -g pixelWidth -g pixelHeight ../../public/og.jpg | tail -2
