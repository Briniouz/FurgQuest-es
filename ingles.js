'use strict';
/* Inglês pelo uso: palavras com revisão espaçada, shadowing com gravação, diálogos em que tu fala
   uma das partes e jogos de ouvido. A voz vem do próprio navegador (speechSynthesis) e a conferência
   de pronúncia usa o reconhecimento de fala (Chrome e Edge). O progresso fica neste navegador. */
(() => {
 const D = globalThis.FURG_ENGLISH;
 if (!D) return;
 const KEY = 'furg-ingles-v1';
 const DAY = 864e5, BOXES = [0, 1, 3, 7, 14, 30];
 const $ = id => document.getElementById(id);
 const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
 const today = () => new Date().toISOString().slice(0, 10);
 const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

 /* ---------- estado ---------- */
 function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  return {words: s.words && typeof s.words === 'object' ? s.words : {}, best: s.best && typeof s.best === 'object' ? s.best : {},
   days: Array.isArray(s.days) ? s.days.slice(-120) : [], rate: [0.7, 0.85, 1].includes(s.rate) ? s.rate : 1, voice: typeof s.voice === 'string' ? s.voice : '',
   hide: !!s.hide};
 }
 const st = load();
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
 function practiced() { const d = today(); if (st.days.at(-1) !== d) { st.days.push(d); save(); } }
 function streak() {
  let n = 0, d = new Date(today());
  const set = new Set(st.days);
  if (!set.has(today())) d = new Date(d - DAY);
  while (set.has(d.toISOString().slice(0, 10))) { n++; d = new Date(d - DAY); }
  return n;
 }
 const allWords = D.units.flatMap(u => u.words.map((w, i) => ({id: `${u.id}:${i}`, unit: u, en: w[0], pt: w[1], ex: w[2], exPt: w[3]})));
 const wordState = id => st.words[id] || null;
 const isDue = id => { const w = wordState(id); return w && w.due <= today(); };
 const learned = list => list.filter(w => (wordState(w.id)?.box || 0) >= 2).length;
 const dueWords = () => allWords.filter(w => isDue(w.id));
 function grade(id, ok) {
  const w = wordState(id) || {box: 0};
  const box = ok ? Math.min(w.box + 1, BOXES.length - 1) : 0;
  st.words[id] = {box, due: new Date(Date.now() + BOXES[box] * DAY).toISOString().slice(0, 10)};
  practiced(); save();
 }

 /* ---------- voz ---------- */
 const synth = globalThis.speechSynthesis;
 const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
 const PREFERRED = ['Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Guy', 'Samantha', 'Alex', 'Microsoft Zira'];
 let voices = [];
 function loadVoices() {
  voices = (synth?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang));
  voices.sort((a, b) => score(b) - score(a));
  const sel = $('enVoice'); if (sel) sel.innerHTML = voiceOptions();
 }
 const score = v => (/en[-_]US/i.test(v.lang) ? 10 : 0) + (PREFERRED.findIndex(n => v.name.includes(n)) >= 0 ? 20 - PREFERRED.findIndex(n => v.name.includes(n)) : 0) + (v.localService ? 0 : 1);
 const voice = () => voices.find(v => v.name === st.voice) || voices[0] || null;
 const voiceOptions = () => voices.length ? voices.map(v => `<option value="${esc(v.name)}" ${voice() === v ? 'selected' : ''}>${esc(v.name.replace(/^(Microsoft|Google)\s*/, ''))} · ${esc(v.lang)}</option>`).join('') : '<option>Voz padrão do navegador</option>';
 if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }
 function speak(text, rate = st.rate) {
  return new Promise(resolve => {
   if (!synth) return resolve(false);
   synth.cancel();
   const u = new SpeechSynthesisUtterance(text);
   u.lang = 'en-US'; u.rate = rate; const v = voice(); if (v) u.voice = v;
   const done = () => { clearTimeout(timer); resolve(true); };
   const timer = setTimeout(done, 2500 + text.length * 140 / rate);
   u.onend = done; u.onerror = done;
   synth.speak(u);
  });
 }

 /* Reconhecimento + gravação ao mesmo tempo. Retorna {alts, audio}. */
 let take = null;
 async function listen() {
  if (take) { take.stop(); return null; }
  synth?.cancel();
  let recorder = null, chunks = [], stream = null;
  try {
   stream = await navigator.mediaDevices?.getUserMedia({audio: true});
   if (stream && globalThis.MediaRecorder) { recorder = new MediaRecorder(stream); recorder.ondataavailable = e => e.data.size && chunks.push(e.data); recorder.start(); }
  } catch { stream = null; }
  return new Promise(resolve => {
   let alts = [], finished = false, rec = null, timer, error = '';
   const finish = () => {
    if (finished) return; finished = true; clearTimeout(timer); take = null;
    const end = () => { stream?.getTracks().forEach(t => t.stop()); resolve({alts, error, audio: chunks.length ? URL.createObjectURL(new Blob(chunks, {type: recorder?.mimeType || 'audio/webm'})) : null}); };
    if (recorder && recorder.state !== 'inactive') { recorder.onstop = end; recorder.stop(); } else end();
   };
   if (SR) {
    rec = new SR(); rec.lang = 'en-US'; rec.maxAlternatives = 4; rec.interimResults = false; rec.continuous = false;
    rec.onresult = e => { alts = [...e.results[0]].map(r => r.transcript); };
    rec.onerror = e => { error = e.error || 'unknown'; };
    rec.onend = finish;
    try { rec.start(); } catch { finish(); }
   }
   take = {stop: () => {
    if (!rec) return finish();
    try { rec.stop(); } catch { return finish(); }
    clearTimeout(timer); timer = setTimeout(finish, 4000);
   }};
   timer = setTimeout(() => take?.stop(), SR ? 12000 : 6000);
  });
 }

 /* ---------- comparação de pronúncia ---------- */
 const NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
 const CONTRACT = {"i'm": 'i am', "it's": 'it is', "that's": 'that is', "what's": 'what is', "how's": 'how is', "there's": 'there is', "he's": 'he is', "she's": 'she is', "you're": 'you are', "we're": 'we are', "they're": 'they are', "i'd": 'i would', "i'll": 'i will', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not', "isn't": 'is not', "haven't": 'have not', "let's": 'let us', "won't": 'will not', "wanna": 'want to', "gonna": 'going to'};
 const tokens = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean)
  .flatMap(w => (CONTRACT[w] || (/^\d+$/.test(w) && NUM[+w]) || w.replace(/'/g, '')).split(' '));
 function compare(target, said) {
  const shown = String(target).split(/\s+/), tw = shown.map(w => tokens(w)), flat = tw.flat(), sw = tokens(said);
  const L = Array.from({length: flat.length + 1}, () => new Array(sw.length + 1).fill(0));
  for (let i = flat.length - 1; i >= 0; i--) for (let j = sw.length - 1; j >= 0; j--) L[i][j] = flat[i] === sw[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(flat.length).fill(false);
  for (let i = 0, j = 0; i < flat.length && j < sw.length;) { if (flat[i] === sw[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  let k = 0; const marks = tw.map(parts => { const ok = parts.length ? parts.every(() => hit[k++]) : true; return ok; });
  return {score: flat.length ? Math.round(L[0][0] / flat.length * 100) : 0, marks, shown};
 }
 const best = (target, alts) => (alts || []).map(a => ({...compare(target, a), said: a})).sort((a, b) => b.score - a.score)[0] || null;
 const verdict = s => s >= 85 ? ['ok', 'Mandou bem!'] : s >= 60 ? ['mid', 'Quase! Ouve de novo e repete.'] : ['low', 'Tenta de novo, mais devagar.'];
 const ERRORS = {
  'no-speech': 'Não ouvi nada. Fala logo depois de clicar, um pouco mais alto, e espera um segundo antes de clicar em Parar.',
  'network': 'O reconhecimento de fala do navegador não respondeu. Ele precisa de internet e só funciona no Chrome e no Edge (no Brave, no Opera e no Firefox não funciona).',
  'not-allowed': 'O navegador bloqueou o microfone. Clica no cadeado ao lado do endereço do site e libera o microfone.',
  'service-not-allowed': 'O navegador bloqueou o reconhecimento de fala. No Chrome ou no Edge, libera o microfone no cadeado ao lado do endereço.',
  'audio-capture': 'Não achei um microfone funcionando. Confere se ele está conectado e escolhido como entrada no Windows.',
  'language-not-supported': 'Este navegador não reconhece inglês. Usa o Chrome ou o Edge.',
 };
 function resultMarkup(target, r, audio, error = '') {
  if (!SR) return `<div class="en-result"><p class="en-muted">Teu navegador não confere a pronúncia. Ouve a tua gravação e compara com a voz.</p>${audio ? `<audio controls src="${audio}"></audio>` : ''}</div>`;
  if (!r) return `<div class="en-result is-low"><p>${esc(ERRORS[error] || 'Não consegui entender. Fala a frase inteira logo depois de clicar e espera a gravação parar sozinha.')}</p>${audio ? `<audio controls src="${audio}"></audio>` : ''}</div>`;
  const [cls, msg] = verdict(r.score);
  return `<div class="en-result is-${cls}"><p class="en-words">${r.shown.map((w, i) => `<span class="${r.marks[i] ? 'is-hit' : 'is-miss'}">${esc(w)}</span>`).join(' ')}</p>
   <p><b>${r.score}%</b> · ${msg} <span class="en-muted">Ouvi: “${esc(r.said)}”</span></p>${audio ? `<p class="en-mine"><span>Tua voz:</span><audio controls src="${audio}"></audio></p>` : ''}</div>`;
 }

 /* ---------- navegação interna ---------- */
 let view = {name: 'home'}, session = null;
 const go = v => { synth?.cancel(); take?.stop(); view = v; session = null; render(true); };
 const unitOf = id => D.units.find(u => u.id === id);

 function toolbar() {
  return `<div class="en-toolbar">
   <label>Voz <select id="enVoice">${voiceOptions()}</select></label>
   <label>Velocidade <select id="enRate">${[[1, 'Normal'], [0.85, 'Um pouco devagar'], [0.7, 'Devagar']].map(([v, l]) => `<option value="${v}" ${st.rate === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
   ${SR ? '<span class="en-chip is-ok">🎙 Pronúncia conferida pelo navegador</span>' : '<span class="en-chip">🎙 Para conferir a pronúncia, abre no Chrome ou no Edge</span>'}
  </div>`;
 }
 function home() {
  const due = dueWords().length, s = streak(), total = allWords.length, done = learned(allWords);
  return `<header class="en-hero panel"><div>
    <p class="aula-overline">INGLÊS · PELO USO, NÃO POR LIÇÃO</p>
    <h1 id="inglesTitle" tabindex="-1">Inglês do jeito leve</h1>
    <p>Escolhe um tema da tua vida. Ouve, repete com a tua voz e conversa. Dez minutos por dia rendem mais que uma hora por semana.</p></div>
    <div class="en-stats"><div><b>${s}</b><span>${s === 1 ? 'dia seguido' : 'dias seguidos'}</span></div><div><b>${done}<small>/${total}</small></b><span>palavras firmes</span></div>
     <button class="primary" data-en="review" ${due ? '' : 'disabled'}>${due ? `Revisar ${due} palavra${due > 1 ? 's' : ''} →` : 'Nada para revisar hoje'}</button></div>
   </header>
   ${toolbar()}
   <section class="en-section"><h2>Temas</h2><p class="en-muted">Cada tema tem 10 palavras, 5 frases para shadowing e um diálogo em que tu fala uma das partes.</p>
    <div class="en-grid">${D.units.map(u => { const n = learned(u.words.map((_, i) => ({id: `${u.id}:${i}`}))); return `<button class="en-card" data-en="unit" data-id="${u.id}">
     <span class="en-icon" aria-hidden="true">${u.icon}</span><strong>${esc(u.title)}</strong><small>${esc(u.detail)}</small>
     <span class="en-bar" aria-label="${n} de 10 palavras firmes"><i style="width:${n * 10}%"></i></span></button>`; }).join('')}</div></section>
   <section class="en-section"><h2>Sons que mais confundem</h2><p class="en-muted">Os pontos em que o português atrapalha. Treina o ouvido com pares de palavras e depois repete as frases.</p>
    <div class="en-grid is-sounds">${D.sounds.map(s => `<button class="en-card is-sound" data-en="sound" data-id="${s.id}"><strong>${esc(s.title)}</strong><small>${esc(s.mistake)}</small>${st.best['sound:' + s.id] != null ? `<span class="en-chip is-ok">${st.best['sound:' + s.id]}/6 no jogo</span>` : ''}</button>`).join('')}</div></section>
   <section class="en-section en-howto"><h2>Como usar</h2><ol>
    <li><b>Palavras:</b> ouve, tenta lembrar o significado e fala em voz alta. As que tu errar voltam antes.</li>
    <li><b>Shadowing:</b> ouve a frase e repete logo em seguida, copiando ritmo e entonação, como um eco. Depois escuta a tua gravação.</li>
    <li><b>Diálogo:</b> o site faz a outra pessoa e tu responde falando. Quando ficar fácil, esconde o inglês e fala só pela tradução.</li>
    <li><b>Ouvido:</b> jogos rápidos de escutar e escolher ou escrever o que ouviu.</li></ol>
    <p class="en-muted">Fora daqui: assiste uma cena curta de série com legenda em inglês e repete três falas em voz alta. É o mesmo shadowing, com o que tu já gosta.</p></section>`;
 }

 /* ---------- palavras (flashcards com revisão espaçada) ---------- */
 function wordQueue(list) {
  const due = list.filter(w => isDue(w.id)), fresh = list.filter(w => !wordState(w.id)), rest = list.filter(w => wordState(w.id) && !isDue(w.id));
  return [...shuffle(due), ...fresh, ...shuffle(rest)];
 }
 function wordsTab(list, title) {
  if (!session) session = {kind: 'words', queue: wordQueue(list), i: 0, flipped: false, right: 0, result: ''};
  const s = session, w = s.queue[s.i];
  const table = `<details class="en-list"><summary>Ver as ${list.length} palavras</summary><ul>${list.map(x => `<li><button class="en-play" data-en="say" data-text="${esc(x.en)}" aria-label="Ouvir ${esc(x.en)}">▶</button><b>${esc(x.en)}</b><span>${esc(x.pt)}</span></li>`).join('')}</ul></details>`;
  if (!w) return `<div class="en-done panel"><p class="aula-overline">${esc(title)}</p><h3>Pronto! ${s.right} de ${s.queue.length} lembradas.</h3><p>As que tu não lembrou voltam na próxima revisão. As outras aparecem de novo em alguns dias.</p><button class="primary" data-en="restart">Fazer de novo</button></div>${table}`;
  const ws = wordState(w.id);
  return `<div class="en-flash panel">
   <p class="en-step">${s.i + 1} de ${s.queue.length}${ws ? '' : ' · <span class="en-chip">nova</span>'}</p>
   <div class="en-term"><button class="en-play is-big" data-en="say" data-text="${esc(w.en)}" aria-label="Ouvir">▶</button><strong>${esc(w.en)}</strong></div>
   ${s.flipped ? `<p class="en-meaning">${esc(w.pt)}</p>
    <p class="en-example"><button class="en-play" data-en="say" data-text="${esc(w.ex)}" aria-label="Ouvir o exemplo">▶</button><span>${esc(w.ex)}<small>${esc(w.exPt)}</small></span></p>
    <div class="en-actions"><button class="outline" data-en="speak" data-text="${esc(w.en)}">🎙 Falar a palavra</button><button class="outline" data-en="speak" data-text="${esc(w.ex)}">🎙 Falar o exemplo</button></div>
    <div class="en-slot" id="enSlot">${s.result}</div>
    <div class="en-grade"><button class="quiet" data-en="grade" data-ok="0">Não lembrava</button><button class="primary" data-en="grade" data-ok="1">Lembrei</button></div>`
   : `<p class="en-muted">Tenta lembrar o significado antes de virar. Fala a palavra em voz alta junto com a voz.</p><button class="primary" data-en="flip">Ver significado</button>`}
  </div>${table}`;
 }

 /* ---------- shadowing ---------- */
 function shadowCard(id, text, pt, tip) {
  const r = session?.results?.[id];
  return `<article class="en-shadow panel" data-id="${esc(id)}">
   <p class="en-phrase ${st.hide ? 'is-hidden' : ''}">${esc(text)}</p>${pt ? `<p class="en-muted">${esc(pt)}</p>` : ''}${tip ? `<p class="en-tip">💡 ${esc(tip)}</p>` : ''}
   <div class="en-actions"><button class="outline" data-en="say" data-text="${esc(text)}">▶ Ouvir</button><button class="outline" data-en="say" data-rate="0.7" data-text="${esc(text)}">🐢 Devagar</button>
    <button class="primary" data-en="shadow" data-id="${esc(id)}" data-text="${esc(text)}">🎙 Repetir</button>${st.best[id] != null ? `<span class="en-chip">melhor: ${st.best[id]}%</span>` : ''}</div>
   <div class="en-slot">${r || ''}</div></article>`;
 }
 const shadowList = (items, prefix) => `<div class="en-shadow-head"><p class="en-muted">Ouve, e repete logo depois copiando o ritmo. As palavras em verde foram entendidas; as sublinhadas em vermelho, não.</p>
  <label class="en-switch"><input type="checkbox" data-en="hide" ${st.hide ? 'checked' : ''}> Esconder o texto (só ouvido)</label></div>
  ${items.map((p, i) => shadowCard(`${prefix}:${i}`, p[0], p[1], p[2])).join('')}`;

 /* ---------- diálogo ---------- */
 function dialogueTab(u) {
  const d = u.dialogue, s = session ||= {kind: 'dialogue', i: -1, results: {}, hideEn: false};
  const lines = d.lines.map(([who, en, pt], i) => {
   const me = who === 'B', active = s.i === i, past = s.i > i || s.i === d.lines.length;
   const show = s.i < 0 || past || active;
   if (!show) return '';
   const hidden = me && active && s.hideEn;
   return `<div class="en-line ${me ? 'is-me' : ''} ${active ? 'is-active' : ''}"><span class="en-who">${me ? 'Tu' : 'Outra pessoa'}</span>
    <p>${hidden ? '<i class="en-muted">Fala em inglês:</i>' : esc(en)}<small>${esc(pt)}</small></p>
    ${!me || !active ? `<button class="en-play" data-en="say" data-text="${esc(en)}" aria-label="Ouvir esta fala">▶</button>` : ''}
    ${me && active ? `<div class="en-actions"><button class="primary" data-en="dline" data-text="${esc(en)}">🎙 Falar minha parte</button><button class="outline" data-en="say" data-text="${esc(en)}">▶ Ouvir modelo</button><button class="quiet" data-en="dnext">Pular</button></div><div class="en-slot">${s.results[i] || ''}</div>` : (me && s.results[i] ? `<div class="en-slot">${s.results[i]}</div>` : '')}</div>`;
  }).join('');
  const finished = s.i >= d.lines.length;
  return `<div class="en-dialogue"><header class="en-scene panel"><h3>${esc(d.title)}</h3><p>${esc(d.scene)}</p>
   <div class="en-actions"><button class="outline" data-en="dall">▶ Ouvir a conversa toda</button>${s.i < 0 || finished ? `<button class="primary" data-en="dstart">${finished ? 'Praticar de novo' : 'Praticar meu papel'} →</button>` : ''}
   <label class="en-switch"><input type="checkbox" data-en="dhide" ${s.hideEn ? 'checked' : ''}> Desafio: esconder o inglês das minhas falas</label></div></header>
   <div class="en-chat">${lines}</div>${finished ? `<div class="en-done panel"><h3>Conversa completa!</h3><p>Repete com o desafio ligado: tu lembra o inglês só pela tradução. É assim que a frase fica pronta para uma conversa de verdade.</p></div>` : ''}</div>`;
 }
 async function dialogueRun(u) {
  const s = session, lines = u.dialogue.lines;
  while (s.i < lines.length && lines[s.i][0] === 'A' && session === s) { render(); await speak(lines[s.i][1]); if (session !== s) return; s.i++; }
  render();
  if (s.i < lines.length) $('inglesRoot').querySelector('.en-line.is-active')?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  else { st.best['dialogue:' + u.id] = 1; practiced(); save(); }
 }

 /* ---------- ouvido ---------- */
 function makeQuiz(words, phrases) {
  const qs = [];
  for (const w of shuffle(words).slice(0, 3)) qs.push({type: 'word', say: w.en, answer: w.en, opts: shuffle([w.en, ...shuffle(words.filter(x => x !== w)).slice(0, 3).map(x => x.en)])});
  for (const w of shuffle(words).slice(0, 3)) qs.push({type: 'meaning', say: w.en, answer: w.pt, opts: shuffle([w.pt, ...shuffle(words.filter(x => x !== w)).slice(0, 3).map(x => x.pt)])});
  for (const p of shuffle(phrases).slice(0, 2)) qs.push({type: 'dict', say: p[0], answer: p[0], pt: p[1]});
  return shuffle(qs);
 }
 function quizTab(u) {
  const words = u.words.map(w => ({en: w[0], pt: w[1]}));
  if (!session) session = {kind: 'quiz', qs: makeQuiz(words, u.phrases), i: 0, right: 0, picked: null, typed: ''};
  const s = session, q = s.qs[s.i];
  if (!q) return `<div class="en-done panel"><h3>${s.right} de ${s.qs.length}</h3><p>${s.right >= s.qs.length - 1 ? 'Ouvido afiado!' : 'Ouvir de novo é o treino: repete o jogo e presta atenção no fim das palavras.'}</p><button class="primary" data-en="restart">Jogar de novo</button></div>`;
  const label = {word: 'Qual expressão tu ouviu?', meaning: 'O que significa o que tu ouviu?', dict: 'Escreve a frase que tu ouviu'}[q.type];
  let body;
  if (q.type === 'dict') {
   const r = s.picked != null ? compare(q.answer, s.typed) : null;
   body = `<form data-en-form="dict"><input id="enDict" autocomplete="off" spellcheck="false" placeholder="Escreve aqui em inglês" value="${esc(s.typed)}" ${r ? 'disabled' : ''}><button class="primary" ${r ? 'disabled' : ''}>Conferir</button></form>
    ${r ? `<div class="en-result is-${verdict(r.score)[0]}"><p class="en-words">${r.shown.map((w, i) => `<span class="${r.marks[i] ? 'is-hit' : 'is-miss'}">${esc(w)}</span>`).join(' ')}</p><p><b>${r.score}%</b> · ${esc(q.pt)}</p></div>` : ''}`;
  } else {
   body = `<div class="en-opts">${q.opts.map(o => { const st2 = s.picked == null ? '' : o === q.answer ? 'is-right' : o === s.picked ? 'is-wrong' : ''; return `<button class="en-opt ${st2}" data-en="pick" data-v="${esc(o)}" ${s.picked != null ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  }
  return `<div class="en-quiz panel"><p class="en-step">${s.i + 1} de ${s.qs.length} · ${s.right} certas</p><h3>${label}</h3>
   <div class="en-actions"><button class="primary" data-en="qsay">▶ Ouvir</button><button class="outline" data-en="qsay" data-rate="0.7">🐢 Devagar</button></div>
   ${body}${s.picked != null ? `<p class="en-reveal"><b>${esc(q.say)}</b></p><button class="primary" data-en="qnext">Próxima →</button>` : ''}</div>`;
 }

 /* ---------- sons ---------- */
 function soundView(snd) {
  if (!session) session = {kind: 'pairs', round: 0, right: 0, cur: null, picked: null, results: {}};
  const s = session, rounds = 6;
  let game;
  if (s.round >= rounds) game = `<p><b>${s.right} de ${rounds}</b> · ${s.right >= 5 ? 'Teu ouvido já separa esses sons.' : 'Normal no começo: ouve os pares de novo, devagar, e repete.'}</p><button class="primary" data-en="prestart">Jogar de novo</button>`;
  else {
   s.cur ||= (() => { const p = snd.pairs[Math.floor(Math.random() * snd.pairs.length)]; return {pair: shuffle(p), word: p[Math.floor(Math.random() * 2)]}; })();
   game = `<p class="en-step">Rodada ${s.round + 1} de ${rounds} · ${s.right} certas</p><div class="en-actions"><button class="primary" data-en="psay">▶ Ouvir</button><button class="outline" data-en="psay" data-rate="0.7">🐢 Devagar</button></div>
    <div class="en-opts is-two">${s.cur.pair.map(w => { const c = s.picked == null ? '' : w === s.cur.word ? 'is-right' : w === s.picked ? 'is-wrong' : ''; return `<button class="en-opt ${c}" data-en="ppick" data-v="${esc(w)}" ${s.picked != null ? 'disabled' : ''}>${esc(w)}</button>`; }).join('')}</div>
    ${s.picked != null ? '<button class="primary" data-en="pnext">Próxima →</button>' : ''}`;
  }
  return `<header class="en-unit-head"><button class="quiet" data-en="home">← Inglês</button><div><p class="aula-overline">SONS DIFÍCEIS</p><h2 id="inglesTitle" tabindex="-1">${esc(snd.title)}</h2></div></header>
   ${toolbar()}
   <div class="en-sound panel"><p>${esc(snd.what)}</p><p class="en-tip">⚠️ Erro comum: ${esc(snd.mistake)}</p>
    <h3>Pares para ouvir</h3><div class="en-pairs">${snd.pairs.map(([a, b]) => `<span><button class="outline" data-en="say" data-text="${esc(a)}">▶ ${esc(a)}</button><button class="outline" data-en="say" data-text="${esc(b)}">▶ ${esc(b)}</button></span>`).join('')}</div></div>
   <div class="en-quiz panel"><h3>Qual tu ouviu?</h3>${game}</div>
   <h3 class="en-subtitle">Frases para repetir</h3>${shadowList(snd.phrases.map(p => [p]), 'sound-' + snd.id)}`;
 }

 /* ---------- unidade ---------- */
 const TABS = [['words', 'Palavras'], ['shadow', 'Shadowing'], ['dialogue', 'Diálogo'], ['quiz', 'Ouvido']];
 function unitView(u, tab) {
  const words = u.words.map((w, i) => allWords.find(x => x.id === `${u.id}:${i}`));
  const body = tab === 'words' ? wordsTab(words, u.title) : tab === 'shadow' ? shadowList(u.phrases, 'phrase-' + u.id) : tab === 'dialogue' ? dialogueTab(u) : quizTab(u);
  return `<header class="en-unit-head"><button class="quiet" data-en="home">← Inglês</button><div><p class="aula-overline">${u.icon} TEMA</p><h2 id="inglesTitle" tabindex="-1">${esc(u.title)}</h2></div></header>
   ${toolbar()}
   <nav class="en-tabs" aria-label="Formatos de prática">${TABS.map(([id, l]) => `<button class="${tab === id ? 'is-active' : ''}" data-en="tab" data-id="${id}" ${tab === id ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>
   <div class="en-body">${body}</div>`;
 }
 function reviewView() {
  const list = session?.queue ? null : dueWords();
  const body = wordsTab(list || session.queue, 'Revisão do dia');
  return `<header class="en-unit-head"><button class="quiet" data-en="home">← Inglês</button><div><p class="aula-overline">REVISÃO ESPAÇADA</p><h2 id="inglesTitle" tabindex="-1">Palavras para hoje</h2></div></header>${toolbar()}<div class="en-body">${body}</div>`;
 }

 function render(focus = false) {
  const root = $('inglesRoot'); if (!root) return;
  const v = view;
  root.innerHTML = `<div class="en-wrap">${v.name === 'unit' ? unitView(unitOf(v.id), v.tab || 'words') : v.name === 'sound' ? soundView(D.sounds.find(s => s.id === v.id)) : v.name === 'review' ? reviewView() : home()}</div>`;
  if (focus) { root.querySelector('#inglesTitle')?.focus({preventScroll: true}); root.scrollIntoView?.({block: 'start'}); }
 }

 /* ---------- eventos ---------- */
 async function onClick(e) {
  const b = e.target.closest('[data-en]'); if (!b || b.tagName === 'INPUT') return;
  const act = b.dataset.en, s = session;
  if (act === 'home') return go({name: 'home'});
  if (act === 'unit') return go({name: 'unit', id: b.dataset.id, tab: 'words'});
  if (act === 'sound') return go({name: 'sound', id: b.dataset.id});
  if (act === 'review') return go({name: 'review'});
  if (act === 'tab') return go({...view, tab: b.dataset.id});
  if (act === 'say') return speak(b.dataset.text, Number(b.dataset.rate) || st.rate);
  if (act === 'restart') { session = null; return render(); }
  if (act === 'flip') { s.flipped = true; render(); return speak(s.queue[s.i].en); }
  if (act === 'grade') { const w = s.queue[s.i], ok = b.dataset.ok === '1'; grade(w.id, ok); if (ok) s.right++; s.i++; s.flipped = false; s.result = ''; render(); const nx = s.queue[s.i]; if (nx) speak(nx.en); return; }
  if (act === 'speak' || act === 'shadow' || act === 'dline') {
   const text = b.dataset.text, label = b.innerHTML;
   if (take) { take.stop(); return; }
   b.innerHTML = '■ Parar'; b.classList.add('is-rec');
   const out = await listen(); if (!out) return;
   const r = best(text, out.alts), html = resultMarkup(text, r, out.audio, out.error);
   practiced();
   if (act === 'speak') { s.result = html; render(); return; }
   if (act === 'shadow') {
    const id = b.dataset.id; (session ||= {kind: 'shadow'}).results ||= {}; session.results[id] = html;
    if (r && (st.best[id] == null || r.score > st.best[id])) st.best[id] = r.score; save();
    render(); return;
   }
   if (act === 'dline') { s.results[s.i] = html; render(); if (r && r.score >= 70) { setTimeout(() => { if (session === s) { s.i++; dialogueRun(unitOf(view.id)); } }, 900); } return; }
   b.innerHTML = label;
  }
  if (act === 'dstart') { session = {kind: 'dialogue', i: 0, results: {}, hideEn: s?.hideEn || false}; return dialogueRun(unitOf(view.id)); }
  if (act === 'dnext') { s.i++; return dialogueRun(unitOf(view.id)); }
  if (act === 'dall') { const mine = session; for (const [, en] of unitOf(view.id).dialogue.lines) { if (session !== mine) return; await speak(en); } return; }
  if (act === 'qsay') return speak(s.qs[s.i].say, Number(b.dataset.rate) || st.rate);
  if (act === 'pick') { const q = s.qs[s.i]; s.picked = b.dataset.v; if (s.picked === q.answer) s.right++; practiced(); return render(); }
  if (act === 'qnext') { s.i++; s.picked = null; s.typed = ''; render(); if (s.qs[s.i]) speak(s.qs[s.i].say); else { const k = 'quiz:' + view.id; st.best[k] = Math.max(st.best[k] || 0, s.right); save(); } return; }
  if (act === 'psay') return speak(s.cur.word, Number(b.dataset.rate) || st.rate);
  if (act === 'ppick') { s.picked = b.dataset.v; if (s.picked === s.cur.word) s.right++; practiced(); return render(); }
  if (act === 'pnext') { s.round++; s.cur = null; s.picked = null; render(); if (s.round >= 6) { const k = 'sound:' + view.id; st.best[k] = Math.max(st.best[k] ?? 0, s.right); save(); render(); } else speak(session.cur.word); return; }
  if (act === 'prestart') { session = null; render(); return speak(session.cur.word); }
 }
 function onChange(e) {
  const t = e.target;
  if (t.id === 'enVoice') { st.voice = t.value; save(); return speak('Hi! This is my voice.'); }
  if (t.id === 'enRate') { st.rate = Number(t.value); save(); return speak('This is the speed.'); }
  if (t.dataset.en === 'hide') { st.hide = t.checked; save(); return render(); }
  if (t.dataset.en === 'dhide') { (session ||= {kind: 'dialogue', i: -1, results: {}}).hideEn = t.checked; return render(); }
 }
 function onSubmit(e) {
  const f = e.target.closest('[data-en-form]'); if (!f) return; e.preventDefault();
  const s = session, q = s.qs[s.i]; s.typed = $('enDict').value; s.picked = s.typed;
  if (compare(q.answer, s.typed).score >= 80) s.right++;
  practiced(); render();
 }
 let bound = false;
 function show() {
  const root = $('inglesRoot'); if (!root) return;
  if (!bound) { bound = true; root.addEventListener('click', onClick); root.addEventListener('change', onChange); root.addEventListener('submit', onSubmit); }
  render();
 }
 globalThis.FurgEnglish = {show, render, compare, words: allWords};
})();
