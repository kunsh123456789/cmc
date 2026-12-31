// The big opening picture when no real covers are downloaded: an original drawing, like a comic's full-page opening panel.
globalThis.P1 = globalThis.P1 || {};
{
  // Skylines are made from [x, width, height] blocks so the windows line up.
  const block = (fill, lit, list, base) => list.map(([x, w, h], n) => `<path fill="${fill}" d="M${x} ${base - h}h${w}v${h}h-${w}z"/>` +
    (lit ? Array.from({ length: Math.floor(h / 46) }, (_, r) => Array.from({ length: Math.floor((w - 16) / 26) }, (_, c) => (r * 7 + c * 5 + n * 3) % 4 ? '' : `<path fill="${lit}" d="M${x + 14 + c * 26} ${base - h + 22 + r * 40}h12v18h-12z"/>`).join('')).join('') : '')).join('');
  const rays = Array.from({ length: 18 }, (_, i) => { const a = i * Math.PI / 9, b = a + Math.PI / 18, p = t => `${(1130 + Math.cos(t) * 1500).toFixed(0)} ${(400 + Math.sin(t) * 1500).toFixed(0)}`; return `<path d="M1130 400 ${p(a)} ${p(b)}z"/>`; }).join('');
  P1.splash = `<svg class="splashart" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="5.500" fill="#FF5C9E"/></pattern>
    <pattern id="dots2" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="9" cy="9" r="3.600" fill="#E8A900"/></pattern></defs>
    <path fill="#24224B" d="M0 0h1600v900H0z"/><g fill="#34306E">${rays}</g>
    <circle cx="1130" cy="400" r="365" fill="url(#dots)"/><circle cx="1130" cy="400" r="292" fill="#FFD60A"/>
    <path fill="url(#dots2)" d="M1130 692a292 292 0 0 0 292-292q-60 190-292 190T838 400a292 292 0 0 0 292 292z"/>
    ${block('#5A3E9E', '', [[0, 120, 210], [130, 90, 300], [230, 150, 240], [390, 80, 360], [480, 130, 270], [620, 100, 330], [730, 120, 250], [860, 90, 200], [1290, 110, 260], [1410, 90, 380], [1510, 90, 300]], 900)}
    ${block('#2B2560', '#2CD5F5', [[-10, 150, 130], [150, 120, 220], [285, 160, 160], [455, 110, 270], [575, 170, 180], [755, 130, 130], [1330, 130, 170], [1470, 140, 290]], 900)}
    <path fill="none" stroke="#2CD5F5" stroke-width="9" stroke-linecap="round" d="M560 330q160-150 330-168M610 356q140-116 270-146M690 266q90-66 180-84"/>
    <path fill="#14132E" d="m1000 134-58 8-26-20-10 14 22 20-40 10-34-4-4 14 38 10 46-6 22 24 14-10-14-26 46-20z"/><path fill="#FF5C9E" d="m912 140-66-26 14 22-34 2 24 16-20 12 62-6z"/>
    <path fill="#14132E" d="M900 900V742h36v-34h420v34h36v158z"/><path fill="#3F3B75" d="M900 742h492v12H900zM936 708h420v10H936z"/>
    <g transform="translate(1130 712)">
      <path fill="#B92F6C" d="M-40-318C-70-220-96-120-92-22c40 20 96-12 130 6 60 30 130-40 214-14 60 18 110-22 142-60-84 6-116-44-170-70-76-36-150-70-182-158z"/>
      <path fill="#FF5C9E" d="M-52-316C-86-220-110-130-112-30c30 14 56-10 84 0 26-60 34-160 28-286zM22-318c4 120 24 220 74 292 30 4 60-14 92-26C120-120 70-210 46-318z"/>
      <path fill="#14132E" d="M-44-96-66 0h48L4-84 34 0h50L46-104z"/>
      <path fill="#14132E" d="M-62-306c-34 22-60 66-70 112-4 20 8 30 22 26l66-34-12-24-34 14c10-24 24-44 40-56zM62-306c34 22 60 66 70 112 4 20-8 30-22 26l-66-34 12-24 34 14c-10-24-24-44-40-56z"/>
      <path fill="#FF5C9E" d="M-66-310q66-34 132 0l-20 96q14 70 10 116h-112q-4-46 10-116z"/><path fill="#B92F6C" d="M-20-324q-14 110-34 226h22q12-110 26-226zM20-324q10 100 26 226h-18Q14-210 8-324z"/>
      <path fill="#14132E" d="M-14-346h28v28h-28z"/><ellipse cx="0" cy="-366" rx="27" ry="33" fill="#14132E"/>
    </g></svg>`.replace(/(\d\.\d)00/g, '$1');
}
