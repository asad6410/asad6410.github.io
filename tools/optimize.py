#!/usr/bin/env python3
"""Convert new portfolio images to WebP (full + thumbnail) and register their sizes.
Usage:  pip install pillow   then   python tools/optimize.py path/to/new-images
Output: assets/portfolio/<name>.webp, assets/portfolio/thumbs/<name>.webp, js/sizes.js updated."""
import sys, os, re, json
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out, sf = os.path.join(root, 'assets/portfolio'), os.path.join(root, 'js/sizes.js')
os.makedirs(out + '/thumbs', exist_ok=True)
sizes = json.loads(re.search(r'=(\{.*\});', open(sf).read(), re.S).group(1)) if os.path.exists(sf) else {}
for f in sorted(os.listdir(sys.argv[1])):
    if not f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.avif')): continue
    n = os.path.splitext(f)[0].replace(' ', '-').lower(); im = Image.open(os.path.join(sys.argv[1], f)); im.load()
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB'); w, h = im.size
    full = im.copy(); full.thumbnail((1800, 1800)); full.save(f'{out}/{n}.webp', 'WEBP', quality=82, method=6)
    th = im.copy(); th.thumbnail((800, 99999)); th.save(f'{out}/thumbs/{n}.webp', 'WEBP', quality=78, method=6)
    sizes[n + '.webp'] = [w, h]; print('ok', n + '.webp')
open(sf, 'w').write('window.IMG_SIZES=' + json.dumps(sizes, separators=(',', ':')) + ';\n')
