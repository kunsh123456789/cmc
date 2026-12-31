"""Packs every book cover into a few sheets for the comic wall, and writes site/sheets.js, which says what is where.

Run it after get-covers.py. An artifact can hold 512 files, so the wall can't have a small file for each cover.
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

SITE = Path(__file__).parent.parent / 'site'
COLS, ROWS = 6, 4          # the sharp sheets
TINY = 16                  # columns in the one small sheet that shows first


def sheet(ids, cols, rows, w, h, out, quality):
    page = Image.new('RGB', (cols * w, rows * h), '#1C1A3C')
    for i, name in enumerate(ids):
        cover = ImageOps.fit(Image.open(SITE / 'covers' / f'{name}.jpg').convert('RGB'), (w, h), Image.LANCZOS)
        page.paste(cover, (i % cols * w, i // cols * h))
    page.save(SITE / 'covers' / out, quality=quality, method=6)


if __name__ == '__main__':
    ids = sorted(p.stem for p in (SITE / 'covers').glob('*.jpg') if not p.stem.startswith('free-'))
    for old in (SITE / 'covers').glob('wall-*.webp'):
        old.unlink()
    size = COLS * ROWS
    for n in range(0, len(ids), size):
        sheet(ids[n:n + size], COLS, ROWS, 300, 450, f'wall-{n // size}.webp', 80)
    tall = -(-len(ids) // TINY)
    sheet(ids, TINY, tall, 50, 75, 'wall-tiny.webp', 70)
    (SITE / 'sheets.js').write_text(
        '// Made by tools/make-wall.py: where each cover sits on the sheets for the comic wall.\n'
        f'globalThis.P1.sheets = {{ cols: {COLS}, rows: {ROWS}, tiny: [{TINY}, {tall}], ids: {json.dumps(" ".join(ids))}.split(" ") }};\n')
    print(f'{len(ids)} covers on {-(-len(ids) // size)} sheets')
