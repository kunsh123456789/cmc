"""Downloads the covers in covers.json, and the publishers' logos, into site/. Needs Pillow.

Each cover is saved twice: covers/ for shelves and covers/big/ for the places that show it large.
The pictures belong to their publishers, so they are not kept in this repository.
"""
import io, json, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
SITE = HERE.parent / 'site'
LOGOS = {
    "marvel.svg": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg",
    "dc.svg": "https://upload.wikimedia.org/wikipedia/commons/7/71/DC_Comics_2024.svg",
    "idw.svg": "https://upload.wikimedia.org/wikipedia/commons/9/94/IDW_Publishing_logo_2025.svg",
    "darkhorse.svg": "https://upload.wikimedia.org/wikipedia/en/f/f8/Dark_Horse_Comics_logo.svg",
    "image.png": "https://imagecomics.com/assets/img/image-comics-logo.png",
    "boom.webp": "https://www.boom-studios.com/wp-content/uploads/2023/02/boom-logo-header.webp"
}


def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Referer': 'https://www.webtoons.com/' if 'pstatic' in url else ''})
    with urllib.request.urlopen(request, timeout=30) as r:
        return r.read()


def cover(item):
    name, url = item
    try:
        image = Image.open(io.BytesIO(fetch(url))).convert('RGB')
        for folder, width, quality in (('covers', 440, 82), ('covers/big', 1000, 84)):
            out = SITE / folder / f'{name}.jpg'
            out.parent.mkdir(parents=True, exist_ok=True)
            w = min(width, image.width)
            image.resize((w, round(image.height * w / image.width)), Image.LANCZOS).save(out, quality=quality, optimize=True, progressive=True)
        return None
    except Exception as e:
        return f'{name}: {e}'


if __name__ == '__main__':
    covers = json.loads((HERE / 'covers.json').read_text())
    if sys.argv[1:]:
        covers = {k: covers[k] for k in sys.argv[1:]}
    with ThreadPoolExecutor(5) as pool:
        failed = [e for e in pool.map(cover, covers.items()) if e]
    (SITE / 'logos').mkdir(exist_ok=True)
    for name, url in LOGOS.items():
        if not (SITE / 'logos' / name).exists():
            try:
                (SITE / 'logos' / name).write_bytes(fetch(url))
            except Exception as e:  # Wikimedia limits downloads, so a later try may work
                failed.append(f'{name}: {e}')
            time.sleep(2)
    print(f'{len(covers)} covers, {len(failed)} problems', *failed, sep='\n')
    sys.exit(bool(failed))
