'use strict';
/* Aulas interativas (formato do skill aula-interativa) e a seção que lista as de cada área. */
(() => {
 const list = [
  {area: 'engenharias', href: 'aulas/derivada.html', icon: '∂', title: ['Derivada: da secante à tangente', 'Derivative: from secant to tangent'], sub: ['Como o velocímetro sabe a velocidade num instante. 11 telas.', 'How a speedometer knows the speed at an instant. 11 screens.']},
  {area: 'engenharias', href: 'aulas/integral.html', icon: '∫', title: ['Integral: soma de retângulos', 'Integral: a sum of rectangles'], sub: ['Distância percorrida como área sob a velocidade. 11 telas.', 'Distance travelled as the area under speed. 11 screens.']},
  {area: 'programacao', href: 'aulas/compilado-interpretado.html', icon: '⚙', title: ['Compilado ou interpretado?', 'Compiled or interpreted?'], sub: ['O que acontece entre o código e a CPU em C++, Java e Python. 11 telas.', 'What happens between code and CPU in C++, Java and Python. 11 screens.']},
  {area: 'programacao', href: 'aulas/terminal-pipes.html', icon: '$_', title: ['Terminal: caminhos e pipes', 'Terminal: paths and pipes'], sub: ['Achar arquivos e ligar comandos para responder perguntas. 11 telas.', 'Find files and chain commands to answer questions. 11 screens.']},
 ];
 const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
 function section(area, lang = 'pt') {
  const items = list.filter(a => a.area === area); if (!items.length) return '';
  const T = v => lang === 'en' ? v[1] : v[0];
  return `<section class="aulas-int" data-area="${area}"><h2>${lang === 'en' ? 'Interactive lessons' : 'Aulas interativas'}</h2><div class="aulas-int-grid">${items.map(a => `<a class="aulas-int-card" href="${esc(a.href)}"><span class="aulas-int-icon" aria-hidden="true">${esc(a.icon)}</span><span><strong>${esc(T(a.title))}</strong><small>${esc(T(a.sub))}</small></span><span class="aulas-int-go" aria-hidden="true">▶</span></a>`).join('')}</div></section>`;
 }
 globalThis.FurgAulas = {list, section};
})();
