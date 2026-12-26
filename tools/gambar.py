# Kecilkan hasil warna.py kepada img/render (penuh) dan img/render/kecil (galeri).
import sys, glob, os
from PIL import Image
s, d = sys.argv[1:3]; os.makedirs(d + '/kecil', exist_ok=True)
for f in sorted(glob.glob(s + '/*.jpg')):
    im = Image.open(f).convert('RGB'); n = os.path.basename(f); im.save(f'{d}/{n}', quality=86, optimize=True, progressive=True); im.resize((640, 360), Image.LANCZOS).save(f'{d}/kecil/{n}', quality=80, optimize=True)
