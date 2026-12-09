#!/bin/sh
# Renders the e-mail signature images (PNG, 2×) into src/assets/email/ with headless Chrome:
#   banner.jpg (dark) · banner-light.jpg · logo.png · facebook.png · instagram.png · youtube.png
# Needs tools/email-signature/src/{pv-haus,speicher,waermepumpe}.png (sips -s format png from src/assets/images/services/*.webp —
# headless Chrome does not draw WebP).
set -e
cd "$(dirname "$0")/../.."
dir=tools/email-signature; out=src/assets/email
mkdir -p "$out"
tmp="$(mktemp -d)"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
shot() { # page query width height outfile
  "$chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 \
    --default-background-color=00000000 --window-size="$3,$4" --virtual-time-budget=3000 \
    --user-data-dir="$tmp/profile" --screenshot="$out/$5" "file://$PWD/$dir/$1?$2" 2>/dev/null
}
shot banner.html v=dark 600 170 banner.png
shot banner.html v=light 600 170 banner-light.png
shot icons.html i=logo 122 36 logo.png
for i in facebook instagram youtube; do shot icons.html i=$i 24 24 $i.png; done
for b in banner banner-light; do # JPEG: ~80 KB instead of ~290 KB PNG (mail weight)
  sips -s format jpeg -s formatOptions 82 "$out/$b.png" --out "$out/$b.jpg" >/dev/null && rm "$out/$b.png"
done
rm -rf "$tmp"
ls -la "$out"
