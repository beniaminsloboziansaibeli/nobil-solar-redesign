#!/bin/sh
# Renders tools/og/og-card.html → src/assets/images/og/nobil-solar-share.jpg (1200×630, JPEG) with headless Chrome + sips.
# `render.sh offer`: tools/og/og-offer.html → src/assets/images/og/nobil-7-tage-share.jpg (year-end offer, DRAFT offer-7-tage).
set -e
cd "$(dirname "$0")/../.."
tmp="$(mktemp -d)"
src=og-card.html; out=nobil-solar-share.jpg
if [ "$1" = offer ]; then src=og-offer.html; out=nobil-7-tage-share.jpg; fi
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 \
  --user-data-dir="$tmp/profile" --screenshot="$tmp/og.png" "file://$PWD/tools/og/$src" 2>/dev/null
sips -s format jpeg -s formatOptions 85 "$tmp/og.png" --out src/assets/images/og/$out >/dev/null
rm -rf "$tmp"
ls -la src/assets/images/og/$out
sips -g pixelWidth -g pixelHeight src/assets/images/og/$out | tail -2
