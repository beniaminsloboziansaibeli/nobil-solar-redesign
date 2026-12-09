#!/usr/bin/env bash
# Convert source images into web-ready AVIF + WebP (reusable when real photos arrive).
# Usage: tools/optimize-images.sh <max-width> <src-image> <dest-path-without-extension>
#   e.g. tools/optimize-images.sh 1600 _backup/uploads/2025/11/x.png src/assets/images/products/pv-module
# SVG sources are copied as-is (dest + .svg). Images narrower than max-width are not upscaled.
# Requires: sips (macOS), avifenc (brew install libavif), cwebp (brew install webp).
set -euo pipefail

max="$1" src="$2" dest="$3"
mkdir -p "$(dirname "$dest")"

if [[ "$src" == *.svg ]]; then
  cp "$src" "$dest.svg"
  echo "$dest.svg"
  exit 0
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
png="$tmp/in.png"
sips -s format png "$src" --out "$png" >/dev/null
width="$(sips -g pixelWidth "$png" | awk '/pixelWidth/ {print $2}')"
if (( width > max )); then sips --resampleWidth "$max" "$png" >/dev/null; fi

avifenc --speed 6 --jobs all -q 62 --qalpha 80 "$png" "$dest.avif" >/dev/null
cwebp -quiet -m 6 -q 80 -alpha_q 90 "$png" -o "$dest.webp"
echo "$dest.avif $(( $(wc -c < "$dest.avif") / 1024 )) KB · $dest.webp $(( $(wc -c < "$dest.webp") / 1024 )) KB"
