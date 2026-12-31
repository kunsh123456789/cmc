"""Packs every book cover into a few sheets for the comic wall, and writes site/sheets.js, which says what is where.

Run it after get-covers.py. An artifact can hold 512 files, so the wall can't have a small file for each cover.
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

SITE = Path(__file__).parent.parent / 'site'
COLS, ROWS = 6, 4          # the sharp sheets
# The moving strip on Home: five rows of fifteen, mixed so colours and publishers sit apart.
STRIP = '''
yearone lifestory invincible abswonder deadpool saga joker thor pilgrim blackest gwen akira hulk supergirl sincity
absbat msmarvel spawn worldsfinest wolverine sandman miles flash hellboy gauntlet harleycity monstress venom allstar mutantgenesis
watchmen housex papergirls superior nightwing vader children hawkeye crisis surtur wicdiv threejokers panther shazam gogo
civil jokerwar astonishing locke metal carnage lantern umbrella secretwars deathsuperman turtles ultimates zeroyear chew blue
daredevil trench kingblack walking kingdom phoenix swamp vision murderfalcon hush gotg outlaw dofp sonic marvels
'''.split()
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
    assert len(set(STRIP)) == 75 and not set(STRIP) - set(ids), set(STRIP) - set(ids)
    sheet(STRIP, 15, 5, 220, 330, 'wall-strip.webp', 76)
    tall = -(-len(ids) // TINY)
    sheet(ids, TINY, tall, 50, 75, 'wall-tiny.webp', 70)
    (SITE / 'sheets.js').write_text(
        '// Made by tools/make-wall.py: where each cover sits on the sheets for the comic wall.\n'
        f'globalThis.P1.sheets = {{ cols: {COLS}, rows: {ROWS}, tiny: [{TINY}, {tall}], strip: {json.dumps(" ".join(STRIP))}.split(" "), ids: {json.dumps(" ".join(ids))}.split(" ") }};\n')
    print(f'{len(ids)} covers on {-(-len(ids) // size)} sheets')
