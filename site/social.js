// Saving to the reader's account, and sharing with the people who can open this page.
// Uses the page host's storage when there is one. Without it the app works as before, on this device only.
//   data/users/<id>/state  everything of yours. Private to you.
//   people/<id>            what others can see, once you join. See P.publicOf.
//   reports/<id>           what you've reported. Only you and the page's owner can read it.
//   mail/<id>              what you've sent from Contact us and Add your comic. Only you and the page's owner can read it.
//   blocked/<id>           people the owner has removed.
{
  const P = P1;
  let db = null, state = null, mine = null, docs = [], blocked = [], timer = null, busy = false, again = false;
  const net = P.net = { ready: false, me: null, owner: false, canWrite: true, trouble: '', reports: [], mail: [], sent: [] };
  const once = f => f().catch(e => { if (e?.code !== 'unavailable') throw e; return new Promise(r => setTimeout(r, 500 + Math.random() * 900)).then(f); });

  // get: the current state. set: replace it. changed: redraw.
  P.connect = async ({ get, set, changed }) => {
    const claude = globalThis.claude; if (!claude?.use) return;
    const [d, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id = await user?.id(); if (!d || !id) return;
    db = d; net.me = P.me = id; net.owner = !!(await user.isOwner()); net.canWrite = await user.can?.('data.write') !== false;
    state = db.doc(`data/users/${id}/state`); mine = db.doc(`people/${id}`);
    const refresh = () => { P.setPeople(get(), docs, blocked); changed(); };

    // First visit on this device: join what's here with what's in the account. After that the newest copy wins.
    const load = async () => {
      const snap = await once(() => state.get()), here = get();
      if (snap.metadata?.fromCache) return false; // not confirmed, so don't act on it
      const there = snap.exists ? P.restore(snap.data().json) : null, empty = !here.path && !Object.keys(here.done).length && !here.lists.length && !here.faves.length;
      if (!there) { if (here.sync && here.sync !== id) set(P.fresh(), id); else set(here, id); if (!empty) P.push(); return true; }
      if (here.sync === id ? here.at < there.at : empty || (here.sync && here.sync !== id)) set(there, id);
      else if (here.sync !== id) { set(P.merge(here, there), id); P.push(); }
      else if (here.at > there.at) P.push();
      return true;
    };
    try { net.ready = await load(); } catch { net.trouble = 'load'; }
    changed();
    document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (net.trouble) P.push(); else if (!timer && !busy) load().then(ok => { net.ready ||= ok; refresh(); }).catch(() => {}); });
    const watch = (path, then) => db.collection(path).onSnapshot(q => { then(q.docs); refresh(); }, () => { net.trouble = 'people'; changed(); });
    watch('people', l => { docs = l.map(x => [x.id, x.data()]); });
    watch('blocked', l => { blocked = l.map(x => x.id); });
    if (net.owner) watch('reports', l => { net.reports = l.flatMap(x => Object.entries(x.data()?.who ?? {}).map(([who, at]) => ({ by: x.id, who, at }))); });
    const text = (x, n) => typeof x === 'string' ? x.slice(0, n) : '';
    const letters = (by, d) => Object.entries(d?.items ?? {}).filter(([, m]) => m && typeof m === 'object').map(([key, m]) => ({ by, key, kind: m.kind === 'comic' ? 'comic' : 'contact', about: text(m.about, 40), title: text(m.title, 120), who: text(m.who, 120), link: text(m.link, 500), text: text(m.text, 2000), reply: text(m.reply, 120), mine: m.mine === true, free: m.free === true, done: m.done === true, at: Number(m.at) || 0 })).sort((a, b) => b.at - a.at);
    if (net.owner) watch('mail', l => { net.mail = l.flatMap(x => letters(x.id, x.data())).sort((a, b) => b.at - a.at); });
    const sent = async () => { net.sent = letters(id, (await db.doc(`mail/${id}`).get()).data()); };
    sent().then(changed).catch(() => {});
    P.sendMail = async m => {
      const ref = db.doc(`mail/${id}`), items = (await once(() => ref.get())).data()?.items ?? {}, now = Date.now();
      if (Object.values(items).filter(x => !x?.done).length >= 15) throw Object.assign(new Error(), { code: 'waiting' });
      const keep = Object.entries({ ...items, ['m' + now.toString(36)]: { ...m, at: now } }).sort((a, b) => b[1].at - a[1].at).slice(0, 30);
      await once(() => ref.set({ items: Object.fromEntries(keep) })); await sent();
    };
    P.sortMail = async (by, key, done) => { const ref = db.doc(`mail/${by}`), d = (await once(() => ref.get())).data(); if (!d?.items?.[key]) return; await once(() => ref.set({ items: { ...d.items, [key]: { ...d.items[key], done } } })); };
    P.refresh = refresh;
  };

  // Save soon, one write at a time, only what changed.
  let sentState = '', sentMine = '';
  const send = async get => {
    timer = null; if (busy) { again = true; return; }
    busy = true;
    try {
      const s = get(), copy = JSON.stringify(s), json = P.bytes(copy) > 230000 ? JSON.stringify({ ...s, me: { ...s.me, photo: '' } }) : copy;
      if (json !== sentState) { await once(() => state.set({ json, at: s.at })); sentState = json; }
      const pub = JSON.stringify(P.publicOf(s));
      if (s.shared && pub !== sentMine) { await once(() => mine.set(JSON.parse(pub))); sentMine = pub; }
      if (net.trouble) { net.trouble = ''; P.refresh?.(); }
    } catch (e) { net.trouble = !net.canWrite || e?.code === 'invalid_argument' ? 'readonly' : e?.code === 'quota_exceeded' ? 'full' : 'save'; P.refresh?.(); }
    busy = false; if (again) { again = false; P.push(); }
  };
  P.push = () => { if (!state || !net.me) return; clearTimeout(timer); timer = setTimeout(() => send(P.now_state), 1200); };
  P.leave = async () => { sentMine = ''; if (mine) await once(() => mine.delete()); };
  P.wipe = async () => { clearTimeout(timer); timer = null; sentMine = sentState = ''; if (state) { await once(() => state.delete()); await once(() => mine.delete()); await once(() => db.doc(`reports/${net.me}`).delete()); await once(() => db.doc(`mail/${net.me}`).delete()); net.sent = []; } };
  P.report = async who => { if (!db) return; const ref = db.doc(`reports/${net.me}`), was = (await ref.get()).data()?.who ?? {}; await once(() => ref.set({ who: { ...was, [who]: Date.now() } })); };
  P.block = async (who, on) => { const ref = db.doc(`blocked/${who}`); await once(() => on ? ref.set({ at: Date.now() }) : ref.delete()); if (on) await once(() => db.doc(`people/${who}`).delete()); };
  P.blockedNow = () => blocked;
  // Works for people you've hidden too, so the owner can tell who a report is about.
  const names = {};
  P.nameOf = id => { const d = docs.find(x => x[0] === id)?.[1]; if (d) names[id] = P.person(d).name; return names[id] ?? 'Someone who left'; };
}
