// The page: draws the state from engine.js and handles every tap.
{
  const P = P1, net = P1.net, KEY = 'panel-one', $ = q => document.querySelector(q);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;

  let saved = null, canSave = true;
  try { saved = localStorage.getItem(KEY); } catch { canSave = false; }
  let s = P.restore(saved);
  const ui = { open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false, try: 'spiderverse', q: '', q2: '', prof: null, slot: null, paste: null, dead: null, talk: null, note: '', more: false, spoil: null, filter: {}, filters: false, name: null, brought: null, paste2: '', sure: null, slide: 0, still: matchMedia('(prefers-reduced-motion: reduce)').matches };
  P.now_state = () => s;
  const keepLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { canSave = false; } };
  const save = () => { s.at = Date.now(); keepLocal(); P.push?.(); };

  let timer;
  // quiet: for screen readers only, when the page already shows the change.
  const say = (t, quiet) => { $('#say').className = quiet ? 'say quiet' : 'say'; $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('#say').textContent = ''; }, 3500); };

  const STAR = '<path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}">${STAR}</svg>`).join('')}</span>`;
  const I = { plus: 'M12 5v14M5 12h14', list: 'M9 6h12M9 12h12M9 18h12M3.500 6h.01M3.500 12h.01M3.500 18h.01', sift: 'M4 7h16M7 12h10M10 17h4', gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.500c2.100.8 3.500 2.800 3.500 5.500', book: 'M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14', video: 'M3 6h18v12H3zM10 9.500v5l4.500-2.500z' };
  const icon = k => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
  // People's names and words come from other people, so they are always escaped.
  const who = f => esc(P.friends[f]?.name ?? 'Someone');
  const face = (f, me = s.me) => f ? `<span class="face" style="--f:${P.friends[f]?.color ?? P.inks[0]}" aria-hidden="true">${esc([...P.friends[f]?.name ?? '?'][0].toUpperCase())}</span>`
    : `<span class="face" style="--f:${me.color}" aria-hidden="true">${me.photo ? `<img src="${me.photo}" alt="">` : esc([...(me.name.trim() || 'You')][0].toUpperCase())}</span>`;
  // Comments under a review or list: a quiet link until you open it. One thread is open at a time.
  const talkId = key => 'talk-' + key.replace(/[^\w-]/g, '-');
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 3 12.4 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.4-2 6.6-9 11.5z"/></svg>';
  const like = (key, what) => { const n = P.likes(s, key), on = !!s.likes[key]; return `<button class="link heart like" id="like-${esc(key.replace(/[^\w-]/g, '-'))}" data-act="like" data-key="${esc(key)}" aria-pressed="${on}" aria-label="Like ${what}">${HEART}${n || 'Like'}</button>`; };
  const liked = key => { const l = P.likers(key); return l.length ? `<span class="small">Liked by ${and(l.map(who))}</span>` : ''; };
  const alone = () => net.me && s.shared ? real() ? 'Everyone who can open this app can read what you post.' : 'Nobody else has joined yet, so only you can see this for now.' : 'Only you can see this until you join on the Friends page.';
  const talk = (key, what, label = 'Comment') => {
    const all = P.comments(s, key), open = ui.talk === key; if (!all) return '';
    return `<button class="link" id="${esc(talkId(key))}" data-act="talk" data-key="${esc(key)}" aria-expanded="${open}" aria-label="${all.length ? plural(all.length, 'comment') : 'Comment'} on ${what}">${all.length ? plural(all.length, 'comment') : label}</button>${open ? `<div class="talk">
      ${all.map(n => `<div class="note">${face(n.friend)}<div><p><b>${n.friend ? who(n.friend) : 'You'}</b></p><p>${esc(n.text)}</p><div class="row left">${n.friend ? like(n.like, `${who(n.friend)}’s comment`) : `${liked(n.like)}<button class="link" data-act="unnote" data-key="${esc(key)}" data-i="${n.mine}" aria-label="Delete your comment: ${esc(n.text.slice(0, 40))}">Delete</button>`}</div></div></div>`).join('')}
      <form id="comment" data-key="${esc(key)}"><label for="note">Add a comment</label><textarea id="note" rows="2" maxlength="300">${esc(ui.note)}</textarea>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<button class="btn">Post comment</button></form>
      <p class="small">${key[0] === 'l' ? 'Not everyone has read these, so skip the spoilers. ' : ''}${alone()}</p></div>` : ''}`;
  };
  // Like and comment buttons on one line, with the open thread below them.
  const social = (key, what, mine) => { const c = talk(key, what), cut = c.indexOf('<div class="talk">'), g = P.global(key); return `<div class="row left">${mine ? liked(g) : like(g, what)}${cut < 0 ? c : c.slice(0, cut)}</div>${cut < 0 ? '' : c.slice(cut)}`; };
  const real = () => Object.values(P.friends).some(f => f.real);
  const names = ids => and(ids.map(who));

  /* ---------- welcome page, for people with no path yet ---------- */
  const TRY = ['spiderverse', 'invincible', 'batman22', 'guardians', 'wandavision', 'superman'];
  const match = () => {
    const t = P.titles.find(x => x.id === ui.try), [id, , why] = t.recs[0];
    return `<div class="glow">${P.art(id)}</div>${P.cover(id, 'large')}<div><p class="kick">Start with</p><h3>${P.books[id].title}</h3><p>${why}</p>${ed(P.eds[id])}<button class="btn go" data-act="startwith" data-id="${t.id}">Start here</button></div>`;
  };
  // A pile of real covers. The front one takes turns.
  const place = (i, n) => { const k = (((i - ui.slide) % n) + n) % n; return k < 3 ? `at${k}` : k === n - 1 ? 'gone' : 'off'; };
  const pile = ids => { const l = ids.filter(id => P.photos[id]); return l.length < 4 ? '' : `<div class="pile" aria-hidden="true">${l.map((id, i) => `<img src="${P.photo(id)}" alt="" data-cover="${id}" class="${place(i, l.length)}">`).join('')}</div>`; };
  const glows = ids => `<div class="glow" aria-hidden="true">${ids.filter(id => P.photos[id]).map((id, i, l) => `<img src="${P.photo(id)}" alt="" data-cover="${id}" class="${place(i, l.length)}">`).join('')}</div>`;
  const pause = () => `<button data-act="pause" id="pause" class="pause" aria-label="${ui.still ? 'Play' : 'Pause'} the moving covers"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ui.still ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'}"/></svg></button>`;
  setInterval(() => {
    if (ui.still || document.hidden || !$('.pile')) return;
    ui.slide++;
    for (const p of document.querySelectorAll('.pile, .glow:has(.at0)')) [...p.children].forEach((x, i, l) => { x.className = place(i, l.length); });
  }, 4500);

  const sec = (title, body, { sub = '', link = '', arrows } = {}) => `<section class="sec"><div class="headline"><div><h2>${title}</h2>${sub && `<p class="small">${sub}</p>`}</div><div class="row">${link}${arrows ? `<button class="round" data-act="slide" data-by="-1" aria-label="Scroll back">${icon('left')}</button><button class="round" data-act="slide" data-by="1" aria-label="Scroll on">${icon('right')}</button>` : ''}</div></div>${body}</section>`;
  const tint = id => `<div class="glow tint">${P.art(id)}</div>`;
  const all = (href, text = 'See all') => `<a class="link" href="${href}">${text}</a>`;
  const strip = (ids, make) => `<div class="shelf rowof">${ids.map(make).join('')}</div>`;
  // New visitors start reading a list from the book they tap. Readers open the book.
  const row = (list, fresh, pre) => strip(P.booksIn(P.list(s, list)), id => fresh ? `<button class="tile" data-act="begin" data-list="${list}" data-id="${id}">${P.cover(id)}${P.free[id] ? '<span class="tag">Free</span>' : ''}<span class="name">${P.books[id].title}</span></button>` : tile(id, s.done[id] ? `<span class="under">${stars(s.done[id].stars)}</span>` : '', pre));
  const wallGo = () => `<button class="wallgo" id="wallgo" data-act="wall"><span aria-hidden="true">${['yearone', 'lifestory', 'absbat'].map(id => `<i style="${P.wall.tiny(id)}"></i>`).join('')}</span>See every comic</button>`;
  // A strip of the wall, drifting by. Tap any cover and the whole wall opens around it.
  const wallStrip = () => `<section class="drift ${ui.still ? 'stopped' : ''}" aria-labelledby="drifth"><div class="lanes" aria-hidden="true"><div class="tilt">${P.wall.strip()}</div></div><div class="say2"><h2 id="drifth">${Object.keys(P.books).length} comics,<br>one giant wall</h2>${wallGo()}</div>${pause()}</section>`;
  const starters = fresh => sec('Great first comics', row('g-start', fresh, 's'), { sub: 'No homework needed for any of these.', link: fresh ? '' : all('#list/g-start'), arrows: true });
  const doom = () => P.booksIn(P.list(s, P.now.list));

  // The free comic at the top of Home. It changes by itself until you touch it.
  const freeOne = id => ({ ...P.free[id] ?? P.freeMore.find(x => x.id === id), id, book: !!P.free[id] });
  const freeName = x => x.book ? P.books[x.id].title : x.name;
  const freeCover = (x, size = '') => x.book ? P.cover(x.id, size) : `<span class="cover real ${size}" aria-hidden="true"><img src="covers/free-${x.id}.jpg" alt=""${size ? '' : ' loading="lazy"'}></span>`;
  // For someone new to the app, the first free comic is one that matches what they picked, or haven't read yet.
  const freePick = () => { const ids = P.freeTop.map(x => x[0]), liked = P.titles.filter(t => s.picks.includes(t.id)).flatMap(t => t.recs.map(r => r[0])); return ui.free ??= ids.find(id => liked.includes(id) && !s.done[id]) ?? ids.find(id => !s.done[id] || !P.free[id]); };
  const readFree = (x, cls = 'btn go', text = `Read ${x.first} free`) => `<a class="${cls}" href="${x.url}" ${x.book ? `data-free="${x.id}"` : ''} aria-label="${text}: ${freeName(x)}, on ${x.at}">${text}</a>`;
  const freeText = x => `<h2>${freeName(x)}</h2><p>${P.freeTop.find(t => t[0] === x.id)[1]}</p>${readFree(x)}<p class="small">Opens on ${x.at}. ${x.adult ? 'It asks if you’re over 18 first.' : 'No account needed.'}</p>`;
  const freeArt = x => `<a class="big" href="${x.url}" ${x.book ? `data-free="${x.id}"` : ''} tabindex="-1" aria-hidden="true">${freeCover(x, 'large')}</a>`;
  const freeHero = (h1, bars = '', extra = '') => { const x = freeOne(freePick()); return `<section class="hero free" id="free"><div class="glow">${freeCover(x)}</div>${bars}<div class="wide2"><div><h1 tabindex="-1">${h1}</h1><div class="pickfree">${freeText(x)}</div>
      <div class="thumbs" role="group" aria-label="Free comics">${P.freeTop.map(([id]) => { const f = freeOne(id); return `<button data-act="showfree" data-id="${id}" aria-pressed="${id === x.id}" aria-label="${freeName(f)}">${freeCover(f)}</button>`; }).join('')}</div>
      <div class="row left">${extra}<a class="soft" href="#list/g-free">See all ${Object.values(P.free).filter(x => !x.same).length + P.freeMore.length} free comics</a>${pause()}</div></div><div class="freeart">${freeArt(x)}</div></div></section>`; };
  // A free series. Tapping it opens the first page.
  const freeTile = x => `<a class="tile freetile" href="${x.url}" ${x.same ? `data-free="${x.same}"` : ''} aria-label="Read ${x.name} free on ${x.at}${x.adult ? ', for over 18s' : ''}">${freeCover({ id: x.id })}${x.adult ? '<span class="tag">18+</span>' : ''}<span class="name">${x.name}</span><span class="small">${x.line}</span></a>`;
  const showFree = id => { const x = freeOne(ui.free = id), box = $('#free'); $('.pickfree').innerHTML = freeText(x); $('.freeart').innerHTML = freeArt(x); box.querySelector('.glow').innerHTML = freeCover(x); for (const b of box.querySelectorAll('.thumbs button')) b.setAttribute('aria-pressed', b.dataset.id === id); };
  setInterval(() => { if (ui.still || ui.held || document.hidden || !$('#free')) return; const ids = P.freeTop.map(x => x[0]); showFree(ids[(ids.indexOf(ui.free) + 1) % ids.length]); }, 7000);
  for (const e of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(e, x => { if (x.target.closest?.('#free .wide2') && x.target.tagName !== 'H1') ui.held = true; });

  const welcomeView = () => `${freeHero('Read your first comic free, right now')}${wallStrip()}
    <div class="page">
      <section class="sec want"><h2>Want one picked for you?</h2><p>Tell us the films, shows and games you love. We’ll match you with one comic to start.</p><button class="btn" data-act="picks">Find my comic</button></section>
      ${sec(`The comics behind ${P.now.title}`, row(P.now.list, true, 'd'), { sub: `${P.now.label}. Here’s what led up to it, in order.` })}
      <section class="sec feature match" aria-labelledby="tryname"><div><h2 id="tryname">Which one did you love?</h2>
        <div class="chips" role="group" aria-labelledby="tryname">${TRY.map(k => `<button class="chip" id="try-${k}" data-act="try" data-id="${k}" aria-pressed="${ui.try === k}">${P.titles.find(t => t.id === k).name}</button>`).join('')}</div></div>
        <div id="match" aria-live="polite">${match()}</div></section>
      ${starters(true)}
      <section class="sec"><h2>How it works</h2><ol class="how"><li><b>Say what you love</b>Pick a few films, shows or games.</li><li><b>Get one comic</b>One good match, why we chose it, and what to know first.</li><li><b>Read it</b>Free online when the publisher allows it. If not, your library, an app or a comic shop.</li><li><b>Keep going</b>Track issues, leave a review, and we’ll line up the next one.</li></ol></section>
      <p class="small legal">Splash Page isn’t connected to Marvel, DC or any other publisher. ${Object.keys(P.photos).length ? 'Comic covers and logos belong to their publishers and are shown to identify each book. <a href="#contact/cover">Report a cover</a>' : 'The covers are our own drawings, not the real ones.'}</p></div>`;

  /* ---------- home, for readers ---------- */
  const homeView = () => {
    const now = P.current(s);
    const next = s.order.filter(id => id !== now && !s.done[id]);
    const news = Object.keys(P.friends).flatMap(f => Object.keys(P.reviews).filter(id => !s.done[id] && id !== now && P.reviews[id].some(r => r[0] === f)).slice(0, 2).map(id => [f, id])).filter(([, id], i, l) => l.findIndex(x => x[1] === id) === i).slice(0, 6);
    // What you're reading stays one tap away, above the free comics.
    const also = Object.keys(s.step).filter(id => id !== now && P.books[id] && !s.done[id] && s.step[id] === 'reading').slice(-1);
    const bar = id => { const n = s.progress[id] ?? 0, k = P.books[id], on = P.stepOf(s, id) === 'reading'; return `<div class="nowbar"><span class="mini">${P.cover(id)}</span><div><p class="small">${on ? 'You’re reading' : 'Your next comic'}</p><b>${k.title}</b>${on && k.issues > 1 ? `<div class="bar" role="img" aria-label="${n} of ${k.issues} issues read"><i style="width:${n / k.issues * 100}%"></i></div>` : ''}</div>${id === now ? `<a class="btn" href="#read">${on ? 'Keep reading' : 'See the book'}</a>` : `<button class="btn" data-act="goto" data-id="${id}">Keep reading</button>`}</div>`; };
    const bars = `<div class="nowbars">${now ? bar(now) : `<div class="nowbar"><div><b>You finished ${esc(P.track(s).name)}</b></div>${P.anyLeft(s) ? '<button class="btn" data-act="newpath">Start another path</button>' : '<a class="btn" href="#path">Browse comics</a>'}</div>`}${also.map(bar).join('')}</div>`;
    const hero = freeHero('Free to read right now', bars);
    return `${hero}${wallStrip()}<div class="page">
      ${next.length ? sec('Up next', strip(next, id => tile(id, '', 'n')), { sub: `${esc(P.track(s).name)}${P.paths[s.path] ? '' : `, ${P.progressOf(s, s.path).read} of ${P.progressOf(s, s.path).total} read`}`, link: all(P.paths[s.path] ? '#path' : '#list/' + encodeURIComponent(s.path), P.paths[s.path] ? 'Browse more' : 'See the list') }) : ''}
      ${P.underway(s).some(id => id !== s.path) ? sec('Lists you’ve begun', rows(P.underway(s).slice(0, 4)), { link: all('#lists', 'All lists') }) : ''}
      ${news.length ? sec('Friends have read', strip(news, ([f, id]) => tile(id, `<span class="by">${face(f)}${who(f)}</span>`, 'f')), { link: all('#friends', 'See activity') }) : ''}
      <section class="sec feature">${glows(doom())}<div><p class="kick">${P.now.label}</p><h2>The comics behind ${P.now.title}</h2><p>${plural(doom().length, 'book')} that led up to it, in order.</p><a class="btn" href="#list/${P.now.list}">See the reading order</a></div>${pile(doom())}${pause()}</section>
      ${starters()}${shopTalk()}</div>`;
  };

  /* ---------- picking ---------- */
  const startView = () => `<section class="screen wide start">
      <h1 tabindex="-1">What have you loved?</h1>
      <p>Pick as many as you like. We’ll find ${s.path ? 'your next' : 'one'} comic to match.</p>
      <div class="picks" role="group" aria-label="Films, shows and games">${P.titles.map(t => `<button class="pick" id="t-${t.id}" data-act="pick" data-id="${t.id}" aria-pressed="${s.picks.includes(t.id)}">${P.cover(t.recs[0][0]).replace('class="cover', 'class="cover thumb')}<span><b>${t.name}</b><span>${t.kind}</span></span></button>`).join('')}</div>
      <div class="dock"><button class="btn go" id="find" data-act="find">Find my comic</button><button class="link" data-act="cancelpicks">${s.path ? 'Keep my current path' : 'Back'}</button></div></section>`;
  const countPicks = () => { $('#find').disabled = !s.picks.length; $('#find').textContent = s.picks.length ? 'Find my comic' : 'Pick at least one'; };


  /* ---------- a fan's touch ---------- */
  // A caption box, lettered like the ones in printed comics. Issue numbers get the bold italics a letterer would give them.
  const ed = text => `<aside class="ed" aria-label="Editor’s note"><p><b>Editor’s note:</b> ${text.replace(/(?:(?:[A-Z][^\s.,]* ){2,})?#\d+/g, '<b>$&</b>')}</p></aside>`;
  const byline = b => b.by.replace(/[^,]+?(?=, | and |$)/g, x => { const name = x.replace(/^( and |, )/, ''), pre = x.slice(0, x.length - name.length), k = P.norm(name).replace(/ /g, '-'); return pre + (P.creators[k]?.books.length > 1 ? `<a href="#creator/${k}">${name}</a>` : name); });
  // A different word each day, and always new comic book day on a Wednesday.
  const shopTalk = () => { const d = new Date(), l = P.terms, [w, t] = d.getDay() === 3 ? l[1] : l[Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5) % l.length]; return sec('Shop talk', `<div class="word"><b>${d.getDay() === 3 ? 'It’s new comic book day' : w}</b><p>${t}</p></div>`, { link: all('#talk', 'Learn the words') }); };
  const talkView = () => `<section class="page slim"><h1 tabindex="-1">Shop talk</h1><p>The words you’ll hear in a comic shop. Nobody there was born knowing them.</p><dl class="words">${P.terms.map(([w, t]) => `<div><dt>${w}</dt><dd>${t}</dd></div>`).join('')}</dl></section>`;
  const creatorView = k => { const c = P.creators[k]; return `${tint(c.books[0])}<section class="page"><a class="link back" href="#path">Browse</a><h1 tabindex="-1">${c.name}</h1>${P.makers[c.name] ? ed(P.makers[c.name]) : ''}<p class="small">${plural(c.books.length, 'comic')} here</p>${shelf(c.books, 'grid')}</section>`; };

  /* ---------- read: one screen per step ---------- */
  const tools = id => { const on = s.faves.includes(id); return `<div class="tools"><button class="soft heart" id="fave" data-act="fave" data-id="${id}" aria-pressed="${on}">${HEART}Favorite</button><a class="soft" href="#add/${id}">${icon('plus')}<span><span class="most">Add to </span>list</span></a></div>`; };
  const alike = id => `<div class="page">${sec('More like this', strip(P.similar(id, 8), x => tile(x, '', 'm')), { arrows: true })}</div>`;
  // The four steps of a book. You can jump to any of them.
  const STEPS = [['meet', 'About'], ['get', 'Get it'], ['reading', 'Read'], ['form', 'Review']];
  const steps = (id, on) => s.done[id] ? '' : `<nav class="steps" aria-label="Steps">${STEPS.map(([k, n], i) => `<button ${k === 'form' ? 'data-act="form"' : `data-act="to" data-step="${k}" data-id="${id}"`} ${k === on ? 'aria-current="step"' : ''} class="${i < STEPS.findIndex(x => x[0] === on) ? 'past' : ''}">${n}</button>`).join('')}</nav>`;
  const crumb = id => { const now = P.current(s); return id === now ? `<a class="link back" href="${P.paths[s.path] ? '#home' : '#list/' + encodeURIComponent(s.path)}">${esc(P.track(s).name)}, ${s.order.indexOf(id) + 1} of ${s.order.length}</a>` : now ? `<button class="link back" data-act="now">Back to my book</button>` : '<a class="link back" href="#path">Browse</a>'; };
  // Every step of a book keeps the same top: cover, title, steps. Only the part below changes.
  const screen = (id, on, body, after = '') => { const b = P.books[id]; return `<article class="book"><div class="glow">${P.art(id)}</div>
    <div class="cols"><div class="poster">${P.cover(id, 'large')}</div><div class="head">${s.done[id] && ui.form ? '<button class="link back" data-act="noform">Back</button>' : crumb(id)}<h1 tabindex="-1">${b.title}</h1><p class="small">${b.edition}. ${byline(b)}.</p>${tools(id)}</div><div class="body">${steps(id, on)}${body}</div></div>${after}</article>`; };
  // A cover that opens its book. Finished books show your stars underneath.
  const tile = (id, under = '', pre = 'p') => `<button class="tile" id="${pre}-${id}" data-act="goto" data-id="${id}">${P.cover(id)}${P.free[id] ? '<span class="tag">Free</span>' : ''}<span class="name">${P.books[id].title}</span>${under}</button>`;

  const meet = (id, b) => {
    const why = P.reason(s, id), same = P.startedWith(id), now = P.current(s), first = P.paths[s.path] && !s.order.some(x => s.done[x]);
    const canSkip = id === now && (first || s.order.filter(x => !s.done[x]).length > 1);
    return screen(id, 'meet', `<p class="why">${why.text}</p>
      ${ed(P.eds[id])}
      <dl class="facts"><div><dt>${P.holding(id) ? 'Collects' : 'Length'}</dt><dd>${P.holding(id)?.replaceAll('–', '\u2060–\u2060') ?? b.len ?? (b.issues > 1 ? `${b.issues} issues` : 'One graphic novel')}${P.holding(id) ? `<span class="small">${b.issues} issues</span>` : ''}</dd></div><div><dt>Suits</dt><dd>${b.age}</dd></div><div><dt>Know first</dt><dd>${b.before}</dd></div></dl>
      ${same.length ? `<p class="who">${same.map(face).join('')}<span>${names(same)} started here too</span></p>` : ''}
      <div class="acts">${P.free[id] ? readFree(freeOne(id)) : ''}<button class="btn${P.free[id] ? '' : ' go'}" data-act="to" data-step="get" data-id="${id}">${P.free[id] ? 'Get the whole book' : 'Get this book'}</button>
      <button class="${P.free[id] ? 'link' : 'btn'}" data-act="form">I’ve already read it</button>${canSkip ? `<button class="link" data-act="skip">${first ? 'Suggest another' : 'Save for later'}</button>` : ''}</div>`, alike(id));
  };

  const DIGITAL = {
    Marvel: ['Marvel Comics app', 'https://www.marvel.com/comics', 'This is Marvel’s subscription app, run by Webtoon. It replaced Marvel Unlimited in late 2026.'],
    DC: ['DC Universe Infinite', 'https://www.dcuniverseinfinite.com/', 'This is DC’s own subscription app.'],
  };
  const ways = (b, free) => {
    const d = DIGITAL[b.pub], range = b.issues > 1 && !/issues/.test(b.find) ? (d ? `, issues 1 to ${b.issues}` : `, ${b.edition.toLowerCase()}`) : '';
    return [
      ...free ? [['free', 'Read it free', `${free.what} on ${free.at}`, `${free.gift ?? (free.rest ? 'The publisher posts this one in free episodes, made to scroll on a phone.' : `${free.at} gives away the first issue. Read it here, then decide if you want the rest.`)}${free.adult ? ' The page asks if you’re over 18 first.' : ''}`, `Read ${free.first} free`, free.url]] : [],
      ['library', 'Borrow it', 'Free with a library card', 'Search hoopla, or ask your library for the printed book.', 'Search hoopla', `https://www.hoopladigital.com/search?q=${encodeURIComponent(b.title)}`, ['Find it in a library near you', `https://search.worldcat.org/search?q=${encodeURIComponent(b.title)}`]],
      ['digital', d ? 'Subscribe' : 'Buy it digitally', d ? d[0] : 'Kindle store', `${d ? d[2] : `${b.pub} books aren’t in the Marvel or DC subscriptions.`} Look for <b>${b.find}</b>${range}.`, d ? `Open ${d[0]}` : 'Open the Kindle store', d ? d[1] : `https://www.amazon.com/s?k=${encodeURIComponent(b.title + ' ' + b.edition)}&i=digital-text`],
      ['shop', 'Buy it in print', 'From a comic shop', `Ask for <b>${b.title}</b>, ${b.edition}. Most shops can order it.`, 'Find a comic shop', 'https://www.comicshoplocator.com/', ['Or order from Bookshop.org', `https://bookshop.org/search?keywords=${encodeURIComponent(b.title + ' ' + b.edition)}`]],
    ];
  };
  const get = (id, b) => screen(id, 'get', `<h2>How do you want to read it?</h2>
      <ul class="ways">${ways(b, P.free[id]).map(([k, name, sub, text, label, url, other]) => { const on = ui.way === k; return `<li class="${on ? 'on' : ''}"><button id="way-${k}" data-act="way" data-way="${k}" aria-expanded="${on}"><b>${name}</b><span>${sub}</span></button>${on ? `<div><p>${text}</p><a class="btn" href="${url}">${label}</a>${other ? `<a class="link" href="${other[1]}">${other[0]}</a>` : ''}</div>` : ''}</li>`; }).join('')}</ul>
      <div class="acts"><button class="btn go" data-act="to" data-step="reading" data-id="${id}">I have it</button></div>`);

  const pace = (id, f) => { const at = P.friendProgress(s, id); return at >= P.books[id].issues ? ', who’s finished it' : at ? `, who’s read ${at} of ${P.books[id].issues}` : ', who hasn’t started yet'; };
  const reading = (id, b) => {
    const n = s.progress[id] ?? 0, f = P.buddy(s, id), all = n >= b.issues, one = b.issues === 1, by = P.reviewsFor(s, id).names;
    const buddy = f
      ? `<div class="with">${face(f)}<p>Reading with ${who(f)}${one ? '' : pace(id, f)}.</p><button class="link" data-act="alone" data-id="${id}">Stop</button></div>`
      : !real() ? '' : ui.buddy ? `<div><p>Read it with</p><div class="faces">${Object.keys(P.friends).slice(0, 12).map(k => `<button data-act="buddy" data-id="${id}" data-f="${esc(k)}">${face(k)}${who(k)}</button>`).join('')}</div></div>`
      : `<button class="soft" id="ask" data-act="askbuddy">${icon('people')}Read it with a friend</button>`;
    return screen(id, 'reading', `
      ${one ? `<p class="why">${b.len ? 'This is one big book.' : 'This is one complete story.'} Come back when you’ve finished it.</p>` : `<div class="issues"><p class="why">${all ? 'That’s every issue.' : n ? `${n} of ${b.issues} issues read` : `${b.issues} issues to read`}</p>${b.issues <= 14 && P.issueNo(id, 1) ? `<div class="dots" role="img" aria-label="${n} of ${b.issues} issues read">${Array.from({ length: b.issues }, (_, i) => `<i class="${i < n ? 'on' : ''}">${P.issueNo(id, i + 1)}</i>`).join('')}</div>` : `<div class="bar" role="img" aria-label="${n} of ${b.issues} issues read"><i style="width:${n / b.issues * 100}%"></i></div>`}</div>`}
      <div class="acts">${one || all ? '<button class="btn go" id="next" data-act="form">I finished it</button>' : `<button class="btn go" id="next" data-act="step" data-n="1" data-id="${id}">I’ve read ${P.issueNo(id, n + 1) ?? `issue ${n + 1}`}</button>`}
      ${one || all ? '' : '<button class="btn" data-act="form">I finished it</button>'}${n ? `<button class="link" data-act="step" data-n="-1" data-id="${id}">Undo</button>` : ''}</div>
      ${P.free[id] && !all ? `<div class="row left">${n ? P.free[id].rest ? `<a class="soft" href="${P.free[id].rest}">More free episodes on WEBTOON</a>` : `<button class="soft" data-act="to" data-step="get" data-id="${id}">That was the free issue. Get the rest</button>` : readFree(freeOne(id), 'soft', `Open ${P.free[id].first}`)}</div>` : ''}
      ${buddy}
      ${n && !one ? `<div class="chat">${talk(`c:${id}:${n}`, P.issueNo(id, n) ?? `issue ${n}`, `Add a note about ${P.issueNo(id, n) ?? `issue ${n}`}`)}</div>` : ''}
      ${by.length ? `<p class="small">${and(by.map(esc))} reviewed this. You can read ${by.length > 1 ? 'their reviews' : 'the review'} once you finish.</p>` : ''}`);
  };

  const form = (id, b) => {
    const d = s.draft[id] ?? s.done[id] ?? {};
    return screen(id, 'form', `<h2>How was it?</h2>
      <form id="review" data-id="${id}">
      <fieldset><legend class="hidden">Your rating</legend><div class="rate">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="stars" id="star${i}" value="${i}" aria-label="${plural(i, 'star')}" ${d.stars == i ? 'checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg></label>`).join('')}</div></fieldset>
      <div><label for="line">Your review in one line (optional)</label><input type="text" id="line" maxlength="140" autocomplete="off" value="${esc(d.line)}"></div>
      ${ui.more || d.more ? `<div><label for="long">The longer version (optional)</label><textarea id="long" name="more" rows="6" maxlength="2000">${esc(d.more)}</textarea></div>
      <label class="check"><input type="checkbox" name="spoil" ${d.spoil ? 'checked' : ''}>This gives away what happens in later books</label>` : '<div class="row left"><button type="button" class="link" data-act="more">Write more</button></div>'}
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="acts"><button class="btn go">Save review</button>${s.done[id] ? '' : '<button type="button" class="link" data-act="noform">Not finished yet</button>'}</div></form>`);
  };

  // A longer review: spoilers for later books stay hidden until you ask.
  const longer = (x, key) => !x.more ? '' : x.spoil && ui.spoil !== key ? `<button class="link" data-act="spoil" data-key="${esc(key)}">Show the full review. It gives away later books.</button>` : `<p class="said long">${esc(x.more)}</p>`;
  const finished = id => {
    const me = s.done[id], now = P.current(s), more = P.anyLeft(s), all = P.reviewsFor(s, id).items, few = ui.all ? all : all.slice(0, 6);
    return screen(id, 'done', `
      <div class="review">${face()}<div><p><b>You</b> ${stars(me.stars)}</p>${me.line ? `<p class="said">${esc(me.line)}</p>` : ''}${me.more ? `<p class="said long">${esc(me.more)}</p>` : ''}${social(`r:${id}:me`, 'your review', true)}<button class="link" data-act="form">Edit your review</button></div></div>
      ${few.map(x => `<div class="review">${face(x.friend)}<div><p><b>${who(x.friend)}</b> ${stars(x.stars)}</p>${x.line ? `<p class="said">${esc(x.line)}</p>` : ''}${longer(x, x.friend)}${social(`r:${id}:${x.friend}`, `${who(x.friend)}’s review`)}</div></div>`).join('')}
      ${all.length > few.length ? `<button class="link" data-act="allreviews">Show all ${all.length} reviews</button>` : ''}
      <div class="acts">${now ? `<div class="then">${P.cover(now)}<div><p class="small">Next on your pile</p><p><b>${P.books[now].title}</b></p></div><button class="btn go" data-act="now">See the next book</button></div>`
        : more ? `<p>You’ve read all of ${esc(P.track(s).name)}.</p><button class="btn go" data-act="newpath">Start another path</button>` : '<p>You’ve read every path we have.</p>'}</div>`, alike(id));
  };

  // Each book has its own address, #read/<id>. Plain #read is the book you're on now.
  const shown = () => (view() === 'read' && args()[0]) || (ui.open ?? P.current(s) ?? s.order.at(-1));
  const readView = () => { const id = shown(), b = P.books[id]; return ui.form ? form(id, b) : { meet, get, reading, done: finished }[P.stepOf(s, id)](id, b); };

  /* ---------- comics ---------- */
  const shelf = (ids, cls = '') => { const now = P.current(s); return `<div class="shelf ${cls}">${ids.map(id => tile(id, `<span class="under">${s.done[id] ? stars(s.done[id].stars) : id === now ? 'Up next' : ''}</span>`)).join('')}</div>`; };
  const chips = ids => `<div class="chips">${ids.map(k => `<a class="chip" href="#character/${k}">${P.characters[k].name}</a>`).join('')}</div>`;
  const people = ids => `<div class="shelf rowof people">${ids.map(k => `<a href="#character/${k}"><span style="--y:-${P.faces[k]?.[1] ?? 12}%">${P.cover(P.faces[k]?.[0] ?? P.characters[k].books[0])}</span>${P.characters[k].name}</a>`).join('')}</div>`;
  // A film, show or game, coloured by the cover of the comic we'd start you on.
  const screenCard = k => { const t = P.onScreen.find(x => x.id === k); return `<a class="scard" href="#screen/${k}"><span class="glow">${P.art(t.recs[0][0])}</span><span><b>${t.name}</b><span>${t.kind}</span></span>${P.cover(t.recs[0][0])}</a>`; };
  const screenCards = ids => `<div class="scards">${ids.map(screenCard).join('')}</div>`;
  const browse = () => `${sec('Most popular', shelf(P.booksIn(P.list(s, 'g-popular')), 'rowof'), { arrows: true, sub: 'The books new readers ask for most.' })}
      ${sec('Characters', people(['spiderman', 'batman', 'superman', 'daredevil', 'xmen', 'wonderwoman', 'wolverine', 'joker', 'miles', 'deadpool', 'hulk', 'panther', 'harley']), { arrows: true })}
      ${sec('Loved it on screen?', screenCards(['doomsday', 'spiderverse', 'xmen97', 'batman22', 'infinity', 'strangerthings']), { sub: 'Find the comic to read after a film, show or game.', link: all('#screens', `See all ${P.onScreen.length}`) })}
      ${Object.values(P.paths).map(p => sec(p.name, shelf(p.books, 'rowof'))).join('')}`;
  const results = () => {
    const r = P.search(s, ui.q), none = !r.people.length && !r.books.length && !r.lists.length && !r.screens.length && !r.free.length;
    return none ? `<p>Nothing matches “${esc(ui.q)}”. Try a character, a title or a writer.</p><button class="btn" data-act="askfor">Ask us to add it</button>`
      : `${r.people.length ? `<h2>Characters</h2>${chips(r.people)}` : ''}${r.screens.length ? `<h2>Films, shows and games</h2>${screenCards(r.screens.slice(0, 6))}` : ''}${r.free.length ? `<h2>Read free now</h2>${strip(r.free, freeTile)}` : ''}${r.books.length ? `<h2>Comics</h2>${shelf(r.books.slice(0, 60), 'grid')}` : ''}${r.lists.length ? `<h2>Lists</h2>${rows(r.lists)}` : ''}`;
  };
  const tabs = pub => `<nav class="tabs brands" aria-label="Publishers">${[['', 'All'], ...Object.entries(P.publishers).map(([k, p]) => [k, p.name])].map(([k, n]) => `<a href="#path${k && '/' + k}" ${k === (pub ?? '') ? 'aria-current="page"' : ''} ${P.logos[k] ? `class="brand ${k}"` : ''}>${P.logos[k] ? `<img src="${P.logos[k]}" alt="${n}">` : n}</a>`).join('')}</nav>`;
  const publisher = (k, team) => {
    const p = P.publishers[k], t = p.teams[team], all = Object.keys(p.teams);
    return `${all.length ? `<div class="chips">${all.map(x => `<a class="chip" href="#path/${k}${x === team ? '' : '/' + x}" ${x === team ? 'aria-current="true"' : ''}>${p.teams[x].name}</a>`).join('')}</div>` : ''}
      <h2>${t ? t.name : `All ${p.name}`}</h2>${shelf(t ? t.books : Object.keys(P.books).filter(id => (p.pubs ?? [p.pub]).includes(P.books[id].pub)), 'grid')}`;
  };
  // What the Comics page shows under the search box: search results, a publisher, or everything.
  const under = () => {
    const [k, team] = args();
    return P.norm(ui.q) ? results() : Object.values(ui.filter).some(Boolean) ? sifted() : Object.hasOwn(P.publishers, k ?? '') ? tabs(k) + publisher(k, Object.hasOwn(P.publishers[k].teams, team ?? '') ? team : null) : tabs() + browse();
  };
  const FILTERS = [['mood', 'Mood', () => Object.fromEntries(Object.entries(P.moods).map(([k, m]) => [k, m.name]))], ['length', 'Length', () => P.lengths], ['age', 'Age', () => P.ages], ['kind', 'Kind', () => P.kinds]];
  const sifted = () => { const ids = P.filter(Object.keys(P.books), ui.filter); return ids.length ? `<h2>${plural(ids.length, 'comic')}</h2>${shelf(ids, 'grid')}` : '<p>Nothing matches all of those. Try taking one off.</p>'; };
  const filters = () => { const n = Object.values(ui.filter).filter(Boolean).length; return `${ui.filters ? `<div class="sift">${FILTERS.map(([k, name, o]) => `<label>${name}<select id="f-${k}" data-filter="${k}"><option value="">Any</option>${Object.entries(o()).map(([v, n]) => `<option value="${v}" ${ui.filter[k] === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}${n ? '<button class="link" data-act="nofilter">Clear filters</button>' : ''}</div>` : ''}`; };
  const pathView = () => `<section class="page"><div class="top"><h1 tabindex="-1">Browse</h1>${wallGo()}</div>
      <div role="search" class="finder"><label class="hidden" for="q">Search characters, comics and lists</label><input type="search" id="q" placeholder="Search a character, comic or writer" autocomplete="off" value="${esc(ui.q)}"><button class="soft" id="filters" data-act="filters" aria-expanded="${ui.filters}">${icon('sift')}Filters${Object.values(ui.filter).filter(Boolean).length ? ` (${Object.values(ui.filter).filter(Boolean).length})` : ''}</button></div>${filters()}
      <p class="hidden" role="status" id="count"></p><div id="results" class="stack">${under()}</div></section>`;
  const wallView = () => '<h1 tabindex="-1" class="hidden">Every comic</h1>';
  for (const e of ['pointerover', 'focusin']) document.addEventListener(e, x => { if (x.target.closest?.('#wallgo')) P.wall.warmUp(); });
  const characterView = k => {
    const c = P.characters[k], lists = [...P.guides, ...s.lists].filter(l => P.booksIn(l).some(id => c.books.includes(id)));
    return `${tint(P.faces[k]?.[0] ?? c.books[0])}<section class="page"><a class="link back" href="#path">Browse</a><h1 tabindex="-1">${c.name}</h1><p class="small">${plural(c.books.length, 'comic')}. The first is the easiest place to start.</p>
      ${shelf(c.books, 'grid')}${lists.length ? `<h2>In these lists</h2>${rows(lists.map(l => l.id))}` : ''}</section>`;
  };

  const screensView = () => `<section class="page"><a class="link back" href="#path">Browse</a><h1 tabindex="-1">Loved it on screen?</h1><p>Pick something you watched or played, and see what to read.</p>
      ${[['Films', /film/i], ['Shows', /^show/i], ['Games', /game/i]].map(([n, r]) => sec(n, screenCards(P.onScreen.filter(t => r.test(t.kind)).map(t => t.id)))).join('')}</section>`;
  const screenView = k => {
    const t = P.onScreen.find(x => x.id === k), [[id, , why], ...rest] = t.recs;
    return `<section class="hero"><div class="glow">${P.art(id)}</div><div class="wide2"><div><a class="link back" href="#screens">Loved it on screen?</a><p class="kick">If you liked ${t.name}, start with</p><h1 tabindex="-1">${P.books[id].title}</h1><p class="lede">${why}</p><button class="btn go" data-act="goto" data-id="${id}">See the book</button>${ed(P.eds[id])}</div><button class="big" data-act="goto" data-id="${id}" tabindex="-1" aria-hidden="true">${P.cover(id, 'large')}</button></div></section>
      ${rest.length ? `<div class="page">${sec('Then try', `<ul class="whys">${rest.map(([x, , w]) => `<li><button data-act="goto" data-id="${x}">${P.cover(x)}<span><b>${P.books[x].title}</b><span>${w}</span></span></button></li>`).join('')}</ul>`)}</div>` : ''}`;
  };

  /* ---------- lists ---------- */
  const itemCover = i => i.b ? P.cover(i.b) : P.blank(esc(i.t));
  const itemName = i => i.b ? P.books[i.b].title : esc(i.t);
  const fan = l => `<span class="fan" aria-hidden="true">${l.items.slice(0, 5).map(itemCover).join('') || '<span class="cover none"></span>'}</span>`;
  const bar = p => `<span class="bar"><i style="width:${p.share * 100}%"></i></span>`;
  const rows = ids => `<ul class="lists">${ids.map(id => { const l = P.list(s, id); return `<li><a href="#list/${encodeURIComponent(id)}">${fan(l)}<span><b>${esc(l.name)}</b><span class="small">${plural(l.items.length, 'comic')}${l.who || l.owner ? `, from ${l.owner ? who(l.owner) : esc(l.who)}` : ''}</span>${s.begun[id] && l.items.some(i => i.b) ? `<span class="on">${bar(P.progressOf(s, id))}${P.progressOf(s, id).next ? `${P.progressOf(s, id).read} of ${P.progressOf(s, id).total} read` : 'Finished'}</span>` : ''}</span></a></li>`; }).join('')}</ul>`;
  const listsView = () => `<section class="page"><div class="title"><h1 tabindex="-1">Lists</h1><div class="row"><a class="soft" href="#newlist/video">${icon('video')}Add from a video</a><a class="btn go" href="#newlist">New list</a></div></div>
      ${P.underway(s).length ? sec('Lists you’ve begun', rows(P.underway(s))) : ''}
      ${s.lists.length ? sec('Your lists', rows(s.lists.map(l => l.id))) : ''}
      ${P.shared.some(l => l.items.length) ? sec('Friends’ lists', rows(P.shared.filter(l => l.items.length).slice(0, 12).map(l => l.id))) : ''}
      ${sec('Reading orders by Splash Page', rows(P.guides.filter(g => g.about).map(g => g.id)))}
      ${sec('Reading orders from videos', rows(P.guides.filter(g => g.video).map(g => g.id)), { sub: 'What comics YouTubers say to read, in the order they cover it.' })}</section>`;

  const listView = (raw, mode) => {
    const id = decodeURIComponent(raw);
    const l = P.list(s, id), mine = s.lists.includes(l), books = P.booksIn(l), at = P.progressOf(s, id);
    if (mine && mode === 'edit') return editList(l);
    const theirs = l.owner ? `<p class="small">By <a href="#friend/${encodeURIComponent(l.owner)}">${who(l.owner)}</a></p>` : '';
    const src = l.about ? `<p>${l.about}</p>` : l.who || l.from ? `<p class="small">From ${l.video ? `“${l.video}” by ${l.who}` : l.from.who ? esc(l.from.who) : 'a video'}. <a href="${esc(l.url ?? l.from.url)}">Watch the video</a></p>` : '';
    const row = (i, n) => { const inner = `<span class="num">${n + 1}</span>${itemCover(i)}<span><b>${itemName(i)}</b>${i.note ? `<span class="small">${i.note}</span>` : i.b ? `<span class="small">${l.free ? `${P.free[i.b].what} on ${P.free[i.b].at}` : P.books[i.b].by}</span>` : ''}${i.b ? s.done[i.b] ? stars(s.done[i.b].stars) : at.begun && i.b === at.next ? `<span class="next">${s.progress[i.b] ? `Reading, ${s.progress[i.b]} of ${P.books[i.b].issues} issues` : 'Up next'}</span>` : '' : i.note ? '' : '<span class="small">We don’t have this one yet.</span>'}</span>`;
      const read = i.free ? P.freeMore.find(x => x.id === i.free) ?? P.free[i.b] : l.free && P.free[i.b];
      return `<li${i.b && s.done[i.b] ? ' class="read"' : ''}>${i.b ? `<button data-act="goto" data-id="${i.b}">${inner}</button>` : `<div>${inner}</div>`}${read ? `<a class="btn" href="${read.url}" aria-label="Read ${read.name ?? P.books[i.b].title} free on ${read.at}">Read free</a>` : ''}</li>`; };
    // Before you begin: one button. After: where you are, and the next book.
    const main = !books.length ? '' : !at.next ? `<div class="panel" id="progress"><p class="big-n">You finished this list</p>${bar(at)}<p class="small">${at.total} of ${at.total} comics read</p></div>`
      : !at.begun ? `<div class="begin"><button class="btn go" id="beginlist" data-act="beginlist" data-id="${id}">Begin this list</button>${at.read ? `<p class="small">You’ve already read ${at.read} of ${at.total}. They count.</p>` : ''}</div>`
      : `<div class="panel" id="progress" tabindex="-1"><p class="big-n">${at.read} of ${at.total} comics read</p>${bar(at)}
        <div class="then">${P.cover(at.next)}<div><p class="small">${s.progress[at.next] ? `You’ve read ${s.progress[at.next]} of ${P.books[at.next].issues} issues of` : at.read ? 'Next on the list' : 'First on the list'}</p><p><b>${P.books[at.next].title}</b></p></div><button class="btn go" data-act="follow" data-id="${id}">${s.progress[at.next] ? 'Keep reading' : at.read ? 'Read this next' : 'Start reading'}</button></div>
        <button class="link" data-act="stoplist" data-id="${id}">Stop this list</button></div>`;
    return `${books.length ? tint(books[0]) : ''}<section class="page slim"><a class="link back" href="#lists">Lists</a><h1 tabindex="-1">${esc(l.name)}</h1>${theirs}${src}
      ${l.free ? `${at.begun ? main : ''}${Object.entries(P.freeKinds).map(([k, n]) => { const l = P.freeMore.filter(x => x.kind === k); return sec(n, strip(l, freeTile), { arrows: l.length > 4 }); }).join('')}<h2 class="order-h">Free books, in our order</h2>${at.begun ? '' : main}` : main}
      ${l.items.length ? l.ranked || !(mine || l.owner) ? `<ol class="order">${l.items.map(row).join('')}</ol>` : `<div class="shelf grid">${l.items.map(i => i.b ? tile(i.b, s.done[i.b] ? `<span class="under">${stars(s.done[i.b].stars)}</span>` : '') : `<div>${itemCover(i)}<span class="name">${itemName(i)}</span></div>`).join('')}</div>` : '<p>This list is empty. Add your first comic.</p>'}
      ${l.free ? `<p class="small">With a library card you can also borrow hundreds more free on <a href="https://www.hoopladigital.com/">hoopla</a>. Publishers can change what’s free at any time. We checked these on January 1, 2027.</p>` : ''}
      <div class="row left">${mine ? `<a class="${l.items.length ? 'link' : 'btn go'}" href="#list/${id}/edit">${l.items.length ? 'Edit list' : 'Add comics'}</a>` : `<button class="link" data-act="copylist" data-id="${id}">Make my own copy</button>`}</div>
      ${l.owner ? `<div class="row left"><a class="link" href="#suggest/${encodeURIComponent(id)}">Suggest a comic</a></div>` : ''}
      ${mine && P.suggested(s, l).length ? `<h2>Friends suggest</h2><ul class="found">${P.suggested(s, l).slice(0, 10).map(x => `<li>${P.cover(x.b)}<span><b>${P.books[x.b].title}</b><span class="small">From ${who(x.friend)}</span></span><button class="btn" data-act="accept" data-list="${id}" data-id="${x.b}" aria-label="Add ${P.books[x.b].title}">Add</button></li>`).join('')}</ul>` : ''}
      <div class="listtalk">${social(`l:${id}`, esc(l.name), mine)}</div></section>`;
  };

  // Search results you can add from. Used by the list editor and the top four.
  const found = (act, skip, start) => {
    const q = P.norm(ui.q2), ids = (q ? P.search(s, ui.q2).books : start).filter(id => !skip.includes(id)).slice(0, 8);
    return `<ul class="found">${ids.map(id => `<li>${P.cover(id)}<span><b>${P.books[id].title}</b><span class="small">${P.books[id].by}</span></span><button class="btn" data-act="${act}" data-id="${id}" aria-label="${act === 'suggest' ? 'Suggest' : 'Add'} ${P.books[id].title}">${act === 'suggest' ? 'Suggest' : 'Add'}</button></li>`).join('')}</ul>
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

  const suggestable = () => { const id = decodeURIComponent(args()[0]), l = P.list(s, id); return found('suggest', [...P.booksIn(l), ...(s.adds[id] ?? []).map(a => a.b)], slotStart()); };
  const suggestView = raw => { const id = decodeURIComponent(raw), l = P.list(s, id), sent = s.adds[id] ?? []; return `<section class="screen"><a class="link back" href="#list/${encodeURIComponent(id)}">Back to the list</a><h1 tabindex="-1">Suggest a comic</h1><p class="small">For ${esc(l.name)}. ${who(l.owner)} decides whether to add it.</p>
      ${sent.length ? `<p>You suggested ${and(sent.map(a => P.books[a.b].title))}.</p>` : ''}${finder('Search', suggestable())}</section>`; };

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
  const ago = at => { if (!at) return ''; const m = (Date.now() - at) / 6e4; return m < 2 ? 'Just now' : m < 60 ? `${Math.floor(m)} minutes ago` : m < 120 ? '1 hour ago' : m < 1440 ? `${Math.floor(m / 60)} hours ago` : new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); };
  const friendTabs = on => `<nav class="tabs" aria-label="Friends">${[['', 'Activity'], ['people', 'People']].map(([k, n]) => `<a href="#friends${k && '/' + k}" ${k === on ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  // What each line of the activity feed says, and where it goes.
  const event = e => {
    const n = `<b>${who(e.f)}</b>`, b = e.book && P.books[e.book].title, l = e.list && esc(P.list(s, e.list).name);
    const text = { read: () => `${n} finished ${b} ${stars(e.stars)}`, list: () => `${n} made a list, ${l}`, talk: () => `${n} commented on your ${e.list ? `list, ${l}` : `review of ${b}`}`,
      like: () => `${n} liked your ${e.what}${b ? ` on ${b}` : l ? `, ${l}` : ''}`, fan: () => `${n} started following you`, suggest: () => `${n} suggested ${b} for ${l}`, along: () => `${n} wants to read ${b} with you` }[e.kind]();
    return `<li class="${e.you && e.at > (ui.seen ?? s.seen) ? 'new' : ''}"><button ${e.kind === 'fan' ? `data-act="person" data-f="${esc(e.f)}"` : e.list ? `data-act="openlist" data-id="${esc(e.list)}"` : `data-act="goto" data-id="${e.book}"`}>${face(e.f)}<span><span>${text}</span>${e.at ? `<span class="small">${ago(e.at)}</span>` : ''}</span>${e.book ? P.cover(e.book) : ''}</button></li>`;
  };
  // Joining is a choice: nobody sees anything of yours until you do.
  const lonely = (h, p, body = '') => `<div class="lonely">${icon('people')}<h2>${h}</h2><p>${p}</p>${body}</div>`;
  const joinBox = () => !net.me ? lonely('Read with people you know', 'See what friends are reading, compare reviews once you’ve both finished, and read a book together. To use this, open Splash Page from its Claude link and sign in.')
    : net.trouble === 'readonly' || !net.canWrite ? lonely('You can look, but not post', 'This page’s owner hasn’t given you permission to post. Ask them to make you an editor.')
    : !s.shared ? lonely('Read with people you know', 'Your name, reviews, lists, comments, favorites and who you follow will be visible to everyone who can open this app. Your photo stays private.', `<form id="join">
        <div><label for="jname">Name to show</label><input type="text" id="jname" maxlength="30" autocomplete="nickname" value="${esc(ui.name ?? s.me.name)}"></div>${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<button class="btn go">Join</button></form>`)
    : real() ? '' : lonely('You’re in. Now invite someone.', 'Use the Share button above this page to add a friend by email. What they read shows up here once they join.');
  const followBtn = k => { const on = Object.hasOwn(s.following, k); return `<button class="soft fol" data-act="fan" data-f="${esc(k)}" aria-pressed="${on}" aria-label="${on ? 'Following' : 'Follow'} ${who(k)}">${on ? 'Following' : 'Follow'}</button>`; };
  // Following and Followers, for you or for a friend.
  const circle = kind => raw => {
    const k = raw ? tidy(raw) : '', ids = kind === 'following' ? P.followingOf(s, k || undefined) : P.followersOf(s, k || undefined), sfx = k ? '/' + encodeURIComponent(k) : '';
    const none = k ? kind === 'following' ? `${who(k)} isn’t following anyone yet.` : `Nobody follows ${who(k)} yet.` : kind === 'following' ? 'You aren’t following anyone yet.' : 'Nobody follows you yet.';
    return `<section class="screen"><a class="link back" href="${k ? '#friend' + sfx : '#you'}">${k ? who(k) : 'Profile'}</a><h1 tabindex="-1">${kind === 'following' ? 'Following' : 'Followers'}</h1>
      <nav class="tabs" aria-label="Following and followers">${[['following', 'Following'], ['followers', 'Followers']].map(([v, n]) => `<a href="#${v}${sfx}" ${v === kind ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      ${ids.length ? `<ul class="circle">${ids.map(f => f === P.me ? `<li>${face()}<div><a href="#you"><b>You</b></a><p class="small">${plural(Object.keys(s.done).length, 'comic')} read</p></div></li>` : `<li>${face(f)}<div><a href="#friend/${encodeURIComponent(f)}"><b>${who(f)}</b></a><p class="small">${plural(Object.keys(P.friends[f].done).length, 'comic')} read</p></div>${followBtn(f)}</li>`).join('')}</ul>`
        : `<p>${none}</p>${k ? '' : `<a class="btn go" href="#friends/people">${real() ? 'See who’s here' : s.shared ? 'Invite a friend' : 'Go to Friends'}</a>`}`}</section>`;
  };
  const friendsView = tab => {
    const mine = Object.keys(s.done).sort((a, b) => s.done[a].at - s.done[b].at)[0] ?? s.order[0], now = P.current(s);
    const item = k => {
      const f = P.friends[k], along = Object.keys(s.along).find(id => s.along[id] === k && !s.done[id]);
      const read = [...new Set([...f.top, ...Object.keys(f.done)])].slice(0, 4);
      return `<li class="friend"><div class="top">${face(k)}<div><a href="#friend/${encodeURIComponent(k)}"><b>${who(k)}</b></a><p class="small">${along ? `Reading ${P.books[along].title} with you` : !f.start ? 'Just getting started' : f.start === mine ? 'Started with the same book as you' : `Started with ${P.books[f.start].title}`}</p></div>
        ${followBtn(k)}</div>${along ? `<button class="link" data-act="goto" data-id="${along}">Open your book together</button>` : now ? `<button class="link" data-act="buddy" data-id="${now}" data-f="${esc(k)}">Read ${P.books[now].title} together</button>` : ''}
        ${read.length ? `<div class="shelf four">${read.map(id => `<button class="tile" data-act="goto" data-id="${id}">${P.cover(id)}<span class="name">${P.books[id].title}</span></button>`).join('')}</div>` : ''}</li>`;
    };
    const same = P.startedWith(mine), feed = P.feed(s);
    return `<section class="page slim"><h1 tabindex="-1">Friends</h1>${joinBox()}${real() ? friendTabs(tab === 'people' ? 'people' : '') : ''}
      ${net.trouble === 'people' ? '<p class="small">We can’t reach your friends’ updates right now. Reload the page to try again.</p>' : ''}
      ${!real() ? '' : tab === 'people' ? `<ul class="friends">${[...same, ...Object.keys(P.friends).filter(k => !same.includes(k))].map(item).join('')}</ul>` : `<ul class="feed">${feed.slice(0, 20).map(event).join('')}</ul>${feed.length ? '' : '<p>Nothing here yet.</p>'}`}</section>`;
  };
  // The row of numbers on a profile. Yours link to the page behind each one.
  const tally = items => `<ul class="tallies">${items.map(([n, one, many, href]) => { const x = `<b>${n}</b><span>${n === 1 ? one : many}</span>`; return `<li>${href ? `<a href="${href}">${x}</a>` : `<div>${x}</div>`}</li>`; }).join('')}</ul>`;
  const friendView = raw => {
    const k = decodeURIComponent(raw), f = P.friends[k], read = Object.keys(f.done).sort((a, b) => f.done[b].at - f.done[a].at);
    const rate = id => f.done[id].stars, lists = P.shared.filter(l => l.owner === k && l.items.length), top = f.top;
    const banner = top[0] ?? f.faves[0] ?? read[0], year = P.year(f, new Date().getFullYear()).ids.length;
    return `<section class="hero profile">${banner ? `<div class="glow">${P.art(banner)}</div>` : ''}<div class="wide2"><a class="link back" href="#friends/people">Friends</a><div class="me">${face(k)}<div><h1 tabindex="-1">${who(k)}</h1>${f.bio ? `<p>${esc(f.bio)}</p>` : ''}${P.followersOf(s).includes(k) ? '<p class="fy">Follows you</p>' : ''}</div>${followBtn(k)}</div>
      ${tally([[read.length, 'Comic', 'Comics'], [year, 'This year', 'This year'], [lists.length, 'List', 'Lists'], [P.followingOf(s, k).length, 'Following', 'Following', '#following/' + encodeURIComponent(k)], [P.followersOf(s, k).length, 'Follower', 'Followers', '#followers/' + encodeURIComponent(k)]])}</div></section><section class="page">
      ${top.length ? `<h2>Top four</h2><div class="shelf four">${top.map(id => tile(id, '', 't')).join('')}</div>` : ''}
      ${read.length ? `<h2>Has read</h2><div class="shelf grid">${read.slice(0, 40).map(id => tile(id, `<span class="under">${stars(rate(id))}</span>`)).join('')}</div>` : ''}
      ${lists.length ? `<h2>Lists</h2>${rows(lists.map(l => l.id))}` : ''}
      ${ui.sure === 'hide' ? `<p>Hide ${who(k)}? You won’t see their reviews, lists or comments. They won’t be told.</p><div class="row left"><button class="btn" id="sure" data-act="hide" data-f="${esc(k)}">Hide</button><button class="link" data-act="unsure">Cancel</button></div>`
        : ui.sure === 'report' ? `<p>Report ${who(k)} to the person who runs this page? We’ll hide them from you too.</p><div class="row left"><button class="btn" id="sure" data-act="hide" data-report="1" data-f="${esc(k)}">Report and hide</button><button class="link" data-act="unsure">Cancel</button></div>`
        : '<div class="row left"><button class="link" data-act="sure" data-k="hide">Hide this person</button><button class="link" data-act="sure" data-k="report">Report</button></div>'}</section>`;
  };

  /* ---------- you ---------- */
  const goalBox = y => { const n = y.ids.length, next = new Date().getFullYear();
    return s.goal ? `<a class="goal" href="#goal"><span><b>${n >= s.goal ? `Goal reached: ${plural(n, 'book')} in ${next}` : `${n} of ${plural(s.goal, 'book')} in ${next}`}</b><span class="small">Change goal</span></span><span class="bar"><i style="width:${Math.min(100, n / s.goal * 100)}%"></i></span></a>` : ''; };
  const goalView = () => `<section class="screen"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">How many books this year?</h1>
      <form id="goal"><div class="chips">${[6, 12, 24, 52].map(n => `<button type="button" class="chip" data-act="goal" data-n="${n}">${n}</button>`).join('')}</div><div><label for="gnum">Or pick your own</label><input type="text" inputmode="numeric" id="gnum" maxlength="3" autocomplete="off" value="${s.goal || ''}"></div>
      ${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}<div class="acts"><button class="btn go">Set goal</button>${s.goal ? '<button type="button" class="link" data-act="goal" data-n="0">Remove goal</button>' : ''}</div></form></section>`;
  const statsView = () => {
    const x = P.stats(s), list = (h, l) => l.length ? `<h2>${h}</h2><ol class="tally">${l.map(([n, c]) => `<li><b>${n}</b><span class="small">${plural(c, 'book')}</span></li>`).join('')}</ol>` : '';
    return `<section class="screen"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">Your stats</h1>${x.books ? `<dl class="stats"><div><dd>${x.books}</dd><dt>${x.books === 1 ? 'book' : 'books'}</dt></div><div><dd>${x.issues}</dd><dt>issues</dt></div><div><dd>${x.average.toFixed(1)}</dd><dt>average stars</dt></div></dl>
      ${list('Characters', x.characters.map(([k, c]) => [`<a href="#character/${k}">${P.characters[k].name}</a>`, c]))}${list('Writers and artists', x.makers)}${list('Publishers', x.publishers)}` : '<p>Finish a book and your stats start here.</p>'}</section>`;
  };
  const importView = () => {
    const r = ui.brought, all = r && r.rated.length + r.want.length + r.unrated.length;
    if (r && all) return `<section class="screen"><button class="link back" data-act="nobring">Back</button><h1 tabindex="-1">We found ${plural(all, 'comic')}</h1>
      ${r.rated.length ? `<p>${plural(r.rated.length, 'book')} you’ve read, with your ratings: ${and(r.rated.slice(0, 5).map(x => P.books[x.id].title))}${r.rated.length > 5 ? ' and more' : ''}.</p>` : ''}
      ${r.want.length ? `<p>${plural(r.want.length, 'book')} you want to read. We’ll make a list for ${r.want.length > 1 ? 'them' : 'it'}.</p>` : ''}${r.unrated.length ? `<p>${plural(r.unrated.length, 'book')} with no rating. We’ll put ${r.unrated.length > 1 ? 'them' : 'it'} in a list so you can add stars.</p>` : ''}
      ${r.missed ? `<p class="small">We skipped ${plural(r.missed, 'other title')} that we don’t have, or that you haven’t finished.</p>` : ''}<div class="acts"><button class="btn go" data-act="bring">Bring ${all > 1 ? 'them' : 'it'} in</button></div></section>`;
    return `<section class="screen"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">Bring in books from Goodreads</h1><p>On the Goodreads website, open My Books, then Import and export, and choose Export library. Then pick that file here.</p>
      <label class="btn go file"><input type="file" id="csv" accept=".csv,text/csv,text/plain">Choose the file</label>${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <p class="small">Another app’s file works too if it has Title and Rating columns. The file is read on your device.</p></section>`;
  };
  const youView = () => {
    const ids = Object.keys(s.done).sort((a, b) => s.done[b].at - s.done[a].at), y = P.year(s, new Date().getFullYear());
    const day = id => new Date(s.done[id].at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const name = s.me.name.trim();
    const banner = s.top[0] ?? s.faves[0] ?? ids[0] ?? P.current(s);
    return `<section class="hero profile">${banner ? `<div class="glow">${P.art(banner)}</div>` : ''}<div class="wide2"><div class="me">${face()}<div><h1 tabindex="-1">${name ? esc(name) : 'Your profile'}</h1>${s.me.bio ? `<p>${esc(s.me.bio)}</p>` : ''}</div><div class="row"><a class="soft" href="#edit">Edit profile</a><a class="soft" href="#settings">${icon('gear')}Settings</a></div></div>
      ${tally([[ids.length, 'Comic', 'Comics', '#stats'], [y.ids.length, 'This year', 'This year', '#year'], [s.lists.length, 'List', 'Lists', '#lists'], [P.followingOf(s).length, 'Following', 'Following', '#following'], [P.followersOf(s).length, 'Follower', 'Followers', '#followers']])}</div></section><div class="page">
      ${mailCount() ? `<div class="prompts"><a href="#inbox"><b>${plural(mailCount(), 'new message')}</b><span class="small">From Contact us and Add your comic.</span></a></div>` : ''}${ids.length ? '' : `<div class="lonely">${icon('book')}<h2>Your shelf starts here</h2><p>Finish a book and it shows up here with your rating and review.</p><a class="btn go" href="#read">Go to my book</a><a class="link" href="#import">Bring in books from Goodreads</a></div>`}
      ${goalBox(y)}${P.streak(s) > 1 ? `<p>You’ve read something ${P.streak(s)} weeks in a row.</p>` : ''}
      ${s.top.length ? sec('Top four', `<div class="shelf four">${s.top.map(id => tile(id, '', 't')).join('')}</div>`, { link: all('#edit', 'Change') }) : ''}
      ${(ids.length || s.faves.length) && !(s.top.length && s.goal) ? `<div class="prompts">${s.top.length ? '' : '<a href="#edit"><b>Pick your top four</b><span class="small">The comics that say the most about you.</span></a>'}${s.goal ? '' : '<a href="#goal"><b>Set a reading goal</b><span class="small">Choose how many books to read this year.</span></a>'}</div>` : ''}
      ${s.faves.length ? sec('Favorites', strip(s.faves.slice(0, 12), id => tile(id, '', 'v')), { link: all('#favorites') }) : ''}
      ${ids.length ? sec('Diary', `<ul class="diary">${ids.map(id => `<li><button data-act="goto" data-id="${id}">${P.cover(id)}<span><b>${P.books[id].title}</b>${stars(s.done[id].stars)}${s.done[id].line ? `<span class="said">${esc(s.done[id].line)}</span>` : ''}<span class="small">${day(id)}</span></span></button></li>`).join('')}</ul>`, { link: `${y.ids.length ? all('#year', `${y.year} card`) : ''}${all('#stats', 'Stats')}` }) : ''}</div>`;
  };
  const favoritesView = () => `<section class="page"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">Favorites</h1>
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
      ${s.shared ? '<p class="small">Friends see your name, color, words and top four. Your photo stays private.</p>' : ''}${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}
      <div class="acts"><button class="btn go">Save profile</button></div></form></section>`;
  };
  const settingsView = () => `<section class="screen"><a class="link back" href="#you">Profile</a><h1 tabindex="-1">Settings</h1>
      <button class="switch" id="comic" role="switch" aria-checked="${s.comic}" data-act="comic"><span><b>Comic mode</b><span class="small">Turns every page into a comic book page.</span></span><i></i></button>
      <ul class="menu"><li><button data-act="picks">Change what I love</button></li><li><a href="#import">Bring in books from Goodreads</a></li><li><button data-act="copyme">Copy my profile to share</button></li><li><a href="#privacy">Privacy and house rules</a></li>${net.owner ? `<li><a href="#inbox">Inbox${mailCount() ? ` (${mailCount()} new)` : ''}</a></li><li><a href="#reports">Reports</a></li>` : ''}<li><a href="#contact">Contact us</a></li><li><a href="#addcomic">Add your comic</a></li>${ui.reset ? '' : '<li><button data-act="askreset">Start over</button></li>'}</ul>
      ${ui.reset ? '<p>This deletes your books and reviews.</p><div class="row"><button class="btn" data-act="reset" id="reset">Delete everything</button><button class="link" data-act="keep">Keep them</button></div>' : ''}
      <p class="small">${net.me && net.ready && !net.trouble ? 'Your books and reviews are saved to your account, so they’ll follow you to other devices.' : net.trouble === 'full' ? 'The shared storage is full, so new changes are only saved in this browser.' : net.trouble ? 'We couldn’t save to your account, so your latest changes are only in this browser.' : canSave ? 'Your books and reviews are saved in this browser only.' : 'This browser isn’t letting us save, so your books will be gone when you close the page.'}</p></section>`;

  const yearView = () => { const y = P.year(s, new Date().getFullYear()); return `<section class="screen"><a class="link back" href="#you">Back</a><h1 tabindex="-1">Your ${y.year} in comics</h1>
      ${y.ids.length ? '<div class="card" id="card"><p>Drawing your card…</p></div><p class="small">To keep the picture, press and hold it, or right-click and save it.</p><div class="acts"><button class="btn go" data-act="copy">Copy as text</button></div>' : '<p>Finish a book this year to get a card you can share.</p>'}</section>`; };

  const profileText = () => { const st = P.stats(s); return `${s.me.name || 'My'}${s.me.name ? '’s' : ''} comics on Splash Page: ${plural(st.books, 'book')} read.${s.top.length ? ` Top four: ${s.top.map(id => P.books[id].title).join(', ')}.` : ''}${s.faves.length ? ` Favorites: ${s.faves.slice(0, 5).map(id => P.books[id].title).join(', ')}.` : ''}`; };
  const yearText = () => { const y = P.year(s, new Date().getFullYear()); return `My ${y.year} in comics: ${plural(y.ids.length, 'book')}, ${plural(y.issues, 'issue')}. My favorite was ${P.books[y.best].title}. Top four: ${s.top.map(id => P.books[id].title).join(', ') || 'still deciding'}.`; };

  const mark = async () => { const img = new Image(), v = $('.logo svg').cloneNode(true); v.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); img.src = 'data:image/svg+xml,' + encodeURIComponent(v.outerHTML); await img.decode(); return img; };
  const drawCard = async () => {
    const y = P.year(s, new Date().getFullYear()), W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
    await Promise.allSettled(['400 34px "Karla"', '400 80px "Limelight"'].map(f => document.fonts.load(f)));
    const font = (w, px) => { g.font = `${w} ${px}px "Karla", Arial, sans-serif`; };
    const wrap = (t, x, top, max, lh, lines) => { let l = '', n = 0; for (const w of t.split(' ')) { if (l && g.measureText(l + w).width > max) { if (n === lines - 1) { l = l.trimEnd() + '…'; break; } g.fillText(l, x, top + n++ * lh); l = ''; } l += w + ' '; } g.fillText(l, x, top + n * lh); return top + n * lh; };
    g.fillStyle = '#14132E'; g.fillRect(0, 0, W, H);
    const show = [...new Set([...s.top.filter(id => y.ids.includes(id)), ...y.ids])].slice(0, 4), n = show.length;
    const picture = async id => { const img = new Image(); img.src = P.photo(id) ?? 'data:image/svg+xml,' + encodeURIComponent(P.artFile(id)); await img.decode(); return img; };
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

  const privacyView = () => `<section class="screen"><a class="link back" href="#settings">Settings</a><h1 tabindex="-1">Privacy and house rules</h1>
      <h2>What we keep</h2><p>Your books, ratings, reviews, lists and profile. They’re saved in this browser and, if you’re signed in, in this page’s storage under your account. There are no ads and no tracking.</p><p>If you write to us or send a comic, only you and the person who runs this page can read it, along with your email if you added one. “Delete everything” removes those too.</p>
      <h2>Who can see it</h2><p>Nobody, until you join on the Friends page. After that, everyone who can open this app sees your name, reviews, lists, comments, likes, favorites and who you follow. Your photo, and the people you hide, stay private.</p>
      <p>Reviews are hidden until someone finishes the book, but that’s a courtesy, not a vault. Don’t post secrets. Anyone the owner makes an editor can also change how the app works, so only join a page run by someone you trust.</p>
      <h2>House rules</h2><p>Be kind, keep spoilers behind the spoiler box, and only post your own words. The person who runs this page can remove anyone.</p>
      <h2>Leaving</h2><p>“Stop sharing” takes your page down for everyone else. “Delete everything” removes all of it.</p>
      ${s.hidden.length ? `<h2>People you’ve hidden</h2><button class="btn" data-act="unhide">Show ${s.hidden.length > 1 ? `all ${s.hidden.length}` : 'them'} again</button>` : ''}
      ${s.shared ? '<h2>Sharing</h2><button class="btn" data-act="leave">Stop sharing</button>' : ''}</section>`;
  /* ---------- writing to us ---------- */
  const TOPICS = ['Question', 'Something’s broken', 'Idea', 'Report a cover', 'Something else'];
  // #contact/cover opens the form with "Report a cover" already picked.
  const pickTopic = () => { if (location.hash === '#contact/cover') letter('contact').about = 'Report a cover'; };
  const letter = k => (ui.letters ??= {})[k] ??= {};
  const when = at => new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const canSend = () => net.me && net.canWrite && P.sendMail;
  const sendBox = text => `${ui.error ? `<p class="err" role="alert">${ui.error}</p>` : ''}${canSend() ? '' : '<p class="note">Sending works when you’re signed in and open Splash Page from its own link. What you type stays here until then.</p>'}<div class="acts"><button class="btn go" ${canSend() && !ui.sending ? '' : 'disabled'}>${ui.sending ? 'Sending…' : text}</button></div>`;
  const replyBox = (id, l) => `<div><label for="${id}">Your email, if you’d like a reply (optional)</label><input type="text" inputmode="email" id="${id}" name="reply" maxlength="120" autocomplete="email" value="${esc(l.reply)}"></div>`;
  const sentList = kind => { const l = net.sent.filter(m => m.kind === kind); return l.length ? `<h2>What you’ve sent</h2><ul class="sent">${l.slice(0, 8).map(m => `<li><span><b>${esc(m.title || m.about || 'Message')}</b><span class="small">${when(m.at)}</span></span><span class="tag2 ${m.done ? 'seen' : ''}">${m.done ? 'Seen' : 'Sent'}</span></li>`).join('')}</ul>` : ''; };
  const thanks = (h, p, again, kind) => `<section class="screen"><a class="link back" href="#home">Home</a><h1 tabindex="-1">${h}</h1><p>${p}</p><div class="acts"><a class="btn go" href="#home">Back to Home</a><button class="link" data-act="another">${again}</button></div>${sentList(kind)}</section>`;
  const contactView = () => { const l = letter('contact'); return ui.posted ? thanks('Message sent', 'Thank you. It’s with the person who runs Splash Page.', 'Send another', 'contact') : `<section class="screen"><a class="link back" href="#home">Home</a><h1 tabindex="-1">Contact us</h1><p>Your message goes straight to the person who runs Splash Page.</p>
      <form id="contact" data-letter="contact"><fieldset><legend>What’s it about?</legend><div class="picks2">${TOPICS.map((t, i) => `<label><input type="radio" name="about" id="about${i}" value="${t}" ${(l.about ?? TOPICS[0]) === t ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
      <p class="oncover">Tell us which comic it is and what’s wrong with the cover. If you made it or own it, say so, and leave your email so we can write back.</p>
      <div><label for="ctext">Message</label><textarea id="ctext" name="text" rows="6" maxlength="2000">${esc(l.text)}</textarea></div>${replyBox('creply', l)}${sendBox('Send message')}</form>
      <p>Want a comic added? <a href="#addcomic">Use the comic form</a>.</p>${sentList('contact')}</section>`; };
  const addcomicView = () => { const l = letter('addcomic'); return ui.posted ? thanks('We’ve got it', 'Thank you. We’ll look at it and decide if it’s a fit. Check back here to see when it’s been read.', 'Send another comic', 'comic') : `<section class="screen"><a class="link back" href="#home">Home</a><h1 tabindex="-1">Add your comic</h1><p>Made a comic, or love one we’re missing? Tell us about it.</p>
      <form id="addcomic" data-letter="addcomic"><fieldset><legend>Which is it?</legend><div class="picks2"><label><input type="radio" name="mine" id="mine1" value="1" ${l.mine !== '' ? 'checked' : ''}><span>I made it</span></label><label><input type="radio" name="mine" id="mine0" value="" ${l.mine === '' ? 'checked' : ''}><span>I’m a fan of it</span></label></div></fieldset>
      <div><label for="atitle">Title</label><input type="text" id="atitle" name="title" maxlength="120" autocomplete="off" value="${esc(l.title)}"></div>
      <div><label for="awho">Writer and artist</label><input type="text" id="awho" name="who" maxlength="120" autocomplete="off" value="${esc(l.who)}"></div>
      <div><label for="alink">Link to read or buy it</label><input type="text" inputmode="url" id="alink" name="link" maxlength="500" autocomplete="off" value="${esc(l.link)}"></div>
      <label class="check"><input type="checkbox" name="free" id="afree" ${l.free ? 'checked' : ''}>People can read some or all of it free</label>
      <div><label for="atext">What’s it about? (optional)</label><textarea id="atext" name="text" rows="3" maxlength="600">${esc(l.text)}</textarea></div>${replyBox('areply', l)}${sendBox('Send comic')}</form>${sentList('comic')}</section>`; };
  const inboxView = () => {
    const all = net.mail.filter(m => !P.blockedNow().includes(m.by)), box = ui.old ? all.filter(m => m.done) : all.filter(m => !m.done);
    return `<section class="screen"><a class="link back" href="#settings">Settings</a><h1 tabindex="-1">Inbox</h1><div class="chips"><button class="chip" id="newmail" data-act="mailtab" aria-pressed="${!ui.old}">New (${all.filter(m => !m.done).length})</button><button class="chip" id="oldmail" data-act="mailtab" data-old="1" aria-pressed="${!!ui.old}">Done (${all.filter(m => m.done).length})</button></div>
      ${box.length ? `<ul class="mail">${box.map(m => { const u = P.webUrl(m.link); return `<li><p class="small">${m.kind === 'comic' ? `Comic ${m.mine ? 'from its maker' : 'from a fan'}` : esc(m.about)}, ${when(m.at)}${P.nameOf(m.by) === 'Someone who left' ? '' : `, ${esc(P.nameOf(m.by))}`}</p>${m.title ? `<h2>${esc(m.title)}</h2>` : ''}${m.who ? `<p>${esc(m.who)}${m.free ? '. Free to read.' : ''}</p>` : ''}${m.text ? `<p class="words2">${esc(m.text)}</p>` : ''}${u ? `<p>Link from the sender: <a href="${esc(u)}" rel="noopener noreferrer nofollow">${esc(new URL(u).hostname)}</a></p>` : ''}${P.emailOk(m.reply) ? `<p>Reply to: <a href="mailto:${esc(m.reply)}">${esc(m.reply)}</a></p>` : ''}<button class="btn" data-act="mail" data-by="${esc(m.by)}" data-key="${esc(m.key)}" data-on="${m.done ? '' : 1}">${m.done ? 'Move back to New' : 'Mark as done'}</button></li>`; }).join('')}</ul>` : `<p>${ui.old ? 'Nothing here yet.' : 'No new messages.'}</p>`}</section>`;
  };
  const mailCount = () => net.owner ? net.mail.filter(m => !m.done && !P.blockedNow().includes(m.by)).length : 0;
  const reportsView = () => `<section class="screen"><a class="link back" href="#settings">Settings</a><h1 tabindex="-1">Reports</h1>${net.reports.length ? `<ul class="ticks">${[...new Set(net.reports.map(r => r.who))].map(k => { const off = P.blockedNow().includes(k), n = net.reports.filter(r => r.who === k).length; return `<li><button data-act="block" data-f="${esc(k)}" data-on="${off ? '' : 1}"><span><b>${esc(P.nameOf(k))}</b><span class="small">Reported by ${plural(n, 'person').replace('persons', 'people')}</span></span><span class="tick">${off ? 'Let back in' : 'Remove'}</span></button></li>`; }).join('')}</ul>` : '<p>Nobody has been reported.</p>'}</section>`;

  /* ---------- drawing and events ---------- */
  const VIEWS = { home: homeView, read: readView, path: pathView, wall: wallView, character: characterView, lists: listsView, list: listView, newlist: newView, add: addView, friends: friendsView, you: youView, favorites: favoritesView, edit: editView, year: yearView, screens: screensView, screen: screenView, suggest: suggestView, friend: friendView, following: circle('following'), followers: circle('followers'), goal: goalView, stats: statsView, import: importView, privacy: privacyView, reports: reportsView, settings: settingsView, talk: talkView, creator: creatorView, contact: contactView, addcomic: addcomicView, inbox: inboxView };
  // These work before you've picked a comic.
  const OPEN = ['contact', 'addcomic', 'privacy'];
  const tidy = x => { try { return decodeURIComponent(x); } catch { return ''; } };
  const known = id => !id || Object.hasOwn(P.friends, tidy(id));
  const NEEDS = { following: known, followers: known, creator: k => P.creators[k]?.books.length > 1 && Object.hasOwn(P.creators, k), character: k => Object.hasOwn(P.characters, k), list: id => P.list(s, tidy(id)), suggest: id => P.list(s, tidy(id))?.owner, friend: id => Object.hasOwn(P.friends, tidy(id)), screen: k => P.onScreen.some(t => t.id === k), reports: () => net.owner, inbox: () => net.owner, add: id => Object.hasOwn(P.books, id), read: id => !id || Object.hasOwn(P.books, id) };
  const TAB = { following: 'you', followers: 'you', talk: 'home', creator: 'path', wall: 'path', year: 'you', favorites: 'you', edit: 'you', character: 'path', list: 'lists', newlist: 'lists', add: 'home', read: 'home', settings: 'you', screens: 'path', screen: 'path', suggest: 'lists', friend: 'friends', goal: 'you', stats: 'you', import: 'you', privacy: 'you', reports: 'you', inbox: 'you', contact: 'home', addcomic: 'home' };
  const args = () => location.hash.slice(1).split('/').slice(1);
  const view = () => { const v = location.hash.slice(1).split('/')[0]; return !Object.hasOwn(VIEWS, v) ? 'home' : NEEDS[v] && !NEEDS[v](args()[0] ?? '') ? TAB[v] : v; };
  const draw = focus => {
    const v = view(), tab = TAB[v] ?? v, starting = (!s.path && !OPEN.includes(v)) || ui.picking, welcome = starting && !ui.picking;
    $('#nav').hidden = starting || !s.path; $('#foot').hidden = !!ui.picking;
    document.body.classList.toggle('comic', s.comic);
    $('#indicia').hidden = !s.comic;
    if (s.comic) {
      $('#indicia').innerHTML = `<b>Splash Page</b> No. ${Object.keys(s.done).length + 1}, ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. ${s.me.name.trim() ? `This copy belongs to ${esc(s.me.name.trim())}. ` : ''}Splash Page is not connected to Marvel, DC or any other publisher. Comic covers and logos belong to their publishers and are shown to identify each book. To go back to the usual look, open <a href="#settings">Settings</a> and turn off comic mode.`;
      // The page turns when you go somewhere new.
      if (focus === 'h1') { $('#main').classList.remove('turn'); void $('#main').offsetWidth; $('#main').classList.add('turn'); }
    }
    for (const a of document.querySelectorAll('#nav a')) a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    $('#main').innerHTML = welcome ? welcomeView() : starting ? startView() : VIEWS[v](...args());
    // Closing the wall puts you back where you were on the page underneath.
    const back = ui.at !== undefined && v === ui.under && focus === 'h1' ? ui.at : null;
    if (v !== 'wall') ui.at = undefined;
    // The wall lies over the page and looks after itself, so a redraw underneath doesn't disturb it.
    if (v === 'wall' && !ui.picking) { P.wall.open(ui.from, { shut: ui.under ?? 'path', pick: wallPick }); ui.from = null; focus = null; } else P.wall.close();
    const news = starting ? 0 : P.unseen(s);
    $('#badge').hidden = !news || v === 'friends'; $('#badge').textContent = news > 9 ? '9+' : news; $('#badge').setAttribute('aria-label', `, ${news} new`);
    $('#mine').innerHTML = face();
    // Opening Friends marks its news as seen. The lines stay highlighted until you leave.
    if (v !== 'friends') ui.seen = null; else if (!starting && news) { ui.seen ??= s.seen; s.seen = Date.now(); save(); }
    if (back !== null) { $('#wallgo')?.focus({ preventScroll: true }); scrollTo(0, back); return; }
    if (welcome) return focus === 'h1' ? ($('h1').focus({ preventScroll: true }), scrollTo(0, 0)) : undefined;
    if (starting) countPicks();
    else if ($('#card')) drawCard().catch(() => { if ($('#card')) $('#card').innerHTML = `<p>${esc(yearText())}</p>`; });
    if (focus) { $(focus)?.focus({ preventScroll: focus === 'h1' }); if (focus === 'h1') scrollTo(0, 0); }
  };
  // Someone new who picks a comic from the wall starts on a list that has it, with that comic first.
  const wallPick = id => {
    if (!s.path) { const l = P.guides.find(g => P.booksIn(g).includes(id)); P.follow(s, l?.id ?? 'g-popular', id); save(); }
    ui.under = 'path'; ui.at = undefined; location.hash = 'read/' + id;
  };
  const go = v => { if (location.hash === '#' + v || (v === 'home' && !location.hash)) draw('h1'); else location.hash = v; };
  const clear = () => Object.assign(ui, { all: false, open: null, form: false, way: null, buddy: false, error: '', picking: false, reset: false, dead: null, talk: null, note: '', more: false, spoil: null, name: null, sure: null, posted: false });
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
    now: () => { clear(); go('read'); },
    skip: () => { delete s.step[P.current(s)]; P.skip(s); clear(); save(); view() === 'read' ? go('read') : draw('h1'); },
    step: d => { const max = P.books[d.id].issues; s.progress[d.id] = Math.min(max, Math.max(0, (s.progress[d.id] ?? 0) + Number(d.n))); s.step[d.id] = 'reading'; if (d.n > 0) P.log(s); ui.talk = null; save(); draw('#next'); },
    form: () => { ui.form = true; ui.error = ''; draw('h1'); },
    noform: () => { ui.form = false; ui.error = ''; draw('h1'); },
    askbuddy: () => { ui.buddy = true; draw('.faces button'); },
    alone: d => { delete s.along[d.id]; delete s.asked[d.id]; ui.buddy = false; save(); draw('#ask'); },
    buddy: d => { s.along[d.id] = d.f; s.asked[d.id] = Date.now(); ui.buddy = false; save(); if (view() === 'read') draw('[data-act=alone]'); else draw('.top [data-act=goto]'); say(`You’re reading ${P.books[d.id].title} with ${P.friends[d.f].name}.`, true); },
    like: d => { const on = P.like(s, d.key); save(); draw('#like-' + CSS.escape(d.key.replace(/[^\w-]/g, '-'))); say(on ? 'Liked.' : 'Like removed.', true); },
    talk: d => { ui.talk = ui.talk === d.key ? null : d.key; ui.note = ''; ui.error = ''; draw('#' + talkId(d.key)); },
    unnote: d => { P.uncomment(s, d.key, Number(d.i)); save(); draw('#note'); say('Comment deleted.', true); },
    goto: d => { clear(); go('read/' + d.id); },
    newpath: () => { P.startPath(s); clear(); save(); go('read'); },
    fave: (d, el) => { const i = s.faves.indexOf(d.id); i < 0 ? s.faves.unshift(d.id) : s.faves.splice(i, 1); el.setAttribute('aria-pressed', i < 0); save(); say(i < 0 ? 'Added to your favorites.' : 'Removed from your favorites.'); },
    wall: (d, el) => { const r = (el.querySelector('span') ?? el).getBoundingClientRect(); ui.from = { x: r.x + r.width / 2, y: r.y + r.height / 2, id: d.id }; ui.under = view(); ui.at = scrollY; go('wall'); },
    slide: (d, el) => { const row = el.closest('.sec').querySelector('.rowof'); row.scrollBy({ left: d.by * row.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    showfree: d => { ui.held = true; showFree(d.id); },
    another: () => { ui.posted = false; draw('h1'); },
    askfor: () => { ui.letters = { ...ui.letters, addcomic: { mine: '', title: ui.q.trim().slice(0, 120) } }; go('addcomic'); },
    mailtab: d => { ui.old = !!d.old; draw(d.old ? '#oldmail' : '#newmail'); },
    mail: async d => { try { await P.sortMail(d.by, d.key, !!d.on); const m = net.mail.find(x => x.by === d.by && x.key === d.key); if (m) m.done = !!d.on; draw(ui.old ? '#oldmail' : '#newmail'); say(d.on ? 'Moved to Done.' : 'Moved to New.'); } catch { say('That didn’t save. Try again in a moment.'); } },
    pause: (d, el) => { const all = () => [...document.querySelectorAll('.pause')], i = all().indexOf(el); ui.still = !ui.still; draw(); all()[i]?.focus({ preventScroll: true }); },
    begin: d => { P.follow(s, d.list, d.id); clear(); save(); go('read'); },
    comic: () => { s.comic = !s.comic; save(); draw('#comic'); say(s.comic ? 'Comic mode is on' : 'Comic mode is off'); },
    beginlist: d => { if (!P.follow(s, d.id)) return; clear(); save(); draw('#progress'); say('List begun. Your progress shows here and on Home.'); },
    stoplist: d => { P.stopList(s, d.id); save(); draw('#beginlist'); say('Stopped. The books you’ve read stay in your diary.'); },
    follow: d => { if (P.follow(s, d.id)) { clear(); save(); go('read'); } },
    copylist: d => { const l = P.list(s, d.id), c = P.makeList(s, { name: l.name, ranked: true, items: l.items.map(i => i.b ? { b: i.b } : { t: i.t }), from: l.url ? { url: l.url, who: l.who } : l.from ?? null }); save(); location.hash = `list/${c.id}/edit`; },
    tick: d => { P.toggleIn(P.list(s, d.list), d.id); P.resync(s, d.list); save(); draw('#in-' + d.list); },
    additem: d => { const l = editing(); if (!P.booksIn(l).includes(d.id)) l.items.push({ b: d.id }); changed(l, '#q2'); say(`Added ${P.books[d.id].title}.`); },
    addtext: () => { const l = editing(), t = ui.q2.trim().slice(0, 100); if (t) l.items.push({ t }); ui.q2 = ''; changed(l, '#q2'); },
    move: d => { const l = editing(), n = Number(d.n), to = n + Number(d.by); [l.items[n], l.items[to]] = [l.items[to], l.items[n]]; changed(l, `#${d.by < 0 ? 'up' : 'down'}-${to}`); if (document.activeElement === document.body) $(`#${d.by < 0 ? 'down' : 'up'}-${to}`).focus(); },
    drop: d => { const l = editing(); l.items.splice(Number(d.n), 1); changed(l, '#q2'); },
    askdead: () => { ui.dead = true; draw('#dead'); },
    alive: () => { ui.dead = null; draw('[data-act=askdead]'); },
    deadlist: () => { const { id } = editing(); s.lists = s.lists.filter(l => l.id !== id); delete s.notes[`l:${id}`]; delete s.begun[id]; P.resync(s, id); save(); location.hash = 'lists'; },
    slot: d => { ui.slot = d.n === undefined ? null : Number(d.n); ui.q2 = ''; draw('h1'); },
    unslot: d => { ui.prof.top[d.n] = null; draw('#slot-' + d.n); },
    fill: d => { const n = ui.slot; ui.prof.top[n] = d.id; ui.slot = null; ui.q2 = ''; draw('#slot-' + n); },
    nophoto: () => { ui.prof.photo = ''; draw('#photo'); },
    copy: async () => { try { await navigator.clipboard.writeText(yearText()); say('Copied.'); } catch { say(yearText()); } },
    more: () => { const f = $('#review'), id = f.dataset.id; s.draft[id] = readForm(f); ui.more = true; draw('#long'); },
    spoil: d => { ui.spoil = d.key; draw(); },
    allreviews: () => { ui.all = true; draw(); },
    person: d => { location.hash = 'friend/' + encodeURIComponent(d.f); },
    fan: d => {
      const on = !Object.hasOwn(s.following, d.f), n = P.friends[d.f].name; if (on) s.following[d.f] = Date.now(); else delete s.following[d.f];
      save(); draw(`[data-act=fan][data-f="${CSS.escape(d.f)}"]`);
      say(!on ? `You unfollowed ${n}` : s.shared ? `You’re following ${n}` : `You’re following ${n}. Join on the Friends page so they can see it.`);
    },
    openlist: d => { location.hash = 'list/' + encodeURIComponent(d.id); },
    accept: d => { const l = P.list(s, d.list); if (!P.booksIn(l).includes(d.id)) l.items.push({ b: d.id }); P.resync(s, l.id); save(); draw('h1'); say(`Added ${P.books[d.id].title}.`); },
    suggest: d => { const id = tidy(args()[0]); (s.adds[id] ??= []).push({ b: d.id, at: Date.now() }); ui.q2 = ''; save(); draw('#q2'); say(`Suggested ${P.books[d.id].title}.`); },
    filters: () => { ui.filters = !ui.filters; draw(ui.filters ? '#f-mood' : '#filters'); },
    nofilter: () => { ui.filter = {}; draw('#filters'); },
    goal: d => { s.goal = Number(d.n); save(); location.hash = 'you'; },
    bring: () => { const r = ui.brought; P.bringIn(s, r); ui.brought = null; if (!s.path) P.startPath(s); save(); location.hash = 'you'; say('Your books are in.'); },
    nobring: () => { ui.brought = null; draw('h1'); },
    sure: d => { ui.sure = d.k; draw('#sure'); },
    unsure: () => { ui.sure = null; draw('[data-act=sure]'); },
    hide: async d => {
      if (d.report) try { await P.report(d.f); } catch { return say('That didn’t send. Try again in a moment.'); }
      if (!s.hidden.includes(d.f)) s.hidden.push(d.f);
      delete s.following[d.f];
      const name = P.friends[d.f]?.name ?? 'They'; save(); P.refresh?.(); location.hash = 'friends/people'; say(`${name} is hidden.`);
    },
    unhide: () => { s.hidden = []; save(); P.refresh?.(); draw('h1'); },
    leave: async () => { s.shared = false; save(); try { await P.leave(); say('Your page is down.'); } catch { say('We couldn’t reach the server, so your page may still be up. Try again.'); s.shared = true; save(); } draw('h1'); },
    block: async d => { try { await P.block(d.f, !!d.on); } catch { say('That didn’t save. Try again in a moment.'); } },
    copyme: async () => { const t = profileText(); try { await navigator.clipboard.writeText(t); say('Copied.'); } catch { say(t); } },
    askreset: () => { ui.reset = true; draw('#reset'); },
    keep: () => { ui.reset = false; draw('[data-act=askreset]'); },
    reset: async () => {
      try { await P.wipe?.(); } catch { return say('We couldn’t reach your account, so nothing was deleted. Try again.'); }
      s = P.fresh(); s.sync = net.me ?? ''; s.at = Date.now(); clear(); keepLocal(); P.refresh?.(); go('home');
    },
  };

  const changed = (l, focus) => { P.resync(s, l.id); save(); draw(focus); };
  // Fields that update as you type.
  const typing = {
    note: el => { ui.note = el.value; },
    q: el => { ui.q = el.value; const on = P.norm(ui.q); $('#results').innerHTML = under(); const r = P.search(s, ui.q), n = r.books.length + r.free.length; $('#count').textContent = on ? plural(n, 'comic') + ' found' : ''; },
    q2: el => { ui.q2 = el.value; $('#found').innerHTML = view() === 'edit' ? found('fill', profile().top, slotStart()) : view() === 'suggest' ? suggestable() : addable(); },
    jname: el => { ui.name = el.value; },
    csv: async el => { try { ui.brought = P.readExport(s, await el.files[0].text()); ui.error = !ui.brought ? 'That file has no Title column. Choose the file Goodreads gave you.' : ui.brought.rated.length + ui.brought.want.length + ui.brought.unrated.length ? '' : ui.brought.have ? 'Everything we recognize is already here.' : 'We didn’t recognize any comics in that file.'; } catch { ui.error = 'That file didn’t open.'; } if (view() === 'import') draw('h1'); },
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
  FILTERS.forEach(([k]) => { typing['f-' + k] = el => { ui.filter = { ...ui.filter, [k]: el.value }; draw('#f-' + k); }; });
  const readForm = f => ({ stars: Number(f.elements.stars.value) || 0, line: f.elements.line.value, ...(f.elements.more && { more: f.elements.more.value, spoil: f.elements.spoil.checked }) });
  const post = async (form, m) => {
    ui.error = ''; ui.sending = true; draw();
    try { await P.sendMail(m); delete ui.letters[form]; ui.posted = true; } catch (e) { ui.error = e?.code === 'waiting' ? 'You have 15 messages waiting to be read. Give us a little time, then try again.' : 'That didn’t send. Your words are still here, so try again in a moment.'; }
    ui.sending = false; if (view() === form) draw(ui.posted ? 'h1' : '.err');
  };
  const wrong = (text, at) => { ui.error = text; draw(at); };
  const forms = {
    contact: () => {
      const l = letter('contact'), text = (l.text ?? '').trim(), reply = (l.reply ?? '').trim();
      if (!text) return wrong('Write a message first.', '#ctext');
      if (reply && !P.emailOk(reply)) return wrong('That email doesn’t look right. Fix it, or leave it empty.', '#creply');
      post('contact', { kind: 'contact', about: l.about ?? TOPICS[0], text, reply });
    },
    addcomic: () => {
      const l = letter('addcomic'), t = k => (l[k] ?? '').trim(), link = P.webUrl(t('link'));
      if (!t('title')) return wrong('Add the comic’s title.', '#atitle');
      if (!t('who')) return wrong('Add who made it.', '#awho');
      if (!link) return wrong('Add a link to a page where people can read or buy it.', '#alink');
      if (t('reply') && !P.emailOk(t('reply'))) return wrong('That email doesn’t look right. Fix it, or leave it empty.', '#areply');
      post('addcomic', { kind: 'comic', title: t('title'), who: t('who'), link, text: t('text'), reply: t('reply'), mine: l.mine !== '', free: !!l.free });
    },
    join: () => {
      const name = $('#jname').value.trim(); if (!name) { ui.error = 'Add a name so friends know it’s you.'; return draw('#jname'); }
      s.me.name = name; s.shared = true; ui.name = null; ui.error = ''; save(); draw('h1'); say('You’ve joined.');
    },
    goal: () => { const n = Number($('#gnum').value); if (!Number.isInteger(n) || n < 1 || n > 999) { ui.error = 'Type a number from 1 to 999.'; return draw('#gnum'); } acts.goal({ n }); },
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
    // Opening a free comic also puts it on your page, so it's waiting when you come back. The link itself opens as usual.
    const free = e.target.closest('a[data-free]')?.dataset.free;
    if (free && !s.done[free]) { if (!s.path) P.follow(s, 'g-free', free); s.step[free] = 'reading'; save(); setTimeout(() => draw(), 600); return; }
    const el = e.target.closest('[data-act]');
    // Tapping Read while already there returns to your current book.
    if (!el) { if (e.target.closest('a[href="#read"]') && location.hash === '#read' && s.path) { clear(); draw('h1'); } return; }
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
    const post = e.target.closest('form[data-letter]'); if (post) { letter(post.dataset.letter)[e.target.name] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; return; }
    const f = e.target.closest('#review'); if (!f) return;
    s.draft[f.dataset.id] = readForm(f); save();
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    if (forms[e.target.id]) return forms[e.target.id](e.target);
    const f = e.target, id = f.dataset.id, n = Number(f.elements.stars.value), isNew = !s.done[id];
    if (!n) { s.draft[id] = readForm(f); ui.error = 'Choose a star rating to save your review.'; draw('#star1'); return; }
    const d = readForm(f); P.finish(s, id, n, d.line, Date.now(), d.more, d.spoil); if (isNew) P.log(s);
    clear(); ui.open = id;
    save(); draw('h1'); say(isNew ? 'Review saved. Friends’ reviews are unlocked.' : 'Review saved.', true);
  });
  addEventListener('hashchange', () => { if (!location.hash.startsWith('#edit') && !location.hash.startsWith('#newlist')) { ui.prof = null; ui.paste = null; } ui.q2 = ''; ui.slot = null; clear(); pickTopic(); draw('h1'); });

  pickTopic(); draw();

  // Other people's changes arrive at any time. Wait for a pause if someone is typing.
  let late = false;
  const typingNow = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? '') && $('#main').contains(document.activeElement);
  const redraw = () => { if (typingNow()) { late = true; return; } late = false; const id = document.activeElement?.id; draw(id ? '#' + CSS.escape(id) : undefined); };
  document.addEventListener('focusout', () => setTimeout(() => { if (late) redraw(); }, 0));
  P.connect?.({ get: () => s, set: (next, id) => { s = next; s.sync = id; keepLocal(); }, changed: redraw }).catch(() => {});
}
