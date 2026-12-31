const { test } = require('node:test');
const assert = require('node:assert/strict');
for (const f of ['data', 'library', 'covers', 'engine', 'art']) require(`../site/${f}.js`);
const P = globalThis.P1;
const start = (...picks) => { const s = P.fresh(); s.picks = picks; P.startPath(s); return s; };

test('catalogue is complete and consistent', () => {
  const onPaths = Object.values(P.paths).flatMap(p => p.books);
  assert.ok(onPaths.every(id => P.books[id]));
  assert.deepEqual([...P.scenes].sort(), [...onPaths].sort());
  assert.deepEqual(Object.keys(P.palette).sort(), [...onPaths].sort());
  for (const p of Object.values(P.paths)) assert.equal(p.books.length, 5);
  for (const t of P.titles) for (const [id, w, why] of t.recs) assert.ok(P.books[id] && w && why, t.id);
  for (const id of onPaths) for (const [f, n] of P.reviews[id]) assert.ok(P.friends[f] && n <= 5);
  for (const [f, x] of Object.entries(P.friends)) assert.ok(P.reviews[x.start].some(r => r[0] === f), `${f} reviewed their first book`);
});

test('one title leads to its strongest book, first on a five-book path', () => {
  const s = start('arkham');
  assert.equal(P.current(s), 'owls');
  assert.equal(s.order.length, 5);
  assert.equal(P.reason(s, 'owls').title, 'Batman: Arkham');
});

test('titles that agree outweigh one that does not', () => {
  assert.equal(P.current(start('hawkeye', 'batman22', 'arkham')), 'halloween');
});

test('skip before reading changes the start; skip later moves the book to the end', () => {
  const s = start('spiderverse');
  assert.equal(P.skip(s), 'msmarvel');
  P.finish(s, 'msmarvel', 5, '');
  const was = P.current(s);
  P.skip(s);
  assert.equal(s.order.at(-1), was);
  assert.notEqual(P.current(s), was);
});

test('skipping forever always leaves a suggestion', () => {
  const s = start('thor');
  for (let i = 0; i < 80; i++) assert.ok(P.skip(s));
});

test('reviews carry no text until the book is finished', () => {
  const s = start('spiderverse');
  const locked = P.reviewsFor(s, 'miles');
  assert.equal(locked.locked, true);
  for (const [, , line] of P.reviews.miles) assert.ok(!JSON.stringify(locked).includes(line));
  P.finish(s, 'miles', 4, 'Loved it');
  assert.equal(P.reviewsFor(s, 'miles').items.length, 2);
  assert.equal(P.reviewsFor(s, 'msmarvel').locked, true);
});

test('finishing needs a rating, and every book can be finished', () => {
  const s = start('widow');
  assert.throws(() => P.finish(s, 'widow', 0, ''));
  let n = 0, id;
  while ((id = P.current(s) ?? P.startPath(s))) { P.finish(s, id, 3, ''); n++; }
  assert.equal(n, 25);
  assert.equal(s.top.length, 4);
});

test('year review counts only that year', () => {
  const s = start('invincible');
  P.finish(s, 'invincible', 4, '', +new Date(2025, 5, 1));
  P.finish(s, 'umbrella', 5, '', +new Date(2026, 5, 1));
  const y = P.year(s, 2026);
  assert.deepEqual(y.ids, ['umbrella']);
  assert.equal(y.issues, 6);
});

test('restore survives damaged or outdated data', () => {
  for (const bad of [null, '', '{', '[]', '{"v":9}', '{"v":1,"picks":5,"done":{"nope":{}},"order":["x"]}']) assert.deepEqual(P.restore(bad), P.fresh());
  const s = start('superman');
  P.finish(s, 'allstar', 5, 'Yes');
  assert.deepEqual(P.restore(JSON.stringify(s)), s);
});

