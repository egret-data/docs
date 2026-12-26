#!/usr/bin/env python3
"""Shrink screenshots without visible loss: a 256-colour palette picked by libimagequant (needs Pillow with it).

Usage: python3 scripts/shrink-png.py <file.png> …
A file is only replaced when the result is smaller and no pixel area drifts (mean error under 1 of 255).
"""
import io, os, sys
from PIL import Image, ImageChops, ImageStat

for path in sys.argv[1:]:
    before = os.path.getsize(path)
    im = Image.open(path).convert('RGB')
    q = im.quantize(256, method=Image.Quantize.LIBIMAGEQUANT, dither=Image.Dither.FLOYDSTEINBERG)
    err = max(ImageStat.Stat(ImageChops.difference(im, q.convert('RGB'))).mean)
    buf = io.BytesIO()
    q.save(buf, 'PNG', optimize=True)
    keep = err < 1 and buf.tell() < before
    if keep:
        with open(path, 'wb') as f:
            f.write(buf.getvalue())
    print(f'{path} {im.width}x{im.height} {before // 1024}K -> {(buf.tell() if keep else before) // 1024}K err={err:.2f}{"" if keep else " kept"}')
