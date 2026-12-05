'use strict';
/* Área 5 · Programação: trilhas Python, C++, Java e Terminal (Bash). Cada trilha tem aulas com mapa mental,
   exemplos editáveis, exercícios com testes e um laboratório livre.
   Python roda no navegador (Pyodide, num worker); C++ e Java compilam no Compiler Explorer (prog-runners.js);
   o Terminal é um bash simulado no navegador (prog-shell.js). */
(() => {
 const D = globalThis.FURG_PROG;
 if (!D) return;
 const KEY = 'furg-prog-v1', SHELL_KEY = 'furg-prog-shell-v1', TIMEOUT = 8000;
 const $ = id => document.getElementById(id);
 const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
 const lang = () => globalThis.FurgLang?.get() || 'pt';
 const T = v => Array.isArray(v) ? (lang() === 'en' ? v[1] ?? v[0] : v[0]) : (v ?? '');

 const UI = {
  pt: {area: 'ÁREA 5 · PROGRAMAÇÃO', title: 'Python do zero', sub: 'Aulas curtas, exemplos que tu edita e roda, e exercícios corrigidos na hora.',
   cont: 'Continuar', start: 'Começar', lab: 'Laboratório', exercises: 'exercícios', done: 'concluídos',
   projects: 'Projetos', steps: 'etapas', run: 'Rodar', test: 'Testar', hint: 'Dica', solution: 'Solução', useSol: 'Usar no editor', reset: 'Recomeçar',
   input: 'Entrada', output: 'Saída', noOutput: 'O programa rodou sem mostrar nada.',
   inputHelp: {python: 'um valor por linha, para cada input()', cpp: 'o que o cin vai ler', java: 'o que o Scanner vai ler', bash: 'o que o read vai ler'},
   errLine: 'Erro na linha', err: 'Erro', passed: 'testes passaram', allPass: 'Exercício concluído!', stopped: 'Os testes não rodaram porque o código não compilou.',
   stoppedPy: 'Os testes não rodaram porque o código parou com erro.',
   timeout: 'O código demorou demais e foi parado. Provavelmente é um laço que nunca termina: confere se a condição do while muda.',
   loadFail: 'Não consegui carregar o Python. Confere a internet e tenta de novo.', cloudFail: 'O compilador online não respondeu. Confere a internet e tenta de novo.',
   loading: 'Carregando o Python (só na primeira vez)…', running: 'Rodando…', compiling: 'Compilando…',
   map: 'Mapa mental', ex: 'Exercícios', back: 'Programação', prev: 'Anterior', next: 'Próxima', lesson: 'Aula', of: 'de',
   pyReady: 'Python pronto', pyLoading: 'Python carregando', pyIdle: 'Python carrega ao rodar', pyFail: 'Python indisponível',
   ccIdle: 'Compila online', ccBusy: 'Compilando', ccReady: 'Compilador online', ccFail: 'Compilador sem resposta', shReady: 'Terminal no navegador',
   step: 'Etapa', stepDone: 'Etapa concluída! A próxima foi liberada.', projDone: 'Projeto concluído!',
   download: 'Baixar', clear: 'Limpar', example: 'Exemplo', showAll: 'Ver mensagem completa',
   labIntro: 'Teu espaço para testar ideias. O código fica salvo neste navegador.', termIntro: 'Os arquivos e o histórico ficam salvos neste navegador.',
   termReset: 'Restaurar arquivos', termResetConfirm: 'Voltar a pasta pessoal aos arquivos iniciais? O que tu criou no terminal será apagado.', termHelp: 'help lista os comandos · ↑ repete · Tab completa',
   resetConfirm: 'Voltar o código ao começo? O que tu escreveu aqui será apagado.', shortcut: 'Ctrl + Enter roda', tracks: 'Linguagens',
   walk: 'Passo a passo', walkOf: 'de', walkLine: 'Linha', pause: 'Pausar', play: 'Continuar', prevLine: 'Linha anterior', nextLine: 'Próxima linha', fullCode: 'Ver código inteiro', restart: 'Recomeçar', walkEnd: 'Fim do código. Agora roda para ver o resultado.',
   dict: 'Dicionário', dictSub: 'Comandos e funções explicados, com exemplo para rodar ou ver linha por linha.', dictSearch: 'Buscar comando, função ou o que ele faz', essentials: 'Essenciais', general: 'Geral', essentialsSub: 'O que aparece em quase todo programa. Começa por aqui.', generalSub: 'Para quando os essenciais já estiverem firmes.', found: 'resultado', founds: 'resultados', none: 'Nada encontrado nesta linguagem.', alsoIn: 'Também em'},
  en: {area: 'AREA 5 · PROGRAMMING', title: 'Python from scratch', sub: 'Short lessons, examples you can edit and run, and exercises checked instantly.',
   cont: 'Continue', start: 'Start', lab: 'Playground', exercises: 'exercises', done: 'done',
   projects: 'Projects', steps: 'steps', run: 'Run', test: 'Test', hint: 'Hint', solution: 'Solution', useSol: 'Use in editor', reset: 'Start over',
   input: 'Input', output: 'Output', noOutput: 'The program ran without printing anything.',
   inputHelp: {python: 'one value per line, for each input()', cpp: 'what cin will read', java: 'what Scanner will read', bash: 'what read will read'},
   errLine: 'Error on line', err: 'Error', passed: 'tests passed', allPass: 'Exercise complete!', stopped: 'The tests did not run because the code did not compile.',
   stoppedPy: 'The tests did not run because the code stopped with an error.',
   timeout: 'The code took too long and was stopped. It is probably a loop that never ends: check that the while condition changes.',
   loadFail: 'Could not load Python. Check your connection and try again.', cloudFail: 'The online compiler did not answer. Check your connection and try again.',
   loading: 'Loading Python (first time only)…', running: 'Running…', compiling: 'Compiling…',
   map: 'Mind map', ex: 'Exercises', back: 'Programming', prev: 'Previous', next: 'Next', lesson: 'Lesson', of: 'of',
   pyReady: 'Python ready', pyLoading: 'Python loading', pyIdle: 'Python loads on first run', pyFail: 'Python unavailable',
   ccIdle: 'Compiles online', ccBusy: 'Compiling', ccReady: 'Compiler online', ccFail: 'Compiler not answering', shReady: 'Terminal in the browser',
   step: 'Step', stepDone: 'Step complete! The next one is unlocked.', projDone: 'Project complete!',
   download: 'Download', clear: 'Clear', example: 'Example', showAll: 'Show full message',
   labIntro: 'Your space to try ideas. The code is saved in this browser.', termIntro: 'Files and history are saved in this browser.',
   termReset: 'Restore files', termResetConfirm: 'Reset the home folder to the starting files? What you created in the terminal will be erased.', termHelp: 'help lists the commands · ↑ repeats · Tab completes',
   resetConfirm: 'Reset the code? What you wrote here will be erased.', shortcut: 'Ctrl + Enter runs', tracks: 'Languages',
   walk: 'Step by step', walkOf: 'of', walkLine: 'Line', pause: 'Pause', play: 'Resume', prevLine: 'Previous line', nextLine: 'Next line', fullCode: 'Show full code', restart: 'Start over', walkEnd: 'End of the code. Now run it to see the result.',
   dict: 'Dictionary', dictSub: 'Commands and functions explained, with an example to run or follow line by line.', dictSearch: 'Search a command, a function or what it does', essentials: 'Essentials', general: 'General', essentialsSub: 'What shows up in almost every program. Start here.', generalSub: 'For when the essentials feel solid.', found: 'result', founds: 'results', none: 'Nothing found in this language.', alsoIn: 'Also in'},
 };
 const U = k => UI[lang()][k] ?? UI.pt[k];

 /* ---------- trilhas ---------- */
 const EXTRA = globalThis.FURG_PROG_TRACKS || {};
 const TRACKS = [
  {id: 'python', lang: 'python', name: 'Python', icon: 'Py', title: [UI.pt.title, UI.en.title], sub: [UI.pt.sub, UI.en.sub], modules: D.modules, projects: D.projects, lab: D.lab, labInput: D.labInput},
  EXTRA.cpp, EXTRA.java, EXTRA.bash,
 ].filter(Boolean);
 const trackById = id => TRACKS.find(t => t.id === id) || TRACKS[0];
 for (const t of TRACKS) {
  t.lessons = t.modules.flatMap(m => m.lessons.map(l => ({...l, module: m, track: t})));
  t.allEx = t.lessons.flatMap(l => l.exercises.map(e => ({...e, track: t})));
 }
 const lessonById = new Map(TRACKS.flatMap(t => t.lessons.map(l => [l.id, l])));
 const exById = new Map(TRACKS.flatMap(t => t.allEx.map(e => [e.id, e])));
 const FILE = {python: 'meu_codigo.py', cpp: 'main.cpp', java: 'Main.java', bash: 'script.sh'};

 /* ---------- estado ---------- */
 function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const lastBy = obj(s.lastBy); if (typeof s.last === 'string' && s.last && !lastBy.python) lastBy.python = s.last;
  return {done: obj(s.done), code: obj(s.code), input: obj(s.input), proj: obj(s.proj), lastBy, track: TRACKS.some(t => t.id === s.track) ? s.track : 'python', dictLang: TRACKS.some(t => t.id === s.dictLang) ? s.dictLang : ''};
 }
 const st = load();
 let saveTimer;
 const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} }, 250); };
 const lessonDone = l => l.exercises.every(e => st.done[e.id]);
 const labKey = t => t.id === 'python' ? 'lab' : 'lab:' + t.id;

 /* ---------- Python (worker) ---------- */
 let worker = null, py = 'idle', seq = 0, cc = 'idle';
 const pending = new Map();
 const STATUS_TEXT = {py: {idle: 'pyIdle', loading: 'pyLoading', ready: 'pyReady', fail: 'pyFail'}, cc: {idle: 'ccIdle', loading: 'ccBusy', ready: 'ccReady', fail: 'ccFail'}};
 function paintStatus(kind, s) { document.querySelectorAll(`[data-pg-status="${kind}"]`).forEach(el => { el.dataset.state = s; el.textContent = U(STATUS_TEXT[kind][s]); }); }
 function setPy(s) { py = s; paintStatus('py', s); }
 function setCC(s) { cc = s; paintStatus('cc', s); }
 function boot() {
  if (worker) return;
  setPy('loading');
  worker = new Worker(new URL('prog-worker.js?v=20261205-prog', document.baseURI), {type: 'module'});
  worker.onmessage = ({data}) => {
   if (data.tipo === 'pronto') { setPy('ready'); for (const p of pending.values()) p.arm(); return; }
   if (data.tipo === 'falhou') { setPy('fail'); for (const [id, p] of pending) { pending.delete(id); p.resolve({falha: data.mensagem}); } kill(); return; }
   const p = pending.get(data.id); if (!p) return;
   pending.delete(data.id); clearTimeout(p.timer); p.resolve(data);
  };
  worker.onerror = e => { e.preventDefault?.(); setPy('fail'); for (const [id, p] of pending) { pending.delete(id); p.resolve({falha: String(e.message || 'worker')}); } kill(); };
 }
 function kill() { try { worker?.terminate(); } catch {} worker = null; }
 function run(codigo, entradas, testes) {
  boot();
  return new Promise(resolve => {
   const id = ++seq;
   const p = {resolve, timer: null, arm() { if (!this.timer) this.timer = setTimeout(() => { pending.delete(id); kill(); setPy('idle'); resolve({timeout: true}); }, TIMEOUT); }};
   pending.set(id, p);
   if (py === 'ready') p.arm();
   worker.postMessage({id, codigo, entradas, testes, lang: lang()});
  });
 }

 /* ---------- C++ e Java (compilador online) ---------- */
 const R = () => globalThis.FurgRunners;
 async function runCompiled(lg, code, inputText, tests) {
  setCC('loading');
  const inputs = [...new Set([inputText, ...(tests || []).map(t => t.in ?? inputText)])];
  const outs = new Map(await Promise.all(inputs.map(async i => [i, await R().compileRun(lg, code, i ? i.replace(/\n?$/, '\n') : '')])));
  const main = outs.get(inputText);
  if (main.falha) { setCC('fail'); return {falha: main.falha, cloud: true}; }
  setCC('ready');
  const r = {saida: main.compileError != null ? '' : main.stdout || '', erro: R().explain(lg, main, lang())};
  if (main.compileError != null) { r.semSaida = true; if (tests) r.testesParados = true; return r; }
  if (tests) r.testes = tests.map(t => {
   const o = outs.get(t.in ?? inputText);
   if (!o || o.falha) return {ok: false, nome: T(t.n), detalhe: U('cloudFail')};
   const ev = R().evaluate(t, {out: o.stdout || '', src: code, status: o.code}, lang());
   const ex = ev.ok ? null : R().explain(lg, o, lang());
   return {ok: ev.ok, nome: T(t.n), detalhe: ev.ok ? '' : ex ? `${ex.tipo}: ${ex.mensagem}` : ev.detalhe};
  });
  return r;
 }

 /* ---------- Terminal (bash simulado) ---------- */
 const SH = () => globalThis.FurgShell;
 const toLines = s => String(s || '').replace(/\r/g, '').split('\n').filter((x, i, a) => i < a.length - 1 || x !== '');
 function freshShell(seed, inputText) { return new (SH().Shell)({fs: SH().seedFS(seed.files, seed.dirs), stdinLines: toLines(inputText)}); }
 function shellRun(sh, code, tty) { try { return sh.run(code, {tty}); } catch (e) { return {stdout: '', stderr: `bash: ${e?.message || e}\n`, status: 1}; } }
 function runBash(track, code, inputText, tests) {
  const main = shellRun(freshShell(track.seed, inputText), code, true);
  const r = {saida: main.stdout, stderr: main.stderr};
  if (tests) r.testes = tests.map(t => {
   const sh = freshShell(track.seed, t.in ?? inputText), o = shellRun(sh, code, false);
   const ev = R().evaluate(t, {out: o.stdout, src: code, status: o.status, fs: sh.fs}, lang());
   return {ok: ev.ok, nome: T(t.n), detalhe: ev.ok ? '' : ev.detalhe + (o.stderr ? ` (${o.stderr.trim().split('\n')[0]})` : '')};
  });
  return r;
 }

 /* ---------- editor com cores ---------- */
 const STR = `"(?:\\\\.|[^"\\\\\\n])*"?|'(?:\\\\.|[^'\\\\\\n])*'?`;
 const NUM = `\\b\\d+(?:\\.\\d+)?[fFlL]?\\b`;
 const HL = {
  python: {re: new RegExp(`(#[^\\n]*)|((?:\\b[rRbBfFuU]{1,2})?(?:"""[\\s\\S]*?(?:"""|$)|'''[\\s\\S]*?(?:'''|$)|${STR}))|(${NUM})|\\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b|\\b(print|input|len|range|int|float|str|bool|list|dict|set|tuple|sum|max|min|sorted|round|abs|type|enumerate|zip|map|filter|isinstance|open|reversed|any|all)\\b(?=\\s*\\()`, 'g'), cls: ['c', 's', 'n', 'k', 'b']},
  cpp: {re: new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$))|(${STR})|(${NUM})|(#\\s*\\w+|\\b(?:auto|bool|break|case|char|class|const|continue|default|delete|do|double|else|enum|false|float|for|if|int|long|namespace|new|nullptr|private|public|return|short|signed|sizeof|static|struct|switch|this|true|unsigned|using|void|while)\\b)|\\b(std|cout|cin|endl|string|vector|getline|size|push_back|sort|begin|end|max|min|swap|to_string|stoi|printf)\\b`, 'g'), cls: ['c', 's', 'n', 'k', 'b']},
  java: {re: new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$))|(${STR})|(${NUM})|\\b(abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|false|final|finally|float|for|if|implements|import|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|true|try|var|void|while)\\b|\\b(String|System|Scanner|Math|ArrayList|Arrays|Collections|StringBuilder|Integer|Double|List|out|println|print|printf)\\b`, 'g'), cls: ['c', 's', 'n', 'k', 'b']},
  bash: {re: new RegExp(`((?:^|(?<=\\s))#[^\\n]*)|(${STR})|(\\$\\{[^}\\n]*\\}?|\\$\\(\\(?|\\$[\\w?#@!$*-]|\\b\\d+\\b)|\\b(if|then|elif|else|fi|for|in|do|done|while|until|case|esac|function|return|exit|break|continue)\\b|(?:^|(?<=[\\s|;&(]))(echo|printf|cd|ls|pwd|mkdir|rmdir|touch|rm|cp|mv|cat|head|tail|wc|grep|sort|uniq|cut|tr|tee|find|chmod|seq|read|export|unset|test|source|bash|date|whoami|clear|history|basename|dirname|sleep)\\b`, 'gm'), cls: ['c', 's', 'n', 'k', 'b']},
 };
 function hl(code, lg = 'python') {
  const {re, cls} = HL[lg] || HL.python;
  let out = '', i = 0;
  re.lastIndex = 0;
  code.replace(re, (m, ...g) => {
   const at = g[cls.length];
   if (typeof at !== 'number' || !m) return m;
   out += esc(code.slice(i, at));
   const k = cls.find((_, j) => g[j] != null);
   out += k ? `<span class="pg-${k}">${esc(m)}</span>` : esc(m);
   i = at + m.length; return m;
  });
  return out + esc(code.slice(i)) + '\n';
 }
 const gutter = code => Array.from({length: code.split('\n').length}, (_, i) => i + 1).join('\n');
 const LANG_LABEL = {python: 'Python', cpp: 'C++', java: 'Java', bash: 'Bash'};
 function editor(key, code, {rows = 4, readonly = false, lg = 'python'} = {}) {
  return `<div class="pg-editor${readonly ? ' is-readonly' : ''}" data-key="${esc(key)}" data-lang="${lg}" style="--rows:${rows}">
   <pre class="pg-gutter" aria-hidden="true">${gutter(code)}</pre>
   <div class="pg-code"><pre class="pg-hl" aria-hidden="true"><code>${hl(code, lg)}</code></pre>
    <textarea class="pg-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Código ${LANG_LABEL[lg]}" ${readonly ? 'readonly' : ''}>${esc(code)}</textarea></div></div>`;
 }
 function sync(ta) {
  const ed = ta.closest('.pg-editor'), code = ta.value;
  ed.querySelector('.pg-hl code').innerHTML = hl(code, ed.dataset.lang);
  ed.querySelector('.pg-gutter').textContent = gutter(code);
  ed.querySelector('.pg-hl').scrollLeft = ta.scrollLeft;
 }
 function insert(ta, text) {
  ta.focus();
  if (!document.execCommand?.('insertText', false, text)) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', {bubbles: true})); }
 }
 const OPENS = {python: /:\s*(#.*)?$/, cpp: /\{\s*(\/\/.*)?$/, java: /\{\s*(\/\/.*)?$/, bash: /(\bthen|\bdo|\belse|\{)\s*(#.*)?$/};
 function onKey(e) {
  const ta = e.target;
  if (ta.classList?.contains('pg-term-in')) return termKey(e);
  if (!ta.classList?.contains('pg-ta') || ta.readOnly) return;
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); ta.closest('[data-pg-unit]')?.querySelector('[data-pg="run"]')?.click(); return; }
  const lg = ta.closest('.pg-editor').dataset.lang;
  const v = ta.value, s = ta.selectionStart, end = ta.selectionEnd, lineStart = v.lastIndexOf('\n', s - 1) + 1;
  if (e.key === 'Tab') {
   e.preventDefault();
   if (s === end && !e.shiftKey) return insert(ta, '    ');
   const blockEnd = v.indexOf('\n', end - (end > s && v[end - 1] === '\n' ? 1 : 0)); const stop = blockEnd < 0 ? v.length : blockEnd;
   const block = v.slice(lineStart, stop);
   const changed = e.shiftKey ? block.replace(/^ {1,4}/gm, '') : block.replace(/^/gm, '    ');
   ta.setSelectionRange(lineStart, stop); insert(ta, changed); ta.setSelectionRange(lineStart, lineStart + changed.length); return;
  }
  if (e.key === 'Enter' && !e.shiftKey && s === end) {
   e.preventDefault();
   const line = v.slice(lineStart, s), base = line.match(/^ */)[0], open = OPENS[lg]?.test(line);
   if (open && lg !== 'python' && lg !== 'bash' && v[s] === '}') { insert(ta, '\n' + base + '    ' + '\n' + base); const p = ta.selectionStart - base.length - 1; return ta.setSelectionRange(p, p); }
   return insert(ta, '\n' + base + (open ? '    ' : ''));
  }
  if (e.key === '}' && (lg === 'cpp' || lg === 'java') && s === end) {
   const before = v.slice(lineStart, s);
   if (/^ {4,}$/.test(before)) { e.preventDefault(); ta.setSelectionRange(s - 4, s); return insert(ta, '}'); }
  }
  if (e.key === 'Backspace' && s === end && s > lineStart) {
   const before = v.slice(lineStart, s);
   if (/^ +$/.test(before) && before.length % 4 === 0) { e.preventDefault(); ta.setSelectionRange(s - 4, s); insert(ta, ''); }
  }
 }

 /* ---------- resultado ---------- */
 function resultHTML(r, withTests) {
  if (!r) return '';
  if (r.timeout) return `<div class="pg-result is-bad"><p>${esc(U('timeout'))}</p></div>`;
  if (r.falha) return `<div class="pg-result is-bad"><p>${esc(U(r.cloud ? 'cloudFail' : 'loadFail'))}</p><small>${esc(r.falha)}</small></div>`;
  let h = '';
  if (!r.semSaida) h += `<div class="pg-console"><span class="pg-console-label">${U('output')}</span><pre>${r.saida ? esc(r.saida) : r.stderr ? '' : `<i>${esc(U('noOutput'))}</i>`}${r.stderr ? `<span class="pg-err">${esc(r.stderr)}</span>` : ''}</pre></div>`;
  if (r.erro) h += `<div class="pg-result is-bad"><p><b>${r.erro.linha ? `${U('errLine')} ${r.erro.linha}` : U('err')} · ${esc(r.erro.tipo)}</b></p><p class="pg-mono">${esc(r.erro.mensagem)}</p>${r.erro.dica ? `<p>${esc(r.erro.dica)}</p>` : ''}${r.erro.completo && r.erro.completo !== r.erro.mensagem ? `<details><summary>${U('showAll')}</summary><pre class="pg-mono">${esc(r.erro.completo)}</pre></details>` : ''}</div>`;
  if (withTests && r.testes || withTests && r.testesParados) {
   if (r.testesParados) h += `<p class="pg-muted">${esc(U(r.saida === undefined || r.semSaida ? 'stopped' : 'stoppedPy'))}</p>`;
   else {
    const ok = r.testes.filter(t => t.ok).length, all = ok === r.testes.length;
    h += `<div class="pg-tests ${all ? 'is-ok' : ''}"><p><b>${all ? esc(U('allPass')) : `${ok} ${U('of')} ${r.testes.length} ${U('passed')}`}</b></p><ul>${r.testes.map(t => `<li class="${t.ok ? 'is-ok' : 'is-bad'}"><span aria-hidden="true">${t.ok ? '✓' : '✗'}</span> ${esc(t.nome)}${t.detalhe ? `<small>${esc(t.detalhe)}</small>` : ''}</li>`).join('')}</ul></div>`;
   }
  }
  return h;
 }
 const testsFor = list => list.map(([nome, expr]) => [T(nome), expr]);

 /* ---------- telas ---------- */
 let view = {name: 'home'};
 const results = {};
 const cur = () => trackById(st.track);
 function status(t = cur()) {
  if (t.lang === 'python') return `<span class="pg-status" data-pg-status="py" data-state="${py}">${esc(U(STATUS_TEXT.py[py]))}</span>`;
  if (t.lang === 'bash') return `<span class="pg-status" data-state="ready">${esc(U('shReady'))}</span>`;
  return `<span class="pg-status" data-pg-status="cc" data-state="${cc}">${esc(U(STATUS_TEXT.cc[cc]))}</span>`;
 }

 function home() {
  const t = cur(), lessons = t.lessons, allEx = t.allEx;
  const done = allEx.filter(e => st.done[e.id]).length;
  const next = lessons.find(l => l.id === st.lastBy[t.id]) || lessons.find(l => !lessonDone(l)) || lessons[0];
  return `<header class="pg-hero panel" data-track="${t.id}"><div>
    <p class="aula-overline">${U('area')}</p><h1 id="progTitle" tabindex="-1">${esc(T(t.title))}</h1><p>${esc(T(t.sub))}</p></div>
   <div class="pg-hero-side"><div class="pg-progress"><b>${done}<small>/${allEx.length}</small></b><span>${U('exercises')} ${U('done')}</span><i style="--p:${allEx.length ? done / allEx.length : 0}"></i></div>
    <div class="pg-actions"><button class="primary" data-pg="lesson" data-id="${next.id}">${done || st.lastBy[t.id] ? U('cont') : U('start')}: ${esc(T(next.title))} →</button><button class="outline" data-pg="lab">${U('lab')}</button></div>${status(t)}</div></header>
   ${t.modules.map((m, mi) => `<section class="pg-module"><h2><span>${mi + 1}</span>${esc(T(m.title))}</h2><ol class="pg-lessons">${m.lessons.map(l => {
    const n = lessons.findIndex(x => x.id === l.id) + 1, k = l.exercises.filter(e => st.done[e.id]).length;
    return `<li><button data-pg="lesson" data-id="${l.id}" class="${k === l.exercises.length ? 'is-done' : ''}"><span class="pg-num">${n}</span><span class="pg-ltitle">${esc(T(l.title))}</span><span class="pg-dots" aria-label="${k}/${l.exercises.length}">${l.exercises.map(e => `<i class="${st.done[e.id] ? 'on' : ''}"></i>`).join('')}</span></button></li>`; }).join('')}</ol></section>`).join('')}
   ${t.projects?.length ? `<section class="pg-module"><h2><span>★</span>${U('projects')}</h2><div class="pg-projects">${t.projects.map(p => { const s = st.proj[p.id]?.step || 0, total = p.steps.length, fin = st.proj[p.id]?.done;
    return `<button class="pg-project" data-pg="project" data-id="${p.id}"><strong>${esc(T(p.title))}</strong><small>${esc(T(p.detail))}</small><span class="pg-steps">${p.steps.map((_, i) => `<i class="${fin || i < s ? 'on' : ''}"></i>`).join('')}<em>${fin ? total : s}/${total} ${U('steps')}</em></span></button>`; }).join('')}</div></section>` : ''}
   ${globalThis.FurgAulas?.section('programacao', lang()) || ''}`;
 }

 function mindmap(map) {
  return `<section class="pg-map" aria-label="${U('map')}"><h3>${U('map')}</h3><div class="pg-map-grid"><div class="pg-map-center">${esc(T(map.center))}</div>
   ${map.branches.map(([label, leaves], i) => `<div class="pg-map-branch b${i}"><strong>${esc(T(label))}</strong><ul>${leaves.map(x => `<li>${esc(T(x))}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
 }
 function runUnit(key, code, t, {input = null, rows, tests = false, extra = '', walk = false} = {}) {
  const r = results[key];
  if (walk) extra = walkBtn(key) + extra;
  return `<div class="pg-unit" data-pg-unit="${esc(key)}" data-track="${t.id}">${editor(key, code, {rows, lg: t.lang})}
   ${input != null ? `<label class="pg-input"><span>${U('input')} <small>${U('inputHelp')[t.lang]}</small></span><textarea data-pg-input="${esc(key)}" rows="${Math.max(1, Math.min(4, String(input).split('\n').length))}" spellcheck="false">${esc(input)}</textarea></label>` : ''}
   <div class="pg-bar"><button class="pg-run" data-pg="run" data-key="${esc(key)}"><span aria-hidden="true">▶</span> ${U('run')}</button>${tests ? `<button class="pg-test" data-pg="test" data-key="${esc(key)}"><span aria-hidden="true">✓</span> ${U('test')}</button>` : ''}${extra}</div>
   <div class="pg-out" aria-live="polite">${r ? resultHTML(r, tests) : ''}</div></div>`;
 }
 const walkBtn = key => `<button class="pg-walk-btn" data-pg="walk" data-key="${esc(key)}"><span aria-hidden="true">⏵⏵</span> ${U('walk')}</button>`;
 const exKey = e => 'ex:' + e.id;
 function exerciseCard(e, i) {
  const t = e.track, key = exKey(e), code = st.code[key] ?? e.starter, open = view.open || {};
  const hasInput = e.input != null || (t.lang !== 'python' && t.lang !== 'bash' && e.tests.some(x => x.in != null));
  const inp = hasInput ? (st.input[key] ?? e.input ?? '') : null;
  return `<article class="pg-ex panel ${st.done[e.id] ? 'is-done' : ''}" id="pg-${e.id}"><header><span class="pg-exn">${i + 1}</span><h4>${esc(T(e.title))}</h4>${st.done[e.id] ? '<span class="pg-badge">✓</span>' : ''}</header>
   <p>${esc(T(e.prompt))}</p>
   ${runUnit(key, code, t, {input: inp, rows: Math.max(3, code.split('\n').length + 1), tests: true, extra: `<span class="pg-spacer"></span><button class="quiet" data-pg="hint" data-id="${e.id}">${U('hint')}</button><button class="quiet" data-pg="sol" data-id="${e.id}">${U('solution')}</button><button class="quiet" data-pg="reset" data-key="${key}" data-id="${e.id}" aria-label="${U('reset')}" title="${U('reset')}">↺</button>`})}
   ${open['hint:' + e.id] ? `<p class="pg-hint">💡 ${esc(T(e.hint))}</p>` : ''}
   ${open['sol:' + e.id] ? `<div class="pg-sol">${editor('sol:' + e.id, e.solution, {rows: e.solution.split('\n').length, readonly: true, lg: t.lang})}<div class="pg-bar">${walkBtn('sol:' + e.id)}<button class="outline" data-pg="usesol" data-id="${e.id}">${U('useSol')}</button></div></div>` : ''}
  </article>`;
 }
 function lessonView(l) {
  const t = l.track, lessons = t.lessons, idx = lessons.findIndex(x => x.id === l.id), prev = lessons[idx - 1], next = lessons[idx + 1];
  let bi = 0;
  const exs = t.allEx.filter(e => l.exercises.some(x => x.id === e.id));
  return `<nav class="pg-top"><button class="quiet" data-pg="home">← ${U('back')}</button><span>${esc(t.name)} · ${esc(T(l.module.title))} · ${U('lesson')} ${idx + 1} ${U('of')} ${lessons.length}</span>${status(t)}</nav>
   <header class="pg-lesson-head"><h2 id="progTitle" tabindex="-1">${esc(T(l.title))}</h2><p>${esc(T(l.lead))}</p></header>
   <div class="pg-blocks">${l.blocks.map(b => b.code != null ? runUnit(`blk:${l.id}:${bi++}`, b.code, t, {input: b.input ?? null, rows: b.code.split('\n').length, walk: true}) : `<p class="pg-text">${esc(T(b.t))}</p>`).join('')}</div>
   ${mindmap(l.map)}
   <h3 class="pg-h3">${U('ex')}</h3><div class="pg-exs">${exs.map(exerciseCard).join('')}</div>
   <nav class="pg-pager">${prev ? `<button class="outline" data-pg="lesson" data-id="${prev.id}">← ${esc(T(prev.title))}</button>` : '<span></span>'}${next ? `<button class="primary" data-pg="lesson" data-id="${next.id}">${esc(T(next.title))} →</button>` : ''}</nav>`;
 }
 function projectView(p) {
  const t = trackById('python'), ps = st.proj[p.id] ||= {step: 0, done: false}, key = 'proj:' + p.id, code = st.code[key] ?? p.starter;
  const c = Math.min(ps.step, p.steps.length - 1), s = p.steps[c];
  return `<nav class="pg-top"><button class="quiet" data-pg="home">← ${U('back')}</button><span>${U('projects')}</span>${status(t)}</nav>
   <header class="pg-lesson-head"><h2 id="progTitle" tabindex="-1">${esc(T(p.title))}</h2><p>${esc(T(p.detail))}</p></header>
   <ol class="pg-stepper">${p.steps.map((x, i) => `<li class="${ps.done || i < ps.step ? 'is-done' : i === c ? 'is-current' : 'is-locked'}"><span>${ps.done || i < ps.step ? '✓' : i + 1}</span>${esc(T(x.title))}</li>`).join('')}</ol>
   <article class="pg-ex panel">${ps.done ? `<p class="pg-win">🎉 ${U('projDone')}</p>` : `<header><span class="pg-exn">${c + 1}</span><h4>${U('step')} ${c + 1} · ${esc(T(s.title))}</h4></header><p>${esc(T(s.prompt))}</p>`}
    ${view.flash ? `<p class="pg-win">${esc(view.flash)}</p>` : ''}
    ${runUnit(key, code, t, {rows: Math.max(8, code.split('\n').length + 1), tests: !ps.done, extra: `<span class="pg-spacer"></span>${ps.done ? `<button class="quiet" data-pg="sol" data-id="${p.id}">${U('solution')}</button>` : ''}<button class="quiet" data-pg="reset" data-key="${key}" aria-label="${U('reset')}" title="${U('reset')}">↺</button>`})}
    ${ps.done && (view.open || {})['sol:' + p.id] ? `<div class="pg-sol">${editor('sol:' + p.id, p.solution, {rows: p.solution.split('\n').length, readonly: true})}</div>` : ''}
   </article>`;
 }
 function labView() {
  const t = cur();
  if (t.lang === 'bash') return termView(t);
  const key = labKey(t), code = st.code[key] ?? t.lab, inp = st.input[key] ?? t.labInput ?? '';
  return `<nav class="pg-top"><button class="quiet" data-pg="home">← ${U('back')}</button><span>${esc(t.name)} · ${U('lab')}</span>${status(t)}</nav>
   <header class="pg-lesson-head"><h2 id="progTitle" tabindex="-1">${U('lab')} ${esc(t.name)}</h2><p>${U('labIntro')} <span class="pg-muted">${U('shortcut')}.</span></p></header>
   ${runUnit(key, code, t, {input: inp, rows: Math.max(14, code.split('\n').length + 2), extra: `<span class="pg-spacer"></span><button class="quiet" data-pg="download" data-key="${key}">${U('download')} ${FILE[t.lang].replace(/^[^.]*/, '')}</button><button class="quiet" data-pg="reset" data-key="${key}">${U('clear')}</button>`})}`;
 }

 /* ---------- laboratório do terminal ---------- */
 let term = null;
 function termState(t) {
  if (term) return term;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SHELL_KEY)) || {}; } catch {}
  const fs = (saved.fs && SH().fromJSON(saved.fs)) || SH().seedFS(t.seed.files, t.seed.dirs);
  const sh = new (SH().Shell)({fs, cwd: typeof saved.cwd === 'string' && fs.get(saved.cwd)?.t === 'd' ? saved.cwd : SH().HOME});
  sh.history = Array.isArray(saved.hist) ? saved.hist.slice(-200) : [];
  term = {sh, lines: [], hpos: sh.history.length, draft: ''};
  return term;
 }
 function termSave() { const {sh} = term; try { localStorage.setItem(SHELL_KEY, JSON.stringify({fs: sh.fs.json(), cwd: sh.cwd, hist: sh.history.slice(-200)})); } catch {} }
 const termScreen = () => term.lines.map(x => x.cmd != null ? `<span class="pg-term-ps">${esc(x.ps)}</span>${esc(x.cmd)}\n` : x.err ? `<span class="pg-err">${esc(x.err)}</span>` : esc(x.out)).join('');
 function termView(t) {
  const s = termState(t);
  return `<nav class="pg-top"><button class="quiet" data-pg="home">← ${U('back')}</button><span>${esc(t.name)} · ${U('lab')}</span>${status(t)}</nav>
   <header class="pg-lesson-head"><h2 id="progTitle" tabindex="-1">${U('lab')} ${esc(t.name)}</h2><p>${U('termIntro')} <span class="pg-muted">${U('termHelp')}.</span></p></header>
   <div class="pg-term" data-pg="termfocus"><pre class="pg-term-screen" id="pgTermScreen">${termScreen()}</pre>
    <div class="pg-term-line"><label class="pg-term-ps" for="pgTermIn" id="pgTermPs">${esc(SH().prompt(s.sh))}</label><input id="pgTermIn" class="pg-term-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Comando"></div></div>
   <div class="pg-bar"><span class="pg-spacer"></span><button class="quiet" data-pg="termclear">${U('clear')}</button><button class="quiet" data-pg="termreset">${U('termReset')}</button></div>`;
 }
 function termPaint(focus = true) {
  const scr = $('pgTermScreen'); if (!scr) return;
  scr.innerHTML = termScreen(); $('pgTermPs').textContent = SH().prompt(term.sh);
  scr.scrollTop = scr.scrollHeight; scr.closest('.pg-term').scrollIntoView({block: 'nearest'});
  if (focus) $('pgTermIn').focus({preventScroll: true});
 }
 function termExec(cmd) {
  const {sh} = term;
  term.lines.push({ps: SH().prompt(sh), cmd});
  if (cmd.trim()) {
   if (sh.history[sh.history.length - 1] !== cmd) sh.history.push(cmd);
   const r = shellRun(sh, cmd, true);
   if (r.clear) term.lines = [];
   if (r.stdout) term.lines.push({out: r.stdout});
   if (r.stderr) term.lines.push({err: r.stderr});
   if (term.lines.length > 400) term.lines = term.lines.slice(-400);
  }
  term.hpos = sh.history.length; term.draft = '';
  termSave(); termPaint();
 }
 function termComplete(inp) {
  const {sh} = term, v = inp.value.slice(0, inp.selectionStart), rest = inp.value.slice(inp.selectionStart);
  const word = v.match(/[^\s|;&<>]*$/)[0], slash = word.lastIndexOf('/');
  const dirPart = slash >= 0 ? word.slice(0, slash + 1) : '', prefix = word.slice(slash + 1);
  const first = !/\S\s/.test(v.trimStart()) && !dirPart;
  let names = [];
  if (first) names = SH().commands.filter(c => c.startsWith(prefix) && /^[a-z]/.test(c));
  const node = sh.node(dirPart ? dirPart.replace(/^~(?=\/|$)/, SH().HOME) : '.');
  if (node?.t === 'd') names = names.concat(Object.keys(node.c).filter(n => n.startsWith(prefix) && (prefix.startsWith('.') || !n.startsWith('.'))).map(n => n + (node.c[n].t === 'd' ? '/' : '')));
  names = [...new Set(names)].sort();
  if (!names.length) return;
  let common = names[0]; for (const n of names) while (!n.startsWith(common)) common = common.slice(0, -1);
  const add = names.length === 1 ? names[0] + (names[0].endsWith('/') ? '' : ' ') : common;
  if (add.length > prefix.length) { const nv = v.slice(0, v.length - prefix.length) + add; inp.value = nv + rest; inp.setSelectionRange(nv.length, nv.length); }
  else { term.lines.push({ps: SH().prompt(sh), cmd: inp.value}, {out: names.join('  ') + '\n'}); termPaint(); }
 }
 function termKey(e) {
  const inp = e.target, {sh} = term;
  if (e.key === 'Enter') { e.preventDefault(); const c = inp.value; inp.value = ''; return termExec(c); }
  if (e.key === 'Tab') { e.preventDefault(); return termComplete(inp); }
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
   e.preventDefault();
   if (term.hpos === sh.history.length) term.draft = inp.value;
   term.hpos = Math.max(0, Math.min(sh.history.length, term.hpos + (e.key === 'ArrowUp' ? -1 : 1)));
   inp.value = term.hpos === sh.history.length ? term.draft : sh.history[term.hpos];
   const n = inp.value.length; requestAnimationFrame(() => inp.setSelectionRange(n, n)); return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') { e.preventDefault(); term.lines = []; return termPaint(); }
  if (e.ctrlKey && e.key.toLowerCase() === 'c') { if (inp.selectionStart !== inp.selectionEnd) return; e.preventDefault(); term.lines.push({ps: SH().prompt(sh), cmd: inp.value + '^C'}); inp.value = ''; return termPaint(); }
 }

 /* ---------- dicionário ---------- */
 const PD = () => globalThis.FURG_PROG_DICT || {};
 const dictTrack = () => trackById(st.dictLang || st.track);
 let dq = '';
 const dictOpen = new Set();
 const fold = x => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
 function dictFind(lg, q) {
  const list = (PD()[lg] || []).map((e, i) => ({e, i}));
  if (!q) return list;
  const f = fold(q);
  const score = ({e}) => { const n = fold(e.n); if (n === f || n.split(/[\s()]+/).includes(f)) return 0; if (n.includes(f)) return 1; if ((e.k || []).some(k => fold(k).includes(f))) return 2; if (fold(e.c).includes(f)) return 3; if (fold(e.s[0] + ' ' + e.s[1]).includes(f)) return 4; return 9; };
  return list.map(x => [score(x), x]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].e.l - b[1].e.l).map(x => x[1]);
 }
 function dictEntry(t, {e, i}) {
  const key = `dic:${t.lang}:${i}`, open = dictOpen.has(key), sum = e.s[lang() === 'en' ? 1 : 0];
  return `<li class="pg-dict-item${open ? ' is-open' : ''}"><button class="pg-dict-head" data-pg="dopen" data-key="${key}" aria-expanded="${open}"><code>${esc(e.n)}</code><span class="pg-dict-cat">${esc(e.c)}</span><span class="pg-dict-sum">${esc(sum.split(/(?<=[.!?])\s/)[0])}</span></button>
   ${open ? `<div class="pg-dict-body"><p>${esc(sum)}</p>${e.f ? `<ul class="pg-dict-flags">${Object.entries(e.f).map(([f, d]) => `<li><code>${esc(f)}</code> ${esc(d[lang() === 'en' ? 1 : 0])}</li>`).join('')}</ul>` : ''}
    ${runUnit(key, e.x, t, {input: e.input ?? null, rows: e.x.split('\n').length, walk: true})}</div>` : ''}</li>`;
 }
 function dictResults() {
  const t = dictTrack(), list = dictFind(t.lang, dq.trim());
  if (dq.trim()) {
   const others = TRACKS.filter(x => x.id !== t.id).map(x => [x, dictFind(x.lang, dq.trim()).length]).filter(x => x[1]);
   return `<p class="pg-muted" role="status">${list.length} ${list.length === 1 ? U('found') : U('founds')}${others.length ? ` · ${U('alsoIn')}: ${others.map(([x, n]) => `<button class="pg-link" data-pg="dlang" data-id="${x.id}">${esc(x.name)} (${n})</button>`).join(' ')}` : ''}</p>
    ${list.length ? `<ol class="pg-dict-list">${list.map(x => dictEntry(t, x)).join('')}</ol>` : `<p>${U('none')}</p>`}`;
  }
  return [1, 2].map(l => { const part = list.filter(x => x.e.l === l); return `<section class="pg-dict-sec"><h3>${U(l === 1 ? 'essentials' : 'general')} <small>${part.length}</small></h3><p class="pg-muted">${U(l === 1 ? 'essentialsSub' : 'generalSub')}</p><ol class="pg-dict-list">${part.map(x => dictEntry(t, x)).join('')}</ol></section>`; }).join('');
 }
 function dictView() {
  const t = dictTrack();
  return `<nav class="pg-top"><button class="quiet" data-pg="home">← ${U('back')}</button><span>${U('dict')}</span>${status(t)}</nav>
   <header class="pg-lesson-head"><h2 id="progTitle" tabindex="-1">${U('dict')}</h2><p>${U('dictSub')}</p></header>
   <div class="pg-dict-tools"><div class="pg-seg" role="group" aria-label="${U('tracks')}">${TRACKS.map(x => `<button data-pg="dlang" data-id="${x.id}" data-track="${x.id}" aria-pressed="${x.id === t.id}"><span aria-hidden="true">${esc(x.icon)}</span> ${esc(x.name)}</button>`).join('')}</div>
    <label class="pg-dict-search"><span aria-hidden="true">⌕</span><input id="pgDictQ" type="search" autocomplete="off" spellcheck="false" placeholder="${U('dictSearch')}" value="${esc(dq)}" aria-label="${U('dictSearch')}"></label></div>
   <div id="pgDictResults" data-track="${t.id}">${dictResults()}</div>`;
 }
 function dictEntryOf(key) { const [, lg, i] = key.split(':'); return {lg, e: PD()[lg]?.[Number(i)]}; }

 /* ---------- passo a passo: digita uma linha por vez e explica num cartão ---------- */
 const walks = new Map();
 const calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const edOf = key => document.querySelector(`.pg-editor[data-key="${CSS.escape(key)}"]`);
 function notesOf(key) { const m = /^blk:(.+):(\d+)$/.exec(key); if (!m) return null; const l = lessonById.get(m[1]); return l?.blocks.filter(b => b.code != null)[Number(m[2])]?.notes || null; }
 function explain(w) { w.expl = globalThis.FurgExplain ? FurgExplain.lines(w.lg, w.src, lang(), notesOf(w.key)) : w.lines.map(l => ({blank: !l.trim(), head: '', notes: []})); }
 const nextIdx = (w, from) => { for (let j = from + 1; j < w.lines.length; j++) if (!w.expl[j].blank) return j; return -1; };
 const prevIdx = (w, from) => { for (let j = from - 1; j >= 0; j--) if (!w.expl[j].blank) return j; return -1; };
 function walkStart(key) {
  const ed = edOf(key); if (!ed) return;
  walkStop(key, false);
  const src = ed.querySelector('.pg-ta').value, w = {key, lg: ed.dataset.lang, src, lines: src.split('\n'), i: -1, typed: 0, playing: true, done: false, timer: 0};
  explain(w); walks.set(key, w); mount(w); stepTo(w, nextIdx(w, -1));
 }
 function walkStop(key, repaint = true) { const w = walks.get(key); if (!w) return; clearTimeout(w.timer); walks.delete(key); if (repaint) { const ed = edOf(key); ed?.classList.remove('is-walking'); ed?.parentElement.querySelector(`.pg-walk[data-walk="${CSS.escape(key)}"]`)?.remove(); ed?.querySelector('.pg-ta')?.focus({preventScroll: true}); } }
 function mount(w) {
  const ed = edOf(w.key); if (!ed) return false;
  ed.classList.add('is-walking');
  let box = ed.parentElement.querySelector(`.pg-walk[data-walk="${CSS.escape(w.key)}"]`);
  if (!box) { box = document.createElement('div'); box.className = 'pg-walk'; box.dataset.walk = w.key; box.setAttribute('role', 'region'); box.setAttribute('aria-label', U('walk')); ed.after(box); }
  paint(w); return true;
 }
 function stepTo(w, j, {type = true} = {}) {
  clearTimeout(w.timer);
  if (j < 0) { w.done = true; w.playing = false; w.card = true; return paint(w); }
  w.i = j; w.done = false; w.card = false;
  const line = w.lines[j], indent = line.match(/^\s*/)[0].length;
  w.typed = type && !calm() ? indent : line.length;
  paint(w);
  if (w.typed < line.length) tick(w); else typed(w);
 }
 function tick(w) {
  const line = w.lines[w.i], per = Math.max(14, Math.min(42, 1200 / Math.max(1, line.trim().length)));
  w.timer = setTimeout(() => { w.typed++; paintLine(w); if (w.typed < line.length) tick(w); else typed(w); }, per);
 }
 function typed(w) {
  w.card = true; paint(w);
  if (!w.playing) return;
  const e = w.expl[w.i], words = (e.head + ' ' + e.notes.join(' ')).replace(/<[^>]+>/g, '').split(/\s+/).length;
  w.timer = setTimeout(() => stepTo(w, nextIdx(w, w.i)), Math.min(11000, 1600 + words * 260));
 }
 const ordinal = w => w.expl.slice(0, w.i + 1).filter(x => !x.blank).length, total = w => w.expl.filter(x => !x.blank).length;
 function lineHTML(w, j) {
  const txt = j === w.i && !w.done ? w.lines[j].slice(0, w.typed) : w.lines[j];
  return hl(txt, w.lg).replace(/\n$/, '') + (j === w.i && !w.done && w.typed < w.lines[j].length ? '<span class="pg-caret" aria-hidden="true"></span>' : '');
 }
 function paintLine(w) { const el = document.querySelector(`.pg-walk[data-walk="${CSS.escape(w.key)}"] li[data-ln="${w.i}"] .pg-wcode`); if (el) el.innerHTML = lineHTML(w, w.i); }
 function paint(w) {
  const box = document.querySelector(`.pg-walk[data-walk="${CSS.escape(w.key)}"]`); if (!box) return;
  const last = w.done ? w.lines.length - 1 : w.i, k = esc(w.key);
  let rows = '';
  for (let j = 0; j <= last; j++) {
   const cur = j === w.i;
   rows += `<li data-ln="${j}" class="${cur ? 'is-current' : ''}${w.expl[j].blank ? ' is-blank' : ''}">${w.expl[j].blank ? '<span class="pg-wn"></span><code class="pg-wcode"> </code>' : `<button class="pg-wn" data-pg="wline" data-key="${k}" data-ln="${j}" aria-label="${U('walkLine')} ${j + 1}">${j + 1}</button><code class="pg-wcode">${lineHTML(w, j)}</code>`}</li>`;
   if (cur && w.card && !w.expl[j].blank) { const e = w.expl[j]; rows += `<li class="pg-wcard" aria-live="polite"><p>${e.head}</p>${e.notes.length ? `<ul>${e.notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}${w.done ? `<p class="pg-wend">${U('walkEnd')}</p>` : ''}</li>`; }
  }
  box.innerHTML = `<div class="pg-walk-bar"><span class="pg-walk-count">${U('walkLine')} ${Math.max(1, ordinal(w))} ${U('walkOf')} ${total(w)}</span><span class="pg-spacer"></span>
   <button class="quiet" data-pg="wprev" data-key="${k}" aria-label="${U('prevLine')}" title="${U('prevLine')}" ${prevIdx(w, w.i) < 0 ? 'disabled' : ''}>◀</button>
   ${w.done ? `<button class="outline" data-pg="wrestart" data-key="${k}">↺ ${U('restart')}</button>` : `<button class="outline" data-pg="wplay" data-key="${k}">${w.playing ? `❚❚ ${U('pause')}` : `▶ ${U('play')}`}</button>`}
   <button class="quiet" data-pg="wnext" data-key="${k}" aria-label="${U('nextLine')}" title="${U('nextLine')}" ${w.done ? 'disabled' : ''}>▶</button>
   <button class="quiet" data-pg="wexit" data-key="${k}">${U('fullCode')}</button></div>
   <ol class="pg-walk-code">${rows}</ol>`;
 }
 function walkAction(a, key, ln) {
  const w = walks.get(key); if (!w) return;
  if (a === 'wexit') return walkStop(key);
  if (a === 'wplay') { w.playing = !w.playing; if (w.playing) { if (w.card) stepTo(w, nextIdx(w, w.i)); else tick(w); } else { clearTimeout(w.timer); paint(w); } return; }
  if (a === 'wnext') { w.playing = false; if (!w.card) { clearTimeout(w.timer); w.typed = w.lines[w.i].length; return typed(w); } return stepTo(w, nextIdx(w, w.i)); }
  if (a === 'wprev') { w.playing = false; const j = prevIdx(w, w.i); if (j >= 0) stepTo(w, j, {type: false}); return; }
  if (a === 'wline') { w.playing = false; return stepTo(w, Number(ln), {type: false}); }
  if (a === 'wrestart') { w.playing = true; return stepTo(w, nextIdx(w, -1)); }
 }
 function remountWalks() {
  for (const [key, w] of walks) { clearTimeout(w.timer); w.playing = false; if (!edOf(key)) { walks.delete(key); continue; } explain(w); if (!w.done) { w.typed = w.lines[w.i]?.length || 0; w.card = true; } mount(w); }
 }

 const TAB_TRACK = {python: 'python', cpp: 'cpp', java: 'java', terminal: 'bash'};
 const tabOf = v => v.name === 'lab' ? 'laboratorio' : v.name === 'dict' ? 'dicionario' : v.name === 'project' ? 'python' : ({bash: 'terminal'}[v.name === 'lesson' ? lessonById.get(v.id)?.track.id : cur().id] || (v.name === 'lesson' ? lessonById.get(v.id)?.track.id : cur().id));
 function render(focus = false) {
  const root = $('progRoot'); if (!root) return;
  for (const w of walks.values()) clearTimeout(w.timer);
  const v = view, l = v.name === 'lesson' ? lessonById.get(v.id) || cur().lessons[0] : null;
  const html = l ? lessonView(l) : v.name === 'project' ? projectView(D.projects.find(p => p.id === v.id)) : v.name === 'lab' ? labView() : v.name === 'dict' ? dictView() : home();
  root.innerHTML = `<div class="pg-wrap" data-track="${l ? l.track.id : v.name === 'dict' ? dictTrack().id : cur().id}" lang="${lang() === 'en' ? 'en' : 'pt-BR'}">${html}</div>`;
  remountWalks();
  if (v.name === 'lab' && cur().lang === 'bash') { const scr = $('pgTermScreen'); scr.scrollTop = scr.scrollHeight; }
  if (focus) { root.querySelector('#progTitle')?.focus({preventScroll: true}); window.scrollTo({top: 0}); }
  globalThis.FurgStudyAreas?.syncApp('programacao', tabOf(v));
 }
 const go = v => {
  view = v;
  if (v.name === 'lesson') { const l = lessonById.get(v.id); if (l) { st.track = l.track.id; st.lastBy[l.track.id] = l.id; } save(); }
  if (v.name === 'project') { st.track = 'python'; save(); }
  render(true);
 };

 /* ---------- ações ---------- */
 function codeOf(key) { return document.querySelector(`.pg-editor[data-key="${CSS.escape(key)}"] .pg-ta`)?.value ?? ''; }
 function inputText(key) { const t = document.querySelector(`[data-pg-input="${CSS.escape(key)}"]`); return t ? t.value.replace(/\r/g, '') : ''; }
 function testsOfKey(key) {
  if (key.startsWith('ex:')) { const e = exById.get(key.slice(3)); return e.track.lang === 'python' ? testsFor(e.tests) : e.tests; }
  if (key.startsWith('proj:')) { const p = D.projects.find(x => 'proj:' + x.id === key), ps = st.proj[p.id]; return testsFor(p.steps.slice(0, Math.min(ps.step, p.steps.length - 1) + 1).flatMap(s => s.tests)); }
  return null;
 }
 async function execute(key, withTests, btn) {
  const unit = btn.closest('.pg-unit'), out = unit.querySelector('.pg-out'), t = trackById(unit.dataset.track);
  unit.querySelectorAll('.pg-bar button[data-pg="run"], .pg-bar button[data-pg="test"]').forEach(b => { b.disabled = true; });
  let code = codeOf(key);
  const inp = inputText(key), tests = withTests ? testsOfKey(key) : null;
  if (key.startsWith('dic:')) { const {lg, e} = dictEntryOf(key); if (e) code = PD().program(lg, {...e, x: code}); }
  out.innerHTML = `<p class="pg-muted">${esc(t.lang === 'python' ? (py === 'ready' ? U('running') : U('loading')) : t.lang === 'bash' ? U('running') : U('compiling'))}</p>`;
  let r;
  if (t.lang === 'python') r = await run(code, toLines(inp), tests);
  else if (t.lang === 'bash') r = runBash(t, code, inp, tests);
  else r = await runCompiled(t.lang, code, inp, tests);
  unit.querySelectorAll('.pg-bar button[data-pg="run"], .pg-bar button[data-pg="test"]').forEach(b => { b.disabled = false; });
  results[key] = r;
  const passed = withTests && r.testes && !r.testesParados && r.testes.length && r.testes.every(x => x.ok);
  if (passed && key.startsWith('ex:')) { const id = key.slice(3); if (!st.done[id]) { st.done[id] = true; save(); return render(); } }
  if (passed && key.startsWith('proj:')) {
   const p = D.projects.find(x => 'proj:' + x.id === key), ps = st.proj[p.id];
   if (ps.step >= p.steps.length - 1) { ps.done = true; view.flash = ''; } else { ps.step++; view.flash = U('stepDone'); delete results[key]; }
   save(); return render();
  }
  if (out.isConnected) out.innerHTML = resultHTML(r, withTests);
 }
 function onClick(e) {
  const b = e.target.closest('[data-pg]'); if (!b) return;
  const a = b.dataset.pg, id = b.dataset.id;
  if (a === 'termfocus') { if (!window.getSelection()?.toString()) $('pgTermIn')?.focus({preventScroll: true}); return; }
  if (a === 'walk') return walkStart(b.dataset.key);
  if (/^w(prev|next|play|exit|line|restart)$/.test(a)) return walkAction(a, b.dataset.key, b.dataset.ln);
  if (a === 'dlang') { st.dictLang = id; save(); render(); root().querySelector(`[data-pg="dlang"][data-id="${id}"]`)?.focus(); return; }
  if (a === 'dopen') { const k = b.dataset.key; if (dictOpen.has(k)) { dictOpen.delete(k); walkStop(k, false); } else dictOpen.add(k); const r = $('pgDictResults'); if (r) { r.innerHTML = dictResults(); remountWalks(); r.querySelector(`[data-pg="dopen"][data-key="${CSS.escape(k)}"]`)?.focus(); } return; }
  if (a === 'home') return go({name: 'home'});
  if (a === 'lesson') return go({name: 'lesson', id});
  if (a === 'project') return go({name: 'project', id});
  if (a === 'lab') return go({name: 'lab'});
  if (a === 'run' || a === 'test') return execute(b.dataset.key, a === 'test', b);
  if (a === 'hint' || a === 'sol') { view.open ||= {}; view.open[a + ':' + id] = !view.open[a + ':' + id]; return render(); }
  if (a === 'usesol') { const ex = exById.get(id); st.code[exKey(ex)] = ex.solution; save(); return render(); }
  if (a === 'reset') {
   const key = b.dataset.key;
   if (st.code[key] != null && !confirm(U('resetConfirm'))) return;
   delete st.code[key]; delete st.input[key]; delete results[key];
   if (key.startsWith('proj:')) { st.proj[key.slice(5)] = {step: 0, done: false}; view.flash = ''; }
   save(); return render();
  }
  if (a === 'termclear') { term.lines = []; return termPaint(); }
  if (a === 'termreset') {
   if (!confirm(U('termResetConfirm'))) return;
   const t = cur(); term.sh.fs = SH().seedFS(t.seed.files, t.seed.dirs); term.sh.cwd = SH().HOME; term.sh.vars.PWD = SH().HOME; term.lines = [];
   termSave(); return termPaint();
  }
  if (a === 'download') {
   const key = b.dataset.key, t = cur();
   const blob = new Blob([codeOf(key)], {type: 'text/plain'}), url = URL.createObjectURL(blob), link = document.createElement('a');
   link.href = url; link.download = FILE[t.lang]; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
 }
 const root = () => $('progRoot');
 function onWalkKey(e) {
  const box = e.target.closest?.('.pg-walk'); if (!box || e.altKey || e.ctrlKey || e.metaKey) return false;
  const key = box.dataset.walk, act = {ArrowRight: 'wnext', ArrowLeft: 'wprev', Escape: 'wexit'}[e.key];
  if (!act) return false;
  e.preventDefault(); walkAction(act, key); document.querySelector(`.pg-walk[data-walk="${CSS.escape(key)}"] [data-pg="${act === 'wexit' ? 'walk' : act}"]`)?.focus(); return true;
 }
 function onInput(e) {
  const t = e.target;
  if (t.id === 'pgDictQ') { dq = t.value; const r = $('pgDictResults'); if (r) { r.innerHTML = dictResults(); remountWalks(); } return; }
  if (t.classList.contains('pg-ta')) {
   sync(t);
   const key = t.closest('.pg-editor').dataset.key;
   if (/^(ex|proj):|^lab(:|$)/.test(key)) { st.code[key] = t.value; save(); }
  } else if (t.dataset.pgInput) {
   const key = t.dataset.pgInput;
   if (/^(ex|proj):|^lab(:|$)/.test(key)) { st.input[key] = t.value; save(); }
  }
 }
 function onScroll(e) { const t = e.target; if (t.classList?.contains('pg-ta')) t.closest('.pg-editor').querySelector('.pg-hl').scrollLeft = t.scrollLeft; }

 let bound = false;
 function show(tab) {
  const r = root(); if (!r) return;
  if (TAB_TRACK[tab]) { st.track = TAB_TRACK[tab]; save(); if (view.name !== 'home' || tab) view = {name: 'home'}; }
  else if (tab === 'laboratorio') view = {name: 'lab'};
  else if (tab === 'dicionario') view = {name: 'dict'};
  if (!bound) {
   bound = true;
   r.addEventListener('click', onClick); r.addEventListener('input', onInput); r.addEventListener('keydown', e => { if (!onWalkKey(e)) onKey(e); }); r.addEventListener('scroll', onScroll, true);
   document.addEventListener('furg:lang', () => { if (document.documentElement.dataset.studyView === 'programacao') render(); });
  }
  render(!!tab);
 }
 globalThis.FurgProg = {show, render, run, runCompiled, runBash, tracks: TRACKS, lessons: TRACKS[0].lessons, highlight: hl,
  open(trackId, what = 'home') { if (TRACKS.some(t => t.id === trackId)) st.track = trackId; save(); view = {name: what}; render(true); }};
})();
