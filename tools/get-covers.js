// Downloads the real cover of each book into site/covers/. Those images belong to their
// publishers, so they are not kept in this repository.
const fs = require('node:fs'), path = require('node:path');
const OPEN_LIBRARY = {
  msmarvel: 11192633, runaways: 7480244, youngavengers: 536257, invincible: 844977, irredeemable: 7639895,
  watchmen: 7774899, yearone: 6462744, owls: 7249247, halloween: 7416663, batwoman: 6453401, thor: 8459964,
  supergirl: 13195853, surfer: 11933227, vision: 13291155, miracle: 14553304, raven: 8747183, blackhammer: 15121268,
  saga: 12679639, allstar: 14652411, daredevil: 8459957, hawkeye: 12739822,
};
const url = Object.fromEntries(Object.entries(OPEN_LIBRARY).map(([k, id]) => [k, `https://covers.openlibrary.org/b/id/${id}-L.jpg?default=false`]));
url.umbrella = 'https://covers.openlibrary.org/b/isbn/9781593079789-L.jpg?default=false';
for (const [k, isbn] of [['miles', '9780785197782'], ['widow', '9780785188193'], ['gcpd', '9781401220372']]) url[k] = `https://books.google.com/books/content?vid=ISBN${isbn}&printsec=frontcover&img=1&zoom=1&fife=w400-h650`;

(async () => {
  const dir = path.join(__dirname, '../site/covers'); fs.mkdirSync(dir, { recursive: true });
  let failed = 0;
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
