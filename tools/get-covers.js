// Downloads the real cover of each book into site/covers/. Those images belong to their
// publishers, so they are not kept in this repository.
const fs = require('node:fs'), path = require('node:path');
const OPEN_LIBRARY = {
  msmarvel: 11192633, runaways: 7480244, youngavengers: 536257, invincible: 844977, irredeemable: 7639895,
  watchmen: 7774899, yearone: 6462744, owls: 7249247, halloween: 7416663, batwoman: 6453401, thor: 8459964,
  supergirl: 13195853, surfer: 11933227, vision: 13291155, miracle: 14553304, raven: 8747183, blackhammer: 15121268,
  saga: 12679639, allstar: 14652411, daredevil: 8459957, hawkeye: 12739822,
  asm: 8548473, ultimate: 535551, blue: 535727, bnd: 13522253, spencer: 8813298, hickman: 14841591, gwen: 9934860, redson: 15272201,
  tomorrow: 798140, kingdom: 798157, ddmiller: 13454865, fear: 535417, yellow: 535599, guardian: 535513, ddbendis: 535645,
  astonishing: 13900965, housex: 9409849, wolverine: 8459970, panther: 8185377, winter: 15271645, moonknight: 8459726,
  wonder: 7861362, hush: 7272035, joke: 2737891, extremis: 13826903, lantern: 12188121,
  bookofdoom: 536360, sw84: 536175, newav: 8459928, time: 12575200, secretwars: 8460133, doom: 13857149, avworld: 8459958, ff: 8812887,
  defenders: 14571742, jessica: 12186679, ironfist: 1464868, phoenix: 536343, jl: 15270947, flash: 12996351, titans: 798818,
  nightwing: 12649586, radiant: 14553230, spawn: 7770912, walking: 844763, hellboy: 6327883,
  absbat: 15113626, birthright: 748915, capmarvel: 8460057, children: 12705637, civil: 536325, darkknight: 798170, deadpool: 12179087, descender: 12649533, farsector: 12788841, frontier: 15271587, gauntlet: 536403, godloves: 2626170, gotg: 8459457, harleen: 12649860, hulk: 8813267, identity: 749089, locke: 6671226, marvels: 950586, mirror: 12903997, monstress: 8746080, newx: 535573, oath: 1464808, oldlogan: 8459439, once: 10840859, papergirls: 10456615, planethulk: 1464815, redhood: 14822258, ronin: 12410259, smashes: 15270250, squirrel: 8460109, truth: 10833148, ultimates: 950581, whiteknight: 15270265,
};
const url = Object.fromEntries(Object.entries(OPEN_LIBRARY).map(([k, id]) => [k, `https://covers.openlibrary.org/b/id/${id}-L.jpg?default=false`]));
url.umbrella = 'https://covers.openlibrary.org/b/isbn/9781593079789-L.jpg?default=false';
for (const [k, isbn] of [['miles', '9780785197782'], ['widow', '9780785188193'], ['gcpd', '9781401220372'], ['zdarsky', '9781302914981'], ['dofp', '9780785164531'], ['fullcircle', '9781419761676']]) url[k] = `https://books.google.com/books/content?vid=ISBN${isbn}&printsec=frontcover&img=1&zoom=1&fife=w400-h650`;

(async () => {
  const dir = path.join(__dirname, '../site/covers'); fs.mkdirSync(dir, { recursive: true });
  let failed = 0;
  // Publishers' logos: from Wikimedia where it has them, otherwise from the publisher's own site.
  const wiki = 'https://upload.wikimedia.org/wikipedia/', LOGOS = { 'marvel.svg': wiki + 'commons/b/b9/Marvel_Logo.svg', 'dc.svg': wiki + 'commons/7/71/DC_Comics_2024.svg', 'idw.svg': wiki + 'commons/9/94/IDW_Publishing_logo_2025.svg', 'darkhorse.svg': wiki + 'en/f/f8/Dark_Horse_Comics_logo.svg', 'image.png': 'https://imagecomics.com/assets/img/image-comics-logo.png', 'boom.webp': 'https://www.boom-studios.com/wp-content/uploads/2023/02/boom-logo-header.webp' };
  const logos = path.join(__dirname, '../site/logos'); fs.mkdirSync(logos, { recursive: true });
  for (const [f, u] of Object.entries(LOGOS)) {
    if (fs.existsSync(path.join(logos, f))) continue;
    try { const r = await fetch(u); if (!r.ok) throw new Error(`status ${r.status}`); fs.writeFileSync(path.join(logos, f), Buffer.from(await r.arrayBuffer())); } catch (e) { console.error(`${f}: ${e.message}. Wikimedia limits downloads, so try again later.`); }
    await new Promise(ok => setTimeout(ok, 2000));
  }
  for (const [k, u] of Object.entries(url)) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(20000) }), b = Buffer.from(await r.arrayBuffer());
      if (!r.ok || !/^image\//.test(r.headers.get('content-type') ?? '') || b.length < 3000) throw new Error(`status ${r.status}`);
      fs.writeFileSync(path.join(dir, `${k}.jpg`), b);
    } catch (e) { failed++; console.error(`${k}: ${e.message}`); }
  }
  console.log(`${Object.keys(url).length - failed} covers downloaded, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
})();
