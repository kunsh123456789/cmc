const { test } = require('node:test');
const assert = require('node:assert/strict');
for (const f of ['site/data', 'test/samples', 'site/library', 'site/more', 'site/fan', 'site/covers', 'site/shelf', 'site/engine', 'site/art']) require(`../${f}.js`);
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
    const inTeams = new Set(Object.values(p.teams).flatMap(t => t.books)), all = Object.keys(P.books).filter(id => (p.pubs ?? [p.pub]).includes(P.books[id].pub));
    for (const t of Object.values(p.teams)) for (const id of t.books) assert.equal(P.books[id].pub, p.pub, id);
    if (inTeams.size) assert.deepEqual([...inTeams].sort(), all.sort(), k);
    assert.ok(all.length, k);
  }
  assert.deepEqual([...new Set(Object.values(P.books).map(b => b.pub))].sort(), Object.values(P.publishers).flatMap(p => p.pubs ?? [p.pub]).sort());
  assert.equal(new Set(P.guides.map(g => g.id)).size, P.guides.length, 'two lists share a name');
  for (const [k, c] of Object.entries(P.characters)) assert.ok(c.books.length, k);
  assert.ok(P.list(P.fresh(), P.now.list));
  for (const [id, b] of Object.entries(P.books)) for (const f of ['title', 'edition', 'by', 'issues', 'find', 'age', 'fits', 'before']) assert.ok(b[f], `${id} ${f}`);
});

test('search finds characters by any name, however it is typed', () => {
  const s = P.fresh();
  for (const q of ['spiderman', 'Spider-Man', 'spider man', 'peter parker', 'SPIDEY']) assert.ok(P.search(s, q).people.includes('spiderman'), q);
  assert.equal(P.search(s, 'xmen').people[0], 'xmen');
  assert.equal(P.search(s, 'tchalla').people[0], 'panther');
  assert.ok(P.search(s, 'zzgillen').books.length === 0 && P.search(s, 'kirkman').books.includes('invincible'));
  assert.ok(P.search(s, 'doomsday').lists.includes('g-doom'));
  assert.deepEqual(P.search(s, '  -- '), { people: [], books: [], lists: [], screens: [], free: [] });
});

test('a pasted video description becomes a list', () => {
  const got = P.readPaste(`My top Batman comics!\nSubscribe: https://example.com\n0:00 Intro\n0:45 - Batman: Year One by Frank Miller\n3:10 The Long Halloween\n5:00 Batman Hush\n6:30 Batman: Haunted Knight\n8:00 Outro`);
  assert.deepEqual(got, [{ b: 'yearone' }, { t: 'The Long Halloween' }, { b: 'hush' }, { t: 'Batman: Haunted Knight' }].map((x, i) => i === 1 ? { b: 'halloween' } : x));
  assert.deepEqual(P.readPaste('1. Saga\n2. All-Star Superman\n3. Clone Saga'), [{ b: 'saga' }, { b: 'allstar' }, { t: 'Clone Saga' }]);
  assert.deepEqual(P.readPaste('Kingdom Come by Waid and Ross\nSuperman: Red Son\nSuperman: Red Son'), [{ b: 'kingdom' }, { b: 'redson' }]);
  assert.equal(P.matchBook("Amazing Spider-Man: Kraven's Last Hunt"), 'kraven');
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
  assert.equal(P.comments(back, 'r:msmarvel:maya'), null);
  assert.equal(back.notes['r:miles:me'], undefined);
  assert.equal(back.notes['l:g-doom'][0].text.length, 300);
  P.uncomment(back, key, 0);
  assert.equal(P.comments(back, key).length, n);
  for (const bad of ['', 'r', 'r:miles', 'r:miles:zzz', 'r:__proto__:me', 'l:g-doom:x', 'r:miles:maya:x', 'c:msmarvel:1', 'c:miles:0', 'c:miles:99']) assert.equal(P.comments(back, bad), null, bad);
  for (const k of Object.keys(P.notes)) {
    const [kind, id, who] = k.split(':');
    assert.ok(kind === 'l' ? P.list(s, id) : P.reviews[id].some(r => r[0] === who), k);
    for (const [f] of P.notes[k]) assert.ok(P.friends[f], k);
  }
});

