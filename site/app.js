// The page: draws the state from engine.js and handles every tap.
{
  const P = P1, KEY = 'panel-one', $ = q => document.querySelector(q);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;

  let saved = null, canSave = true;
  try { saved = localStorage.getItem(KEY); } catch { canSave = false; }
  let s = P.restore(saved);
  const ui = { open: null, form: false, way: null, buddy: false, inked: null, from: 0, error: '', picking: false, reset: false };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { canSave = false; } };

  let timer;
  // quiet: for screen readers only, when the page already shows the change.
  const say = (t, quiet) => { $('#say').className = quiet ? 'say quiet' : 'say'; $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('#say').textContent = ''; }, 3500); };

  const STAR = '<path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}">${STAR}</svg>`).join('')}</span>`;
  const face = f => `<span class="face" style="--f:${P.friends[f]?.color ?? '#000'}" aria-hidden="true">${P.friends[f]?.name[0] ?? 'Y'}</span>`;
  const SAMPLE = '<p class="small">These friends are samples, so you can try this without an account.</p>';
  const names = ids => and(ids.map(f => P.friends[f].name));

  /* ---------- start ---------- */
  const startView = () => `<section class="screen wide">
      ${s.path ? '' : `<div class="strip" aria-hidden="true">${['miles', 'msmarvel', 'runaways'].map((id, i) => `<div>${P.art(id, i ? 0 : 1, i ? '' : 'fresh')}</div>`).join('')}</div>`}
      <h1 tabindex="-1">${s.path ? 'What do you love?' : 'You know the heroes. Read your first comic.'}</h1>
      <p>Pick the films, shows and games you’ve loved. We’ll find ${s.path ? 'your next' : 'one'} comic to match.</p>
      <div class="picks" role="group" aria-label="Films, shows and games">${P.titles.map(t => `<button class="pick" id="t-${t.id}" data-act="pick" data-id="${t.id}" aria-pressed="${s.picks.includes(t.id)}">${t.name} <span>${t.kind.toLowerCase()}</span></button>`).join('')}</div>
      <div class="dock"><button class="btn go" id="find" data-act="find">Find my comic</button>${s.path ? '<button class="link" data-act="cancelpicks">Keep my current path</button>' : ''}</div></section>`;
  const countPicks = () => { $('#find').disabled = !s.picks.length; $('#find').textContent = s.picks.length ? 'Find my comic' : 'Pick at least one'; };

  /* ---------- read: one screen per step ---------- */
  // A panel is inked as far as you have read. ui.from is how far it was before the last change.
  const amount = id => s.done[id] ? 1 : (s.progress[id] ?? 0) / P.books[id].issues;
  const inking = id => P.art(id, amount(id), ui.inked === id ? 'fresh' : '', ui.from);
  const back = (act, text) => `<button class="link back" data-act="${act}">${text}</button>`;
  // Picture on one side, the step on the other. On a phone they stack.
  const screen = (id, cls, body) => `<article class="screen step ${cls}"><div class="lead">${inking(id)}</div><div class="body">${body}</div></article>`;

  const meet = (id, b) => {
    const why = P.reason(s, id), same = P.startedWith(id), now = P.current(s), first = !s.order.some(x => s.done[x]);
    const canSkip = id === now && (first || s.order.filter(x => !s.done[x]).length > 1);
    return screen(id, '', `
      ${id === now ? `<a class="link back" href="#path">${P.paths[s.path].name}, ${s.order.indexOf(id) + 1} of 5</a>` : back('now', `Back to ${P.books[now].title}`)}
      <h1 tabindex="-1">${b.title}</h1>
      <p class="why">${why.text}</p>
      <p class="small"><b>Know first:</b> ${b.before}</p>
      <p class="small">${b.issues > 1 ? `${b.issues} issues` : 'One graphic novel'}. ${b.age}.${same.length ? ` ${names(same)} started here too.` : ''}</p>
      <div class="acts"><button class="btn go" data-act="to" data-step="get" data-id="${id}">Get this book</button>
      <div class="row">${canSkip ? `<button class="link" data-act="skip">${first ? 'Suggest another' : 'Save for later'}</button>` : ''}<button class="link" data-act="form">I’ve already read it</button></div></div>`);
  };

  const DIGITAL = {
    Marvel: ['Marvel Comics app', 'https://www.marvel.com/comics', 'This is Marvel’s subscription app, run by Webtoon. It replaced Marvel Unlimited in late 2026.'],
    DC: ['DC Universe Infinite', 'https://www.dcuniverseinfinite.com/', 'This is DC’s own subscription app.'],
  };
  const ways = b => {
    const d = DIGITAL[b.pub], range = b.issues > 1 && !/issues/.test(b.find) ? (d ? `, issues 1 to ${b.issues}` : `, ${b.edition.toLowerCase()}`) : '';
    return [
      ['library', 'Borrow it', 'Free with a library card', 'Search hoopla, or ask your library for the printed book.', 'Search hoopla', `https://www.hoopladigital.com/search?q=${encodeURIComponent(b.title)}`],
      ['digital', d ? 'Subscribe' : 'Buy it digitally', d ? d[0] : 'Kindle store', `${d ? d[2] : `${b.pub} books aren’t in the Marvel or DC subscriptions.`} Look for <b>${b.find}</b>${range}.`, d ? `Open ${d[0]}` : 'Open the Kindle store', d ? d[1] : `https://www.amazon.com/s?k=${encodeURIComponent(b.title + ' ' + b.edition)}&i=digital-text`],
      ['shop', 'Buy it in print', 'From a comic shop', `Ask for <b>${b.title}</b>, ${b.edition}. Most shops can order it.`, 'Find a comic shop', 'https://www.comicshoplocator.com/'],
    ];
  };
  const get = (id, b) => screen(id, 'compact', `
      ${back('meet', 'Back')}
      <h1 tabindex="-1">How do you want to read it?</h1>
      <ul class="ways">${ways(b).map(([k, name, sub, text, label, url]) => { const on = ui.way === k; return `<li class="${on ? 'on' : ''}"><button id="way-${k}" data-act="way" data-way="${k}" aria-expanded="${on}"><b>${name}</b><span>${sub}</span></button>${on ? `<div><p>${text}</p><a class="btn" href="${url}">${label}</a></div>` : ''}</li>`; }).join('')}</ul>
      <div class="acts"><button class="btn go" data-act="to" data-step="reading" data-id="${id}">I have it</button></div>`);

  const reading = (id, b) => {
    const n = s.progress[id] ?? 0, f = s.along[id], all = n >= b.issues, one = b.issues === 1, by = P.reviewsFor(s, id).names;
    const buddy = f
      ? `<div class="with">${face(f)}<p>Reading with ${P.friends[f].name}${one ? '' : P.friendProgress(s, id) > n ? ', who’s one issue ahead' : ', who’s finished too'}. <span class="small">Sample friend.</span></p><button class="link" data-act="alone" data-id="${id}">Stop</button></div>`
      : ui.buddy ? `<div><p><b>Read it with</b></p><div class="faces">${Object.entries(P.friends).map(([k, x]) => `<button data-act="buddy" data-id="${id}" data-f="${k}">${face(k)}${x.name}</button>`).join('')}</div></div>`
      : '<button class="link" id="ask" data-act="askbuddy">Read it with a friend</button>';
    return screen(id, '', `
      ${back('toget', 'Where to get it')}
      <h1 tabindex="-1">${b.title}</h1>
      ${one ? '<p class="why">This is one complete story. Come back when you’ve finished it.</p>' : `<div><p class="why">${all ? 'That’s every issue.' : n ? `${n} of ${b.issues} issues read` : `${b.issues} issues to go`}</p><div class="bar" role="img" aria-label="${n} of ${b.issues} issues read"><i style="width:${n / b.issues * 100}%"></i></div></div>`}
      ${buddy}
      <p class="small">${names(P.reviews[id].map(r => r[0]))} reviewed this. You can read ${by.length > 1 ? 'their reviews' : 'the review'} once you finish.</p>
      <div class="acts">${one || all ? '<button class="btn go" id="next" data-act="form">I finished it</button>' : `<button class="btn go" id="next" data-act="step" data-n="1" data-id="${id}">I’ve read issue ${n + 1}</button>`}
      <div class="row">${one || all ? '' : '<button class="link" data-act="form">I finished it</button>'}${n ? `<button class="link" data-act="step" data-n="-1" data-id="${id}">Undo</button>` : ''}</div></div>`);
  };

  const form = (id, b) => {
    const d = s.draft[id] ?? s.done[id] ?? {};
    return screen(id, 'compact', `
      ${back('noform', 'Back')}
      <h1 tabindex="-1">How was ${b.title}?</h1>
      <form id="review" data-id="${id}">
      <fieldset><legend class="hidden">Your rating</legend><div class="rate">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="stars" id="star${i}" value="${i}" aria-label="${plural(i, 'star')}" ${d.stars == i ? 'checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg></label>`).join('')}</div></fieldset>
      <div><label for="line">Your review in one line (optional)</label><input type="text" id="line" maxlength="140" autocomplete="off" value="${esc(d.line)}"></div>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="acts"><button class="btn go">Save review</button></div></form>`);
  };

  const finished = id => {
    const me = s.done[id], now = P.current(s), more = Object.keys(s.done).length < 25;
    return screen(id, '', `
      <a class="link back" href="#path">${P.paths[s.path].name}, ${s.order.filter(x => s.done[x]).length} of 5 read</a>
      <h1 tabindex="-1">${P.books[id].title}</h1>
      <div class="review">${face()}<p>${stars(me.stars)}<br>${me.line ? `${esc(me.line)}<br>` : ''}<button class="link" data-act="form">Edit your review</button></p></div>
      ${P.reviewsFor(s, id).items.map(x => `<div class="review">${face(x.friend)}<p><b>${P.friends[x.friend].name}</b> ${stars(x.stars)}<br>${x.line}</p></div>`).join('')}
      <p class="small">Friends’ reviews are samples.</p>
      <div class="acts">${now ? `<p class="small">Next on your path: <b>${P.books[now].title}</b></p><button class="btn go" data-act="now">See the next book</button>`
        : more ? `<p>You’ve read all of ${P.paths[s.path].name}.</p><button class="btn go" data-act="newpath">Start another path</button>` : '<p>You’ve read every book we have.</p>'}</div>`);
  };

  const shown = () => ui.open ?? P.current(s) ?? s.order.at(-1);
  const readView = () => { const id = shown(), b = P.books[id]; return ui.form ? form(id, b) : { meet, get, reading, done: finished }[P.stepOf(s, id)](id, b); };

  /* ---------- path ---------- */
  const pathView = () => {
    const now = P.current(s), n = s.order.filter(id => s.done[id]).length;
    return `<section class="screen wide"><h1 tabindex="-1">${P.paths[s.path].name}</h1><p>${n} of 5 read. Each panel inks in as you read its book.</p>
      <div class="page">${s.order.map(id => `<button id="p-${id}" data-act="goto" data-id="${id}" ${id === now ? 'aria-current="step"' : ''}>${inking(id)}<span class="cap">${P.books[id].title}${s.done[id] ? '<span class="hidden">, read</span>' : id === now ? '<span class="hidden">, you’re here</span>' : ''}</span></button>`).join('')}</div></section>`;
  };

  /* ---------- friends ---------- */
  const friendsView = () => {
    const mine = Object.keys(s.done).sort((a, b) => s.done[a].at - s.done[b].at)[0] ?? s.order[0], now = P.current(s);
    const item = k => {
      const f = P.friends[k], along = Object.keys(s.along).find(id => s.along[id] === k && !s.done[id]);
      return `<li>${face(k)}<div><b>${f.name}</b><p class="small">${along ? `Reading ${P.books[along].title} with you` : `Started with ${P.books[f.start].title}`}</p></div>${along ? `<button class="link" data-act="goto" data-id="${along}">Open</button>` : now ? `<button class="link" data-act="buddy" data-id="${now}" data-f="${k}" aria-label="Read ${P.books[now].title} with ${f.name}">Read together</button>` : ''}</li>`;
    };
    const same = P.startedWith(mine), rest = Object.keys(P.friends).filter(k => !same.includes(k));
    return `<section class="screen"><h1 tabindex="-1">Friends</h1>
      ${same.length ? `<h2>Started where you did</h2><ul class="list">${same.map(item).join('')}</ul><h2>Started somewhere else</h2>` : `<p>None of your friends started with ${P.books[mine].title}. You’re the first.</p>`}
      <ul class="list">${rest.map(item).join('')}</ul>${SAMPLE}</section>`;
  };

  /* ---------- you ---------- */
  const youView = () => {
    const ids = Object.keys(s.done).sort((a, b) => s.done[b].at - s.done[a].at), y = P.year(s, new Date().getFullYear());
    if (!ids.length) return `<section class="screen"><h1 tabindex="-1">Your top four</h1><p>Finish your first book and it goes here, with your review.</p><div class="acts"><a class="btn go" href="#read">Go to my book</a></div>${settings()}</section>`;
    return `<section class="screen"><h1 tabindex="-1">Your top four</h1>
      <div class="four">${[0, 1, 2, 3].map(i => s.top[i] ? `<div>${P.art(s.top[i], 1)}<span class="hidden">${P.books[s.top[i]].title}</span></div>` : '<div class="empty"><span class="hidden">Empty</span></div>').join('')}</div>
      ${y.ids.length ? `<a class="btn" href="#year">See your ${y.year} card</a>` : ''}
      <h2>Books you’ve read</h2>
      <ul class="list">${ids.map(id => { const on = s.top.includes(id); return `<li><div><b>${P.books[id].title}</b><p>${stars(s.done[id].stars)}</p>${s.done[id].line ? `<p class="small">${esc(s.done[id].line)}</p>` : ''}</div><button class="link" id="top-${id}" data-act="top" data-id="${id}" ${!on && s.top.length > 3 ? 'disabled' : ''}>${on ? 'Remove from top four' : s.top.length > 3 ? 'Top four is full' : 'Add to top four'}</button></li>`; }).join('')}</ul>
      ${settings()}</section>`;
  };
  const settings = () => `<div class="foot"><div class="row"><button class="link" data-act="picks">Change what I love</button>${ui.reset ? '' : '<button class="link" data-act="askreset">Start over</button>'}</div>
      ${ui.reset ? '<p>This deletes your books and reviews.</p><div class="row"><button class="btn" data-act="reset" id="reset">Delete everything</button><button class="link" data-act="keep">Keep them</button></div>' : ''}
      <p class="small">${canSave ? 'Your books and reviews are saved in this browser only.' : 'This browser isn’t letting us save, so your books will be gone when you close the page.'}</p></div>`;

  const yearView = () => { const y = P.year(s, new Date().getFullYear()); return `<section class="screen"><a class="link back" href="#you">Back</a><h1 tabindex="-1">Your ${y.year} in comics</h1>
      ${y.ids.length ? '<div class="card" id="card"><p>Drawing your card…</p></div><p class="small">To keep the picture, press and hold it, or right-click and save it.</p><div class="acts"><button class="btn go" data-act="copy">Copy as text</button></div>' : '<p>Finish a book this year to get a card you can share.</p>'}</section>`; };

  const yearText = () => { const y = P.year(s, new Date().getFullYear()); return `My ${y.year} in comics: ${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}. My favourite was ${P.books[y.best].title}. Top four: ${s.top.map(id => P.books[id].title).join(', ') || 'still deciding'}.`; };

  const drawCard = async () => {
    const y = P.year(s, new Date().getFullYear()), W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
    await Promise.allSettled(['650 80px Archivo', '450 34px Archivo'].map(f => document.fonts.load(f)));
    const font = (w, px) => { g.font = `${w} ${px}px Archivo, Arial, sans-serif`; };
    const wrap = (t, x, top, max, lh, lines) => { let l = '', n = 0; for (const w of t.split(' ')) { if (l && g.measureText(l + w).width > max) { if (n === lines - 1) { l = l.trimEnd() + '…'; break; } g.fillText(l, x, top + n++ * lh); l = ''; } l += w + ' '; } g.fillText(l, x, top + n * lh); return top + n * lh; };
    g.fillStyle = '#EAF4F9'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#14202E'; font(650, 88); g.fillText(`My ${y.year}`, 60, 140); g.fillText('in comics', 60, 232);
    font(450, 40); g.fillText(`${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}`, 60, 306);
    const show = [...new Set([...s.top.filter(id => y.ids.includes(id)), ...y.ids])].slice(0, 4), n = show.length, X = 60, Y = 350, FW = 960, FH = 640;
    const cells = { 1: [[0, 0, 1, 1]], 2: [[0, 0, 1, .5], [0, .5, 1, .5]], 3: [[0, 0, 1, .5], [0, .5, .42, .5], [.42, .5, .58, .5]], 4: [[0, 0, .58, .5], [.58, 0, .42, .5], [0, .5, .42, .5], [.42, .5, .58, .5]] }[n];
    g.fillStyle = '#fff'; g.fillRect(X - 12, Y - 12, FW + 24, FH + 24);
    for (let i = 0; i < n; i++) {
      const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(P.artFile(show[i])); await img.decode();
      const [a, b, w, h] = cells[i], x = X + a * FW + 6, t = Y + b * FH + 6, cw = w * FW - 12, ch = h * FH - 12, k = Math.max(cw / 800, ch / 600);
      g.save(); g.beginPath(); g.rect(x, t, cw, ch); g.clip(); g.drawImage(img, x + (cw - 800 * k) / 2, t + (ch - 600 * k) / 2, 800 * k, 600 * k); g.restore();
      g.lineWidth = 3; g.strokeStyle = '#000'; g.strokeRect(x, t, cw, ch);
    }
    g.fillStyle = '#14202E'; font(450, 32); g.fillText('Favourite', 60, 1074); font(650, 46);
    const end = wrap(P.books[y.best].title, 60, 1128, 960, 54, 2);
    const line = s.done[y.best].line; if (line) { font(450, 32); wrap(`“${line}”`, 60, end + 50, 960, 40, 2); }
    font(650, 30); g.fillText('Panel One', 60, 1306);
    const box = $('#card'); if (!box) return;
    const img = new Image(); img.alt = yearText(); img.src = c.toDataURL('image/png'); box.replaceChildren(img);
  };

  /* ---------- drawing and events ---------- */
  const VIEWS = { read: readView, path: pathView, friends: friendsView, you: youView, year: yearView };
  const view = () => Object.hasOwn(VIEWS, location.hash.slice(1)) ? location.hash.slice(1) : 'read';
  const draw = focus => {
    const starting = !s.path || ui.picking, v = view(), tab = v === 'year' ? 'you' : v;
    $('#nav').hidden = starting;
    for (const a of document.querySelectorAll('nav a')) a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    $('#main').innerHTML = starting ? startView() : VIEWS[v]();
    if (starting) countPicks();
    else if ($('#card')) drawCard().catch(() => { if ($('#card')) $('#card').innerHTML = `<p>${esc(yearText())}</p>`; });
    if (focus) { $(focus)?.focus({ preventScroll: focus === 'h1' }); if (focus === 'h1') scrollTo(0, 0); }
    ui.inked = null;
  };
  const go = v => { if (location.hash === '#' + v || (v === 'read' && !location.hash)) draw('h1'); else location.hash = v; };
  const clear = () => Object.assign(ui, { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false });
  const to = (id, step) => { s.step[id] = step; save(); draw('h1'); };

  const acts = {
    main: () => $('#main').focus(),
    pick: (d, el) => { const i = s.picks.indexOf(d.id); i < 0 ? s.picks.push(d.id) : s.picks.splice(i, 1); el.setAttribute('aria-pressed', i < 0); countPicks(); if (!ui.picking) save(); },
    find: () => { s.skipped = []; if (P.startPath(s)) { clear(); save(); go('read'); } else say('You’ve read every book we have.'); },
    picks: () => { ui.before = [...s.picks]; ui.picking = true; draw('h1'); },
    cancelpicks: () => { s.picks = ui.before; clear(); draw('h1'); },
    to: d => to(d.id, d.step),
    meet: () => { ui.way = null; to(shown(), 'meet'); },
    toget: () => to(shown(), 'get'),
    way: d => { ui.way = ui.way === d.way ? null : d.way; draw('#way-' + d.way); },
    now: () => { clear(); draw('h1'); },
    skip: () => { delete s.step[P.current(s)]; P.skip(s); clear(); save(); draw('h1'); },
    step: d => { const max = P.books[d.id].issues; ui.from = amount(d.id); ui.inked = d.id; s.progress[d.id] = Math.min(max, Math.max(0, (s.progress[d.id] ?? 0) + Number(d.n))); s.step[d.id] = 'reading'; save(); draw('#next'); },
    form: () => { ui.form = true; ui.error = ''; draw('h1'); },
    noform: () => { ui.form = false; ui.error = ''; draw('h1'); },
    askbuddy: () => { ui.buddy = true; draw('.faces button'); },
    alone: d => { delete s.along[d.id]; ui.buddy = false; save(); draw('#ask'); },
    buddy: d => { s.along[d.id] = d.f; ui.buddy = false; save(); if (view() === 'read') draw('[data-act=alone]'); else draw(`[data-act=goto][data-id=${d.id}]`); say(`You’re reading ${P.books[d.id].title} with ${P.friends[d.f].name}.`, true); },
    goto: d => { ui.jump = d.id; if (!s.order.includes(d.id)) { s.path = P.pathOf(d.id); s.order = [...P.paths[s.path].books]; save(); } location.hash = 'read'; },
    newpath: () => { P.startPath(s); clear(); save(); draw('h1'); },
    top: d => { const i = s.top.indexOf(d.id); i < 0 ? s.top.length < 4 && s.top.push(d.id) : s.top.splice(i, 1); save(); draw('#top-' + d.id); },
    copy: async () => { try { await navigator.clipboard.writeText(yearText()); say('Copied.'); } catch { say(yearText()); } },
    askreset: () => { ui.reset = true; draw('#reset'); },
    keep: () => { ui.reset = false; draw('[data-act=askreset]'); },
    reset: () => { s = P.fresh(); clear(); save(); go('read'); },
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    // Tapping Read while already there returns to your current book.
    if (!el) { if (e.target.closest('a[href="#read"]') && view() === 'read' && s.path) { clear(); draw('h1'); } return; }
    if (el.tagName === 'A') e.preventDefault();
    acts[el.dataset.act](el.dataset, el);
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
  addEventListener('hashchange', () => { clear(); ui.open = ui.jump ?? null; ui.jump = null; draw('h1'); });

  draw();
}
