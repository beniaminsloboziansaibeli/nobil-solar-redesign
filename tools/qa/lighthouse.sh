#!/bin/sh
# Lighthouse (task 5.2): mobile + desktop for the main page types → JSON in $OUT + one summary line each
# (performance/accessibility/best-practices/seo, LCP, CLS, TBT, TTFB). Lighthouse outside the repo: npm i lighthouse@12.8.2 in $PW_DIR.
#   PW_DIR=~/pw BASE=http://nobil-local.local OUT=/tmp/lh sh tools/qa/lighthouse.sh [path …]
# Local numbers lack HTTPS, HTTP/2 and cache headers (best practices 79, SEO 66 = noindex) — rerun on staging.
BASE=${BASE:-http://nobil-local.local}; OUT=${OUT:-/tmp/nobil-lighthouse}; mkdir -p "$OUT"
PATHS=${*:-"/ /photovoltaik/ /warmepumpen/ /stromspeicher/ /kontakt/ /quiz/ /projects/ /project/bobingen/ /blog/ /blog/photovoltaik-mit-oder-ohne-speicher/ /uber-uns/ /photovoltaik-munchen/"}
for p in $PATHS; do
  s=$(echo "$p" | sed 's#^/##; s#/$##; s#/#_#g'); [ -z "$s" ] && s=home
  for mode in mobile desktop; do
    extra=""; [ $mode = desktop ] && extra="--preset=desktop"
    "$PW_DIR/node_modules/.bin/lighthouse" "$BASE$p" $extra --quiet --chrome-flags="--headless=new" --output=json --output-path="$OUT/$s-$mode.json" >/dev/null 2>&1
    node -e "const r=require('$OUT/$s-$mode.json'),c=r.categories,a=r.audits;console.log('$mode','$p',['performance','accessibility','best-practices','seo'].map(k=>Math.round(c[k].score*100)).join('/'),'LCP',a['largest-contentful-paint'].displayValue,'CLS',a['cumulative-layout-shift'].displayValue,'TBT',a['total-blocking-time'].displayValue)"
  done
done
