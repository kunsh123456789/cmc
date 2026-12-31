// The page: draws the state from engine.js and handles every tap.
{
  const P = P1, KEY = 'panel-one', $ = q => document.querySelector(q);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;

  let saved = null, canSave = true;
  try { saved = localStorage.getItem(KEY); } catch { canSave = false; }
  let s = P.restore(saved);
  const ui = { open: null, form: null, inked: null, error: '', picking: false, reset: false, card: null };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { canSave = false; } };

  let timer;
  // quiet: for screen readers only, when the page already shows the change.
  const say = (t, quiet) => { $('#say').className = quiet ? 'say quiet' : 'say'; $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('#say').textContent = ''; }, 3500); };

  const STAR = '<path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}">${STAR}</svg>`).join('')}</span>`;
  const face = f => `<span class="face" style="--f:${P.friends[f]?.color ?? '#000'}" aria-hidden="true">${P.friends[f]?.name[0] ?? 'Y'}</span>`;
  const SAMPLE = '<p class="small">These friends are samples, so you can try this without an account.</p>';

  /* ---------- start ---------- */
  const startView = () => `
    <section class="hero">
      <div class="stack">
        <h1 tabindex="-1">You know the heroes. Read your first comic.</h1>
        <p>Tell us what you’ve loved on screen. We’ll give you one book to start with, say why it fits, and show you where to get it.</p>
      </div>
      <div class="page" aria-hidden="true">${['miles', 'msmarvel', 'runaways', 'raven', 'youngavengers'].map((id, i) => `<div>${P.art(id, i ? 0 : 1, i ? '' : 'fresh')}</div>`).join('')}</div>
    </section>
    <h2 id="ask">What have you loved?</h2>
    <p>Pick as many as you like.</p>
    <div class="picks" role="group" aria-labelledby="ask">${P.titles.map(t => `<button class="pick" id="t-${t.id}" data-act="pick" data-id="${t.id}" aria-pressed="${s.picks.includes(t.id)}"><b>${t.name}</b><span>${t.kind}</span></button>`).join('')}</div>
    <div class="dock" id="dock"><span id="count"></span><span class="row">${s.path ? '<button class="btn" data-act="cancelpicks">Keep my current path</button>' : ''}<button class="btn go" id="find" data-act="find">Find my first comic</button></span></div>`;

  const countPicks = () => {
    $('#dock').hidden = !s.picks.length && !ui.picking;
    $('#count').textContent = s.picks.length ? `${plural(s.picks.length, 'title')} picked` : 'Nothing picked yet';
    $('#find').disabled = !s.picks.length;
    if (s.path) $('#find').textContent = 'Find my next comic';
  };

  /* ---------- read ---------- */
  const DIGITAL = {
    Marvel: ['Marvel Comics app', 'https://www.marvel.com/comics', 'Marvel’s subscription app, run by Webtoon. It replaced Marvel Unlimited in late 2026.'],
    DC: ['DC Universe Infinite', 'https://www.dcuniverseinfinite.com/', 'DC’s own subscription app.'],
  };
  const getIt = b => {
    const [name, url, what] = DIGITAL[b.pub] ?? ['Digital edition', `https://www.amazon.com/s?k=${encodeURIComponent(b.title + ' ' + b.edition)}&i=digital-text`, `${b.pub} books aren’t in the Marvel or DC subscriptions, so buy this one on its own.`];
    return `<h2>Get the book</h2>
    <ul class="get">
      <li><h3>Library app: free with a library card</h3><p>Search hoopla, or ask your library for the printed book.</p><a class="link" href="https://www.hoopladigital.com/search?q=${encodeURIComponent(b.title)}">Search hoopla</a></li>
      <li><h3>${DIGITAL[b.pub] ? 'Subscription' : 'Buy it digitally'}: ${name}</h3><p>${what} Look for <strong>${b.find}</strong>${b.issues > 1 && !/issues/.test(b.find) ? `, ${b.pub === 'Marvel' || b.pub === 'DC' ? `issues 1 to ${b.issues}` : b.edition.toLowerCase()}` : ''}.</p><a class="link" href="${url}">Open ${DIGITAL[b.pub] ? name : 'the Kindle store'}</a></li>
      <li><h3>Comic shop: buy it in print</h3><p>Ask for “${b.title}, ${b.edition}”. If it’s not on the shelf, most shops can order it.</p><a class="link" href="https://www.comicshoplocator.com/">Find a comic shop</a></li>
    </ul><p class="small">Availability changes by country and library.</p>`;
  };

  const boxes = (n, of) => `<span class="steps" role="img" aria-label="${n} of ${of} issues">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

  const reading = (id, b) => {
    const n = s.progress[id] ?? 0, f = s.along[id], fp = f && P.friendProgress(s, id);
    return `<div class="note stack"><h2>${f ? `Reading with ${P.friends[f].name}` : 'Your reading'}</h2>
      ${b.issues > 1 ? `<div class="pace"><b>You</b>${boxes(n, b.issues)}${f ? `<b>${P.friends[f].name}</b>${boxes(fp, b.issues)}` : ''}</div>
      <p>${n ? `You’ve read ${n} of ${b.issues} issues.` : `This book has ${b.issues} issues, each about 20 pages.`}${f ? (fp > n ? ` ${P.friends[f].name} is one ahead.` : ` You’ve both reached the end.`) : ''}</p>` : f ? `<p>${P.friends[f].name} is reading it too. It’s one complete story.</p>` : '<p>This is one complete story, with no separate issues.</p>'}
      <div class="row">
        ${b.issues > 1 && n < b.issues ? `<button class="btn" id="step" data-act="step" data-n="1" data-id="${id}">I’ve read issue ${n + 1}</button>` : ''}
        <button class="btn ${b.issues === 1 || n >= b.issues || !n ? 'go' : ''}" id="done" data-act="form" data-id="${id}">${n ? 'I finished it' : 'I’ve read it'}</button>
        ${n ? `<button class="link" data-act="step" data-n="-1" data-id="${id}">Undo last issue</button>` : ''}
      </div>
      ${f ? `<button class="link" data-act="alone" data-id="${id}">Stop reading with ${P.friends[f].name}</button>${SAMPLE}` : `<div><label class="lab" for="buddy">Read it with a friend</label><select id="buddy" data-id="${id}"><option value="">Choose a friend</option>${Object.entries(P.friends).map(([k, x]) => `<option value="${k}">${x.name}</option>`).join('')}</select></div>`}</div>`;
  };

  const form = (id, b) => {
    const d = s.draft[id] ?? s.done[id] ?? {};
    return `<form class="note stack" id="review" data-id="${id}"><h2 tabindex="-1">How was it?</h2>
      <fieldset><legend>Your rating</legend><div class="rate">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="stars" id="star${i}" value="${i}" aria-label="${plural(i, 'star')}" ${d.stars == i ? 'checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg></label>`).join('')}</div></fieldset>
      <div><label class="lab" for="line">Your one-line review (optional)</label><input type="text" id="line" maxlength="140" autocomplete="off" value="${esc(d.line)}"></div>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="row"><button class="btn go">Save review</button><button type="button" class="link" data-act="noform">Not yet</button></div></form>`;
  };

  const reviews = id => {
    const r = P.reviewsFor(s, id);
    if (r.locked) return `<div class="stack"><h2>Reviews are locked</h2><p>${and(r.names)} reviewed this book. Finish it to read what they said, so nothing gets spoiled.</p></div>`;
    const me = s.done[id];
    return `<div><h2>Reviews</h2>
      <div class="review">${face()}<div><b>You</b> ${stars(me.stars)}<br>${me.line ? `<q>${esc(me.line)}</q><br>` : ''}<button class="link" data-act="form" data-id="${id}">Edit review</button></div></div>
      ${r.items.map(x => `<div class="review">${face(x.friend)}<div><b>${P.friends[x.friend].name}</b> ${stars(x.stars)}<br><q>${x.line}</q></div></div>`).join('')}${SAMPLE}</div>`;
  };

  // A panel is inked as far as you have read. ui.from is how far it was before the last change.
  const amount = id => s.done[id] ? 1 : (s.progress[id] ?? 0) / P.books[id].issues;
  const inking = id => P.art(id, amount(id), ui.inked === id ? 'fresh' : '', ui.from);

  const page = () => {
    const now = P.current(s), n = s.order.filter(id => s.done[id]).length;
    return `<section class="side" aria-labelledby="pathname"><div class="panelhead"><h2 id="pathname">${P.paths[s.path].name}</h2><b>${n} of 5 read</b></div>
      <div class="page">${s.order.map(id => `<button id="p-${id}" data-act="open" data-id="${id}" ${id === (ui.open ?? now) ? 'aria-current="true"' : ''}>${inking(id)}<span class="cap">${P.books[id].title}${s.done[id] ? '<span class="hidden">, read</span>' : ''}</span></button>`).join('')}</div>
      <p class="small" style="padding-top:12px">Panels get inked in as you read. Tap a panel to look at that book.</p></section>`;
  };

  const readView = () => {
    const now = P.current(s), id = ui.open ?? now ?? s.order.at(-1), b = P.books[id], done = s.done[id], why = P.reason(s, id), first = !s.order.some(x => s.done[x]);
    const at = s.order.indexOf(id) + 1, same = P.startedWith(id).map(f => P.friends[f].name);
    const next = now && P.books[now];
    return `<div class="cols"><article class="board stack">
      <div class="lead">${inking(id)}</div>
      <p>${P.paths[s.path].name}: ${at} of 5</p>
      <h1 tabindex="-1">${b.title}</h1>
      <p>${b.edition}. By ${b.by}. ${b.pub}.</p>
      ${ui.form === id ? form(id, b) : done ? `
        <div class="note on stack">${next
          ? `<h2>Next: ${next.title}</h2><p>${P.reason(s, now).text}</p><button class="btn" data-act="open" data-id="${now}">See the next book</button>`
          : `<h2>You finished ${P.paths[s.path].name}</h2><p>All five panels are inked. ${Object.keys(s.done).length < 25 ? 'We can start you on another path from the titles you picked.' : 'You’ve read every book we have.'}</p>${Object.keys(s.done).length < 25 ? '<div class="row"><button class="btn" data-act="newpath">Start another path</button><button class="link" data-act="picks">Change what I love</button></div>' : ''}`}</div>${reviews(id)}` : `
      <div class="stack"><p class="why">${why.text}</p>${why.title ? `<p>Suggested because you love ${why.title}.</p>` : ''}</div>
      <dl class="facts"><div><dt>Know first</dt><dd>${b.before}</dd></div><div><dt>Length</dt><dd>${b.issues > 1 ? `${b.issues} issues in one book` : 'One graphic novel'}</dd></div><div><dt>Suits</dt><dd>${b.age}</dd></div>${same.length ? `<div><dt>Friends</dt><dd>${and(same)} started with this book too (sample friends)</dd></div>` : ''}</dl>
      ${id === now && !s.progress[id] && (first || s.order.filter(x => !s.done[x]).length > 1) ? `<button class="link" data-act="skip">${first ? 'Suggest a different book' : 'Save this one for later'}</button>` : ''}
      ${getIt(b)}${reading(id, b)}${reviews(id)}`}
    </article>${page()}</div>`;
  };

  /* ---------- friends ---------- */
  const friendsView = () => {
    const mine = Object.keys(s.done).sort((a, b) => s.done[a].at - s.done[b].at)[0] ?? s.order[0];
    const all = Object.entries(P.friends).sort((a, b) => (b[1].start === mine) - (a[1].start === mine)), n = all.filter(x => x[1].start === mine).length;
    return `<div class="stack"><h1 tabindex="-1">${n ? `${plural(n, 'friend')} started where you did` : 'Where your friends started'}</h1>
      <p>Your first book ${s.done[mine] ? 'was' : 'is'} ${P.books[mine].title}.</p>${SAMPLE}
      <ul class="people">${all.map(([k, f]) => {
        const along = Object.keys(s.along).find(id => s.along[id] === k && !s.done[id]);
        const read = Object.keys(P.reviews).filter(id => P.reviews[id].some(r => r[0] === k)), both = read.filter(id => s.done[id]).length;
        return `<li class="person">${face(k)}<div><h2>${f.name}</h2><p>${f.start === mine ? '<b>Same first book as you.</b>' : `Started with ${P.books[f.start].title}.`}</p><p>${plural(read.length, 'book')} read, ${both} in common with you.</p>
        ${along ? `<button class="link" data-act="goto" data-id="${along}">Reading ${P.books[along].title} with you</button>` : P.current(s) ? `<button class="link" data-act="along" data-f="${k}">Read ${P.books[P.current(s)].title} together</button>` : ''}</div></li>`;
      }).join('')}</ul></div>`;
  };

  /* ---------- you ---------- */
  const youView = () => {
    const ids = Object.keys(s.done).sort((a, b) => s.done[b].at - s.done[a].at), y = P.year(s, new Date().getFullYear());
    return `<h1 tabindex="-1">Your top four</h1>
      <div class="four" style="margin-top:18px">${[0, 1, 2, 3].map(i => s.top[i] ? `<div>${P.art(s.top[i], 1)}<span class="cap">${P.books[s.top[i]].title}</span></div>` : `<div class="empty">${ids.length > s.top.length ? 'Add one from your books below' : 'Finish a book to fill this'}</div>`).join('')}</div>
      <div class="cols section"><section class="board"><h2>Books you’ve read</h2>
      ${ids.length ? `<ul class="shelf" style="margin-top:14px">${ids.map(id => { const on = s.top.includes(id); return `<li><div><h3>${P.books[id].title}</h3>${stars(s.done[id].stars)}${s.done[id].line ? `<p>${esc(s.done[id].line)}</p>` : ''}</div><button class="link" id="top-${id}" data-act="top" data-id="${id}" ${!on && s.top.length > 3 ? 'disabled' : ''}>${on ? 'Remove from top four' : s.top.length > 3 ? 'Top four is full' : 'Add to top four'}</button></li>`; }).join('')}</ul>` : '<p>Nothing yet. Finish your first book and it shows up here with your review.</p><a class="btn go" style="margin-top:16px" href="#read">Go to my book</a>'}</section>
      <section class="board stack"><h2>Your ${y.year} in comics</h2>
      ${y.ids.length ? `<div class="card" id="card"><p>Drawing your card…</p></div><p class="small">To keep the picture, press and hold it, or right-click and save it.</p><button class="btn go" data-act="copy">Copy as text</button>` : '<p>Finish a book this year to get a card you can share.</p>'}</section></div>
      <section class="section stack"><h2>What you love</h2><p>${s.picks.map(p => P.titles.find(t => t.id === p).name).join(', ')}.</p>
      <div class="row"><button class="btn" data-act="picks">Change these</button>${ui.reset ? '<b>This deletes your books and reviews.</b><button class="btn" data-act="reset" id="reset">Delete everything</button><button class="link" data-act="keep">Keep them</button>' : '<button class="link" data-act="askreset">Start over</button>'}</div>
      <p class="small">${canSave ? 'Your books and reviews are saved in this browser only.' : 'This browser isn’t letting us save, so your books will be gone when you close the page.'}</p></section>`;
  };

  const yearText = () => { const y = P.year(s, new Date().getFullYear()); return `My ${y.year} in comics: ${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}. My favourite was ${P.books[y.best].title}. Top four: ${s.top.map(id => P.books[id].title).join(', ') || 'still deciding'}.`; };

  const drawCard = async () => {
    const y = P.year(s, new Date().getFullYear()), W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
    await Promise.allSettled(['900 80px Archivo', '600 34px Archivo'].map(f => document.fonts.load(f)));
    const font = (w, px) => { g.font = `${w} ${px}px Archivo, Arial, sans-serif`; };
    const wrap = (t, x, top, max, lh, lines) => { let l = '', n = 0; for (const w of t.split(' ')) { if (l && g.measureText(l + w).width > max) { if (n === lines - 1) { l = l.trimEnd() + '…'; break; } g.fillText(l, x, top + n++ * lh); l = ''; } l += w + ' '; } g.fillText(l, x, top + n * lh); return top + n * lh; };
    g.fillStyle = '#A6DCF1'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#000'; font(900, 92); g.fillText(`My ${y.year}`, 60, 140); g.fillText('in comics', 60, 232);
    font(700, 40); g.fillText(`${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}`, 60, 306);
    const show = [...new Set([...s.top.filter(id => y.ids.includes(id)), ...y.ids])].slice(0, 4), n = show.length, X = 60, Y = 350, FW = 960, FH = 640;
    const cells = { 1: [[0, 0, 1, 1]], 2: [[0, 0, 1, .5], [0, .5, 1, .5]], 3: [[0, 0, 1, .5], [0, .5, .42, .5], [.42, .5, .58, .5]], 4: [[0, 0, .58, .5], [.58, 0, .42, .5], [0, .5, .42, .5], [.42, .5, .58, .5]] }[n];
    g.fillStyle = '#fff'; g.fillRect(X - 12, Y - 12, FW + 24, FH + 24);
    for (let i = 0; i < n; i++) {
      const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(P.artFile(show[i])); await img.decode();
      const [a, b, w, h] = cells[i], x = X + a * FW + 6, t = Y + b * FH + 6, cw = w * FW - 12, ch = h * FH - 12, k = Math.max(cw / 800, ch / 600);
      g.save(); g.beginPath(); g.rect(x, t, cw, ch); g.clip(); g.drawImage(img, x + (cw - 800 * k) / 2, t + (ch - 600 * k) / 2, 800 * k, 600 * k); g.restore();
      g.lineWidth = 7; g.strokeStyle = '#000'; g.strokeRect(x, t, cw, ch);
    }
    g.fillStyle = '#000'; font(600, 34); g.fillText('Favourite', 60, 1074); font(850, 48);
    const end = wrap(P.books[y.best].title, 60, 1128, 960, 54, 2);
    const line = s.done[y.best].line; if (line) { font(500, 32); wrap(`“${line}”`, 60, end + 50, 960, 40, 2); }
    font(900, 32); g.fillText('Panel One', 60, 1306);
    const box = $('#card'); if (!box) return;
    const img = new Image(); img.alt = yearText(); img.src = c.toDataURL('image/png'); box.replaceChildren(img);
  };

  /* ---------- drawing and events ---------- */
  const view = () => ['read', 'friends', 'you'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'read';
  const draw = focus => {
    const starting = !s.path || ui.picking, v = view();
    $('#nav').hidden = starting;
    for (const a of document.querySelectorAll('nav a')) a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    $('#main').innerHTML = starting ? startView() : { read: readView, friends: friendsView, you: youView }[v]();
    if (starting) countPicks();
    else if (v === 'you' && $('#card')) drawCard().catch(() => { if ($('#card')) $('#card').innerHTML = `<p>${esc(yearText())}</p>`; });
    if (focus) { const el = $(focus); el?.focus({ preventScroll: focus === 'h1' }); if (focus === 'h1') scrollTo(0, 0); }
    ui.inked = null;
  };
  const go = v => { if (location.hash === '#' + v) draw('h1'); else location.hash = v; };
  const clear = () => Object.assign(ui, { open: null, form: null, error: '', picking: false, reset: false });

  const acts = {
    main: () => $('#main').focus(),
    pick: (d, el) => { const i = s.picks.indexOf(d.id); i < 0 ? s.picks.push(d.id) : s.picks.splice(i, 1); el.setAttribute('aria-pressed', i < 0); countPicks(); if (!ui.picking) save(); },
    find: () => { s.skipped = []; if (P.startPath(s)) { clear(); save(); go('read'); } else say('You’ve read every book we have.'); },
    picks: () => { ui.before = [...s.picks]; ui.picking = true; draw('h1'); },
    cancelpicks: () => { s.picks = ui.before; clear(); draw('h1'); },
    open: d => { ui.form = null; ui.error = ''; ui.open = d.id; draw('h1'); },
    skip: () => { P.skip(s); clear(); save(); draw('h1'); },
    step: d => { const max = P.books[d.id].issues; ui.from = amount(d.id); ui.inked = d.id; s.progress[d.id] = Math.min(max, Math.max(0, (s.progress[d.id] ?? 0) + Number(d.n))); save(); draw(d.n > 0 && s.progress[d.id] < max ? '#step' : '#done'); },
    form: d => { ui.form = d.id; ui.error = ''; draw(); $('#review').scrollIntoView({ block: 'center' }); $('#review h2').focus({ preventScroll: true }); },
    noform: () => { ui.form = null; ui.error = ''; draw(); $('#done')?.focus(); },
    alone: d => { delete s.along[d.id]; save(); draw('#buddy'); },
    along: d => { const id = P.current(s); s.along[id] = d.f; save(); acts.goto({ id }); say(`You’re reading this with ${P.friends[d.f].name}.`, true); },
    goto: d => { clear(); ui.open = d.id; if (!s.order.includes(d.id)) { s.path = P.pathOf(d.id); s.order = [...P.paths[s.path].books]; save(); } go('read'); },
    newpath: () => { P.startPath(s); clear(); save(); draw('h1'); },
    top: d => { const i = s.top.indexOf(d.id); i < 0 ? s.top.length < 4 && s.top.push(d.id) : s.top.splice(i, 1); save(); draw('#top-' + d.id); },
    copy: async () => { try { await navigator.clipboard.writeText(yearText()); say('Copied.'); } catch { say(yearText()); } },
    askreset: () => { ui.reset = true; draw('#reset'); },
    keep: () => { ui.reset = false; draw('[data-act=askreset]'); },
    reset: () => { s = P.fresh(); clear(); save(); go('read'); },
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (el.tagName === 'A') e.preventDefault();
    acts[el.dataset.act](el.dataset, el);
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'buddy' || !e.target.value) return;
    s.along[e.target.dataset.id] = e.target.value; save(); draw('[data-act=alone]');
  });
  document.addEventListener('input', e => {
    const f = e.target.closest('#review'); if (!f) return;
    s.draft[f.dataset.id] = { stars: Number(f.elements.stars.value) || 0, line: f.elements.line.value }; save();
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, id = f.dataset.id, n = Number(f.elements.stars.value), isNew = !s.done[id];
    if (!n) { s.draft[id] = { stars: 0, line: f.elements.line.value }; ui.error = 'Choose a star rating to save your review.'; draw('#star1'); return; }
    ui.from = amount(id);
    P.finish(s, id, n, f.elements.line.value);
    clear(); ui.open = id; if (isNew) ui.inked = id;
    save(); draw('h1'); say(isNew ? 'Review saved. Friends’ reviews are unlocked.' : 'Review saved.', true);
  });
  addEventListener('hashchange', () => { if (view() !== 'read') clear(); else ui.picking = false; draw('h1'); });

  draw();
}
