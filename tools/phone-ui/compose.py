"""Put a rendered phone UI onto a green-screen photo (S6 Energiemanagement hero).
Usage: python3 tools/phone-ui/compose.py <green-photo.png> <ui.png> <out.png>
1. Render the UI (tools/phone-ui/energiefluss.html) at 390x847 @2x:
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=390,847 \
     --force-device-scale-factor=2 --virtual-time-budget=2000 --screenshot=ui.png "file://$PWD/tools/phone-ui/energiefluss.html"
2. Finds the #00FF00 screen, fits its 4 edges (robust line fit), warps the UI onto that quad (ffmpeg perspective)
   and keys the green out of the photo, so fingers over the screen stay in front.
Needs ffmpeg."""
import json, subprocess, sys, tempfile, os

src, ui, out = sys.argv[1:4]
W, H = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                                '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip().split(','))
raw = os.path.join(tempfile.mkdtemp(), 'g.rgb')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', raw], check=True)
d = open(raw, 'rb').read()

L, R, T, B, pts = {}, {}, {}, {}, []
for y in range(H):
    for x in range(W):
        i = (y * W + x) * 3
        if d[i + 1] > 180 and d[i] < 140 and d[i + 2] < 140:
            pts.append((x, y)); L[y] = min(L.get(y, W), x); R[y] = max(R.get(y, -1), x)
            T[x] = min(T.get(x, H), y); B[x] = max(B.get(x, -1), y)
tl = min(pts, key=lambda p: p[0] + p[1]); br = max(pts, key=lambda p: p[0] + p[1])
tr = max(pts, key=lambda p: p[0] - p[1]); bl = max(pts, key=lambda p: p[1] - p[0])

def fit(pairs):  # v = a*u + b, dropping outliers (fingers over the edge)
    for _ in range(3):
        n = len(pairs); su = sum(p[0] for p in pairs); sv = sum(p[1] for p in pairs)
        a = (n * sum(p[0] * p[1] for p in pairs) - su * sv) / (n * sum(p[0] ** 2 for p in pairs) - su * su); b = (sv - a * su) / n
        res = [abs(p[1] - (a * p[0] + b)) for p in pairs]; med = sorted(res)[len(res) // 2]
        pairs = [p for p, r in zip(pairs, res) if r <= max(2, 3 * med)]
    return a, b
mid = lambda lo, hi: range(int(lo + (hi - lo) * .2), int(hi - (hi - lo) * .2))
left = fit([(y, L[y]) for y in mid(tl[1], bl[1]) if y in L]); right = fit([(y, R[y]) for y in mid(tr[1], br[1]) if y in R])
top = fit([(x, T[x]) for x in mid(tl[0], tr[0]) if x in T]); bot = fit([(x, B[x]) for x in mid(bl[0], br[0]) if x in B])
def cross(xe, ye):
    y = (ye[0] * xe[1] + ye[1]) / (1 - ye[0] * xe[0]); return xe[0] * y + xe[1], y
C = [cross(left, top), cross(right, top), cross(right, bot), cross(left, bot)]
cx = sum(p[0] for p in C) / 4; cy = sum(p[1] for p in C) / 4
tl, tr, br, bl = [(cx + (x - cx) * 1.012, cy + (y - cy) * 1.006) for x, y in C]  # cover the anti-aliased rim
pp = ':'.join(f'{v:.1f}' for v in [*tl, *tr, *bl, *br])
fc = (f'[1:v]scale={W}:{H},format=rgba,perspective={pp}:sense=destination:eval=init[ui];'
      f'[0:v]format=rgba,chromakey=color=0x00ff00:similarity=0.22:blend=0.06,despill=type=green[ph];'
      f'[ui][ph]overlay=0:0:format=auto,format=rgb24')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-i', ui, '-filter_complex', fc, '-frames:v', '1', out], check=True)
print('screen corners', [tuple(round(v) for v in p) for p in C], '→', out)