test('each book remembers its screen, and older saves land in the right place', () => {
  const s = start('hawkeye');
  assert.equal(P.stepOf(s, 'hawkeye'), 'meet');
  s.step.hawkeye = 'get';
  assert.equal(P.stepOf(P.restore(JSON.stringify(s)), 'hawkeye'), 'get');
  delete s.step; s.progress.hawkeye = 2;
  assert.equal(P.stepOf(P.restore(JSON.stringify(s)), 'hawkeye'), 'reading');
  const r = P.restore(JSON.stringify(s));
  P.finish(r, 'hawkeye', 4, '');
  assert.equal(P.stepOf(r, 'hawkeye'), 'done');
});

test('every cover entry is a real book with an image file', () => {
  const fs = require('node:fs'), path = require('node:path');
  const have = fs.readdirSync(path.join(__dirname, '../site')).includes('covers'); // downloaded separately
  for (const [id, file] of Object.entries(P.photos)) {
    assert.ok(P.books[id], id);
    if (have) assert.ok(fs.existsSync(path.join(__dirname, '../site', file)), file);
  }
});

test('characters, teams and reading orders only name books we have', () => {
  const ok = (ids, where) => { for (const id of ids) assert.ok(P.books[id], `${where}: ${id}`); assert.equal(new Set(ids).size, ids.length, where); };
  for (const [k, c] of Object.entries(P.characters)) ok(c.books, k);
  for (const g of P.guides) { ok(P.booksIn(g), g.id); assert.ok(g.about || (g.video && g.who && P.videoUrl(g.url) === g.url), g.id); }
  for (const [k, p] of Object.entries(P.publishers)) {
    const inTeams = new Set(Object.values(p.teams).flatMap(t => t.books)), all = Object.keys(P.books).filter(id => P.books[id].pub === p.pub);
    for (const t of Object.values(p.teams)) for (const id of t.books) assert.equal(P.books[id].pub, p.pub, id);
    if (inTeams.size) assert.deepEqual([...inTeams].sort(), all.sort(), k);
    assert.ok(all.length, k);
  }
  assert.deepEqual([...new Set(Object.values(P.books).map(b => b.pub))].sort(), Object.values(P.publishers).map(p => p.pub).sort());
  assert.ok(P.list(P.fresh(), P.now.list));
  for (const [id, b] of Object.entries(P.books)) for (const f of ['title', 'edition', 'by', 'issues', 'find', 'age', 'fits', 'before']) assert.ok(b[f], `${id} ${f}`);
});

test('search finds characters by any name, however it is typed', () => {
  const s = P.fresh();
  for (const q of ['spiderman', 'Spider-Man', 'spider man', 'peter parker', 'SPIDEY']) assert.ok(P.search(s, q).people.includes('spiderman'), q);
  assert.equal(P.search(s, 'xmen').people[0], 'xmen');
  assert.equal(P.search(s, 'tchalla').people[0], 'panther');
  assert.ok(P.search(s, 'gillen').books.length === 0 && P.search(s, 'kirkman').books.includes('invincible'));
  assert.ok(P.search(s, 'doomsday').lists.includes('g-doom'));
  assert.deepEqual(P.search(s, '  -- '), { people: [], books: [], lists: [] });
});

test('a pasted video description becomes a list', () => {
  const got = P.readPaste(`My top Batman comics!\nSubscribe: https://example.com\n0:00 Intro\n0:45 - Batman: Year One by Frank Miller\n3:10 The Long Halloween\n5:00 Batman Hush\n6:30 Batman: White Knight\n8:00 Outro`);
  assert.deepEqual(got, [{ b: 'yearone' }, { t: 'The Long Halloween' }, { b: 'hush' }, { t: 'Batman: White Knight' }].map((x, i) => i === 1 ? { b: 'halloween' } : x));
  assert.deepEqual(P.readPaste('1. Saga\n2. All-Star Superman\n3. Clone Saga'), [{ b: 'saga' }, { b: 'allstar' }, { t: 'Clone Saga' }]);
  assert.deepEqual(P.readPaste('Kingdom Come by Waid and Ross\nSuperman: Red Son\nSuperman: Red Son'), [{ b: 'kingdom' }, { b: 'redson' }]);
  assert.equal(P.matchBook("Amazing Spider-Man: Kraven's Last Hunt"), null);
  assert.equal(P.matchBook('Daredevil'), null);
});

