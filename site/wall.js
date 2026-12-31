// The comic wall: every cover, edge to edge, going on forever in every direction.
// P1.wall.open(from) shows it over the page, P1.wall.close() takes it away. app.js calls both when the address changes.
{
  const P = globalThis.P1, mod = (a, n) => ((a % n) + n) % n;

  // Each row starts `step` covers further along than the one above. The best step keeps two copies of a cover as far apart as possible.
  const bestStep = n => {
    let best = 1, far = 0;
    for (let k = 1; k < n; k++) {
      let near = n;
      for (let r = 1; r * 1.5 < near && r <= n; r++) { const d = mod(r * k, n); near = Math.min(near, Math.hypot(r * 1.5, Math.min(d, n - d))); }
      if (near > far) { far = near; best = k; }
    }
    return best;
  };
  // Popular comics sit in the middle, where you land. The rest are shuffled, so the colours mix.
  const plan = (ids, first, rand = Math.random) => {
    const n = ids.length, step = bestStep(n), at = (c, r) => mod(c + r * step, n), out = Array(n);
    const rest = ids.filter(id => !first.includes(id));
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    const spots = [];
    for (let r = -3; r <= 3; r++) for (let c = -5; c <= 5; c++) spots.push([Math.hypot(c, r * 1.5), at(c, r)]);
    spots.sort((a, b) => a[0] - b[0]);
    for (const [, i] of spots) { if (!first.length) break; if (out[i] === undefined) out[i] = first[0], first = first.slice(1); }
    for (let i = 0; i < n; i++) out[i] ??= rest.pop() ?? first.shift();
    return (c, r) => out[at(c, r)];
  };

  // Where a cover sits on its sheets. The tiny sheet shows at once, and the sharp one covers it when it arrives.
  const spot = (i, cols, rows) => `${i % cols / (cols - 1) * 100}% ${Math.floor(i / cols) / (rows - 1) * 100}%`;
  const picture = id => {
    const S = P.sheets, i = S.ids.indexOf(id), per = S.cols * S.rows, [tc, tr] = S.tiny;
    return i < 0 ? '' : `background-image:url(covers/wall-${Math.floor(i / per)}.webp),url(covers/wall-tiny.webp);background-size:${S.cols * 100}% ${S.rows * 100}%,${tc * 100}% ${tr * 100}%;background-position:${spot(i % per, S.cols, S.rows)},${spot(i, tc, tr)}`;
  };
  const tiny = id => { const S = P.sheets, [c, r] = S.tiny; return `background:url(covers/wall-tiny.webp) ${spot(S.ids.indexOf(id), c, r)}/${c * 100}% ${r * 100}%`; };

  let el = null, last = null, cover = null, warm = false, stop = () => {};
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const warmUp = () => { if (warm) return; warm = true; for (let i = 0; i * P.sheets.cols * P.sheets.rows < P.sheets.ids.length; i++) new Image().src = `covers/wall-${i}.webp`; };

  // The strip of moving covers on Home. Neighbouring rows glide opposite ways, picking up where they were after a redraw.
  const strip = () => { const S = P.sheets.strip; return [0, 1, 2, 3, 4].map(r => { const secs = 70 + r * 9, one = S.slice(r * 15, r * 15 + 15).map((id, c) => `<i data-act="wall" data-id="${id}" style="background-position:${spot(r * 15 + c, 15, 5)}"></i>`).join(''); return `<div class="lane" style="animation-duration:${secs}s;animation-delay:-${(performance.now() / 1000 % secs).toFixed(2)}s">${one.repeat(3)}</div>`; }).join(''); };

  // from: where the covers fly out of, and maybe which cover to land on. does.pick(id) opens a comic; does.shut is where Close goes.
  const open = (from, does) => {
    if (el) return;
    warmUp();
    const ids = P.sheets.ids.filter(id => P.books[id]);
    cover ??= plan(ids, (P.guides.find(g => g.id === 'g-popular')?.items ?? []).map(i => i.b).filter(id => ids.includes(id)));
    el = document.createElement('div');
    el.className = 'wall';
    el.innerHTML = `<div class="stage" tabindex="0" role="group" aria-label="Every comic, side by side. Use the arrow keys to move, Enter to open a comic and Escape to close." aria-describedby="wallname"><div class="plane"></div></div>
      <a class="shut" href="#${does.shut}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>Close</a><p class="wallname" id="wallname" role="status"></p>`;
    document.body.append(el);
    document.documentElement.classList.add('walled');
    const under = [...document.body.children].filter(x => x !== el && !x.inert && !/^(SCRIPT|NOSCRIPT)$/.test(x.tagName));
    for (const x of under) x.inert = true;

    const stage = el.querySelector('.stage'), plane = el.querySelector('.plane'), name = el.querySelector('.wallname'), touch = matchMedia('(pointer: coarse)').matches;
    let W, H, w, h, x, y, vx = 0, vy = 0, goal = null, frame = 0, held = null, dragged = false, busy = false, gone = false;
    let lens = { x: 0, y: 0, on: 0, want: 0 }, pick = null, shown, lit = null;
    const tiles = new Map();
    const measure = () => { const old = W; w = stage.clientWidth; h = stage.clientHeight; W = w < 700 ? 66 : w < 1700 ? 92 : 112; H = W * 1.5; if (old && old !== W) { x = (x + w / 2) * W / old - w / 2; y = (y + h / 2) * W / old - h / 2; for (const t of tiles.values()) t.remove(); tiles.clear(); } plane.style.cssText = `--w:${W}px;--h:${H}px`; };
    const hint = touch ? 'Drag to look around. Tap a cover to open it.' : 'Drag or scroll to look around. Click a cover to open it.';
    const tell = id => { if (id === shown) return; shown = id; name.textContent = id ? P.books[id].title : hint; name.classList.toggle('hint', !id); };

    // Only the covers on screen exist, plus one more on each side.
    const lay = () => {
      const c0 = Math.floor(x / W) - 1, c1 = Math.floor((x + w) / W) + 1, r0 = Math.floor(y / H) - 1, r1 = Math.floor((y + h) / H) + 1;
      for (const [k, t] of tiles) if (t.c < c0 || t.c > c1 || t.r < r0 || t.r > r1) { t.remove(); tiles.delete(k); }
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const k = c + ',' + r;
        if (tiles.has(k)) continue;
        const id = cover(c, r), t = document.createElement('a');
        Object.assign(t, { c, r, id, href: '#read/' + id, tabIndex: -1, draggable: false, big: 1 });
        t.setAttribute('aria-label', P.books[id].title);
        t.style.cssText = `left:${c * W}px;top:${r * H}px;${picture(id)}`;
        tiles.set(k, t); plane.append(t);
      }
      plane.style.transform = `translate3d(${-x}px,${-y}px,0)`;
    };
    // The covers near the pointer swell, like a magnifying glass passing over them.
    const swell = () => {
      const reach = W * 1.9, most = .3;
      let top = null, near = Infinity;
      for (const t of tiles.values()) {
        const dx = (t.c + .5) * W - x - lens.x, dy = (t.r + .5) * H - y - lens.y, d = Math.hypot(dx, dy / 1.25), f = Math.max(0, 1 - d / reach), s = 1 + most * lens.on * f * f * (3 - 2 * f);
        if (d < near) { near = d; top = t; }
        if (Math.abs(s - t.big) > .002 || (s === 1 && t.big !== 1)) { t.big = s; t.style.transform = s === 1 ? '' : `scale(${s.toFixed(3)})`; t.style.zIndex = s === 1 ? '' : Math.round(s * 1000); }
      }
      return top;
    };
    const tick = () => {
      frame = 0;
      if (gone) return;
      if (goal) { const e = still() ? 1 : .2; x += (goal.x - x) * e; y += (goal.y - y) * e; if (Math.hypot(goal.x - x, goal.y - y) < .4) { ({ x, y } = goal); goal = null; } }
      else if (!held) { x += vx; y += vy; vx *= .94; vy *= .94; if (Math.hypot(vx, vy) < .08) vx = vy = 0; }
      lens.on += (lens.want - lens.on) * (still() ? 1 : .18); if (Math.abs(lens.want - lens.on) < .004) lens.on = lens.want;
      if (pick) { lens.x = (pick.c + .5) * W - x; lens.y = (pick.r + .5) * H - y; }
      lay();
      if (!busy) { const t = swell(); const on = lens.want ? t : null; if (on !== lit) { lit?.classList.remove('lit'); on?.classList.add('lit'); lit = on; } tell(on?.id ?? null); }
      last = { cx: (x + w / 2) / W, cy: (y + h / 2) / H };
      if (goal || vx || vy || lens.on !== lens.want) run();
    };
    const run = () => { frame ||= requestAnimationFrame(tick); };

    const leave = t => {
      if (gone) return;
      gone = true;
      if (still()) { does.pick(t.id); return; }
      t.style.zIndex = 9999;
      for (const o of tiles.values()) if (o !== t) o.animate({ opacity: [1, .15] }, { duration: 240, fill: 'forwards' });
      t.animate({ transform: [getComputedStyle(t).transform, `translate(${w / 2 - ((t.c + .5) * W - x)}px,${h / 2 - ((t.r + .5) * H - y)}px) scale(${Math.min(3, h * .7 / H)})`] }, { duration: 280, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished.then(() => does.pick(t.id), () => {});
    };

    stage.addEventListener('dragstart', e => e.preventDefault());
    stage.addEventListener('pointerdown', e => { if (e.button || held) return; held = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }; dragged = false; pick = null; goal = null; vx = vy = 0; lens = { ...lens, x: e.clientX, y: e.clientY, want: 1 }; run(); });
    stage.addEventListener('pointermove', e => {
      if (held && e.pointerId !== held.id) return;
      pick = null; lens.x = e.clientX; lens.y = e.clientY; lens.want = 1;
      if (held) {
        const dx = e.clientX - held.x, dy = e.clientY - held.y;
        if (!dragged && Math.hypot(dx, dy) < 6) return;
        // Taking hold of the pointer now means letting go doesn't count as a click on a cover.
        if (!dragged) { dragged = true; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); }
        const ms = Math.max(1, e.timeStamp - held.t), k = Math.min(1, ms / 40);
        x -= dx; y -= dy; vx += (-dx / ms * 16 - vx) * k; vy += (-dy / ms * 16 - vy) * k;
        Object.assign(held, { x: e.clientX, y: e.clientY, t: e.timeStamp });
      }
      run();
    });
    const drop = e => { if (!held || e.pointerId !== held.id) return; if (still() || e.timeStamp - held.t > 90) vx = vy = 0; held = null; stage.classList.remove('held'); if (e.pointerType !== 'mouse') lens.want = 0; run(); };
    stage.addEventListener('pointerup', drop);
    stage.addEventListener('pointercancel', drop);
    stage.addEventListener('pointerleave', () => { if (!held && !pick) { lens.want = 0; run(); } });
    stage.addEventListener('wheel', e => { e.preventDefault(); const k = e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? h : 1, side = e.shiftKey && !e.deltaX; goal = null; vx = vy = 0; x += (side ? e.deltaY : e.deltaX) * k; y += (side ? 0 : e.deltaY) * k; run(); }, { passive: false });
    stage.addEventListener('click', e => {
      const t = e.target.closest('.plane a');
      if (!t || dragged) { e.preventDefault(); return; }
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); leave(t);
    });
    const keys = e => {
      if (e.key === 'Escape') { e.preventDefault(); location.hash = does.shut; return; }
      const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (e.target.closest?.('.shut')) return;
      if (e.key === 'Enter' && pick) { e.preventDefault(); leave(tiles.get(pick.c + ',' + pick.r)); return; }
      if (!by || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      pick = pick ? { c: pick.c + by[0], r: pick.r + by[1] } : { c: Math.floor((x + w / 2) / W), r: Math.floor((y + h / 2) / H) };
      vx = vy = 0; lens.want = 1; goal = { x: (pick.c + .5) * W - w / 2, y: (pick.r + .5) * H - h / 2 }; run();
    };
    const size = () => { measure(); run(); };
    document.addEventListener('keydown', keys);
    addEventListener('resize', size);
    stop = () => { gone = true; cancelAnimationFrame(frame); document.removeEventListener('keydown', keys); removeEventListener('resize', size); for (const u of under) u.inert = false; document.documentElement.classList.remove('walled'); };

    measure();
    const back = last && !from;
    if (from?.id) { let near = Infinity; for (let r = -12; r <= 12; r++) for (let c = -15; c <= 15; c++) if (cover(c, r) === from.id && Math.hypot(c, r * 1.5) < near) { near = Math.hypot(c, r * 1.5); last = { cx: c + .5, cy: r + .5 }; } }
    x = (last ? last.cx : .5) * W - w / 2; y = (last ? last.cy : .5) * H - h / 2;
    tell(null); lay(); stage.focus({ preventScroll: true });
    if (still()) return;
    if (back) { el.animate({ opacity: [0, 1] }, 220); return; }
    // Every cover flies out of the button and lands in its place, nearest first.
    busy = true; el.classList.add('dealing');
    const ox = from ? from.x : w / 2, oy = from ? from.y : h / 2, all = [...tiles.values()], far = Math.hypot(w, h);
    const flights = all.map(t => {
      const tx = (t.c + .5) * W - x, ty = (t.r + .5) * H - y, d = Math.hypot(tx - ox, ty - oy), spin = (Math.random() - .5) * 220;
      t.style.zIndex = Math.round(far - d) + 1;
      return t.animate([
        { transform: `translate(${ox - tx}px,${oy - ty}px) rotate(${spin}deg) scale(.12)`, opacity: 0 },
        { opacity: 1, offset: .12 },
        { transform: `translate(${(ox - tx) * .18}px,${(oy - ty) * .18}px) rotate(${spin * .12}deg) scale(1.35)`, offset: .62 },
        { transform: 'none', opacity: 1 },
      ], { duration: 780, delay: d / far * 620, easing: 'cubic-bezier(.25,.6,.3,1)', fill: 'backwards' }).finished;
    });
    const mine = el;
    Promise.allSettled(flights).then(() => { if (el !== mine) return; busy = false; mine.classList.remove('dealing'); for (const t of all) { t.style.zIndex = ''; } run(); });
  };

  const close = () => {
    if (!el) return;
    const old = el; el = null; stop();
    if (still()) { old.remove(); return; }
    old.inert = true; old.animate({ opacity: [1, 0], transform: ['none', 'scale(1.06)'] }, { duration: 200, easing: 'ease-out' }).finished.finally(() => old.remove());
  };

  P.wall = { open, close, strip, warmUp, plan, bestStep, tiny };
}
