// Original cover drawings, one per book, each with its own palette.
// Classes: a b c = the book's colours, k = black, w = white, l = line only.
globalThis.P1 = globalThis.P1 || {};
(() => {
  const r = (c, x, y, w, h, t = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" ${t}/>`;
  const o = (c, x, y, R, t = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${R}" ${t}/>`;
  const p = (c, d, t = '') => `<path class="${c}" d="${d}" ${t}/>`;
  const bg = c => r(c, -200, -100, 800, 500);
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const star = (c, x, y, R) => p(c, 'M' + each(10, i => { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? R * .42 : R; return `${i ? 'L' : ''}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }) + 'Z');
  const windows = (x, y, cols, rows, c = 'b') => each(cols * rows, i => r(c, x + (i % cols) * 18, y + (i / cols | 0) * 24, 9, 13));

  const scene = {
    // rooftops, a big moon and a web line
    miles: bg('c') + o('b', 215, 85, 62) + r('k', -200, 170, 260, 200) + r('a', 60, 120, 90, 200) + r('k', 150, 190, 120, 200) + r('a', 270, 100, 100, 220) + r('k', 370, 150, 300, 200) + windows(75, 135, 4, 5) + windows(285, 116, 4, 6) + windows(10, 186, 3, 4) + windows(164, 206, 6, 3) + windows(384, 168, 6, 4) + p('l', 'M400 -60Q300 90 150 118M-60 -60Q60 80 150 118') + each(5, i => p('l', `M${10 + i * 26} ${24 + i * 20}Q${120 + i * 8} ${50 + i * 12} ${322 - i * 30} ${14 + i * 21}`)),
    // one enormous fist
    msmarvel: bg('b') + each(12, i => p('w', `M200 150L${200 + 500 * Math.cos(i * .5236)} ${150 + 500 * Math.sin(i * .5236)}L${200 + 500 * Math.cos(i * .5236 + .2)} ${150 + 500 * Math.sin(i * .5236 + .2)}Z`)) + r('c', 130, 200, 130, 200) + r('a', 118, 196, 154, 34, 'rx="8"') + r('w', 110, 80, 170, 120, 'rx="26"') + each(4, i => r('w', 108 + i * 43, 62, 46, 84, 'rx="20"')) + r('w', 90, 130, 120, 42, 'rx="21"'),
    // an open road out of town
    runaways: bg('c') + o('b', 200, 130, 60) + p('k', 'M-200 150L40 110L110 150L260 100L340 150L600 120V400H-200Z') + p('a', 'M185 150H215L380 400H20Z') + each(4, i => p('w', `M${198 - i * 2} ${165 + i * 32}h${4 + i * 4}l${2 + i} ${14 + i * 4}h-${8 + i * 6}Z`)) + r('w', 300, 160, 12, 140) + p('b', 'M250 130h100l24 25l-24 25h-100Z'),
    // a raven on a branch
    raven: bg('c') + o('a', 230, 120, 84) + p('l', 'M-200 250Q100 210 600 240M90 235Q60 180 20 170M320 232Q360 190 400 190') + p('k', 'M120 232L60 290L190 222Q265 214 270 140L312 122L268 104Q246 74 212 92Q192 104 188 130Z') + o('b', 240, 108, 7) + p('l', 'M205 222v22M222 218v24') + p('c', 'M190 140Q150 180 140 215Q200 210 225 160Z'),
    // borrowed gear: shield, arrow and bolt
    youngavengers: bg('b') + p('c', 'M110 60Q160 70 200 44Q240 70 290 60Q300 200 200 264Q100 200 110 60Z') + p('a', 'M200 44Q240 70 290 60Q300 200 200 264Z') + p('l', 'M20 270L360 40', 'stroke-width="7"') + p('k', 'M360 40l-14 34l-22 -30Z') + p('k', 'M20 270l6 -34l26 8l-4 30Z') + p('k', 'M330 150l-40 60h28l-22 60l64 -76h-30l24 -44Z'),
    // a ball thrown right round the planet
    invincible: bg('b') + o('c', 200, 160, 88) + p('a', 'M130 120q30 -30 60 -10q10 30 -20 40q-20 40 -50 10ZM220 150q40 -20 60 10q-10 50 -40 60q-30 -30 -20 -70Z') + p('l', 'M30 60C-40 170 120 300 260 270S430 120 300 60', 'stroke-dasharray="14 10"') + o('w', 292, 56, 24) + p('l', 'M276 42q14 14 4 34M308 42q-14 14 -4 34'),
    umbrella: bg('b') + each(16, i => p('l', `M${-60 + i * 34} ${i % 2 ? 0 : 40}l-14 44`)) + p('l', 'M200 60V240q0 26 24 26t24 -26', 'stroke-width="9"') + p('k', 'M80 170Q90 60 200 54Q310 60 320 170Q290 148 260 170Q230 148 200 170Q170 148 140 170Q110 148 80 170Z') + p('a', 'M140 170Q150 80 200 54Q250 80 260 170Q230 148 200 170Q170 148 140 170Z') + r('k', 196, 36, 8, 20),
    // a barn, with something wrong in the sky
    blackhammer: bg('c') + o('a', 320, 60, 36) + p('b', 'M-200 230H600V400H-200Z') + p('a', 'M80 120L110 70L170 44L230 70L260 120V240H80Z') + r('k', 140, 150, 60, 90) + p('l', 'M140 150l60 90M200 150l-60 90') + r('w', 154, 90, 32, 32) + r('k', 330, 130, 10, 110) + r('k', 306, 108, 58, 32) + each(7, i => p('l', `M${-60 + i * 74} 250v44M${-60 + i * 74} 268h74`)),
    // the eye of a hero gone bad
    irredeemable: bg('a') + p('k', 'M-200 -100H600V60Q200 0 -200 90Z') + p('w', 'M60 160Q200 50 340 160Q200 260 60 160Z') + o('c', 200, 156, 50) + o('k', 200, 156, 24) + p('b', 'M200 150L600 60V230Z') + p('l', 'M60 100Q200 20 340 100', 'stroke-width="12"') + p('l', 'M80 220Q200 290 320 220'),
    // nearly midnight
    watchmen: bg('a') + o('k', 200, 150, 118) + o('w', 200, 150, 102) + each(12, i => { const a = i * Math.PI / 6; return p('l', `M${200 + 84 * Math.sin(a)} ${150 - 84 * Math.cos(a)}L${200 + 98 * Math.sin(a)} ${150 - 98 * Math.cos(a)}`, 'stroke-width="7"'); }) + p('l', 'M200 150L172 100', 'stroke-width="11"') + p('l', 'M200 150L184 66', 'stroke-width="7"') + o('c', 200, 150, 11),
    // a streetlamp in the rain
    yearone: bg('b') + p('a', 'M200 76L330 400H70Z') + r('k', -200, -100, 280, 340) + r('k', 330, -100, 400, 340) + windows(10, 30, 3, 5, 'a') + windows(350, 20, 4, 6, 'a') + r('k', 194, 80, 12, 220) + p('k', 'M170 80h60l-14 -34h-32Z') + r('w', 178, 80, 44, 14) + p('k', 'M-200 280H600V400H-200Z') + p('w', 'M120 290h170l40 14h-250Z'),
    owls: bg('b') + p('k', 'M110 90L120 30L165 60H235L280 30L290 90V230Q290 300 200 300T110 230Z') + p('w', 'M120 100Q120 66 160 66Q200 72 200 120Q200 72 240 66Q280 66 280 100Q280 180 200 220Q120 180 120 100Z') + o('a', 160, 112, 25) + o('a', 240, 112, 25) + o('k', 160, 112, 11) + o('k', 240, 112, 11) + p('a', 'M188 132h24l-12 32Z') + each(3, i => p('l', `M${140 + i * 10} ${232 + i * 20}q14 14 28 0q14 14 28 0q14 14 28 0`, 'style="stroke:#fff"')),
    halloween: bg('b') + p('k', 'M-200 240H600V400H-200Z') + p('a', 'M200 84C130 60 80 100 80 170S130 270 200 262S320 240 320 170S270 60 200 84Z') + p('l', 'M200 84C160 110 150 230 200 262M200 84C240 110 250 230 200 262M150 84C100 120 110 230 150 258M250 84C300 120 290 230 250 258') + p('k', 'M190 82q-4 -36 -30 -44l22 -10q30 16 32 54Z') + p('k', 'M125 150l46 -20l4 34ZM275 150l-46 -20l-4 34ZM120 200l26 10l12 -12l18 18l24 -14l24 14l18 -18l12 12l26 -10q-30 54 -80 50t-80 -50Z'),
    // a playing card from Wonderland
    batwoman: bg('k') + o('c', 210, 140, 125) + r('w', 130, 40, 140, 210, 'rx="12" transform="rotate(-12 200 150)"') + r('w', 150, 44, 140, 210, 'rx="12" transform="rotate(9 200 150)"') + p('c', 'M218 200C150 150 168 104 200 112Q214 116 220 132Q228 118 244 118C276 118 280 160 218 200Z') + p('c', 'M166 74c-14 -10 -8 -20 0 -14c8 -6 14 4 0 14Z') + p('c', 'M264 240c-14 -10 -8 -20 0 -14c8 -6 14 4 0 14Z'),
    // night shift coffee
    gcpd: bg('b') + p('a', 'M-200 210H600V400H-200Z') + p('l', 'M160 80q-16 -20 0 -40t0 -40M200 80q-16 -20 0 -40t0 -40M240 80q-16 -20 0 -40t0 -40') + p('l', 'M262 130q64 -8 60 40t-66 44', 'stroke-width="16"') + p('w', 'M130 96H270L262 250Q200 266 138 250Z') + star('b', 200, 172, 40) + o('w', 200, 172, 12) + r('w', 320, 230, 110, 60, 'transform="rotate(-8 320 230)"') + p('l', 'M336 246l70 -10M338 262l60 -9'),
    allstar: bg('c') + each(16, i => p('w', `M${200 + 80 * Math.cos(i * .3927 - .14)} ${150 + 80 * Math.sin(i * .3927 - .14)}L${200 + (i % 2 ? 128 : 160) * Math.cos(i * .3927)} ${150 + (i % 2 ? 128 : 160) * Math.sin(i * .3927)}L${200 + 80 * Math.cos(i * .3927 + .14)} ${150 + 80 * Math.sin(i * .3927 + .14)}Z`)) + o('a', 200, 150, 86) + p('l', 'M150 130q50 -40 100 0M140 160q60 -30 120 0M156 190q44 -22 88 0'),
    // hammer and storm
    thor: bg('b') + p('w', 'M-60 20q60 -50 110 0q60 -50 120 0q60 -50 120 0q60 -50 120 0q60 -50 100 0V-100H-60Z') + p('a', 'M300 10L230 110H270L220 220L340 90H296L350 10Z') + `<g transform="rotate(-24 150 160)">` + r('k', 138, 140, 24, 150) + r('w', 90, 80, 120, 72, 'rx="6"') + r('c', 104, 80, 14, 72) + r('c', 182, 80, 14, 72) + r('c', 134, 284, 32, 14) + '</g>',
    supergirl: bg('b') + o('a', 290, 80, 44) + o('w', 90, 60, 5) + o('w', 150, 34, 4) + o('w', 370, 150, 5) + o('w', 60, 140, 4) + p('c', 'M-200 250Q200 170 600 250V400H-200Z') + p('w', 'M190 30L206 30L212 190H184Z') + p('l', 'M198 40V186') + r('k', 154, 186, 88, 14, 'rx="6"') + r('a', 190, 200, 16, 46) + o('k', 198, 252, 12),
    surfer: bg('b') + o('c', 90, 80, 52) + p('l', 'M20 100Q90 130 164 52', 'stroke-width="10"') + o('a', 330, 220, 70) + p('l', 'M268 200q60 24 124 -8M264 230q60 24 130 -4') + p('w', 'M70 250Q200 240 330 90Q180 110 70 250Z') + p('l', 'M70 250Q200 200 330 90') + star('w', 260, 40, 12) + star('w', 170, 60, 9) + star('w', 40, 190, 10),
    // a wooden rocket
    saga: bg('b') + star('a', 80, 60, 14) + star('a', 330, 90, 18) + star('a', 340, 230, 12) + star('a', 60, 200, 10) + p('a', 'M176 220L200 300L224 220Z') + p('k', 'M150 160L106 240L160 220ZM250 160L294 240L240 220Z') + p('c', 'M200 20Q262 90 246 220H154Q138 90 200 20Z') + p('l', 'M176 90q-10 60 0 120M224 90q10 60 0 120') + o('w', 200, 120, 24) + o('b', 200, 120, 13) + p('l', 'M200 20q-10 -30 20 -36M206 4q20 0 26 14'),
    hawkeye: bg('a') + o('w', 200, 150, 118) + o('a', 200, 150, 92) + o('w', 200, 150, 64) + o('a', 200, 150, 36) + o('k', 200, 150, 12) + p('l', 'M200 150L420 20', 'stroke-width="9"') + p('k', 'M360 30l60 -40l30 40l-60 40Z') + p('l', 'M200 150L-30 300', 'stroke-dasharray="10 12"'),
    // sound spreading through the city
    daredevil: bg('c') + each(6, i => o('l', 130, 160, 34 + i * 38, 'stroke-width="5"')) + r('k', 260, 110, 70, 300) + r('k', 344, 60, 90, 300) + r('k', -100, 90, 130, 300) + windows(272, 124, 3, 6) + windows(358, 76, 4, 7) + p('l', 'M60 300L170 40', 'stroke-width="12"') + p('w', 'M60 300l14 -34l12 5l-14 34Z') + o('b', 172, 36, 14),
    widow: bg('k') + p('l', 'M200 -100V60', 'style="stroke:#fff"') + r('c', 124, 50, 152, 20) + r('c', 124, 236, 152, 20) + p('w', 'M138 70H262Q262 124 212 153Q262 182 262 236H138Q138 182 188 153Q138 124 138 70Z') + p('c', 'M154 96H246Q236 130 200 146Q164 130 154 96ZM150 236Q160 196 200 186T250 236Z') + r('c', 197, 146, 6, 44),
    // a very normal house
    vision: bg('b') + p('w', 'M-200 230H600V400H-200Z') + r('c', 110, 130, 180, 120) + p('k', 'M86 134L200 50L314 134Z') + r('w', 176, 176, 48, 74) + r('a', 126, 150, 36, 36) + r('a', 238, 150, 36, 36) + p('l', 'M144 150v36M126 168h36M256 150v36M238 168h36') + r('k', 250, 56, 20, 44) + r('k', 346, 200, 8, 70) + r('a', 326, 176, 50, 28, 'rx="12"') + each(12, i => r('w', -90 + i * 17, 214, 12, 50)) + p('l', 'M176 250L130 400M224 250L270 400'),
    miracle: bg('b') + each(6, i => `<g transform="rotate(${i % 2 ? 38 : -30} 200 150)">` + r('l', -60 + i * 100, 132, 76, 34, 'rx="17" stroke-width="11"') + '</g>') + p('l', 'M160 140V104q0 -44 40 -44t40 44V140', 'stroke-width="20"') + r('c', 128, 134, 144, 116, 'rx="10"') + o('k', 200, 180, 17) + p('k', 'M192 186h16l8 40h-32Z'),
  };

  // [a, b, c, title band, title text]
  const palette = {
    miles: ['#E8352E', '#FFC93C', '#1F2A6B', '#E8352E', '#fff'],
    msmarvel: ['#FFC93C', '#12A5A0', '#D7263D', '#FFC93C', '#000'],
    runaways: ['#5B3A8C', '#FFE08A', '#FF8E72', '#5B3A8C', '#fff'],
    raven: ['#F7A8C4', '#FFE14D', '#5B2A86', '#F7A8C4', '#000'],
    youngavengers: ['#D7263D', '#F4A300', '#0E6BA8', '#0E4F7D', '#fff'],
    invincible: ['#2FA866', '#FFD21F', '#1E78D6', '#1E78D6', '#fff'],
    umbrella: ['#E4572E', '#7FB7BE', '#22313F', '#22313F', '#fff'],
    blackhammer: ['#F2D0A4', '#588157', '#C8553D', '#F2D0A4', '#000'],
    irredeemable: ['#F2B880', '#FF2E2E', '#2E86DE', '#B3121D', '#fff'],
    watchmen: ['#FFD400', '#222222', '#D7263D', '#000', '#FFD400'],
    yearone: ['#FFC145', '#3A4A63', '#D7263D', '#FFC145', '#000'],
    owls: ['#FFB703', '#8C2F39', '#D7263D', '#F1E4D1', '#000'],
    halloween: ['#FF8A1F', '#3C2A6B', '#D7263D', '#000', '#FF8A1F'],
    batwoman: ['#D00032', '#222222', '#D00032', '#D00032', '#fff'],
    gcpd: ['#C98B4B', '#2A6F73', '#D7263D', '#E9DFC8', '#000'],
    allstar: ['#FFD43B', '#C1121F', '#38A3E0', '#C1121F', '#fff'],
    thor: ['#FFE066', '#274690', '#C1121F', '#C1121F', '#fff'],
    supergirl: ['#FF7A6B', '#0B7A75', '#F4D35E', '#FF7A6B', '#000'],
    surfer: ['#F72585', '#3A0CA3', '#4CC9F0', '#4CC9F0', '#000'],
    saga: ['#FFD166', '#0F4C5C', '#EF476F', '#FFF3DC', '#000'],
    hawkeye: ['#6C3BAA', '#222222', '#D7263D', '#fff', '#4B2482'],
    daredevil: ['#FFD166', '#FFD166', '#B80C26', '#000', '#fff'],
    widow: ['#E01E37', '#222222', '#E01E37', '#E8E8E8', '#000'],
    vision: ['#FFD93D', '#7CC98A', '#E8505B', '#1D5B45', '#fff'],
    miracle: ['#1E78D6', '#F9C80E', '#D7263D', '#0E6B3A', '#fff'],
  };
  P1.palette = palette;
  // Books without their own drawing share one, in one of a few ink sets.
  const SPARE = [['#FFD60A', '#FF5C9E', '#2CD5F5', '#14132E', '#fff'], ['#FF5C9E', '#FFD60A', '#24224B', '#FF5C9E', '#000'], ['#2CD5F5', '#E8352E', '#FFD60A', '#FFD60A', '#000'], ['#E8352E', '#FFD60A', '#fff', '#E8352E', '#fff'], ['#7CC98A', '#2B4FC7', '#FFD60A', '#2B4FC7', '#fff']];
  P1.colors = id => palette[id] ?? SPARE[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % SPARE.length];
  const spare = '<path class="a" d="M0 0h400v300H0z"/><path class="c" d="M200 150 20 0h70zM200 150 160 0h80zM200 150 310 0h70zM200 150 400 60v60zM200 150 400 190v60zM200 150 330 300h-70zM200 150 140 300H70zM200 150 0 250v-60zM200 150 0 120V60z"/><path class="b" d="M200 45l28 58 62-20-20 60 62 26-62 24 18 62-60-24-28 52-28-52-60 24 18-62-62-24 62-26-20-60 62 20z"/>';
  const draw = id => scene[id] ?? spare;
  const svg = (id, extra) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" ${extra}>`;
  const vars = id => { const [a, b, c, t, u] = P1.colors(id); return `--a:${a};--b:${b};--c:${c};--t:${t};--u:${u}`; };

  // A cover for something on a list that we don't have.
  P1.blank = t => `<span class="cover blank" aria-hidden="true"><b>${t}</b></span>`;
  // big: for places that show the cover large. Shelves use the small file, so pages stay quick.
  const photo = (id, big) => big ? P1.photos?.[id]?.replace('covers/', 'covers/big/') : P1.photos?.[id];
  P1.photo = photo;
  P1.art = id => photo(id) ? `<span class="art blur" aria-hidden="true"><img src="${photo(id, true)}" alt="" data-cover="${id}"></span>` : `<span class="art" style="${vars(id)}" aria-hidden="true">${svg(id, '')}${draw(id)}</svg></span>`;

  // A 2:3 cover with the title set on a colour band.
  P1.cover = (id, extra = '') => {
    if (photo(id)) return `<span class="cover real ${extra}" aria-hidden="true"><img src="${photo(id, extra === 'large')}" alt=""${extra === 'large' ? '' : ' loading="lazy"'} data-cover="${id}"${P1.wrap.includes(id) ? ' class="wrap"' : ''}></span>`;
    const [main, sub] = P1.books[id].title.split(/: | by /);
    return `<span class="cover ${extra}" style="${vars(id)}" aria-hidden="true"><b>${main}${sub ? `<i>${sub}</i>` : ''}</b><span class="pic">${svg(id, '')}${draw(id)}</svg></span></span>`;
  };
  // A standalone picture for the year card.
  P1.artFile = id => {
    const [a, b, c] = P1.colors(id);
    return svg(id, 'width="800" height="600"') + `<style>svg{stroke-width:3;stroke-linejoin:round}*{stroke:#000}.a{fill:${a}}.b{fill:${b}}.c{fill:${c}}.k{fill:#000}.w{fill:#fff}.l{fill:none}</style>${draw(id)}</svg>`;
  };
  P1.scenes = Object.keys(scene);
})();
