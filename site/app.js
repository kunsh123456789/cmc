// The page: draws the state from engine.js and handles every tap.
{
  const P = P1, KEY = 'panel-one', $ = q => document.querySelector(q);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;

  let saved = null, canSave = true;
  try { saved = localStorage.getItem(KEY); } catch { canSave = false; }
  let s = P.restore(saved);
  const ui = { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false, try: 'spiderverse' };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { canSave = false; } };

  let timer;
  // quiet: for screen readers only, when the page already shows the change.
  const say = (t, quiet) => { $('#say').className = quiet ? 'say quiet' : 'say'; $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('#say').textContent = ''; }, 3500); };

  const STAR = '<path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}">${STAR}</svg>`).join('')}</span>`;
  const face = f => `<span class="face" style="--f:${P.friends[f]?.color ?? '#000'}" aria-hidden="true">${P.friends[f]?.name[0] ?? 'Y'}</span>`;
  const SAMPLE = '<p class="small">These friends are samples, so you can try this without an account.</p>';
  const names = ids => and(ids.map(f => P.friends[f].name));

  /* ---------- welcome page, for people with no path yet ---------- */
  const WALL = ['hawkeye', 'saga', 'miles', 'watchmen', 'msmarvel', 'surfer', 'halloween', 'allstar', 'batwoman', 'vision', 'supergirl', 'raven'];
  const TRY = ['spiderverse', 'invincible', 'batman22', 'guardians', 'wandavision', 'superman'];
  const match = () => {
    const t = P.titles.find(x => x.id === ui.try), [id, , why] = t.recs[0];
    return `<div>${P.cover(id)}</div><div><h3>Start with ${P.books[id].title}</h3><p>${why}</p><button class="btn dark" data-act="startwith" data-id="${t.id}">Start with this one</button></div>`;
  };
  const welcomeView = () => `<div class="wall" aria-hidden="true">${WALL.map(id => P.cover(id)).join('')}</div>
    <section class="band intro"><div><h1 tabindex="-1">You know the heroes. Read your first comic.</h1>
      <p class="lede">Tell us the films, shows and games you love. We’ll give you one comic to start with, then help you keep going with friends.</p>
      <button class="btn go" data-act="picks">Find my comic</button></div></section>
    <section class="band yellow"><div><h2 id="tryname">Which one did you love?</h2>
      <div class="try" role="group" aria-labelledby="tryname">${TRY.map(k => `<button id="try-${k}" data-act="try" data-id="${k}" aria-pressed="${ui.try === k}">${P.titles.find(t => t.id === k).name}</button>`).join('')}</div>
      <div class="match" id="match" aria-live="polite">${match()}</div></div></section>
    <section class="band"><div><h2>Then follow a path of five</h2><p class="lede">Finish a book, rate it, and we’ll hand you the next one. No decades of backstory to catch up on. This path is called ${P.paths.young.name}.</p>
      <div class="shelf">${P.paths.young.books.map(id => `<div>${P.cover(id)}<span class="name">${P.books[id].title}</span></div>`).join('')}</div></div></section>
    <section class="band pink"><div class="split"><div><h2>No spoilers until you’ve finished</h2><p class="lede">Friends’ reviews of a book stay locked until you’ve read it yourself. You can also read one together and see who’s ahead.</p></div>
      <div class="locked"><p>Reviews unlock when you finish</p>${['maya', 'theo'].map((f, i) => `<div>${face(f)}<div style="flex:1"><b>${P.friends[f].name}</b><i style="width:${i ? 62 : 88}%"></i></div></div>`).join('')}</div></div></section>
    <section class="band cyan"><div><h2>We’ll show you where to get it</h2><ul class="three"><li><b>Borrow it</b>Free from your library, with a library card.</li><li><b>Read it in an app</b>By subscription, or as a single digital book.</li><li><b>Buy it in print</b>With the exact edition to ask for at a comic shop.</li></ul></div></section>
    <section class="band last"><div><h2>Your first comic is a few taps away</h2><button class="btn go" data-act="picks">Find my comic</button>
      <p class="small">This is a prototype, and the friends in it are samples. Panel One isn’t connected to Marvel, DC or any other publisher. ${Object.keys(P.photos).length ? 'Comic covers belong to their publishers and are shown to identify each book.' : 'The covers are our own drawings, not the real ones.'}</p></div></section>`;

  /* ---------- home, for readers ---------- */
  const homeView = () => {
    const now = P.current(s), b = P.books[now], n = s.progress[now] ?? 0, step = now && P.stepOf(s, now);
    const news = Object.keys(P.friends).flatMap(f => Object.keys(P.reviews).filter(id => !s.done[id] && id !== now && P.reviews[id].some(r => r[0] === f)).slice(0, 1).map(id => [f, id])).filter(([, id], i, l) => l.findIndex(x => x[1] === id) === i).slice(0, 4);
    const card = now ? `<section class="now">${P.art(now)}<div><div>${P.cover(now)}</div><div><h2>${b.title}</h2><p>${step === 'reading' ? (b.issues > 1 ? `${n} of ${b.issues} issues read` : 'You’re reading this') : `Next on your path, ${s.order.indexOf(now) + 1} of 5`}</p><a class="btn go" href="#read">${step === 'reading' ? 'Keep reading' : 'See the book'}</a></div></div></section>`
      : `<p>You’ve read all of ${P.paths[s.path].name}.</p>${Object.keys(s.done).length < 25 ? '<button class="btn go" data-act="newpath">Start another path</button>' : ''}`;
    return `<section class="screen wide"><h1 tabindex="-1">${now ? step === 'reading' ? 'Pick up where you left off' : 'Your next comic' : 'Path finished'}</h1>${card}
      <h2>${P.paths[s.path].name}</h2>${shelf(s.order)}
      ${news.length ? `<h2>Friends have read</h2><div class="shelf four">${news.map(([f, id]) => tile(id, `<span class="by">${face(f)}${P.friends[f].name}</span>`, 'f')).join('')}</div><p class="small">These friends are samples.</p>` : ''}</section>`;
  };

  /* ---------- picking ---------- */
  const startView = () => `<section class="screen wide start">
      <h1 tabindex="-1">What have you loved?</h1>
      <p>Pick as many as you like. We’ll find ${s.path ? 'your next' : 'one'} comic to match.</p>
      <div class="picks" role="group" aria-label="Films, shows and games">${P.titles.map(t => `<button class="pick" id="t-${t.id}" data-act="pick" data-id="${t.id}" aria-pressed="${s.picks.includes(t.id)}">${t.name} <span>${t.kind.toLowerCase()}</span></button>`).join('')}</div>
      <div class="dock"><button class="btn go" id="find" data-act="find">Find my comic</button><button class="link" data-act="cancelpicks">${s.path ? 'Keep my current path' : 'Back'}</button></div></section>`;
  const countPicks = () => { $('#find').disabled = !s.picks.length; $('#find').textContent = s.picks.length ? 'Find my comic' : 'Pick at least one'; };

  /* ---------- read: one screen per step ---------- */
  const back = (act, text) => `<button class="link back" data-act="${act}">${text}</button>`;
  const line = b => `${b.edition}. ${b.by}.`;
  // Backdrop in the book's colours, then its cover beside the step.
  const screen = (id, cls, top, title, body) => `<article class="book ${cls}"><div class="drop">${P.art(id)}</div>
    <div class="cols"><div class="poster">${P.cover(id)}</div><div class="head">${top}<h1 tabindex="-1">${title}</h1>${cls ? '' : `<p class="small">${line(P.books[id])}</p>`}</div><div class="body">${body}</div></div></article>`;
  // A cover that opens its book. Finished books show your stars underneath.
  const tile = (id, under = '', pre = 'p') => `<button class="tile" id="${pre}-${id}" data-act="goto" data-id="${id}">${P.cover(id)}<span class="name">${P.books[id].title}</span>${under}</button>`;

  const meet = (id, b) => {
    const why = P.reason(s, id), same = P.startedWith(id), now = P.current(s), first = !s.order.some(x => s.done[x]);
    const canSkip = id === now && (first || s.order.filter(x => !s.done[x]).length > 1);
    return screen(id, '', id === now ? `<a class="link back" href="#path">${P.paths[s.path].name}, ${s.order.indexOf(id) + 1} of 5</a>` : now ? back('now', 'Back to my book') : '<a class="link back" href="#path">All comics</a>', b.title, `
      <p class="why">${why.text}</p>
      <dl><div><dt>Know first</dt><dd>${b.before}</dd></div><div><dt>Length</dt><dd>${b.issues > 1 ? `${b.issues} issues` : 'One graphic novel'}</dd></div><div><dt>Suits</dt><dd>${b.age}</dd></div></dl>
      ${same.length ? `<p class="who">${same.map(face).join('')}<span>${names(same)} started here too</span></p>` : ''}
      <div class="acts"><button class="btn go" data-act="to" data-step="get" data-id="${id}">Get this book</button>
      <div class="row"><button class="link" data-act="form">I’ve already read it</button>${canSkip ? `<button class="link" data-act="skip">${first ? 'Suggest another' : 'Save for later'}</button>` : ''}</div></div>`);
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
  const get = (id, b) => screen(id, 'compact', back('meet', 'Back'), 'How do you want to read it?', `
      <ul class="ways">${ways(b).map(([k, name, sub, text, label, url]) => { const on = ui.way === k; return `<li class="${on ? 'on' : ''}"><button id="way-${k}" data-act="way" data-way="${k}" aria-expanded="${on}"><b>${name}</b><span>${sub}</span></button>${on ? `<div><p>${text}</p><a class="btn" href="${url}">${label}</a></div>` : ''}</li>`; }).join('')}</ul>
      <div class="acts"><button class="btn go" data-act="to" data-step="reading" data-id="${id}">I have it</button></div>`);

  const reading = (id, b) => {
    const n = s.progress[id] ?? 0, f = s.along[id], all = n >= b.issues, one = b.issues === 1, by = P.reviewsFor(s, id).names;
    const buddy = f
      ? `<div class="with">${face(f)}<p>Reading with ${P.friends[f].name}${one ? '' : P.friendProgress(s, id) > n ? ', who’s one issue ahead' : ', who’s finished too'}. <span class="small">Sample friend.</span></p><button class="link" data-act="alone" data-id="${id}">Stop</button></div>`
      : ui.buddy ? `<div><p>Read it with</p><div class="faces">${Object.entries(P.friends).map(([k, x]) => `<button data-act="buddy" data-id="${id}" data-f="${k}">${face(k)}${x.name}</button>`).join('')}</div></div>`
      : '<button class="link" id="ask" data-act="askbuddy">Read it with a friend</button>';
    return screen(id, '', back('toget', 'Where to get it'), b.title, `
      ${one ? '<p class="why">This is one complete story. Come back when you’ve finished it.</p>' : `<div><p class="why">${all ? 'That’s every issue.' : n ? `${n} of ${b.issues} issues read` : `${b.issues} issues to go`}</p><div class="bar" role="img" aria-label="${n} of ${b.issues} issues read"><i style="width:${n / b.issues * 100}%"></i></div></div>`}
      ${buddy}
      <p class="small">${names(P.reviews[id].map(r => r[0]))} reviewed this. You can read ${by.length > 1 ? 'their reviews' : 'the review'} once you finish.</p>
      <div class="acts">${one || all ? '<button class="btn go" id="next" data-act="form">I finished it</button>' : `<button class="btn go" id="next" data-act="step" data-n="1" data-id="${id}">I’ve read issue ${n + 1}</button>`}
      <div class="row">${one || all ? '' : '<button class="link" data-act="form">I finished it</button>'}${n ? `<button class="link" data-act="step" data-n="-1" data-id="${id}">Undo</button>` : ''}</div></div>`);
  };

  const form = (id, b) => {
    const d = s.draft[id] ?? s.done[id] ?? {};
    return screen(id, 'compact', back('noform', 'Back'), `How was ${b.title}?`, `
      <form id="review" data-id="${id}">
      <fieldset><legend class="hidden">Your rating</legend><div class="rate">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="stars" id="star${i}" value="${i}" aria-label="${plural(i, 'star')}" ${d.stars == i ? 'checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg></label>`).join('')}</div></fieldset>
      <div><label for="line">Your review in one line (optional)</label><input type="text" id="line" maxlength="140" autocomplete="off" value="${esc(d.line)}"></div>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="acts"><button class="btn go">Save review</button></div></form>`);
  };

  const finished = id => {
    const me = s.done[id], now = P.current(s), more = Object.keys(s.done).length < 25;
    return screen(id, '', '<a class="link back" href="#path">All comics</a>', P.books[id].title, `
      <div class="review">${face()}<div><p><b>You</b> ${stars(me.stars)}</p>${me.line ? `<p class="said">${esc(me.line)}</p>` : ''}<button class="link" data-act="form">Edit your review</button></div></div>
      ${P.reviewsFor(s, id).items.map(x => `<div class="review">${face(x.friend)}<div><p><b>${P.friends[x.friend].name}</b> ${stars(x.stars)}</p><p class="said">${x.line}</p></div></div>`).join('')}
      <p class="small">Friends’ reviews are samples.</p>
      <div class="acts">${now ? `<p class="small">Next on your path: <b>${P.books[now].title}</b></p><button class="btn go" data-act="now">See the next book</button>`
        : more ? `<p>You’ve read all of ${P.paths[s.path].name}.</p><button class="btn go" data-act="newpath">Start another path</button>` : '<p>You’ve read every book we have.</p>'}</div>`);
  };

  const shown = () => ui.open ?? P.current(s) ?? s.order.at(-1);
  const readView = () => { const id = shown(), b = P.books[id]; return ui.form ? form(id, b) : { meet, get, reading, done: finished }[P.stepOf(s, id)](id, b); };

  /* ---------- comics ---------- */
  const shelf = ids => { const now = P.current(s); return `<div class="shelf">${ids.map(id => tile(id, `<span class="under">${s.done[id] ? stars(s.done[id].stars) : id === now ? 'Up next' : ''}</span>`)).join('')}</div>`; };
  const pathView = () => {
    const n = s.order.filter(id => s.done[id]).length;
    return `<section class="screen wide"><h1 tabindex="-1">Your path: ${P.paths[s.path].name}</h1><p class="small">${n} of 5 read</p>${shelf(s.order)}
      ${Object.entries(P.paths).filter(([k]) => k !== s.path).map(([, p]) => `<h2>${p.name}</h2>${shelf(p.books)}`).join('')}</section>`;
  };

  /* ---------- friends ---------- */
  const friendsView = () => {
    const mine = Object.keys(s.done).sort((a, b) => s.done[a].at - s.done[b].at)[0] ?? s.order[0], now = P.current(s);
    const item = k => {
      const f = P.friends[k], along = Object.keys(s.along).find(id => s.along[id] === k && !s.done[id]);
      const read = [f.start, ...Object.keys(P.reviews).filter(id => id !== f.start && P.reviews[id].some(r => r[0] === k))].slice(0, 4);
      return `<li class="friend"><div class="top">${face(k)}<div><b>${f.name}</b><p class="small">${along ? `Reading ${P.books[along].title} with you` : f.start === mine ? 'Started with the same book as you' : `Started with ${P.books[f.start].title}`}</p></div>
        ${along ? `<button class="link" data-act="goto" data-id="${along}">Open</button>` : now ? `<button class="link" data-act="buddy" data-id="${now}" data-f="${k}" aria-label="Read ${P.books[now].title} with ${f.name}">Read together</button>` : ''}</div>
        <div class="shelf four">${read.map(id => `<button class="tile" data-act="goto" data-id="${id}">${P.cover(id)}<span class="name">${P.books[id].title}</span></button>`).join('')}</div></li>`;
    };
    const same = P.startedWith(mine);
    return `<section class="screen wide"><h1 tabindex="-1">Friends</h1><p class="small">What your friends have read. They’re samples, so you can try this without an account.</p>
      <ul class="friends">${[...same, ...Object.keys(P.friends).filter(k => !same.includes(k))].map(item).join('')}</ul></section>`;
  };

  /* ---------- you ---------- */
  const youView = () => {
    const ids = Object.keys(s.done).sort((a, b) => s.done[b].at - s.done[a].at), y = P.year(s, new Date().getFullYear());
    const day = id => new Date(s.done[id].at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<section class="screen wide"><h1 tabindex="-1">Your profile</h1>
      <dl class="stats"><div><dd>${ids.length}</dd><dt>${ids.length === 1 ? 'book' : 'books'}</dt></div><div><dd>${ids.reduce((n, id) => n + P.books[id].issues, 0)}</dd><dt>issues</dt></div><div><dd>${y.ids.length}</dd><dt>this year</dt></div></dl>
      <h2>Top four</h2>
      <div class="shelf four">${[0, 1, 2, 3].map(i => s.top[i] ? tile(s.top[i]) : '<span class="empty"><span class="hidden">Empty</span></span>').join('')}</div>
      ${ids.length ? `${y.ids.length ? `<a class="btn" href="#year">See your ${y.year} card</a>` : ''}
      <h2>Diary</h2>
      <ul class="diary">${ids.map(id => { const on = s.top.includes(id); return `<li><span class="date">${day(id)}</span>${P.cover(id)}<div><b>${P.books[id].title}</b><p>${stars(s.done[id].stars)}</p>${s.done[id].line ? `<p class="small">${esc(s.done[id].line)}</p>` : ''}<button class="link" id="top-${id}" data-act="top" data-id="${id}" ${!on && s.top.length > 3 ? 'disabled' : ''}>${on ? 'Remove from top four' : s.top.length > 3 ? 'Top four is full' : 'Add to top four'}</button></div></li>`; }).join('')}</ul>`
      : '<p>Finish your first book and it goes here, with your review.</p><a class="btn go" href="#read">Go to my book</a>'}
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
    await Promise.allSettled(['400 34px "Instrument Sans"', '400 80px "Young Serif"'].map(f => document.fonts.load(f)));
    const font = (w, px) => { g.font = `${w} ${px}px "Instrument Sans", Arial, sans-serif`; };
    const wrap = (t, x, top, max, lh, lines) => { let l = '', n = 0; for (const w of t.split(' ')) { if (l && g.measureText(l + w).width > max) { if (n === lines - 1) { l = l.trimEnd() + '…'; break; } g.fillText(l, x, top + n++ * lh); l = ''; } l += w + ' '; } g.fillText(l, x, top + n * lh); return top + n * lh; };
    g.fillStyle = '#14132E'; g.fillRect(0, 0, W, H);
    const show = [...new Set([...s.top.filter(id => y.ids.includes(id)), ...y.ids])].slice(0, 4), n = show.length;
    const picture = async id => { const img = new Image(); img.src = P.photos[id] ?? 'data:image/svg+xml,' + encodeURIComponent(P.artFile(id)); await img.decode(); return img; };
    const place = (img, x, t, w, h) => { const iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max(w / iw, h / ih); g.save(); g.beginPath(); g.rect(x, t, w, h); g.clip(); g.drawImage(img, x + (w - iw * k) / 2, t + (h - ih * k) / 2, iw * k, ih * k); g.restore(); };
    place(await picture(y.best), 0, 0, W, 560);
    const fade = g.createLinearGradient(0, 0, 0, 562); fade.addColorStop(0, 'rgba(20,19,46,.3)'); fade.addColorStop(1, '#14132E'); g.fillStyle = fade; g.fillRect(0, 0, W, 562);
    g.fillStyle = '#fff'; g.font = '400 92px "Young Serif", Georgia, serif'; g.fillText(`My ${y.year} in comics`, 60, 500);
    g.fillStyle = '#CFCAF0'; font(450, 40); g.fillText(`${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}`, 60, 566);
    for (let i = 0; i < n; i++) {
      const id = show[i], w = 225, x = 60 + i * 245, [, , , band, ink] = P.palette[id];
      place(await picture(id), x, 640, w, 338);
      if (!P.photos[id]) { g.fillStyle = band; g.fillRect(x, 640, w, 74); g.fillStyle = ink; g.font = '400 25px "Young Serif", Georgia, serif'; }
      if (!P.photos[id]) wrap(P.books[id].title.split(/: | by /)[0], x + 14, 671, w - 24, 27, 2);
      g.fillStyle = '#FF5C9E'; font(450, 30); g.fillText('★'.repeat(s.done[id].stars), x, 1022);
    }
    g.fillStyle = '#CFCAF0'; font(450, 32); g.fillText('Favourite', 60, 1110);
    g.fillStyle = '#fff'; g.font = '400 44px "Young Serif", Georgia, serif';
    const end = wrap(P.books[y.best].title, 60, 1164, 960, 54, 1);
    const line = s.done[y.best].line; if (line) { g.fillStyle = '#CFCAF0'; font(450, 32); wrap(`“${line}”`, 60, end + 48, 960, 40, 2); }
    g.fillStyle = '#fff'; g.font = '400 32px "Young Serif", Georgia, serif'; g.fillText('Panel One', 108, 1310); [['#FFD60A', 60, 1282, 34, 18], ['#FF5C9E', 60, 1303, 14, 12], ['#2CD5F5', 77, 1303, 17, 12]].forEach(([c, ...r]) => { g.fillStyle = c; g.fillRect(...r); });
    const box = $('#card'); if (!box) return;
    const img = new Image(); img.alt = yearText(); img.src = c.toDataURL('image/png'); box.replaceChildren(img);
  };

  /* ---------- drawing and events ---------- */
  const VIEWS = { home: homeView, read: readView, path: pathView, friends: friendsView, you: youView, year: yearView };
  const view = () => Object.hasOwn(VIEWS, location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  const draw = focus => {
    const starting = !s.path || ui.picking, welcome = starting && !ui.picking, v = view(), tab = v === 'year' ? 'you' : v;
    $('#nav').hidden = starting;
    for (const a of document.querySelectorAll('nav a')) a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    $('#main').innerHTML = welcome ? welcomeView() : starting ? startView() : VIEWS[v]();
    if (welcome) return focus === 'h1' ? ($('h1').focus({ preventScroll: true }), scrollTo(0, 0)) : undefined;
    if (starting) countPicks();
    else if ($('#card')) drawCard().catch(() => { if ($('#card')) $('#card').innerHTML = `<p>${esc(yearText())}</p>`; });
    if (focus) { $(focus)?.focus({ preventScroll: focus === 'h1' }); if (focus === 'h1') scrollTo(0, 0); }
  };
  const go = v => { if (location.hash === '#' + v || (v === 'home' && !location.hash)) draw('h1'); else location.hash = v; };
  const clear = () => Object.assign(ui, { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false });
  const to = (id, step) => { s.step[id] = step; save(); draw('h1'); };

  const acts = {
    main: () => $('#main').focus(),
    pick: (d, el) => { const i = s.picks.indexOf(d.id); i < 0 ? s.picks.push(d.id) : s.picks.splice(i, 1); el.setAttribute('aria-pressed', i < 0); countPicks(); if (!s.path) save(); },
    find: () => { s.skipped = []; if (P.startPath(s)) { clear(); save(); go('read'); } else say('You’ve read every book we have.'); },
    try: d => { ui.try = d.id; for (const b of document.querySelectorAll('.try button')) b.setAttribute('aria-pressed', b.dataset.id === d.id); $('#match').innerHTML = match(); },
    startwith: d => { s.picks = [d.id]; acts.find(); },
    picks: () => { ui.before = [...s.picks]; ui.picking = true; draw('h1'); },
    cancelpicks: () => { s.picks = ui.before; clear(); draw('h1'); },
    to: d => to(d.id, d.step),
    meet: () => { ui.way = null; to(shown(), 'meet'); },
    toget: () => to(shown(), 'get'),
    way: d => { ui.way = ui.way === d.way ? null : d.way; draw('#way-' + d.way); },
    now: () => { clear(); draw('h1'); },
    skip: () => { delete s.step[P.current(s)]; P.skip(s); clear(); save(); draw('h1'); },
    step: d => { const max = P.books[d.id].issues; s.progress[d.id] = Math.min(max, Math.max(0, (s.progress[d.id] ?? 0) + Number(d.n))); s.step[d.id] = 'reading'; save(); draw('#next'); },
    form: () => { ui.form = true; ui.error = ''; draw('h1'); },
    noform: () => { ui.form = false; ui.error = ''; draw('h1'); },
    askbuddy: () => { ui.buddy = true; draw('.faces button'); },
    alone: d => { delete s.along[d.id]; ui.buddy = false; save(); draw('#ask'); },
    buddy: d => { s.along[d.id] = d.f; ui.buddy = false; save(); if (view() === 'read') draw('[data-act=alone]'); else draw(`.top [data-act=goto]`); say(`You’re reading ${P.books[d.id].title} with ${P.friends[d.f].name}.`, true); },
    goto: d => { ui.jump = d.id; go('read'); },
    newpath: () => { P.startPath(s); clear(); save(); go('read'); },
    top: d => { const i = s.top.indexOf(d.id); i < 0 ? s.top.length < 4 && s.top.push(d.id) : s.top.splice(i, 1); save(); draw('#top-' + d.id); },
    copy: async () => { try { await navigator.clipboard.writeText(yearText()); say('Copied.'); } catch { say(yearText()); } },
    askreset: () => { ui.reset = true; draw('#reset'); },
    keep: () => { ui.reset = false; draw('[data-act=askreset]'); },
    reset: () => { s = P.fresh(); clear(); save(); go('home'); },
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    // Tapping Read while already there returns to your current book.
    if (!el) { if (e.target.closest('a[href="#read"]') && view() === 'read' && s.path) { clear(); draw('h1'); } return; }
    if (el.tagName === 'A') e.preventDefault();
    acts[el.dataset.act](el.dataset, el);
  });
  // A cover image that is missing falls back to our drawing.
  document.addEventListener('error', e => {
    const id = e.target.dataset?.cover;
    if (!id || !P.photos[id]) return;
    delete P.photos[id];
    clearTimeout(ui.redraw); ui.redraw = setTimeout(() => draw(), 60);
  }, true);
  document.addEventListener('input', e => {
    const f = e.target.closest('#review'); if (!f) return;
    s.draft[f.dataset.id] = { stars: Number(f.elements.stars.value) || 0, line: f.elements.line.value }; save();
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, id = f.dataset.id, n = Number(f.elements.stars.value), isNew = !s.done[id];
    if (!n) { s.draft[id] = { stars: 0, line: f.elements.line.value }; ui.error = 'Choose a star rating to save your review.'; draw('#star1'); return; }
    P.finish(s, id, n, f.elements.line.value);
    clear(); ui.open = id;
    save(); draw('h1'); say(isNew ? 'Review saved. Friends’ reviews are unlocked.' : 'Review saved.', true);
  });
  addEventListener('hashchange', () => { clear(); ui.open = ui.jump ?? null; ui.jump = null; draw('h1'); });

  draw();
}