test('every comic can be found by mood, and screen pages and orders name real books', () => {
  const all = Object.keys(P.books), moods = Object.values(P.moods);
  for (const id of all) assert.ok(moods.some(m => m.books.includes(id)), id);
  for (const m of moods) for (const id of m.books) assert.ok(P.books[id], id);
  for (const t of P.onScreen) for (const [id, w, why] of t.recs) assert.ok(P.books[id] && w && why, t.id);
  assert.equal(new Set(P.onScreen.map(t => t.id)).size, P.onScreen.length);
  const part = (k, o) => assert.equal(Object.keys(o).reduce((n, v) => n + P.filter(all, { [k]: v }).length, 0), all.length, k);
  part('length', P.lengths); part('age', P.ages); part('kind', P.kinds);
  assert.deepEqual(P.filter(['saga', 'redson'], { kind: 'whole' }), ['redson']);
  for (const id of all) { const l = P.similar(id); assert.ok(l.length >= 3 && !l.includes(id), id); }
  assert.ok(P.similar('halloween').includes('hush'));
});

test('issue chat opens as you read', () => {
  const s = start('spiderverse');
  s.progress.miles = 2;
  assert.deepEqual(['c:miles:1', 'c:miles:2', 'c:miles:3'].map(k => P.canTalk(s, k)), [true, true, false]);
});

test('streak counts weeks in a row, and an unfinished week does not break it', () => {
  const s = P.fresh(), day = 864e5, monday = new Date(2026, 11, 28, 12).getTime();
  assert.equal(P.week(monday), P.week(monday + 6 * day)); assert.notEqual(P.week(monday), P.week(monday - day));
  P.log(s, monday - 14 * day); P.log(s, monday - 7 * day); P.log(s, monday - 6 * day);
  assert.equal(P.streak(s, monday), 2);
  P.log(s, monday); assert.equal(P.streak(s, monday), 3);
  assert.equal(P.streak(s, monday + 21 * day), 0);
});

test('a Goodreads export brings in the right books', () => {
  const s = P.fresh();
  const r = P.readExport(s, 'Title,Author,My Rating,Date Read,Exclusive Shelf,My Review\r\n"Saga, Volume 1 (Saga, #1)",BKV,5,2024/03/01,read,"Loved it, ""truly""<br/>yes"\n"Saga, Volume 2",BKV,4,,read,\nBatman: Year One,FM,0,,read,\nWatchmen,AM,0,,to-read,\nEmma,JA,5,,read,\n');
  assert.deepEqual(r.rated.map(x => [x.id, x.stars, x.line]), [['saga', 5, 'Loved it, "truly" yes']]);
  assert.deepEqual([r.unrated, r.want, r.missed], [['yearone'], ['watchmen'], 2]);
  P.bringIn(s, r);
  assert.equal(new Date(s.done.saga.at).getFullYear(), 2024);
  assert.equal(s.lists.length, 2);
  assert.equal(P.readExport(s, 'nothing here'), null);
});

test('two real people see each other, and only what they should', () => {
  const ana = P.fresh(), ben = P.fresh(), as = (id, s, docs) => { P.me = id; P.setPeople(s, docs); };
  try {
    ana.me.name = 'Ana'; ben.me.name = '<b>Ben';
    P.finish(ana, 'saga', 5, 'Ana line', 1000, 'Long one', true);
    const l = P.makeList(ana, { name: 'Ana list', items: [{ b: 'saga' }] });
    P.me = 'u:ana'; const A = P.publicOf(ana);
    assert.ok(!JSON.stringify(A).includes('photo'));
    as('u:ben', ben, [['u:ana', A], ['u:ben', {}]]);
    assert.deepEqual(Object.keys(P.friends), ['u:ana']);
    assert.ok(!JSON.stringify(P.reviewsFor(ben, 'saga')).includes('Ana line'));
    P.finish(ben, 'saga', 3, 'ok', 2000);
    assert.equal(P.reviewsFor(ben, 'saga').items[0].more, 'Long one');
    const lid = `u:ana~${l.id}`;
    assert.ok(P.comment(ben, 'r:saga:u:ana', 'Nice', 3000)); assert.ok(P.comment(ben, 'l:' + lid, 'Good list', 3001));
    P.like(ben, 'r:saga:u:ana', 3002); ben.adds[lid] = [{ b: 'hush', at: 3003 }]; ben.along.hush = 'u:ana'; ben.asked.hush = 3004;
    const B = P.publicOf(P.restore(JSON.stringify(ben)));
    as('u:ana', ana, [['u:ben', B]]);
    assert.deepEqual(P.comments(ana, 'r:saga:me').map(x => x.text), ['Nice']);
    assert.deepEqual(P.comments(ana, 'l:' + l.id).map(x => x.text), ['Good list']);
    assert.equal(P.likes(ana, P.global('r:saga:me')), 1);
    assert.deepEqual(P.suggested(ana, l), [{ friend: 'u:ben', b: 'hush' }]);
    assert.deepEqual(P.feed(ana).filter(e => e.you).map(e => e.kind), ['along', 'suggest', 'like', 'talk', 'talk']);
    assert.equal(P.unseen(ana), 5); ana.seen = 4000; assert.equal(P.unseen(ana), 0);
    // Junk from someone else must not break the page.
    for (const bad of [null, 5, 'x', { done: 'x', lists: [null, { id: 'l1', items: [{ b: '__proto__' }] }], notes: { a: 1 }, likes: { x: 'y' }, adds: { a: [null] }, along: [1], color: 'red;}' }]) { P.setPeople(ana, [['z', bad]]); P.feed(ana); assert.ok(P.inks.includes(P.friends.z.color)); }
    ana.hidden = ['u:ben'];
    assert.equal(P.setPeople(ana, [['u:ben', B]]), false);
    assert.ok(P.friends.maya);
  } finally { P.me = null; P.setPeople(P.fresh(), []); }
});

