# Converts a generated 3D topic icon (white background) into the two WebP sizes the site uses.
# Usage: python3 lib/topic-art.py <source image> <category slug>
import sys
from PIL import Image
import numpy as np
src, slug = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
mn = a.min(axis=2, keepdims=True)
# near-white pixels are pushed to pure white so the picture has no visible box on a white card
t = np.clip((mn - 236) / 14, 0, 1)
a = a * (1 - t) + 255 * t
im = Image.fromarray(a.astype(np.uint8))
for size, suffix in ((420, ''), (140, '-s')):
    t2 = im.copy(); t2.thumbnail((size, size), Image.LANCZOS)
    t2.save(f'src/assets/topics/{slug}-3d{suffix}.webp', 'WEBP', quality=84, method=6)
print('ok', slug)
