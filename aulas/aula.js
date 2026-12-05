/* Base das aulas interativas: tema e idioma do site, link de volta e funções de gráfico. */
(function (g) {
 'use strict';
 const html = document.documentElement;
 try { const t = localStorage.getItem('furg-ui-theme'); html.dataset.theme = t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch { html.dataset.theme = 'light'; }
 const area = html.dataset.area || 'engenharias';
 let lang = 'pt';
 if (area === 'programacao') { try { lang = localStorage.getItem('furg-area-lang') === 'en' ? 'en' : 'pt'; } catch {} }
 html.lang = lang === 'en' ? 'en' : 'pt-BR';
 const L = (pt, en) => lang === 'en' && en != null ? en : pt;
 // Eixos e curvas: coordenadas do problema → pixels do SVG.
 function plot({left, top, w, h, x0, x1, y0, y1}) {
  const X = x => left + (x - x0) / (x1 - x0) * w, Y = y => top + h - (y - y0) / (y1 - y0) * h;
  const path = (f, a, b, n = 80) => Array.from({length: n + 1}, (_, i) => { const x = a + (b - a) * i / n; return `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }).join('');
  const line = (xa, ya, xb, yb) => `M${X(xa).toFixed(1)} ${Y(ya).toFixed(1)}L${X(xb).toFixed(1)} ${Y(yb).toFixed(1)}`;
  function axes({xs = [], ys = [], xl = 'x', yl = 'y', grid = true} = {}) {
   let s = '';
   if (grid) s += xs.map(x => `<path class="grid" d="${line(x, y0, x, y1)}"/>`).join('') + ys.map(y => `<path class="grid" d="${line(x0, y, x1, y)}"/>`).join('');
   s += `<path class="ax" d="${line(x0, y0, x1, y0)}"/><path class="ax" d="${line(x0, y0, x0, y1)}"/>`;
   s += xs.map(x => `<text class="tick" x="${X(x)}" y="${Y(y0) + 30}" text-anchor="middle">${String(x).replace('.', ',')}</text>`).join('');
   s += ys.map(y => `<text class="tick" x="${X(x0) - 12}" y="${Y(y) + 7}" text-anchor="end">${String(y).replace('.', ',')}</text>`).join('');
   s += `<text class="axl" x="${X(x1)}" y="${Y(y0) - 14}" text-anchor="end">${xl}</text><text class="axl" x="${X(x0) + 12}" y="${Y(y1) + 4}">${yl}</text>`;
   return s;
  }
  return {X, Y, path, line, axes};
 }
 const num = (v, d = 2) => new Intl.NumberFormat(lang === 'en' ? 'en' : 'pt-BR', {maximumFractionDigits: d}).format(v);
 function mount(player, back) {
  const top = document.querySelector('.lp-top'); if (!top) return player;
  const a = document.createElement('a'); a.className = 'lp-home'; a.href = back; a.innerHTML = `<span aria-hidden="true">←</span> ${area === 'programacao' ? L('Programação', 'Programming') : 'Engenharias'}`;
  top.prepend(a);
  return player;
 }
 g.FurgAula = Object.freeze({lang, L, plot, num, mount, playerLang: lang === 'en' ? 'en' : 'pt-BR'});
})(window);