test('merging two devices keeps books, lists and likes from both', () => {
  const a = start('superman'), b = P.fresh();
  P.finish(a, 'allstar', 5, 'a', 10); a.at = 5; b.at = 9;
  P.finish(b, 'saga', 4, 'b', 20); b.faves = ['hush'];
  const m = P.merge(a, b);
  assert.deepEqual(Object.keys(m.done).sort(), ['allstar', 'saga']);
  assert.deepEqual([m.faves, m.path], [['hush'], 'cosmic']);
});

test('every book has a note, honest issue numbers and creators we can link', () => {
  for (const [id, b] of Object.entries(P.books)) {
    assert.ok(P.eds[id], id);
    if (Array.isArray(P.starts[id])) assert.equal(P.starts[id].length, b.issues, id);
  }
  for (const m of [P.eds, P.starts, P.holds]) for (const id of Object.keys(m)) assert.ok(P.books[id], id);
  assert.equal(P.holding('yearone'), 'Batman (1940) #404–407');
  assert.equal(P.holding('nightwing'), 'Nightwing (2016) #78–83');
  assert.equal(P.holding('saga'), 'Saga #1–6');
  assert.equal(P.issueNo('hush', 12), '#619');
  assert.equal(P.issueNo('raven', 1), null);
  for (const n of Object.keys(P.makers)) assert.ok(P.creators[P.norm(n).replace(/ /g, '-')], n);
  assert.deepEqual(Object.values(P.creators).filter(c => c.books.length > 4 && !P.makers[c.name]), []);
});

test('a list you begin keeps your progress, even when you switch', () => {
  const s = start('superman'), l = P.booksIn(P.list(s, 'g-doom'));
  assert.equal(P.progressOf(s, 'g-doom').begun, false);
  P.follow(s, 'g-doom'); P.finish(s, l[0], 4, '', 10); s.progress[l[1]] = 6;
  let p = P.progressOf(s, 'g-doom');
  assert.deepEqual([p.begun, p.read, p.total, p.next], [true, 1, l.length, l[1]]);
  assert.ok(Math.abs(p.share - 1.5 / l.length) < 1e-9);
  P.follow(s, 'g-start');
  assert.deepEqual(P.underway(s), ['g-start', 'g-doom']);
  const back = P.restore(JSON.stringify(s));
  assert.deepEqual(back.begun, s.begun); assert.equal(P.progressOf(back, 'g-doom').read, 1);
  P.stopList(s, 'g-start');
  assert.deepEqual(P.underway(s), ['g-doom']); assert.ok(P.paths[s.path]); assert.ok(s.done[l[0]]);
  for (const id of l) if (!s.done[id]) P.finish(s, id, 3, '', 20);
  assert.deepEqual(P.underway(s), []); assert.equal(P.progressOf(s, 'g-doom').share, 1);
  assert.deepEqual(P.restore('{"v":1,"begun":{"<b>":5,"ok":"x"}}').begun, {});
});

test('comic mode is kept, and only a real true turns it on', () => {
  assert.equal(P.fresh().comic, false);
  assert.equal(P.restore(JSON.stringify({ v: 1, comic: true })).comic, true);
  assert.equal(P.restore(JSON.stringify({ v: 1, comic: 'yes' })).comic, false);
});

