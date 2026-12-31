// All the rules, with no page code: what to recommend, where you are on a path, what is locked.
globalThis.P1 = globalThis.P1 || {};
(() => {
  const P = P1;
  P.fresh = () => ({ v: 1, picks: [], path: null, order: [], done: {}, skipped: [], progress: {}, along: {}, top: [], draft: {}, step: {} });

  P.pathOf = id => Object.keys(P.paths).find(k => P.paths[k].books.includes(id));

  // Books ranked by how strongly the picked titles point at them. Ties keep the order you picked in.
  P.rank = s => {
    const m = new Map();
    for (const pick of s.picks) {
      for (const [id, weight, why] of P.titles.find(t => t.id === pick)?.recs ?? []) {
        const e = m.get(id) ?? { id, score: 0, best: 0, from: [] };
        e.score += weight;
        if (weight > e.best) Object.assign(e, { best: weight, why, title: pick });
        e.from.push(pick);
        m.set(id, e);
      }
    }
    return [...m.values()].sort((a, b) => b.score - a.score);
  };

  // Why a book was suggested: the reader's own title if one points at it, else the book's pitch.
  P.reason = (s, id) => {
    const r = P.rank(s).find(e => e.id === id);
    return r ? { title: P.titles.find(t => t.id === r.title).name, text: r.why } : { title: null, text: P.books[id].fits };
  };

  // Choose a starting book and lay out its path with that book first.
  P.startPath = s => {
    const open = id => !s.done[id];
    const ranked = P.rank(s).map(e => e.id).filter(open);
    const all = [...ranked, ...Object.values(P.paths).flatMap(p => p.books).filter(open)];
    let first = all.find(id => !s.skipped.includes(id));
    if (!first) { s.skipped = []; first = all[0]; }
    if (!first) return null; // every book is finished
    s.path = P.pathOf(first);
    s.order = [first, ...P.paths[s.path].books.filter(id => id !== first)];
    return first;
  };

  P.current = s => s.order.find(id => !s.done[id]) ?? null;

  P.skip = s => {
    const id = P.current(s);
    if (!id) return null;
    if (!s.order.some(b => s.done[b])) { // nothing read yet: pick a new starting point
      s.skipped.push(id);
      return P.startPath(s);
    }
    s.order = [...s.order.filter(b => b !== id), id];
    return P.current(s);
  };

  P.finish = (s, id, stars, line, at = Date.now()) => {
    if (!P.books[id]) throw new Error('Unknown book');
    if (!(Number.isInteger(stars) && stars >= 1 && stars <= 5)) throw new Error('Choose 1 to 5 stars');
    const isNew = !s.done[id];
    s.done[id] = { stars, line: String(line ?? '').trim().slice(0, 140), at: s.done[id]?.at ?? at };
    s.progress[id] = P.books[id].issues;
    delete s.draft[id];
    delete s.step[id];
    if (isNew && s.top.length < 4) s.top.push(id);
  };

  // Reviews stay locked until you finish the book. A locked result never carries the text.
  P.reviewsFor = (s, id) => {
    const all = P.reviews[id] ?? [];
    return s.done[id]
      ? { locked: false, items: all.map(([friend, stars, line]) => ({ friend, stars, line })) }
      : { locked: true, names: all.map(([f]) => P.friends[f].name) };
  };

  // The screen a book is on: meet it, get it, read it, then done.
  P.stepOf = (s, id) => s.done[id] ? 'done' : s.step[id] ?? (s.progress[id] ? 'reading' : 'meet');

  P.startedWith = id => Object.keys(P.friends).filter(f => P.friends[f].start === id);

  // Sample friends keep pace: one issue ahead of you, never past the end.
  P.friendProgress = (s, id) => Math.min(P.books[id].issues, (s.progress[id] ?? 0) + 1);

  P.year = (s, year) => {
    const ids = Object.keys(s.done).filter(id => new Date(s.done[id].at).getFullYear() === year).sort((a, b) => s.done[a].at - s.done[b].at);
    return {
      year, ids,
      issues: ids.reduce((n, id) => n + P.books[id].issues, 0),
      first: ids[0] ?? null,
      best: [...ids].sort((a, b) => s.done[b].stars - s.done[a].stars)[0] ?? null,
      paths: Object.keys(P.paths).filter(k => P.paths[k].books.every(id => s.done[id])),
    };
  };

  // Saved data may be old or damaged: keep only what still makes sense.
  P.restore = raw => {
    const s = P.fresh();
    let d; try { d = JSON.parse(raw); } catch { return s; }
    if (!d || d.v !== 1) return s;
    const book = id => Object.hasOwn(P.books, id), list = x => Array.isArray(x) ? x : [], ents = x => Object.entries(x && typeof x === 'object' ? x : {});
    s.picks = list(d.picks).filter(id => P.titles.some(t => t.id === id));
    s.skipped = list(d.skipped).filter(book);
    s.done = Object.fromEntries(ents(d.done).filter(([id, r]) => book(id) && r && r.stars >= 1 && r.stars <= 5 && r.at > 0)
      .map(([id, r]) => [id, { stars: Math.round(r.stars), line: String(r.line ?? ''), at: Number(r.at) }]));
    s.top = [...new Set(list(d.top))].filter(id => s.done[id]).slice(0, 4);
    s.progress = Object.fromEntries(ents(d.progress).filter(([id, n]) => book(id) && n >= 0 && n <= P.books[id].issues));
    s.along = Object.fromEntries(ents(d.along).filter(([id, f]) => book(id) && Object.hasOwn(P.friends, f)));
    s.draft = Object.fromEntries(ents(d.draft).filter(([id, r]) => book(id) && r));
    s.step = Object.fromEntries(ents(d.step).filter(([id, x]) => book(id) && !s.done[id] && ['meet', 'get', 'reading'].includes(x)));
    const order = list(d.order).filter(book);
    if (order.length === 5 && new Set(order).size === 5) { s.order = order; s.path = P.pathOf(order[0]); }
    else if (s.picks.length) P.startPath(s);
    return s;
  };
})();
