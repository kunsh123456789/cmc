// All the rules, with no page code: what to recommend, where you are on a path, what is locked.
globalThis.P1 = globalThis.P1 || {};
(() => {
  const P = P1;
  P.fresh = () => ({ v: 1, picks: [], path: null, order: [], done: {}, skipped: [], progress: {}, along: {}, top: [], draft: {}, step: {}, faves: [], lists: [], notes: {}, me: { name: '', bio: '', color: P.inks[0], photo: '' } });
  P.inks = ['#5A5596', '#E8352E', '#2B4FC7', '#0B7A55', '#A3216B', '#C2410C'];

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

  /* ----- lists ----- */
  // Any list by id: a reading order from a video, or one the reader made.
  P.list = (s, id) => P.guides.find(g => g.id === id) ?? s.lists.find(l => l.id === id) ?? null;
  P.booksIn = l => [...new Set(l.items.map(i => i.b).filter(Boolean))];
  // What you're reading through right now: one of our paths, or a list you chose to follow.
  P.track = s => P.paths[s.path] ?? P.list(s, s.path);
  P.pathBooks = () => Object.values(P.paths).flatMap(p => p.books);
  P.anyLeft = s => P.pathBooks().some(id => !s.done[id]);

  // first: start with this book, then carry on with the rest in order.
  P.follow = (s, id, first) => {
    const l = P.list(s, id), books = l ? P.booksIn(l) : [];
    if (books.includes(first)) books.unshift(...books.splice(books.indexOf(first), 1));
    if (!books.length) return null;
    s.path = id; s.order = books;
    return P.current(s);
  };
  // Keep the current track right after a list changes or goes away.
  P.resync = (s, id) => {
    if (s.path !== id || P.follow(s, id) || s.order.length && P.list(s, id) && P.booksIn(P.list(s, id)).length) return;
    if (!P.startPath(s)) { s.path = 'young'; s.order = [...P.paths.young.books]; }
  };

  P.makeList = (s, { name, ranked = false, items = [], from = null }) => {
    let n = Date.now(); while (s.lists.some(l => l.id === 'l' + n)) n++;
    const l = { id: 'l' + n, name: String(name).trim().slice(0, 60) || 'My list', ranked, items: items.slice(0, 60), from };
    s.lists.unshift(l);
    return l;
  };
  // Put a book in a list, or take it out.
  P.toggleIn = (l, id) => {
    const i = l.items.findIndex(x => x.b === id);
    if (i < 0) l.items.push({ b: id }); else l.items.splice(i, 1);
    return i < 0;
  };

  /* ----- search ----- */
  P.norm = t => String(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // Every word typed must start a word in the text. "spiderman" also finds "Spider-Man".
  const hit = (q, text) => {
    const t = P.norm(text), words = t.split(' '), all = q.replace(/ /g, '');
    return q.split(' ').every(w => words.some(x => x.startsWith(w))) || (all.length > 3 && t.replace(/ /g, '').includes(all));
  };
  P.search = (s, raw) => {
    const q = P.norm(raw);
    if (!q) return { people: [], books: [], lists: [] };
    const cast = Object.entries(P.characters), people = cast.filter(([, c]) => hit(q, c.name)).concat(cast.filter(([, c]) => !hit(q, c.name) && hit(q, c.also))).map(([k]) => k);
    const ids = Object.keys(P.books);
    const books = [...new Set([
      ...ids.filter(id => hit(q, P.books[id].title)),
      ...people.flatMap(k => P.characters[k].books),
      ...ids.filter(id => hit(q, `${P.books[id].by} ${P.books[id].title} ${P.books[id].edition}`)),
    ])];
    const lists = [...s.lists, ...P.guides].filter(l => hit(q, `${l.name} ${l.who ?? ''} ${l.about ?? ''}`)).map(l => l.id);
    return { people, books, lists };
  };

  /* ----- lists pasted from a video ----- */
  const DULL = new Set('the a an of and by vol volume book omnibus complete collection deluxe edition comics comic series run part s 1 one'.split(' '));
  const words = t => P.norm(t).split(' ').filter(w => w && !DULL.has(w));
  // The book a line of text means, or null when it isn't clear.
  P.matchBook = line => {
    const l = words(line), plain = words(line.split(/ by | - |\(/i)[0]);
    let best = null, size = 0;
    for (const [id, b] of Object.entries(P.books)) {
      const t = words(b.title), known = new Set([...t, ...words(b.by), ...words(b.edition), ...words(b.find)]);
      const sub = words(b.title.split(': ')[1] ?? ''); // people often leave out the hero: "The Long Halloween"
      const ok = sub.length > 1 && sub.join() === plain.join() || (t.length > 1 ? t.every(w => l.includes(w)) && l.filter(w => !known.has(w)).length < 2 : t.join() === plain.join());
      if (ok && t.length > size) { best = id; size = t.length; }
    }
    return best;
  };
  const NOISE = /^(intro|introduction|outro|conclusion|closing|final thoughts|welcome|subscribe|sponsor|patreon|discord|instagram|twitter|facebook|tiktok|links?|thanks?|credits?)\b/i;
  // Pull comics out of a pasted video description, chapter list or comment.
  P.readPaste = text => {
    const time = /^\W*(\d{1,2}:)?\d{1,2}:\d{2}\W*/, mark = /^\s*(#?\d{1,2}[.):]\s*|[-*•–]\s+)/;
    const rows = String(text).slice(0, 20000).split(/\r?\n/).map(r => r.trim()).filter(r => r && !/https?:|www\.|@\w/.test(r));
    const picked = [time, mark].map(m => rows.filter(r => m.test(r))).find(r => r.length > 1) ?? rows;
    const seen = new Set(), out = [];
    for (const r of picked) {
      const t = r.replace(time, '').replace(mark, '').replace(/\s*(\d{1,2}:)?\d{1,2}:\d{2}$/, '').replace(/^\W+(?=\w)/, '').trim().slice(0, 100);
      if (!/[a-z]/i.test(t) || NOISE.test(t)) continue;
      const b = P.matchBook(t), key = b ?? P.norm(t);
      if (seen.has(key)) continue;
      seen.add(key); out.push(b ? { b } : { t });
    }
    return out.slice(0, 40);
  };
  // Only ordinary web links. YouTube links are tidied to the plain video address.
  P.videoUrl = raw => {
    let u; try { u = new URL(/^https?:/i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return null;
    const host = u.hostname.replace(/^(www|m)\./, '');
    const id = host === 'youtu.be' ? u.pathname.slice(1) : host === 'youtube.com' ? u.searchParams.get('v') ?? u.pathname.match(/^\/(?:shorts|live)\/([\w-]+)/)?.[1] : null;
    return /^[\w-]{11}$/.test(id ?? '') ? `https://www.youtube.com/watch?v=${id}` : u.href;
  };

  P.current = s => s.order.find(id => !s.done[id]) ?? null;

  P.skip = s => {
    const id = P.current(s);
    if (!id) return null;
    if (P.paths[s.path] && !s.order.some(b => s.done[b])) { // nothing read yet: pick a new starting point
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

  // Comments sit under a review ('r:book:friend', or 'r:book:me' for yours) or a list ('l:list').
  P.canTalk = (s, key) => {
    const [kind, id, who, more] = String(key).split(':');
    if (more !== undefined) return false;
    if (kind === 'l') return who === undefined && !!P.list(s, id);
    return kind === 'r' && Object.hasOwn(P.books, id) && !!s.done[id] && (who === 'me' || (P.reviews[id] ?? []).some(r => r[0] === who));
  };
  // Under the same lock as reviews: null, with no text or count, until you finish the book.
  P.comments = (s, key) => P.canTalk(s, key)
    ? [...(P.notes[key] ?? []).map(([friend, text]) => ({ friend, text })), ...(s.notes[key] ?? []).map((n, i) => ({ mine: i, text: n.text }))]
    : null;
  P.comment = (s, key, text, at = Date.now()) => {
    const t = String(text ?? '').trim().slice(0, 300);
    if (!t || !P.canTalk(s, key)) return false;
    (s.notes[key] ??= []).push({ text: t, at });
    return true;
  };
  P.uncomment = (s, key, i) => { s.notes[key]?.splice(i, 1); if (!s.notes[key]?.length) delete s.notes[key]; };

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
    s.top = [...new Set(list(d.top))].filter(book).slice(0, 4);
    s.faves = [...new Set(list(d.faves))].filter(book);
    s.lists = list(d.lists).filter(l => l && /^l\d+$/.test(l.id) && Array.isArray(l.items)).map(l => ({
      id: l.id, name: String(l.name ?? '').slice(0, 60) || 'My list', ranked: !!l.ranked,
      items: l.items.filter(i => i && (book(i.b) || typeof i.t === 'string')).map(i => book(i.b) ? { b: i.b } : { t: i.t.slice(0, 100) }),
      from: l.from && P.videoUrl(String(l.from.url ?? '')) ? { url: P.videoUrl(String(l.from.url)), who: String(l.from.who ?? '').slice(0, 60) } : null,
    }));
    s.notes = Object.fromEntries(ents(d.notes).filter(([k]) => P.canTalk(s, k))
      .map(([k, l]) => [k, list(l).filter(n => typeof n?.text === 'string' && n.text.trim()).map(n => ({ text: n.text.slice(0, 300), at: Number(n.at) || 0 }))]).filter(([, l]) => l.length));
    const me = d.me ?? {};
    s.me = { name: String(me.name ?? '').slice(0, 30), bio: String(me.bio ?? '').slice(0, 120), color: P.inks.includes(me.color) ? me.color : P.inks[0],
      photo: /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(me.photo ?? '') && me.photo.length < 90000 ? me.photo : '' };
    s.progress = Object.fromEntries(ents(d.progress).filter(([id, n]) => book(id) && n >= 0 && n <= P.books[id].issues));
    s.along = Object.fromEntries(ents(d.along).filter(([id, f]) => book(id) && Object.hasOwn(P.friends, f)));
    s.draft = Object.fromEntries(ents(d.draft).filter(([id, r]) => book(id) && r));
    s.step = Object.fromEntries(ents(d.step).filter(([id, x]) => book(id) && !s.done[id] && ['meet', 'get', 'reading'].includes(x)));
    const order = list(d.order).filter(book);
    const l = P.list(s, d.path), want = l ? P.booksIn(l) : P.paths[P.pathOf(order[0])]?.books ?? [];
    if (want.length && [...new Set(order)].sort().join() === [...want].sort().join()) { s.order = [...new Set(order)]; s.path = l ? l.id : P.pathOf(order[0]); }
    else if (l) P.follow(s, l.id);
    else if (s.picks.length) P.startPath(s);
    return s;
  };
})();