test('following: counted from what people share, never from anyone you hid', () => {
  const ana = P.fresh(), ben = P.fresh(), cat = P.fresh();
  try {
    ben.following = { 'u:ana': 5, 'u:cat': 6, 'u:gone': 7 }; cat.following = { 'u:ana': 8 }; ana.following = { 'u:ben': 9 };
    const docs = [['u:ana', P.publicOf(ana)], ['u:ben', P.publicOf(ben)], ['u:cat', P.publicOf(cat)]];
    P.me = 'u:ana'; P.setPeople(ana, docs);
    assert.deepEqual(P.followersOf(ana).sort(), ['u:ben', 'u:cat']);
    assert.deepEqual(P.followingOf(ana), ['u:ben']);
    assert.deepEqual(P.followingOf(ana, 'u:ben').sort(), ['u:ana', 'u:cat']);
    assert.deepEqual(P.followersOf(ana, 'u:ben'), ['u:ana']);
    assert.deepEqual(P.followersOf(ana, 'u:cat'), ['u:ben']);
    assert.equal(P.feed(ana).filter(e => e.kind === 'fan').length, 2);
    assert.equal(P.unseen(ana), 2);
    ana.hidden = ['u:cat']; P.setPeople(ana, docs);
    assert.deepEqual(P.followersOf(ana), ['u:ben']);
    assert.deepEqual(P.restore(JSON.stringify(ana)).following, { 'u:ben': 9 });
    assert.deepEqual(P.restore(JSON.stringify({ v: 1, following: { '<b>': 1, ok: 'x', fine: 2 } })).following, { fine: 2 });
  } finally { P.me = null; P.setPeople(P.fresh(), []); }
});

test('every free read is a real book on the list, with a publisher link', () => {
  const ids = P.booksIn(P.list(P.fresh(), 'g-free'));
  assert.deepEqual([...ids].sort(), Object.keys(P.free).filter(id => !P.free[id].same).sort());
  for (const x of P.freeMore) if (x.same) assert.equal(P.free[x.same].url, x.url);
  assert.equal(new Set(P.freeMore.map(x => x.id)).size, P.freeMore.length);
  for (const x of P.freeMore) assert.ok(P.freeKinds[x.kind] && x.name && x.line && require('../tools/covers.json')[`free-${x.id}`], x.id);
  assert.deepEqual(P.search(P.fresh(), 'star wars').free.map(x => x.id), ['starwars']);
  for (const x of [...Object.values(P.free), ...P.freeMore]) assert.match(x.url, /^https:\/\/(imagecomics\.com\/read|www\.webtoons\.com\/en|www\.viz\.com\/shonenjump)\//);
  assert.equal(P.booksIn(P.list(P.fresh(), 'g-rivals')).length, 15);
});

test('every book has a real cover, with a source to fetch it from', () => {
  const sources = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '../tools/covers.json'), 'utf8'));
  assert.deepEqual(Object.keys(P.books).filter(id => !P.photos[id] || !sources[id]), []);
});

test('the free comics on Home open straight on page one', () => {
  for (const [id, line] of P.freeTop) {
    const x = P.free[id] ?? P.freeMore.find(f => f.id === id);
    assert.ok(x && line, id);
    assert.match(x.url, /imagecomics\.com\/read\/|shonenjump\/[a-z-]+-chapter-1\/chapter\/|viewer\?title_no=\d+&episode_no=1$/, id);
  }
});

test('the comic wall holds every comic and keeps copies far apart', () => {
  require('../site/sheets.js'); require('../site/wall.js');
  assert.deepEqual([...P.sheets.ids].sort(), Object.keys(P.books).sort(), 'run python3 tools/make-wall.py');
  const top = P.guides.find(g => g.id === 'g-popular').items.map(i => i.b), at = P.wall.plan(P.sheets.ids, top);
  assert.equal(at(0, 0), top[0]);
  const seen = new Set();
  for (let r = 0; r < 12; r++) for (let c = 0; c < 251; c++) seen.add(at(c, r));
  assert.equal(seen.size, P.sheets.ids.length);
  for (let r = -6; r <= 6; r++) for (let c = -9; c <= 9; c++) if ((r || c) && Math.hypot(c, r * 1.5) < 10) assert.notEqual(at(c, r), at(0, 0), `${c},${r}`);
});

test('links and emails people send are checked', () => {
  assert.equal(P.webUrl('mycomic.com/read'), 'https://mycomic.com/read');
  for (const bad of ['', 'javascript:alert(1)', 'data:text/html,x', 'hello', 'https://bank.com@evil.com', 'ftp://a.com']) assert.equal(P.webUrl(bad), null, bad);
  assert.ok(P.emailOk('a.b@c.co')); for (const bad of ['a', 'a@b', 'a b@c.co', 'a@b.co?cc=x@y.z', '"<x>@b.co']) assert.ok(!P.emailOk(bad), bad);
});
