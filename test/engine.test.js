const { test } = require('node:test');
const assert = require('node:assert/strict');
for (const f of ['data', 'engine', 'art']) require(`../site/${f}.js`);
const P = globalThis.P1;
const start = (...picks) => { const s = P.fresh(); s.picks = picks; P.startPath(s); return s; };

test('catalogue is complete and consistent', () => {
  const onPaths = Object.values(P.paths).flatMap(p => p.books);
  assert.deepEqual([...onPaths].sort(), Object.keys(P.books).sort());
  assert.deepEqual([...P.scenes].sort(), Object.keys(P.books).sort());
  assert.deepEqual(Object.keys(P.palette).sort(), Object.keys(P.books).sort());
  for (const p of Object.values(P.paths)) assert.equal(p.books.length, 5);
  for (const t of P.titles) for (const [id, w, why] of t.recs) assert.ok(P.books[id] && w && why, t.id);
  for (const id of Object.keys(P.books)) for (const [f, n] of P.reviews[id]) assert.ok(P.friends[f] && n <= 5);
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
  require('../site/covers.js');
  const fs = require('node:fs'), path = require('node:path');
  const have = fs.readdirSync(path.join(__dirname, '../site')).includes('covers'); // downloaded separately
  for (const [id, file] of Object.entries(P.photos)) {
    assert.ok(P.books[id], id);
    if (have) assert.ok(fs.existsSync(path.join(__dirname, '../site', file)), file);
  }
});
