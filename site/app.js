// The page: draws the state from engine.js and handles every tap.
{
  const P = P1, KEY = 'panel-one', $ = q => document.querySelector(q);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;

  let saved = null, canSave = true;
  try { saved = localStorage.getItem(KEY); } catch { canSave = false; }
  let s = P.restore(saved);
  const ui = { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false, try: 'spiderverse', q: '', q2: '', prof: null, slot: null, paste: null, dead: null, talk: null, note: '', slide: 0, still: matchMedia('(prefers-reduced-motion: reduce)').matches };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { canSave = false; } };

  let timer;
  // quiet: for screen readers only, when the page already shows the change.
  const say = (t, quiet) => { $('#say').className = quiet ? 'say quiet' : 'say'; $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('#say').textContent = ''; }, 3500); };

  const STAR = '<path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}">${STAR}</svg>`).join('')}</span>`;
  const face = (f, me = s.me) => f ? `<span class="face" style="--f:${P.friends[f].color}" aria-hidden="true">${P.friends[f].name[0]}</span>`
    : `<span class="face" style="--f:${me.color}" aria-hidden="true">${me.photo ? `<img src="${me.photo}" alt="">` : esc([...(me.name.trim() || 'You')][0].toUpperCase())}</span>`;
  // Comments under a review or list: a quiet link until you open it. One thread is open at a time.
  const talkId = key => 'talk-' + key.replace(/:/g, '-');
  const talk = (key, what) => {
    const all = P.comments(s, key), open = ui.talk === key; if (!all) return '';
    return `<button class="link" id="${talkId(key)}" data-act="talk" data-key="${key}" aria-expanded="${open}" aria-label="${all.length ? plural(all.length, 'comment') : 'Comment'} on ${esc(what)}">${all.length ? plural(all.length, 'comment') : 'Comment'}</button>${open ? `<div class="talk">
      ${all.map(n => `<div class="note">${face(n.friend)}<div><p><b>${n.friend ? P.friends[n.friend].name : 'You'}</b></p><p>${esc(n.text)}</p>${n.friend ? '' : `<button class="link" data-act="unnote" data-key="${key}" data-i="${n.mine}" aria-label="Delete your comment: ${esc(n.text.slice(0, 40))}">Delete</button>`}</div></div>`).join('')}
      <form id="comment" data-key="${key}"><label for="note">Add a comment</label><textarea id="note" rows="2" maxlength="300">${esc(ui.note)}</textarea>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<button class="btn">Post comment</button></form>
      <p class="small">${key[0] === 'l' ? 'Not everyone has read these, so skip the spoilers. ' : ''}Friends are samples for now, so only you can see what you post.</p></div>` : ''}`;
  };
  const SAMPLE = '<p class="small">These friends are samples, so you can try this without an account.</p>';
  const names = ids => and(ids.map(f => P.friends[f].name));

  /* ---------- welcome page, for people with no path yet ---------- */
  const TRY = ['spiderverse', 'invincible', 'batman22', 'guardians', 'wandavision', 'superman'];
  const match = () => {
    const t = P.titles.find(x => x.id === ui.try), [id, , why] = t.recs[0];
    return `<div>${P.cover(id)}</div><div><h3>Start with ${P.books[id].title}</h3><p>${why}</p><button class="btn dark" data-act="startwith" data-id="${t.id}">Start with this one</button></div>`;
  };
  // The two shelves at the top of the home page. New visitors start reading the shelf from the book they tap.
  // The opening picture: real covers that take turns, or our drawing when there are none.
  const slides = () => P.slides.filter(([id]) => P.photos[id]);
  const splash = () => {
    const all = slides(); if (!all.length) return P.splash;
    ui.slide %= all.length;
    return `<div class="slides" aria-hidden="true">${all.map(([id, , at], i) => `<img src="${P.photos[id]}" alt="" data-cover="${id}" class="${i === ui.slide ? 'on' : ''}" style="object-position:${at}">`).join('')}</div>
      <p class="credit"><span id="credit">${credit()}</span><button data-act="pause" id="pause" aria-label="${ui.still ? 'Play' : 'Pause'} the pictures"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ui.still ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'}"/></svg></button></p>`;
  };
  const credit = () => { const [id, who] = slides()[ui.slide], name = P.books[id].title.split(': ')[0]; return `${s.path ? `<button data-act="goto" data-id="${id}">${name}</button>` : name}, art by ${who}`; };
  setInterval(() => {
    const imgs = document.querySelectorAll('.slides img');
    if (ui.still || document.hidden || imgs.length < 2 || document.activeElement?.closest('.credit')) return;
    ui.slide = (ui.slide + 1) % imgs.length;
    imgs.forEach((x, i) => x.classList.toggle('on', i === ui.slide));
    $('#credit').innerHTML = credit();
  }, 6000);
  const row = (list, fresh, pre) => `<div class="shelf rowof">${P.booksIn(P.list(s, list)).map(id => fresh ? `<button class="tile" data-act="begin" data-list="${list}" data-id="${id}">${P.cover(id)}<span class="name">${P.books[id].title}</span></button>` : tile(id, s.done[id] ? `<span class="under">${stars(s.done[id].stars)}</span>` : '', pre)).join('')}</div>`;
  const feature = fresh => `<div class="headline"><div><h2>The comics behind ${P.now.title}</h2><p class="small">${P.now.label}. Here’s what led up to it, in order.</p></div>${fresh ? '' : `<a class="link" href="#list/${P.now.list}">See the list</a>`}</div>${row(P.now.list, fresh, 'd')}`;
  const starters = fresh => `<div class="headline"><h2>Popular starter comics</h2>${fresh ? '' : '<a class="link" href="#list/g-start">See the list</a>'}</div>${row('g-start', fresh, 's')}`;
  const welcomeView = () => `<section class="splash">${splash()}<div><h1 tabindex="-1">You know the heroes. Read your first comic.</h1>
      <p class="lede">Tell us the films, shows and games you love. We’ll give you one comic to start with, then help you keep going with friends.</p>
      <button class="btn go" data-act="picks">Find my comic</button></div></section>
    <section class="band shelves"><div>${feature(true)}${starters(true)}</div></section>
    <section class="band yellow"><div><h2 id="tryname">Which one did you love?</h2>
      <div class="try" role="group" aria-labelledby="tryname">${TRY.map(k => `<button id="try-${k}" data-act="try" data-id="${k}" aria-pressed="${ui.try === k}">${P.titles.find(t => t.id === k).name}</button>`).join('')}</div>
      <div class="match" id="match" aria-live="polite">${match()}</div></div></section>
    <section class="band pink"><div class="split"><div><h2>No spoilers until you’ve finished</h2><p class="lede">Friends’ reviews of a book stay locked until you’ve read it yourself. You can also read one together and see who’s ahead.</p></div>
      <div class="locked"><p>Reviews unlock when you finish</p>${['maya', 'theo'].map((f, i) => `<div>${face(f)}<div style="flex:1"><b>${P.friends[f].name}</b><i style="width:${i ? 62 : 88}%"></i></div></div>`).join('')}</div></div></section>
    <section class="band cyan"><div><h2>We’ll show you where to get it</h2><ul class="three"><li><b>Borrow it</b>Free from your library, with a library card.</li><li><b>Read it in an app</b>By subscription, or as a single digital book.</li><li><b>Buy it in print</b>With the exact edition to ask for at a comic shop.</li></ul></div></section>
    <section class="band last"><div><h2>Your first comic is a few taps away</h2><button class="btn go" data-act="picks">Find my comic</button>
      <p class="small">This is a prototype, and the friends in it are samples. Splash Page isn’t connected to Marvel, DC or any other publisher. ${Object.keys(P.photos).length ? 'Comic covers belong to their publishers and are shown to identify each book.' : 'The covers are our own drawings, not the real ones.'}</p></div></section>`;

  /* ---------- home, for readers ---------- */
  const homeView = () => {
    const now = P.current(s), b = P.books[now], n = s.progress[now] ?? 0, step = now && P.stepOf(s, now);
    const news = Object.keys(P.friends).flatMap(f => Object.keys(P.reviews).filter(id => !s.done[id] && id !== now && P.reviews[id].some(r => r[0] === f)).slice(0, 1).map(id => [f, id])).filter(([, id], i, l) => l.findIndex(x => x[1] === id) === i).slice(0, 4);
    const card = now ? `<section class="now">${P.art(now)}<div><div>${P.cover(now)}</div><div><h2>${b.title}</h2><p>${step === 'reading' ? (b.issues > 1 ? `${n} of ${b.issues} issues read` : 'You’re reading this') : `Next on your path, ${s.order.indexOf(now) + 1} of ${s.order.length}`}</p><a class="btn go" href="#read">${step === 'reading' ? 'Keep reading' : 'See the book'}</a></div></div></section>`
      : `<p>You’ve read all of ${esc(P.track(s).name)}.</p>${P.anyLeft(s) ? '<button class="btn go" data-act="newpath">Start another path</button>' : ''}`;
    return `<section class="splash short">${splash()}<div><h1 tabindex="-1">${now ? step === 'reading' ? 'Pick up where you left off' : 'Your next comic' : 'You finished it'}</h1></div></section>
      <section class="screen wide lift">${card}${feature()}${starters()}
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
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 3 12.4 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.4-2 6.6-9 11.5z"/></svg>';
  const tools = id => { const on = s.faves.includes(id); return `<div class="tools"><button class="link heart" id="fave" data-act="fave" data-id="${id}" aria-pressed="${on}">${HEART}Favorite</button><a class="link" href="#add/${id}">Add to a list</a></div>`; };
  // Backdrop in the book's colors, then its cover beside the step.
  const screen = (id, cls, top, title, body) => `<article class="book ${cls}"><div class="drop">${P.art(id)}</div>
    <div class="cols"><div class="poster">${P.cover(id)}</div><div class="head">${top}<h1 tabindex="-1">${title}</h1>${cls ? '' : `<p class="small">${line(P.books[id])}</p>${tools(id)}`}</div><div class="body">${body}</div></div></article>`;
  // A cover that opens its book. Finished books show your stars underneath.
  const tile = (id, under = '', pre = 'p') => `<button class="tile" id="${pre}-${id}" data-act="goto" data-id="${id}">${P.cover(id)}<span class="name">${P.books[id].title}</span>${under}</button>`;

  const meet = (id, b) => {
    const why = P.reason(s, id), same = P.startedWith(id), now = P.current(s), first = P.paths[s.path] && !s.order.some(x => s.done[x]);
    const canSkip = id === now && (first || s.order.filter(x => !s.done[x]).length > 1);
    return screen(id, '', id === now ? `<a class="link back" href="${P.paths[s.path] ? '#path' : '#list/' + s.path}">${esc(P.track(s).name)}, ${s.order.indexOf(id) + 1} of ${s.order.length}</a>` : now ? back('now', 'Back to my book') : '<a class="link back" href="#path">All comics</a>', b.title, `
      <p class="why">${why.text}</p>
      <dl><div><dt>Know first</dt><dd>${b.before}</dd></div><div><dt>Length</dt><dd>${b.len ?? (b.issues > 1 ? `${b.issues} issues` : 'One graphic novel')}</dd></div><div><dt>Suits</dt><dd>${b.age}</dd></div></dl>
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
      ${one ? `<p class="why">${b.len ? 'This is one big book.' : 'This is one complete story.'} Come back when you’ve finished it.</p>` : `<div><p class="why">${all ? 'That’s every issue.' : n ? `${n} of ${b.issues} issues read` : `${b.issues} issues to go`}</p><div class="bar" role="img" aria-label="${n} of ${b.issues} issues read"><i style="width:${n / b.issues * 100}%"></i></div></div>`}
      ${buddy}
      ${by.length ? `<p class="small">${and(by)} reviewed this. You can read ${by.length > 1 ? 'their reviews' : 'the review'} once you finish.</p>` : ''}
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
    const me = s.done[id], now = P.current(s), more = P.anyLeft(s);
    return screen(id, '', '<a class="link back" href="#path">All comics</a>', P.books[id].title, `
      <div class="review">${face()}<div><p><b>You</b> ${stars(me.stars)}</p>${me.line ? `<p class="said">${esc(me.line)}</p>` : ''}<div class="row left"><button class="link" data-act="form">Edit your review</button>${ui.talk === `r:${id}:me` ? '' : talk(`r:${id}:me`, 'your review')}</div>${ui.talk === `r:${id}:me` ? talk(ui.talk, 'your review') : ''}</div></div>
      ${P.reviewsFor(s, id).items.map(x => `<div class="review">${face(x.friend)}<div><p><b>${P.friends[x.friend].name}</b> ${stars(x.stars)}</p><p class="said">${x.line}</p>${talk(`r:${id}:${x.friend}`, `${P.friends[x.friend].name}’s review`)}</div></div>`).join('')}
      ${P.reviews[id] ? '<p class="small">Friends’ reviews are samples.</p>' : ''}
      <div class="acts">${now ? `<p class="small">Next on your path: <b>${P.books[now].title}</b></p><button class="btn go" data-act="now">See the next book</button>`
        : more ? `<p>You’ve read all of ${esc(P.track(s).name)}.</p><button class="btn go" data-act="newpath">Start another path</button>` : '<p>You’ve read every path we have.</p>'}</div>`);
  };

  const shown = () => ui.open ?? P.current(s) ?? s.order.at(-1);
  const readView = () => { const id = shown(), b = P.books[id]; return ui.form ? form(id, b) : { meet, get, reading, done: finished }[P.stepOf(s, id)](id, b); };

  /* ---------- comics ---------- */
  const shelf = (ids, cls = '') => { const now = P.current(s); return `<div class="shelf ${cls}">${ids.map(id => tile(id, `<span class="under">${s.done[id] ? stars(s.done[id].stars) : id === now ? 'Up next' : ''}</span>`)).join('')}</div>`; };
  const chips = ids => `<div class="chips">${ids.map(k => `<a class="chip" href="#character/${k}">${P.characters[k].name}</a>`).join('')}</div>`;
  const browse = () => {
    const n = s.order.filter(id => s.done[id]).length;
    return `<h2>Characters</h2>${chips(['spiderman', 'batman', 'superman', 'daredevil', 'xmen', 'wonderwoman', 'wolverine', 'joker', 'miles', 'ironman'])}
      <h2>${esc(P.track(s).name)}</h2><p class="small">You’re reading this one. ${n} of ${s.order.length} read.</p>${shelf(s.order)}
      ${Object.entries(P.paths).filter(([k]) => k !== s.path).map(([, p]) => `<h2>${p.name}</h2>${shelf(p.books)}`).join('')}`;
  };
  const results = () => {
    const r = P.search(s, ui.q), none = !r.people.length && !r.books.length && !r.lists.length;
    return none ? `<p>Nothing matches “${esc(ui.q)}”. Try a character, a title or a writer.</p>`
      : `${r.people.length ? `<h2>Characters</h2>${chips(r.people)}` : ''}${r.books.length ? `<h2>Comics</h2>${shelf(r.books.slice(0, 20), 'grid')}` : ''}${r.lists.length ? `<h2>Lists</h2>${rows(r.lists)}` : ''}`;
  };
  const tabs = pub => `<nav class="tabs" aria-label="Publishers">${[['', 'All'], ...Object.entries(P.publishers).map(([k, p]) => [k, p.name])].map(([k, n]) => `<a href="#path${k && '/' + k}" ${k === (pub ?? '') ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const publisher = (k, team) => {
    const p = P.publishers[k], t = p.teams[team], all = Object.keys(p.teams);
    return `${all.length ? `<div class="chips">${all.map(x => `<a class="chip" href="#path/${k}${x === team ? '' : '/' + x}" ${x === team ? 'aria-current="true"' : ''}>${p.teams[x].name}</a>`).join('')}</div>` : ''}
      <h2>${t ? t.name : `All ${p.name}`}</h2>${shelf(t ? t.books : Object.keys(P.books).filter(id => P.books[id].pub === p.pub), 'grid')}`;
  };
  // What the Comics page shows under the search box: search results, a publisher, or everything.
  const under = () => {
    const [k, team] = args();
    return P.norm(ui.q) ? results() : Object.hasOwn(P.publishers, k ?? '') ? tabs(k) + publisher(k, Object.hasOwn(P.publishers[k].teams, team ?? '') ? team : null) : tabs() + browse();
  };
  const pathView = () => `<section class="screen wide"><h1 tabindex="-1">Comics</h1>
      <div role="search"><label class="hidden" for="q">Search characters, comics and lists</label><input type="search" id="q" placeholder="Search a character, comic or writer" autocomplete="off" value="${esc(ui.q)}"></div>
      <p class="hidden" role="status" id="count"></p><div id="results" class="stack">${under()}</div></section>`;
  const characterView = k => {
    const c = P.characters[k], lists = [...P.guides, ...s.lists].filter(l => P.booksIn(l).some(id => c.books.includes(id)));
    return `<section class="screen wide"><a class="link back" href="#path">Comics</a><h1 tabindex="-1">${c.name}</h1><p class="small">${plural(c.books.length, 'comic')}. The first is the easiest place to start.</p>
      ${shelf(c.books, 'grid')}${lists.length ? `<h2>In these lists</h2>${rows(lists.map(l => l.id))}` : ''}</section>`;
  };

  /* ---------- lists ---------- */
  const itemCover = i => i.b ? P.cover(i.b) : P.blank(esc(i.t));
  const itemName = i => i.b ? P.books[i.b].title : esc(i.t);
  const fan = l => `<span class="fan" aria-hidden="true">${[0, 1, 2, 3].map(n => l.items[n] ? itemCover(l.items[n]) : '<span class="cover none"></span>').join('')}</span>`;
  const rows = ids => `<ul class="lists">${ids.map(id => { const l = P.list(s, id); return `<li><a href="#list/${id}">${fan(l)}<span><b>${esc(l.name)}</b><span class="small">${plural(l.items.length, 'comic')}${l.who ? `, from ${esc(l.who)}` : ''}</span></span></a></li>`; }).join('')}</ul>`;
  const listsView = () => `<section class="screen wide"><h1 tabindex="-1">Lists</h1>
      <h2>Your lists</h2>${s.lists.length ? rows(s.lists.map(l => l.id)) : '<p class="small">Make one for a hero, a mood, or a friend who wants to start.</p>'}
      <div class="row left"><a class="btn go" href="#newlist">New list</a><a class="link" href="#newlist/video">Add one from a video</a></div>
      <h2>Our picks</h2>${rows(P.guides.filter(g => g.about).map(g => g.id))}
      <h2>Reading orders from videos</h2><p class="small">What comics YouTubers say to read, in the order they cover it.</p>${rows(P.guides.filter(g => g.video).map(g => g.id))}</section>`;

  const listView = (id, mode) => {
    const l = P.list(s, id), mine = s.lists.includes(l), books = P.booksIn(l), read = books.filter(b => s.done[b]).length, now = P.current(s);
    if (mine && mode === 'edit') return editList(l);
    const src = l.about ? `<p>${l.about}</p>` : l.who || l.from ? `<p class="small">From ${l.video ? `“${l.video}” by ${l.who}` : l.from.who ? esc(l.from.who) : 'a video'}. <a href="${esc(l.url ?? l.from.url)}">Watch the video</a></p>` : '';
    const row = (i, n) => { const inner = `<span class="num">${n + 1}</span>${itemCover(i)}<span><b>${itemName(i)}</b>${i.note ? `<span class="small">${i.note}</span>` : ''}${i.b ? s.done[i.b] ? stars(s.done[i.b].stars) : i.b === now && s.path === id ? '<span class="next">Up next</span>' : '' : i.note ? '' : '<span class="small">We don’t have this one yet.</span>'}</span>`;
      return `<li>${i.b ? `<button data-act="goto" data-id="${i.b}">${inner}</button>` : `<div>${inner}</div>`}</li>`; };
    const main = !books.length ? '' : read === books.length ? '<p>You’ve read all of these.</p>' : s.path === id ? '<a class="btn go" href="#read">Keep reading</a>' : `<button class="btn go" data-act="follow" data-id="${id}">${mine && !l.ranked ? 'Read through this list' : 'Read in this order'}</button>`;
    return `<section class="screen wide"><a class="link back" href="#lists">Lists</a><h1 tabindex="-1">${esc(l.name)}</h1>${src}
      ${books.length ? `<div><p class="small">${read} of ${books.length} read</p><div class="bar"><i style="width:${read / books.length * 100}%"></i></div></div>` : ''}
      ${l.items.length ? l.ranked || !mine ? `<ol class="order">${l.items.map(row).join('')}</ol>` : `<div class="shelf grid">${l.items.map(i => i.b ? tile(i.b, s.done[i.b] ? `<span class="under">${stars(s.done[i.b].stars)}</span>` : '') : `<div>${itemCover(i)}<span class="name">${itemName(i)}</span></div>`).join('')}</div>` : '<p>This list is empty. Add your first comic.</p>'}
      <div class="row left">${main}${mine ? `<a class="${l.items.length ? 'link' : 'btn go'}" href="#list/${id}/edit">${l.items.length ? 'Edit list' : 'Add comics'}</a>` : `<button class="link" data-act="copylist" data-id="${id}">Make my own copy</button>`}</div>
      <div class="listtalk">${talk(`l:${id}`, l.name)}</div></section>`;
  };

  // Search results you can add from. Used by the list editor and the top four.
  const found = (act, skip, start) => {
    const q = P.norm(ui.q2), ids = (q ? P.search(s, ui.q2).books : start).filter(id => !skip.includes(id)).slice(0, 8);
    return `<ul class="found">${ids.map(id => `<li>${P.cover(id)}<span><b>${P.books[id].title}</b><span class="small">${P.books[id].by}</span></span><button class="btn" data-act="${act}" data-id="${id}" aria-label="Add ${P.books[id].title}">Add</button></li>`).join('')}</ul>
      ${q && act === 'additem' ? `<button class="link" data-act="addtext">Add “${esc(ui.q2.trim())}” as text</button>` : q && !ids.length ? `<p>Nothing matches “${esc(ui.q2)}”.</p>` : ''}`;
  };
  const finder = (label, body) => `<div role="search"><label for="q2">${label}</label><input type="search" id="q2" autocomplete="off" placeholder="A title, character or writer" value="${esc(ui.q2)}"></div><div id="found">${body}</div>`;
  const editing = () => P.list(s, args()[0]);
  const addable = () => found('additem', P.booksIn(editing()), []);
  const editList = l => `<section class="screen"><a class="link back" href="#list/${l.id}">Done</a><h1 tabindex="-1">Edit list</h1>
      <div><label for="lname">Name</label><input type="text" id="lname" maxlength="60" autocomplete="off" value="${esc(l.name)}"></div>
      <label class="check"><input type="checkbox" id="lrank" ${l.ranked ? 'checked' : ''}>Number the comics as a reading order</label>
      ${finder('Add a comic', addable())}
      <ol class="order edit">${l.items.map((i, n) => `<li><div><span class="num">${n + 1}</span>${itemCover(i)}<b>${itemName(i)}</b></div>
        <button class="ic" id="up-${n}" data-act="move" data-n="${n}" data-by="-1" aria-label="Move ${itemName(i)} up" ${n ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="m5 15 7-7 7 7"/></svg></button>
        <button class="ic" id="down-${n}" data-act="move" data-n="${n}" data-by="1" aria-label="Move ${itemName(i)} down" ${n < l.items.length - 1 ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg></button>
        <button class="ic" data-act="drop" data-n="${n}" aria-label="Remove ${itemName(i)}"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></li>`).join('')}</ol>
      ${ui.dead ? '<p>Delete this list? Your reviews stay.</p><div class="row left"><button class="btn" id="dead" data-act="deadlist">Delete list</button><button class="link" data-act="alive">Keep it</button></div>' : '<div class="row left"><button class="link" data-act="askdead">Delete list</button></div>'}</section>`;

  const newView = seed => seed === 'video' ? videoView() : `<section class="screen"><a class="link back" href="${P.books[seed] ? `#add/${seed}` : '#lists'}">Back</a><h1 tabindex="-1">Name your list</h1>
      <form id="newlist" data-id="${P.books[seed] ? seed : ''}"><div><label for="lnew">Name</label><input type="text" id="lnew" maxlength="60" autocomplete="off" placeholder="Best Batman stories"></div>
      <label class="check"><input type="checkbox" name="ranked">Number the comics as a reading order</label>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<div class="acts"><button class="btn go">Make list</button></div></form></section>`;
  const videoView = () => { const v = ui.paste ?? {}; return `<section class="screen"><a class="link back" href="#lists">Lists</a><h1 tabindex="-1">Add a reading order from a video</h1>
      <p>Copy the chapters or book list from the video’s description. We’ll pick out the comics, and you can fix anything we miss.</p>
      <form id="video"><div><label for="vurl">Video link</label><input type="text" inputmode="url" id="vurl" autocomplete="off" placeholder="youtube.com/watch?v=…" value="${esc(v.url)}"></div>
      <div><label for="vname">Name for the list</label><input type="text" id="vname" maxlength="60" autocomplete="off" placeholder="Get into Batman" value="${esc(v.name)}"></div>
      <div><label for="vwho">Who made the video (optional)</label><input type="text" id="vwho" maxlength="60" autocomplete="off" value="${esc(v.who)}"></div>
      <div><label for="vtext">Chapters or book list</label><textarea id="vtext" rows="7" placeholder="0:40 Batman: Year One&#10;3:15 The Long Halloween">${esc(v.text)}</textarea></div>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<div class="acts"><button class="btn go">Find the comics</button></div></form></section>`; };

  const addView = id => `<section class="screen"><button class="link back" data-act="goto" data-id="${id}">Back to the book</button><h1 tabindex="-1">Add to a list</h1><p class="small">${P.books[id].title}</p>
      ${s.lists.length ? `<ul class="ticks">${s.lists.map(l => { const on = P.booksIn(l).includes(id); return `<li><button id="in-${l.id}" data-act="tick" data-list="${l.id}" data-id="${id}" aria-pressed="${on}"><span><b>${esc(l.name)}</b><span class="small">${plural(l.items.length, 'comic')}</span></span><span class="tick">${on ? 'Added' : 'Add'}</span></button></li>`; }).join('')}</ul>` : '<p>You don’t have any lists yet.</p>'}
      <a class="btn ${s.lists.length ? '' : 'go'}" href="#newlist/${id}">New list</a></section>`;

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
    const name = s.me.name.trim();
    return `<section class="screen wide"><div class="me">${face()}<div><h1 tabindex="-1">${name ? esc(name) : 'Your profile'}</h1>${s.me.bio ? `<p>${esc(s.me.bio)}</p>` : ''}</div><a class="btn" href="#edit">Edit profile</a></div>
      <dl class="stats"><div><dd>${ids.length}</dd><dt>${ids.length === 1 ? 'book' : 'books'}</dt></div><div><dd>${ids.reduce((n, id) => n + P.books[id].issues, 0)}</dd><dt>issues</dt></div><div><dd>${y.ids.length}</dd><dt>this year</dt></div></dl>
      <h2>Top four</h2>
      <div class="shelf four">${[0, 1, 2, 3].map(i => s.top[i] ? tile(s.top[i]) : `<a class="empty" href="#edit" aria-label="Choose a comic for your top four"></a>`).join('')}</div>
      <ul class="menu"><li><a href="#favorites">Favorites<span>${s.faves.length}</span></a></li><li><a href="#lists">Your lists<span>${s.lists.length}</span></a></li>${y.ids.length ? `<li><a href="#year">Your ${y.year} card</a></li>` : ''}</ul>
      <h2>Diary</h2>
      ${ids.length ? `<ul class="diary">${ids.map(id => `<li><span class="date">${day(id)}</span>${P.cover(id)}<div><button data-act="goto" data-id="${id}"><b>${P.books[id].title}</b></button><p>${stars(s.done[id].stars)}</p>${s.done[id].line ? `<p class="small">${esc(s.done[id].line)}</p>` : ''}</div></li>`).join('')}</ul>`
      : '<p>Finish your first book and it goes here, with your review.</p><a class="btn go" href="#read">Go to my book</a>'}
      ${settings()}</section>`;
  };
  const favoritesView = () => `<section class="screen wide"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">Favorites</h1>
      ${s.faves.length ? shelf(s.faves, 'grid') : '<p>Tap the heart on any comic and it shows up here.</p><a class="btn go" href="#path">Browse comics</a>'}</section>`;

  const slotStart = () => [...new Set([...s.faves, ...Object.keys(s.done), 'miles', 'yearone', 'allstar', 'saga', 'hawkeye', 'hush', 'blue', 'watchmen'])];
  const profile = () => ui.prof ??= { ...s.me, top: [0, 1, 2, 3].map(i => s.top[i] ?? null) };
  const editView = () => {
    const p = profile();
    if (ui.slot !== null) return `<section class="screen"><button class="link back" data-act="slot">Edit profile</button><h1 tabindex="-1">Choose a comic</h1>${finder('Search', found('fill', p.top, slotStart()))}</section>`;
    return `<section class="screen"><a class="link back" href="#you">Cancel</a><h1 tabindex="-1">Edit profile</h1>
      <form id="profile"><div class="me">${face(null, p)}<div class="row left"><label class="link file"><input type="file" id="photo" accept="image/*">${p.photo ? 'Change photo' : 'Add a photo'}</label>${p.photo ? '<button type="button" class="link" data-act="nophoto">Remove photo</button>' : ''}</div></div>
      ${p.photo ? '' : `<fieldset><legend>Color</legend><div class="inks">${P.inks.map((c, i) => `<label style="--f:${c}"><input type="radio" name="ink" id="ink${i}" value="${c}" aria-label="${['Violet', 'Red', 'Blue', 'Green', 'Plum', 'Orange'][i]}" ${p.color === c ? 'checked' : ''}></label>`).join('')}</div></fieldset>`}
      <div><label for="pname">Name</label><input type="text" id="pname" maxlength="30" autocomplete="nickname" value="${esc(p.name)}"></div>
      <div><label for="pbio">About you</label><input type="text" id="pbio" maxlength="120" autocomplete="off" placeholder="Here for the villains" value="${esc(p.bio)}"></div>
      <fieldset><legend>Top four</legend><div class="slots">${p.top.map((id, i) => `<div><button type="button" id="slot-${i}" data-act="slot" data-n="${i}" aria-label="${id ? `Change ${P.books[id].title}` : `Choose comic ${i + 1}`}">${id ? P.cover(id) : '<span class="empty"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>'}</button>${id ? `<button type="button" class="link" data-act="unslot" data-n="${i}" aria-label="Remove ${P.books[id].title}">Remove</button>` : ''}</div>`).join('')}</div></fieldset>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="acts"><button class="btn go">Save profile</button></div></form></section>`;
  };
  const settings = () => `<div class="foot"><div class="row"><button class="link" data-act="picks">Change what I love</button>${ui.reset ? '' : '<button class="link" data-act="askreset">Start over</button>'}</div>
      ${ui.reset ? '<p>This deletes your books and reviews.</p><div class="row"><button class="btn" data-act="reset" id="reset">Delete everything</button><button class="link" data-act="keep">Keep them</button></div>' : ''}
      <p class="small">${canSave ? 'Your books and reviews are saved in this browser only.' : 'This browser isn’t letting us save, so your books will be gone when you close the page.'}</p></div>`;

  const yearView = () => { const y = P.year(s, new Date().getFullYear()); return `<section class="screen"><a class="link back" href="#you">Back</a><h1 tabindex="-1">Your ${y.year} in comics</h1>
      ${y.ids.length ? '<div class="card" id="card"><p>Drawing your card…</p></div><p class="small">To keep the picture, press and hold it, or right-click and save it.</p><div class="acts"><button class="btn go" data-act="copy">Copy as text</button></div>' : '<p>Finish a book this year to get a card you can share.</p>'}</section>`; };

  const yearText = () => { const y = P.year(s, new Date().getFullYear()); return `My ${y.year} in comics: ${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}. My favorite was ${P.books[y.best].title}. Top four: ${s.top.map(id => P.books[id].title).join(', ') || 'still deciding'}.`; };

  const mark = async () => { const img = new Image(), v = $('.logo svg').cloneNode(true); v.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); img.src = 'data:image/svg+xml,' + encodeURIComponent(v.outerHTML); await img.decode(); return img; };
  const drawCard = async () => {
    const y = P.year(s, new Date().getFullYear()), W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
    await Promise.allSettled(['400 34px "Karla"', '400 80px "Limelight"'].map(f => document.fonts.load(f)));
    const font = (w, px) => { g.font = `${w} ${px}px "Karla", Arial, sans-serif`; };
    const wrap = (t, x, top, max, lh, lines) => { let l = '', n = 0; for (const w of t.split(' ')) { if (l && g.measureText(l + w).width > max) { if (n === lines - 1) { l = l.trimEnd() + '…'; break; } g.fillText(l, x, top + n++ * lh); l = ''; } l += w + ' '; } g.fillText(l, x, top + n * lh); return top + n * lh; };
    g.fillStyle = '#14132E'; g.fillRect(0, 0, W, H);
    const show = [...new Set([...s.top.filter(id => y.ids.includes(id)), ...y.ids])].slice(0, 4), n = show.length;
    const picture = async id => { const img = new Image(); img.src = P.photos[id] ?? 'data:image/svg+xml,' + encodeURIComponent(P.artFile(id)); await img.decode(); return img; };
    const place = (img, x, t, w, h) => { const iw = img.naturalWidth, end = /spencer/.test(img.src) ? 1 : .5, ih = img.naturalHeight, k = Math.max(w / iw, h / ih); g.save(); g.beginPath(); g.rect(x, t, w, h); g.clip(); g.drawImage(img, x + (w - iw * k) * end, t + (h - ih * k) / 2, iw * k, ih * k); g.restore(); };
    place(await picture(y.best), 0, 0, W, 560);
    const fade = g.createLinearGradient(0, 0, 0, 562); fade.addColorStop(0, 'rgba(20,19,46,.3)'); fade.addColorStop(1, '#14132E'); g.fillStyle = fade; g.fillRect(0, 0, W, 562);
    g.fillStyle = '#fff'; g.font = '400 92px "Limelight", Georgia, serif'; g.fillText(`My ${y.year} in comics`, 60, 500);
    g.fillStyle = '#CFCAF0'; font(450, 40); g.fillText(`${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}`, 60, 566);
    for (let i = 0; i < n; i++) {
      const id = show[i], w = 225, x = 60 + i * 245, [, , , band, ink] = P.colors(id);
      place(await picture(id), x, 640, w, 338);
      if (!P.photos[id]) { g.fillStyle = band; g.fillRect(x, 640, w, 74); g.fillStyle = ink; g.font = '400 25px "Limelight", Georgia, serif'; }
      if (!P.photos[id]) wrap(P.books[id].title.split(/: | by /)[0], x + 14, 671, w - 24, 27, 2);
      g.fillStyle = '#FF5C9E'; font(450, 30); g.fillText('★'.repeat(s.done[id].stars), x, 1022);
    }
    g.fillStyle = '#CFCAF0'; font(450, 32); g.fillText('Favorite', 60, 1110);
    g.fillStyle = '#fff'; g.font = '400 44px "Limelight", Georgia, serif';
    const end = wrap(P.books[y.best].title, 60, 1164, 960, 54, 1);
    const line = s.done[y.best].line; if (line) { g.fillStyle = '#CFCAF0'; font(450, 32); wrap(`“${line}”`, 60, end + 48, 960, 40, 2); }
    g.fillStyle = '#fff'; g.font = '400 32px "Limelight", Georgia, serif'; g.fillText('Splash Page', 108, 1310); g.drawImage(await mark(), 58, 1278, 38, 38);
    const box = $('#card'); if (!box) return;
    const img = new Image(); img.alt = yearText(); img.src = c.toDataURL('image/png'); box.replaceChildren(img);
  };

  /* ---------- drawing and events ---------- */
  const VIEWS = { home: homeView, read: readView, path: pathView, character: characterView, lists: listsView, list: listView, newlist: newView, add: addView, friends: friendsView, you: youView, favorites: favoritesView, edit: editView, year: yearView };
  const NEEDS = { character: k => Object.hasOwn(P.characters, k), list: id => P.list(s, id), add: id => Object.hasOwn(P.books, id) };
  const TAB = { year: 'you', favorites: 'you', edit: 'you', character: 'path', list: 'lists', newlist: 'lists', add: 'read' };
  const args = () => location.hash.slice(1).split('/').slice(1);
  const view = () => { const v = location.hash.slice(1).split('/')[0]; return !Object.hasOwn(VIEWS, v) ? 'home' : NEEDS[v] && !NEEDS[v](args()[0] ?? '') ? TAB[v] === 'read' ? 'path' : TAB[v] : v; };
  const draw = focus => {
    const starting = !s.path || ui.picking, welcome = starting && !ui.picking, v = view(), tab = TAB[v] ?? v;
    $('#nav').hidden = starting;
    for (const a of document.querySelectorAll('#nav a')) a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    $('#main').innerHTML = welcome ? welcomeView() : starting ? startView() : VIEWS[v](...args());
    if (welcome) return focus === 'h1' ? ($('h1').focus({ preventScroll: true }), scrollTo(0, 0)) : undefined;
    if (starting) countPicks();
    else if ($('#card')) drawCard().catch(() => { if ($('#card')) $('#card').innerHTML = `<p>${esc(yearText())}</p>`; });
    if (focus) { $(focus)?.focus({ preventScroll: focus === 'h1' }); if (focus === 'h1') scrollTo(0, 0); }
  };
  const go = v => { if (location.hash === '#' + v || (v === 'home' && !location.hash)) draw('h1'); else location.hash = v; };
  const clear = () => Object.assign(ui, { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false, dead: null, talk: null, note: '' });
  const to = (id, step) => { s.step[id] = step; save(); draw('h1'); };

  const acts = {
    main: () => $('#main').focus(),
    pick: (d, el) => { const i = s.picks.indexOf(d.id); i < 0 ? s.picks.push(d.id) : s.picks.splice(i, 1); el.setAttribute('aria-pressed', i < 0); countPicks(); if (!s.path) save(); },
    find: () => { s.skipped = []; if (P.startPath(s)) { clear(); save(); go('read'); } else say('You’ve read every path we have.'); },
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
    talk: d => { ui.talk = ui.talk === d.key ? null : d.key; ui.note = ''; ui.error = ''; draw('#' + talkId(d.key)); },
    unnote: d => { P.uncomment(s, d.key, Number(d.i)); save(); draw('#note'); say('Comment deleted.', true); },
    goto: d => { ui.jump = d.id; go('read'); },
    newpath: () => { P.startPath(s); clear(); save(); go('read'); },
    fave: (d, el) => { const i = s.faves.indexOf(d.id); i < 0 ? s.faves.unshift(d.id) : s.faves.splice(i, 1); el.setAttribute('aria-pressed', i < 0); save(); say(i < 0 ? 'Added to your favorites.' : 'Removed from your favorites.'); },
    pause: () => { ui.still = !ui.still; draw('#pause'); },
    begin: d => { P.follow(s, d.list, d.id); clear(); save(); go('read'); },
    follow: d => { if (P.follow(s, d.id)) { clear(); save(); go('read'); } },
    copylist: d => { const l = P.list(s, d.id), c = P.makeList(s, { name: l.name, ranked: true, items: l.items.map(i => i.b ? { b: i.b } : { t: i.t }), from: l.url ? { url: l.url, who: l.who } : null }); save(); location.hash = `list/${c.id}/edit`; },
    tick: d => { P.toggleIn(P.list(s, d.list), d.id); P.resync(s, d.list); save(); draw('#in-' + d.list); },
    additem: d => { const l = editing(); if (!P.booksIn(l).includes(d.id)) l.items.push({ b: d.id }); changed(l, '#q2'); say(`Added ${P.books[d.id].title}.`); },
    addtext: () => { const l = editing(), t = ui.q2.trim().slice(0, 100); if (t) l.items.push({ t }); ui.q2 = ''; changed(l, '#q2'); },
    move: d => { const l = editing(), n = Number(d.n), to = n + Number(d.by); [l.items[n], l.items[to]] = [l.items[to], l.items[n]]; changed(l, `#${d.by < 0 ? 'up' : 'down'}-${to}`); if (document.activeElement === document.body) $(`#${d.by < 0 ? 'down' : 'up'}-${to}`).focus(); },
    drop: d => { const l = editing(); l.items.splice(Number(d.n), 1); changed(l, '#q2'); },
    askdead: () => { ui.dead = true; draw('#dead'); },
    alive: () => { ui.dead = null; draw('[data-act=askdead]'); },
    deadlist: () => { const { id } = editing(); s.lists = s.lists.filter(l => l.id !== id); delete s.notes[`l:${id}`]; P.resync(s, id); save(); location.hash = 'lists'; },
    slot: d => { ui.slot = d.n === undefined ? null : Number(d.n); ui.q2 = ''; draw('h1'); },
    unslot: d => { ui.prof.top[d.n] = null; draw('#slot-' + d.n); },
    fill: d => { const n = ui.slot; ui.prof.top[n] = d.id; ui.slot = null; ui.q2 = ''; draw('#slot-' + n); },
    nophoto: () => { ui.prof.photo = ''; draw('#photo'); },
    copy: async () => { try { await navigator.clipboard.writeText(yearText()); say('Copied.'); } catch { say(yearText()); } },
    askreset: () => { ui.reset = true; draw('#reset'); },
    keep: () => { ui.reset = false; draw('[data-act=askreset]'); },
    reset: () => { s = P.fresh(); clear(); save(); go('home'); },
  };

  const changed = (l, focus) => { P.resync(s, l.id); save(); draw(focus); };
  // Fields that update as you type.
  const typing = {
    note: el => { ui.note = el.value; },
    q: el => { ui.q = el.value; const on = P.norm(ui.q); $('#results').innerHTML = under(); const n = on ? P.search(s, ui.q).books.length : 0; $('#count').textContent = on ? plural(n, 'comic') + ' found' : ''; },
    q2: el => { ui.q2 = el.value; $('#found').innerHTML = view() === 'edit' ? found('fill', profile().top, slotStart()) : addable(); },
    lname: el => { editing().name = el.value.trim() || 'My list'; save(); },
    lrank: el => { editing().ranked = el.checked; save(); },
    pname: el => { profile().name = el.value; if (!ui.prof.photo) $('#profile .face').outerHTML = face(null, ui.prof); },
    pbio: el => { profile().bio = el.value; },
    photo: async el => {
      try {
        const pic = await createImageBitmap(el.files[0]), k = Math.min(pic.width, pic.height), c = Object.assign(document.createElement('canvas'), { width: 192, height: 192 });
        c.getContext('2d').drawImage(pic, (pic.width - k) / 2, (pic.height - k) / 2, k, k, 0, 0, 192, 192);
        profile().photo = c.toDataURL('image/jpeg', .82); ui.error = '';
      } catch { ui.error = 'That photo didn’t open. Try a JPG or PNG.'; }
      if (view() === 'edit') draw('#photo');
    },
  };
  P.inks.forEach((c, i) => { typing['ink' + i] = () => { profile().color = c; $('#profile .face').outerHTML = face(null, ui.prof); }; });
  const forms = {
    comment: f => {
      if (!P.comment(s, f.dataset.key, $('#note').value)) { ui.error = 'Write something first.'; return draw('#note'); }
      ui.note = ''; ui.error = ''; save(); draw('#note'); say('Comment posted.', true);
    },
    profile: () => { const { top, name, bio, color, photo } = profile(); s.me = { name: name.trim(), bio: bio.trim(), color, photo }; s.top = [...new Set(top.filter(Boolean))]; ui.prof = null; save(); location.hash = 'you'; say('Profile saved.'); },
    newlist: f => {
      const name = $('#lnew').value.trim(), id = f.dataset.id;
      if (!name) { ui.error = 'Give your list a name.'; return draw('#lnew'); }
      const l = P.makeList(s, { name, ranked: f.elements.ranked.checked, items: id ? [{ b: id }] : [] });
      save(); location.hash = `list/${l.id}/edit`;
    },
    video: () => {
      const v = ui.paste = { url: $('#vurl').value, name: $('#vname').value, who: $('#vwho').value, text: $('#vtext').value }, url = P.videoUrl(v.url), items = P.readPaste(v.text);
      if (!url) { ui.error = 'Paste the link to the video.'; return draw('#vurl'); }
      if (!items.length) { ui.error = 'We couldn’t find any titles. Paste one comic per line.'; return draw('#vtext'); }
      const l = P.makeList(s, { name: v.name.trim() || 'Reading order', ranked: true, items, from: { url, who: v.who.trim() } }), n = P.booksIn(l).length;
      ui.paste = null; save(); location.hash = `list/${l.id}/edit`; say(`Found ${plural(items.length, 'title')}. We have ${n} of them.`);
    },
  };

  document.addEventListener('click', e => {
    if (e.target.closest('#nav a')) ui.q = '';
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
    if (typing[e.target.id]) return typing[e.target.id](e.target);
    const f = e.target.closest('#review'); if (!f) return;
    s.draft[f.dataset.id] = { stars: Number(f.elements.stars.value) || 0, line: f.elements.line.value }; save();
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    if (forms[e.target.id]) return forms[e.target.id](e.target);
    const f = e.target, id = f.dataset.id, n = Number(f.elements.stars.value), isNew = !s.done[id];
    if (!n) { s.draft[id] = { stars: 0, line: f.elements.line.value }; ui.error = 'Choose a star rating to save your review.'; draw('#star1'); return; }
    P.finish(s, id, n, f.elements.line.value);
    clear(); ui.open = id;
    save(); draw('h1'); say(isNew ? 'Review saved. Friends’ reviews are unlocked.' : 'Review saved.', true);
  });
  addEventListener('hashchange', () => { if (!location.hash.startsWith('#edit') && !location.hash.startsWith('#newlist')) { ui.prof = null; ui.paste = null; } ui.q2 = ''; ui.slot = null; clear(); ui.open = ui.jump ?? null; ui.jump = null; draw('h1'); });

  draw();
}
