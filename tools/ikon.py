"""Ganti ikon bawaan Capacitor dengan www/icons/icon-512.png."""
import os, shutil
from PIL import Image

src = Image.open('www/icons/icon-512.png').convert('RGBA')
res = 'android/app/src/main/res'
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    img = src.resize((s, s), Image.LANCZOS)
    for n in ('ic_launcher', 'ic_launcher_round'):
        img.save(f'{res}/mipmap-{d}/{n}.png')
# hapus ikon adaptif bawaan agar PNG di atas yang dipakai
shutil.rmtree(f'{res}/mipmap-anydpi-v26', ignore_errors=True)
print('Ikon diganti')