test('video links are tidied, and anything that is not a web link is refused', () => {
  for (const u of ['youtu.be/1l7KLvhzgl0?t=3', 'https://m.youtube.com/watch?v=1l7KLvhzgl0&pp=x', 'https://youtube.com/shorts/1l7KLvhzgl0']) assert.equal(P.videoUrl(u), 'https://www.youtube.com/watch?v=1l7KLvhzgl0');
  for (const u of ['javascript:alert(1)', 'data:text/html,x', '', 'hello']) assert.equal(P.videoUrl(u), null, u);
});

test('following a list, changing it, and deleting it', () => {
  const s = start('spiderverse');
  assert.equal(P.follow(s, 'g-super'), 'allstar');
  assert.equal(P.track(s).name, 'Get into Superman');
  assert.deepEqual(P.restore(JSON.stringify(s)), s);
  assert.equal(P.follow(s, 'g-start', 'saga'), 'saga');
  assert.deepEqual(P.restore(JSON.stringify(s)), s);
  const l = P.makeList(s, { name: ' Mine ', items: [{ b: 'saga' }, { t: 'Bone' }] });
  assert.equal(l.name, 'Mine');
  P.follow(s, l.id);
  P.toggleIn(l, 'hush'); P.resync(s, l.id);
  assert.deepEqual(s.order, ['saga', 'hush']);
  assert.deepEqual(P.restore(JSON.stringify(s)), s);
  P.finish(s, 'saga', 5, '');
  assert.equal(P.skip(s), 'hush');
  s.lists = []; P.resync(s, l.id);
  assert.ok(P.paths[s.path] && P.current(s));
});

test('profile, favorites and lists survive a save, and unsafe values are dropped', () => {
  const s = start('thor');
  s.me = { name: 'Ana', bio: 'Hi', color: P.inks[2], photo: 'data:image/jpeg;base64,AAAA' };
  s.faves = ['hush', 'saga']; s.top = ['hush'];
  P.makeList(s, { name: 'A', ranked: true, items: [{ b: 'saga' }], from: { url: 'https://www.youtube.com/watch?v=1l7KLvhzgl0', who: 'X' } });
  assert.deepEqual(P.restore(JSON.stringify(s)), s);
  s.me.color = 'red;x'; s.me.photo = 'x" onerror="y'; s.lists[0].from.url = 'javascript:alert(1)'; s.lists[0].id = '"><b>';
  const r = P.restore(JSON.stringify(s));
  assert.deepEqual([r.me.color, r.me.photo, r.lists.length], [P.inks[0], '', 0]);
});

test('comments stay locked with the reviews, and can be added, deleted and saved', () => {
  const s = start('spiderverse'), key = 'r:miles:maya';
  assert.equal(P.comments(s, key), null);
  assert.equal(P.comment(s, key, 'too early'), false);
  P.finish(s, 'miles', 5, '');
  const n = P.comments(s, key).length;
  assert.equal(P.comment(s, key, '   '), false);
  assert.ok(P.comment(s, key, ' Same here '));
  assert.ok(P.comment(s, 'l:g-doom', 'x'.repeat(400)));
  assert.equal(P.comments(s, key).at(-1).text, 'Same here');
  const back = P.restore(JSON.stringify({ ...s, notes: { ...s.notes, 'r:msmarvel:maya': [{ text: 'locked' }], 'l:nope': [{ text: 'x' }], 'r:miles:me': [null, { text: 4 }] } }));
  assert.deepEqual(Object.keys(back.notes).sort(), ['l:g-doom', key]);
  assert.equal(back.notes['l:g-doom'][0].text.length, 300);
  P.uncomment(back, key, 0);
  assert.equal(P.comments(back, key).length, n);
  for (const bad of ['', 'r', 'r:miles', 'r:miles:zzz', 'r:__proto__:me', 'l:g-doom:x', 'r:miles:maya:x']) assert.equal(P.comments(back, bad), null, bad);
  for (const k of Object.keys(P.notes)) {
    const [kind, id, who] = k.split(':');
    assert.ok(kind === 'l' ? P.list(s, id) : P.reviews[id].some(r => r[0] === who), k);
    for (const [f] of P.notes[k]) assert.ok(P.friends[f], k);
  }
});
