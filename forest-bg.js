'use strict';
/* Fundo de floresta do design Prisma: céu, montanhas e três camadas de pinheiros atrás do conteúdo.
   Acompanha o tema: de dia tem sol e nuvens; de noite, lua, estrelas e vaga-lumes.
   Gerado uma vez, com sementes fixas, para a paisagem ser sempre a mesma. */
(() => {
 const W = 1600, H = 1000;
 const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
 const f = n => Math.round(n * 10) / 10;

 // Pinheiro em três andares + tronco.
 function pine(x, base, h) {
  const trunk = h * 0.16, w = h * 0.42;
  let d = `M${f(x - h * 0.025)},${f(base)}h${f(h * 0.05)}v${f(-trunk)}h${f(-h * 0.05)}z`;
  for (let i = 0; i < 3; i++) {
   const top = base - h + i * h * 0.24, bottom = top + h * 0.38 + i * h * 0.04, hw = w * (0.26 + 0.12 * i);
   d += `M${f(x)},${f(top)}L${f(x + hw)},${f(bottom)}L${f(x - hw)},${f(bottom)}z`;
  }
  return d;
 }
 function forest(seed, base, hMin, hMax, gapMin, gapMax, skip) {
  const r = rng(seed); let d = '', x = -40;
  while (x < W + 40) {
   const h = hMin + r() * (hMax - hMin), b = base + (r() - 0.5) * hMin * 0.25;
   if (!skip || !skip(x, r)) d += pine(x, b, h);
   x += gapMin + r() * (gapMax - gapMin);
  }
  return d;
 }
 // Linha de relevo suave por pontos aleatórios + curvas.
 function ridge(seed, y, amp, step, bottom = H) {
  const r = rng(seed), pts = [];
  for (let x = -60; x <= W + 60; x += step) pts.push([x, y + (r() - 0.5) * amp * 2]);
  let d = `M${pts[0][0]},${bottom}L${pts[0][0]},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += `Q${f(x0)},${f(y0)} ${f((x0 + x1) / 2)},${f((y0 + y1) / 2)}`; }
  return d + `L${W + 60},${bottom}Z`;
 }
 function stars() {
  const r = rng(7); let out = '';
  for (let i = 0; i < 150; i++) {
   const x = f(r() * W), y = f(r() * 560), rr = f(0.5 + r() * 1.3), tw = r() < 0.18;
   out += `<circle cx="${x}" cy="${y}" r="${rr}"${tw ? ` class="fb-twinkle" style="animation-delay:${f(r() * 6)}s"` : ''}/>`;
  }
  return out;
 }
 function fireflies() {
  const r = rng(21); let out = '';
  for (let i = 0; i < 22; i++) {
   const x = f(60 + r() * (W - 120)), y = f(760 + r() * 210);
   out += `<circle class="fb-fly" cx="${x}" cy="${y}" r="${f(1.6 + r() * 1.6)}" style="animation-delay:${f(r() * 8)}s;animation-duration:${f(6 + r() * 6)}s"/>`;
  }
  return out;
 }
 const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="90" ry="26"/><ellipse cx="-42" cy="-14" rx="44" ry="26"/><ellipse cx="28" cy="-22" rx="52" ry="34"/><ellipse cx="74" cy="-4" rx="40" ry="20"/></g>`;
 // Próximo das bordas há mais árvores grandes; no centro, poucas e baixas, para o conteúdo respirar.
 const nearSkip = (x, r) => x > 420 && x < 1180 && r() < 0.75;

 const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
   <linearGradient id="fbDay" x2="0" y2="1"><stop stop-color="#9db7d8"/><stop offset=".45" stop-color="#d9e2ea"/><stop offset=".68" stop-color="#f3dcc2"/><stop offset="1" stop-color="#f1d2ae"/></linearGradient>
   <linearGradient id="fbNight" x2=".2" y2="1"><stop stop-color="#0c0f24"/><stop offset=".5" stop-color="#1f2350"/><stop offset=".8" stop-color="#3e3a6b"/><stop offset="1" stop-color="#57497a"/></linearGradient>
   <radialGradient id="fbSunGlow"><stop stop-color="#fff4cf"/><stop offset=".25" stop-color="#ffe2a0" stop-opacity=".8"/><stop offset="1" stop-color="#f7b98a" stop-opacity="0"/></radialGradient>
   <radialGradient id="fbMoonGlow"><stop stop-color="#c9cfff" stop-opacity=".55"/><stop offset="1" stop-color="#9b8cf0" stop-opacity="0"/></radialGradient>
   <radialGradient id="fbFly"><stop stop-color="#fff3a6"/><stop offset=".4" stop-color="#ffd86b" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf4d" stop-opacity="0"/></radialGradient>
   <linearGradient id="fbMist" x2="0" y2="1"><stop stop-color="var(--fb-mist)" stop-opacity="0"/><stop offset=".5" stop-color="var(--fb-mist)" stop-opacity=".55"/><stop offset="1" stop-color="var(--fb-mist)" stop-opacity="0"/></linearGradient>
  </defs>
  <rect class="fb-day" width="${W}" height="${H}" fill="url(#fbDay)"/>
  <rect class="fb-night" width="${W}" height="${H}" fill="url(#fbNight)"/>
  <g class="fb-day"><circle cx="1250" cy="300" r="220" fill="url(#fbSunGlow)"/><circle cx="1250" cy="300" r="44" fill="#fff6dc"/></g>
  <g class="fb-day fb-clouds" fill="#fffaf2" opacity=".75">${cloud(260, 210, 1)}${cloud(760, 140, .7)}${cloud(1420, 190, .85)}</g>
  <g class="fb-night"><g fill="#eef0ff">${stars()}</g><circle cx="330" cy="210" r="150" fill="url(#fbMoonGlow)"/><circle cx="330" cy="210" r="34" fill="#eeeaff"/><circle cx="345" cy="200" r="31" fill="#1b1f48" opacity=".9"/></g>
  <path class="fb-mtn-far" d="${ridge(3, 560, 60, 160)}"/>
  <path class="fb-mtn" d="${ridge(5, 640, 40, 120)}"/>
  <rect y="600" width="${W}" height="160" fill="url(#fbMist)"/>
  <path class="fb-far" d="${forest(11, 735, 38, 78, 12, 22)}"/>
  <path class="fb-hill" d="${ridge(9, 760, 14, 140)}"/>
  <path class="fb-mid" d="${forest(13, 850, 80, 150, 28, 52)}"/>
  <rect y="800" width="${W}" height="110" fill="url(#fbMist)" opacity=".7"/>
  <path class="fb-ground" d="${ridge(17, 900, 18, 160)}"/>
  <path class="fb-near" d="${forest(19, 1010, 190, 330, 70, 130, nearSkip)}"/>
  <g class="fb-night" fill="url(#fbFly)">${fireflies()}</g>
 </svg>`;

 function mount() {
  if (document.getElementById('forestBg')) return;
  const el = document.createElement('div');
  el.id = 'forestBg'; el.className = 'forest-bg'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = svg + '<div class="forest-veil"></div>';
  document.body.prepend(el);
 }
 if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, {once: true});
})();
