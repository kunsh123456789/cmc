// All the rules, with no page code: what to recommend, where you are on a path, what is locked.
globalThis.P1 = globalThis.P1 || {};
(() => {
  const P = P1;
  P.fresh = () => ({ v: 1, picks: [], path: null, order: [], done: {}, skipped: [], progress: {}, along: {}, top: [], draft: {}, step: {}, faves: [], lists: [], begun: {}, notes: {}, likes: {}, adds: {}, asked: {}, hidden: [], following: {}, weeks: [], goal: 0, seen: 0, at: 0, sync: '', shared: false, comic: false, me: { name: '', bio: '', color: P.inks[0], photo: '' } });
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
  P.list = (s, id) => P.guides.find(g => g.id === id) ?? s.lists.find(l => l.id === id) ?? P.shared.find(l => l.id === id) ?? null;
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
    s.path = id; s.order = books; s.begun[id] ??= Date.now();
    return P.current(s);
  };
  // How far through a list you are. A book you're partway through counts in part.
  P.progressOf = (s, id) => {
    const books = P.booksIn(P.list(s, id)), next = books.find(b => !s.done[b]) ?? null, read = books.filter(b => s.done[b]).length;
    const part = next && s.progress[next] ? Math.min(s.progress[next] / P.books[next].issues, 0.95) : 0;
    return { begun: !!s.begun[id], read, total: books.length, next, share: books.length ? (read + part) / books.length : 0 };
  };
  // Lists you've begun and not finished: the one you're on first, then the newest.
  P.underway = s => Object.keys(s.begun).filter(id => { if (!P.list(s, id)) return false; const p = P.progressOf(s, id); return p.total && p.next; }).sort((a, b) => (b === s.path) - (a === s.path) || s.begun[b] - s.begun[a]);
  // Stop following a list. Books you've read stay read.
  P.stopList = (s, id) => {
    delete s.begun[id];
    if (s.path === id && !P.startPath(s)) { s.path = 'young'; s.order = [...P.paths.young.books]; }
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
    if (!q) return { people: [], books: [], lists: [], screens: [], free: [] };
    const cast = Object.entries(P.characters), people = cast.filter(([, c]) => hit(q, c.name)).concat(cast.filter(([, c]) => !hit(q, c.name) && hit(q, c.also))).map(([k]) => k);
    const ids = Object.keys(P.books);
    const books = [...new Set([
      ...ids.filter(id => hit(q, P.books[id].title)),
      ...people.flatMap(k => P.characters[k].books),
      ...ids.filter(id => hit(q, `${P.books[id].by} ${P.books[id].title} ${P.books[id].edition}`)),
    ])];
    const lists = [...s.lists, ...P.guides, ...P.shared].filter(l => hit(q, `${l.name} ${l.who ?? ''} ${l.about ?? ''}`)).map(l => l.id);
    return { people, books, lists, free: P.freeMore.filter(x => hit(q, x.name)), screens: P.onScreen.filter(t => hit(q, t.name)).map(t => t.id) };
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
  // A web address someone typed, tidied up, or null. Only ordinary web pages are allowed.
  P.webUrl = raw => {
    let u; try { u = new URL(/^[a-z][\w+.-]*:(?!\d)/i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()); } catch { return null; }
    return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname) && !u.username ? u.href : null;
  };
  P.emailOk = x => /^[^\s@<>"?&]+@[^\s@<>"?&]+\.[a-z]{2,}$/i.test(x);
  P.videoUrl = raw => {
    let u; try { u = new URL(/^https?:/i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return null;
    const host = u.hostname.replace(/^(www|m)\./, '');
    const id = host === 'youtu.be' ? u.pathname.slice(1) : host === 'youtube.com' ? u.searchParams.get('v') ?? u.pathname.match(/^\/(?:shorts|live)\/([\w-]+)/)?.[1] : null;
    return /^[\w-]{11}$/.test(id ?? '') ? `https://www.youtube.com/watch?v=${id}` : u.href;
  };

  const long = (more, spoil) => { const t = String(more ?? '').trim().slice(0, 2000); return t ? { more: t, ...(spoil && { spoil: true }) } : {}; };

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

  // more: a longer review. spoil: it gives away what happens in later books.
  P.finish = (s, id, stars, line, at = Date.now(), more = '', spoil = false) => {
    if (!P.books[id]) throw new Error('Unknown book');
    if (!(Number.isInteger(stars) && stars >= 1 && stars <= 5)) throw new Error('Choose 1 to 5 stars');
    const isNew = !s.done[id];
    s.done[id] = { stars, line: String(line ?? '').trim().slice(0, 140), at: s.done[id]?.at ?? at, ...long(more, spoil) };
    s.progress[id] = P.books[id].issues;
    delete s.draft[id];
    delete s.step[id];
    if (isNew && s.top.length < 4) s.top.push(id);
  };

  // Reviews stay locked until you finish the book. A locked result never carries the text.
  P.reviewsFor = (s, id) => {
    const all = P.reviews[id] ?? [];
    return s.done[id]
      ? { locked: false, items: all.map(([friend, stars, line, more, spoil]) => ({ friend, stars, line, ...(more && { more, spoil: !!spoil }) })) }
      : { locked: true, names: all.map(([f]) => P.friends[f].name) };
  };

  /* ----- comments and likes ----- */
  // A key says what a comment is under: 'r:book:friend' a review ('me' for yours), 'l:list' a list, 'c:book:3' the chat about issue 3.
  const parse = key => { const m = /^(?:r:([a-z0-9]+):(.+)|l:(.+)|c:([a-z0-9]+):(\d+))$/i.exec(String(key)); return !m ? null : m[1] ? { kind: 'r', book: m[1], who: m[2] } : m[3] ? { kind: 'l', list: m[3] } : { kind: 'c', book: m[4], n: Number(m[5]) }; };
  const goodKey = key => { const k = parse(key); return !!k && key.length < 300 && (k.kind === 'l' || Object.hasOwn(P.books, k.book)); };
  // The same key as other people see it: "my review" and "my list" carry your id.
  P.global = key => P.me ? key.replace(/^(r:[^:]+:)me$/, (_, a) => a + P.me).replace(/^l:(l\d+)$/, (_, l) => `l:${P.me}~${l}`) : key;
  P.canTalk = (s, key) => {
    const k = parse(key);
    if (!goodKey(key)) return false;
    if (k.kind === 'l') return !!P.list(s, k.list);
    if (k.kind === 'c') return k.n >= 1 && k.n <= P.books[k.book].issues && (!!s.done[k.book] || (s.progress[k.book] ?? 0) >= k.n);
    return !!s.done[k.book] && (k.who === 'me' || (P.reviews[k.book] ?? []).some(r => r[0] === k.who));
  };
  // Under the same lock as reviews: null, with no text or count, until you've read that far.
  P.comments = (s, key) => {
    if (!P.canTalk(s, key)) return null;
    const g = P.global(key), like = (who, at) => `${g}|${who}|${at}`;
    return [
      ...(P.notes[key] ?? []).map(([friend, text], i) => ({ friend, text, at: i, like: like(friend, i) })),
      ...Object.entries(P.friends).flatMap(([friend, f]) => (f.notes?.[g] ?? []).map(n => ({ friend, text: n.text, at: n.at, like: like(friend, n.at) }))),
      ...(s.notes[key] ?? []).map((n, i) => ({ mine: i, text: n.text, at: n.at, like: like(P.me ?? 'me', n.at) })),
    ].sort((a, b) => a.at - b.at);
  };
  P.comment = (s, key, text, at = Date.now()) => {
    const t = String(text ?? '').trim().slice(0, 300);
    if (!t || !P.canTalk(s, key)) return false;
    (s.notes[key] ??= []).push({ text: t, at });
    return true;
  };
  P.uncomment = (s, key, i) => { s.notes[key]?.splice(i, 1); if (!s.notes[key]?.length) delete s.notes[key]; };
  P.like = (s, key, at = Date.now()) => { if (s.likes[key]) delete s.likes[key]; else s.likes[key] = at; return !!s.likes[key]; };
  P.likers = key => Object.keys(P.friends).filter(f => P.friends[f].likes?.[key]);
  P.likes = (s, key) => P.likers(key).length + (s.likes[key] ? 1 : 0);

  /* ----- real people ----- */
  // What was here before anyone joined: nobody, except in the tests.
  const before = { friends: P.friends, reviews: P.reviews, notes: P.notes };
  P.me = null; P.shared = [];
  P.bytes = x => new TextEncoder().encode(JSON.stringify(x)).length;
  // What everyone else can see of you. Never includes your photo, drafts, what you've hidden.
  P.publicOf = s => {
    const done = Object.fromEntries(Object.entries(s.done).sort((a, b) => b[1].at - a[1].at).slice(0, 300));
    const out = { v: 1, name: s.me.name, bio: s.me.bio, color: s.me.color, top: s.top, faves: s.faves.slice(0, 200), done, progress: s.progress, along: s.along, asked: s.asked,
      lists: s.lists.slice(0, 40), notes: Object.fromEntries(Object.entries(s.notes).map(([k, l]) => [P.global(k), l])), likes: s.likes, adds: s.adds, following: s.following, at: s.at };
    for (const id of Object.keys(done).reverse()) { if (P.bytes(out) < 200000) break; const { more, ...rest } = done[id]; done[id] = rest; } // stay under the storage limit
    return out;
  };
  // Other people's data can hold anything, so it goes through the same cleaning as a saved file.
  P.person = raw => {
    const r = P.restore(JSON.stringify({ ...raw, v: 1, order: [], path: null, picks: [], me: { name: raw?.name, bio: raw?.bio, color: raw?.color } }));
    const first = Object.keys(r.done).sort((a, b) => r.done[a].at - r.done[b].at)[0];
    return { real: true, name: r.me.name.trim() || 'Someone', bio: r.me.bio, color: r.me.color, start: first, top: r.top, faves: r.faves, done: r.done, progress: r.progress, along: r.along, asked: r.asked, lists: r.lists, notes: r.notes, likes: r.likes, adds: r.adds, following: r.following, at: r.at };
  };
  // Who follows whom, among people you can see. Leave the id out for you. You appear in friends' lists under P.me.
  P.followingOf = (s, id) => Object.keys(id ? P.friends[id].following ?? {} : s.following).filter(f => f !== id && (Object.hasOwn(P.friends, f) || (id && f === P.me)));
  P.followersOf = (s, id) => [...id && P.me && Object.hasOwn(s.following, id) ? [P.me] : [], ...Object.keys(P.friends).filter(f => f !== id && Object.hasOwn(P.friends[f].following ?? {}, id ?? P.me ?? ''))];
  // docs: [id, data] for everyone who joined. Hidden people disappear along with all they wrote.
  P.setPeople = (s, docs, blocked = []) => {
    const others = docs.filter(([id]) => id !== P.me && !blocked.includes(id) && !s.hidden.includes(id) && /^[\w\-.~:@+]{1,200}$/.test(id));
    if (!others.length) { Object.assign(P, before); P.shared = []; return false; }
    P.friends = Object.fromEntries(others.map(([id, d]) => [id, P.person(d)]));
    P.reviews = {}; P.notes = {}; P.shared = [];
    for (const [f, x] of Object.entries(P.friends)) {
      for (const [id, r] of Object.entries(x.done)) (P.reviews[id] ??= []).push([f, r.stars, r.line, r.more, r.spoil]);
      for (const l of x.lists) P.shared.push({ ...l, id: `${f}~${l.id}`, owner: f });
    }
    return true;
  };
  // Comics friends suggest for a list of yours.
  P.suggested = (s, l) => { const g = P.global('l:' + l.id).slice(2), have = P.booksIn(l); return Object.entries(P.friends).flatMap(([f, x]) => (x.adds?.[g] ?? []).filter(a => !have.includes(a.b)).map(a => ({ friend: f, b: a.b }))); };

  // What friends have been up to, newest first. you: it's about you.
  P.feed = s => {
    const out = [];
    for (const [f, x] of Object.entries(P.friends)) {
      if (!x.real) { for (const [id, l] of Object.entries(P.reviews)) for (const r of l) if (r[0] === f) out.push({ f, kind: 'read', book: id, stars: r[1], at: 0 }); continue; }
      for (const [id, r] of Object.entries(x.done)) out.push({ f, kind: 'read', book: id, stars: r.stars, at: r.at });
      for (const l of x.lists) if (l.items.length) out.push({ f, kind: 'list', list: `${f}~${l.id}`, at: Number(l.id.slice(1)) });
      const mine = k => k?.kind === 'r' ? k.who === P.me : k?.kind === 'l' ? k.list.startsWith(P.me + '~') : false, ref = k => k.kind === 'l' ? { list: k.list.split('~').at(-1) } : { book: k.book };
      for (const [key, l] of Object.entries(x.notes)) { const k = parse(key); if (mine(k)) for (const n of l) out.push({ f, kind: 'talk', key, ...ref(k), at: n.at, you: true }); }
      for (const [key, at] of Object.entries(x.likes)) {
        const [g, who] = key.split('|'), k = parse(g);
        if (who ? who === P.me : mine(k)) out.push({ f, kind: 'like', key, what: who ? 'comment' : k.kind === 'l' ? 'list' : 'review', ...ref(k), at, you: true });
      }
      for (const [g, l] of Object.entries(x.adds)) if (g.startsWith(P.me + '~')) for (const a of l) out.push({ f, kind: 'suggest', list: g.split('~').at(-1), book: a.b, at: a.at, you: true });
      if (P.me && Object.hasOwn(x.following, P.me)) out.push({ f, kind: 'fan', at: x.following[P.me], you: true });
      for (const [id, who] of Object.entries(x.along)) if (who === P.me && !x.done[id]) out.push({ f, kind: 'along', book: id, at: x.asked[id] ?? 0, you: true });
    }
    return out.filter(e => !e.list || P.list(s, e.list)).sort((a, b) => b.at - a.at).slice(0, 60);
  };
  P.unseen = s => P.feed(s).filter(e => e.you && e.at > s.seen).length;

  // Two copies of your data, from two devices that have never met: keep everything from both.
  P.merge = (a, b) => {
    const [n, o] = a.at >= b.at ? [a, b] : [b, a], both = k => ({ ...o[k], ...n[k] }), uniq = k => [...new Set([...n[k], ...o[k]])];
    const out = { ...n, done: both('done'), progress: both('progress'), begun: both('begun'), notes: both('notes'), likes: both('likes'), adds: both('adds'), following: both('following'), faves: uniq('faves'), weeks: uniq('weeks').sort((x, y) => x - y), hidden: uniq('hidden'),
      lists: [...n.lists, ...o.lists.filter(l => !n.lists.some(x => x.id === l.id))], top: uniq('top').slice(0, 4), me: n.me.name ? n.me : o.me.name ? o.me : n.me, goal: n.goal || o.goal, shared: a.shared || b.shared };
    if (!out.path && o.path) { out.path = o.path; out.order = o.order; }
    return out;
  };

  /* ----- goal and streak ----- */
  // Weeks start on Monday, in the reader's own time zone.
  P.week = (t = Date.now()) => Math.floor((Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5) + 3) / 7);
  P.log = (s, t) => { const w = P.week(t); if (!s.weeks.includes(w)) s.weeks = [...s.weeks, w].sort((a, b) => a - b).slice(-200); };
  // Weeks in a row with some reading. This week still counts as open until it ends.
  P.streak = (s, t) => { let w = P.week(t), n = 0; if (!s.weeks.includes(w)) w--; while (s.weeks.includes(w)) { n++; w--; } return n; };

  /* ----- finding comics ----- */
  P.onScreen = [...P.titles.filter(t => !P.screens.some(x => x.id === t.id)), ...P.screens];
  P.writers = id => P.books[id].by.split(/, | and /).filter(x => x !== 'others');
  const age = id => { const a = P.books[id].age; return /^All/.test(a) ? 'all' : /^Teen/.test(a) ? 'teen' : /^Older/.test(a) ? 'older' : 'mature'; };
  P.ages = { all: 'All ages', teen: 'Teen', older: 'Older teen', mature: 'Mature' };
  P.lengths = { short: 'Up to 6 issues', mid: '7 to 12 issues', long: '13 or more' };
  P.kinds = { whole: 'One complete story', start: 'First book of a series' };
  const size = id => { const b = P.books[id]; return b.len || b.issues > 12 ? 'long' : b.issues > 6 ? 'mid' : 'short'; };
  const kind = id => /^(Complete story|Graphic novel|The Complete Collection|By Claremont)/.test(P.books[id].edition) && !/Volume/.test(P.books[id].edition) ? 'whole' : 'start';
  P.filter = (ids, f) => ids.filter(id => (!f.mood || P.moods[f.mood].books.includes(id)) && (!f.length || size(id) === f.length) && (!f.age || age(id) === f.age) && (!f.kind || kind(id) === f.kind));

  // Comics close to this one: shared characters count most, then writers, mood and team.
  P.similar = (id, max = 6) => {
    const sets = [[Object.values(P.characters), 3], [Object.values(P.moods), 2], [Object.values(P.publishers).flatMap(p => Object.values(p.teams)), 1], [Object.values(P.paths), 1]], by = P.writers(id);
    const score = x => sets.reduce((n, [l, w]) => n + w * l.filter(g => g.books.includes(id) && g.books.includes(x)).length, 0) + 2 * P.writers(x).filter(w => by.includes(w)).length;
    return Object.keys(P.books).filter(x => x !== id).map(x => [x, score(x)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, max).map(x => x[0]);
  };

  const count = l => { const m = new Map(); for (const x of l) m.set(x, (m.get(x) ?? 0) + 1); return [...m].sort((a, b) => b[1] - a[1]); };
  P.stats = s => {
    const ids = Object.keys(s.done);
    return { books: ids.length, issues: ids.reduce((n, id) => n + P.books[id].issues, 0), average: ids.length ? ids.reduce((n, id) => n + s.done[id].stars, 0) / ids.length : 0,
      characters: count(ids.flatMap(id => Object.keys(P.characters).filter(k => P.characters[k].books.includes(id)))).slice(0, 5),
      makers: count(ids.flatMap(P.writers)).slice(0, 5), publishers: count(ids.map(id => P.books[id].pub)) };
  };

  /* ----- bringing books in from another app ----- */
  P.csv = text => {
    const rows = [[]]; let cell = '', q = false; const t = String(text).slice(0, 3e6).replace(/^\uFEFF/, '');
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === '"' && t[i + 1] === '"') { cell += c; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
      else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
      else if (c !== '\r') cell += c;
    }
    rows.at(-1).push(cell);
    return rows.filter(r => r.some(x => x.trim()));
  };
  // A Goodreads export, or any table with a Title column. Null when there isn't one.
  P.readExport = (s, text) => {
    const [head, ...rows] = P.csv(text), col = (...n) => (head ?? []).findIndex(h => n.includes(h.trim().toLowerCase()));
    const T = col('title', 'full title', 'name'), R = col('my rating', 'rating'), D = col('date read', 'date'), S = col('exclusive shelf'), V = col('my review', 'review');
    if (T < 0) return null;
    const out = { rated: [], unrated: [], want: [], have: 0, missed: 0 }, seen = new Set();
    for (const r of rows) {
      const title = r[T] ?? '', id = P.matchBook(title), vol = /\bvol(?:ume)?\.?\s*(\d+)/i.exec(title)?.[1], ours = id && /Volume (\d+)/.exec(P.books[id].edition)?.[1];
      if (!id || (vol && vol !== (ours ?? '1')) || seen.has(id)) { if (!seen.has(id) || !id) out.missed++; continue; }
      seen.add(id);
      const shelf = r[S] ?? 'read', stars = Math.round(Number(r[R])), review = (r[V] ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(), at = Date.parse((r[D] ?? '').replace(/\//g, '-')) || Date.now();
      if (s.done[id]) out.have++;
      else if (shelf === 'to-read') out.want.push(id);
      else if (shelf !== 'read') out.missed++;
      else if (stars >= 1 && stars <= 5) out.rated.push({ id, stars, at, line: review.length <= 140 ? review : '', more: review.length > 140 ? review : '' });
      else out.unrated.push(id);
    }
    return out;
  };
  P.bringIn = (s, r) => {
    for (const x of r.rated) if (!s.done[x.id]) P.finish(s, x.id, x.stars, x.line, x.at, x.more);
    if (r.want.length) P.makeList(s, { name: 'Want to read', items: r.want.map(b => ({ b })) });
    if (r.unrated.length) P.makeList(s, { name: 'Read, not rated yet', items: r.unrated.map(b => ({ b })) });
  };

  // The screen a book is on: meet it, get it, read it, then done.
  P.stepOf = (s, id) => s.done[id] ? 'done' : s.step[id] ?? (s.progress[id] ? 'reading' : 'meet');

  P.startedWith = id => Object.keys(P.friends).filter(f => P.friends[f].start === id);

  // Sample friends keep pace: one issue ahead of you, never past the end.
  // Real friends show their own progress.
  P.friendProgress = (s, id) => { const f = P.friends[s.along[id]]; return f?.real ? f.done[id] ? P.books[id].issues : f.progress[id] ?? 0 : Math.min(P.books[id].issues, (s.progress[id] ?? 0) + 1); };
  // Who you're reading a book with, if they're still around.
  P.buddy = (s, id) => Object.hasOwn(P.friends, s.along[id] ?? '') ? s.along[id] : null;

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
      .map(([id, r]) => [id, { stars: Math.round(r.stars), line: String(r.line ?? '').slice(0, 140), at: Number(r.at), ...long(r.more, r.spoil) }]));
    s.top = [...new Set(list(d.top))].filter(book).slice(0, 4);
    s.faves = [...new Set(list(d.faves))].filter(book);
    s.lists = list(d.lists).filter(l => l && /^l\d+$/.test(l.id) && Array.isArray(l.items)).map(l => ({
      id: l.id, name: String(l.name ?? '').slice(0, 60) || 'My list', ranked: !!l.ranked,
      items: l.items.filter(i => i && (book(i.b) || typeof i.t === 'string')).map(i => book(i.b) ? { b: i.b } : { t: i.t.slice(0, 100) }),
      from: l.from && P.videoUrl(String(l.from.url ?? '')) ? { url: P.videoUrl(String(l.from.url)), who: String(l.from.who ?? '').slice(0, 60) } : null,
    }));
    s.notes = Object.fromEntries(ents(d.notes).filter(([k]) => goodKey(k))
      .map(([k, l]) => [k, list(l).filter(n => typeof n?.text === 'string' && n.text.trim()).map(n => ({ text: n.text.slice(0, 300), at: Number(n.at) || 0 }))]).filter(([, l]) => l.length));
    const me = d.me ?? {};
    s.me = { name: String(me.name ?? '').slice(0, 30), bio: String(me.bio ?? '').slice(0, 120), color: P.inks.includes(me.color) ? me.color : P.inks[0],
      photo: /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(me.photo ?? '') && me.photo.length < 90000 ? me.photo : '' };
    s.progress = Object.fromEntries(ents(d.progress).filter(([id, n]) => book(id) && n >= 0 && n <= P.books[id].issues));
    s.along = Object.fromEntries(ents(d.along).filter(([id, f]) => book(id) && typeof f === 'string' && f.length <= 200));
    s.asked = Object.fromEntries(ents(d.asked).filter(([id, t]) => book(id) && t > 0));
    s.likes = Object.fromEntries(ents(d.likes).filter(([k, t]) => goodKey(k.split('|')[0]) && t > 0).slice(-2000));
    s.adds = Object.fromEntries(ents(d.adds).map(([k, l]) => [k, list(l).filter(a => book(a?.b)).map(a => ({ b: a.b, at: Number(a.at) || 0 })).slice(0, 50)]).filter(([k, l]) => k.length < 300 && l.length));
    s.hidden = list(d.hidden).filter(x => typeof x === 'string').slice(0, 500);
    s.following = Object.fromEntries(ents(d.following).filter(([k, t]) => /^[\w\-.~:@+]{1,200}$/.test(k) && k !== '__proto__' && t > 0).slice(0, 1000));
    s.weeks = list(d.weeks).filter(Number.isInteger);
    s.begun = Object.fromEntries(ents(d.begun).filter(([k, t]) => /^[\w\-.~:@+]{1,260}$/.test(k) && t > 0).slice(0, 200));
    s.goal = Number.isInteger(d.goal) && d.goal > 0 && d.goal <= 999 ? d.goal : 0;
    s.seen = Number(d.seen) || 0; s.at = Number(d.at) || 0; s.shared = d.shared === true; s.comic = d.comic === true; s.sync = typeof d.sync === 'string' ? d.sync : '';
    s.draft = Object.fromEntries(ents(d.draft).filter(([id, r]) => book(id) && r));
    s.step = Object.fromEntries(ents(d.step).filter(([id, x]) => book(id) && !s.done[id] && ['meet', 'get', 'reading'].includes(x)));
    const order = list(d.order).filter(book);
    const l = P.list(s, d.path), want = l ? P.booksIn(l) : P.paths[P.pathOf(order[0])]?.books ?? [];
    if (want.length && [...new Set(order)].sort().join() === [...want].sort().join()) { s.order = [...new Set(order)]; s.path = l ? l.id : P.pathOf(order[0]); if (l) s.begun[l.id] ??= Date.now(); }
    else if (l) P.follow(s, l.id);
    else if (s.picks.length) P.startPath(s);
    return s;
  };

  // What each issue is really called: '#404', or null for a book where we only count.
  P.issueNo = (id, n) => { const f = P.starts[id] ?? 1; return P.books[id].issues < 2 || f === false ? null : Array.isArray(f) ? f[n - 1] : `#${f + n - 1}`; };
  // 'Batman (1940) #404–407'
  P.holding = id => P.holds[id] ?? (P.issueNo(id, 1) && `${P.books[id].find.replace(/,? (from )?issues? .*$/, '')} ${P.issueNo(id, 1)}–${P.issueNo(id, P.books[id].issues).slice(1)}`);

  // Writers and artists, with their books. Their names link to a page once we have two.
  P.creators = {};
  for (const [id, b] of Object.entries(P.books)) for (const name of b.by.split(/, | and /)) if (name !== 'others') { const k = P.norm(name).replace(/ /g, '-'); (P.creators[k] ??= { name, books: [] }).books.push(id); }
})();
