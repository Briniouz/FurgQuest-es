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
 const EN = () => globalThis.FurgLang?.get() === 'en';
 const L = (pt, en) => EN() ? en : pt;
 const F = (o, k) => EN() && o[k + 'En'] ? o[k + 'En'] : o[k];
 // Tradução em português: no modo EN fica desfocada até tocar.
 const ptx = (text, tag = 'span') => `<${tag} class="en-pt" data-en="tr" ${EN() ? `tabindex="0" title="${esc(L('', 'Tap to see it in Portuguese'))}"` : ''}>${esc(text)}</${tag}>`;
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
 const voiceOptions = () => voices.length ? voices.map(v => `<option value="${esc(v.name)}" ${voice() === v ? 'selected' : ''}>${esc(v.name.replace(/^(Microsoft|Google)\s*/, ''))} · ${esc(v.lang)}</option>`).join('') : `<option>${L('Voz padrão do navegador', 'Browser default voice')}</option>`;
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
  let recorder = null, chunks = [], stream = null, actx = null, meter = null, peak = 0;
  try {
   stream = await navigator.mediaDevices?.getUserMedia({audio: true});
   if (stream && globalThis.MediaRecorder) { recorder = new MediaRecorder(stream); recorder.ondataavailable = e => e.data.size && chunks.push(e.data); recorder.start(); }
   // Mede o volume enquanto grava: separa "microfone mudo" de "o reconhecimento não entendeu".
   const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
   if (stream && AC) {
    actx = new AC(); const an = actx.createAnalyser(); an.fftSize = 1024; actx.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    meter = setInterval(() => { an.getFloatTimeDomainData(buf); for (const v of buf) peak = Math.max(peak, Math.abs(v)); }, 60);
   }
  } catch { if (!stream) stream = null; }
  return new Promise(resolve => {
   let alts = [], interim = [], finished = false, rec = null, timer, error = '';
   const finish = () => {
    if (finished) return; finished = true; clearTimeout(timer); clearInterval(meter); take = null;
    if (!alts.length && interim.length) alts = interim;
    if (!alts.length && !error) error = stream && peak < 0.02 ? 'quiet' : 'no-match';
    const end = () => { stream?.getTracks().forEach(t => t.stop()); actx?.close().catch(() => {}); resolve({alts, error, audio: chunks.length ? URL.createObjectURL(new Blob(chunks, {type: recorder?.mimeType || 'audio/webm'})) : null}); };
    if (recorder && recorder.state !== 'inactive') { recorder.onstop = end; recorder.stop(); } else end();
   };
   if (SR) {
    rec = new SR(); rec.lang = 'en-US'; rec.maxAlternatives = 4; rec.interimResults = true; rec.continuous = false;
    // O resultado final às vezes vem vazio; o último parcial serve de reserva.
    rec.onresult = e => { for (const r of e.results) { const list = [...r].map(x => x.transcript.trim()).filter(Boolean); if (!list.length) continue; if (r.isFinal) alts = list; else interim = list; } };
    rec.onnomatch = () => { error ||= 'no-match'; };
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
 const verdict = s => s >= 85 ? ['ok', L('Mandou bem!', 'Nailed it!')] : s >= 60 ? ['mid', L('Quase! Ouve de novo e repete.', 'Almost! Listen again and repeat.')] : ['low', L('Tenta de novo, mais devagar.', 'Try again, more slowly.')];
 const ERRORS_EN = {
  'no-speech': 'I did not hear anything. Speak right after clicking, a bit louder, and wait a second before clicking Stop.',
  'network': 'The browser speech recognition did not respond. It needs internet and only works in Chrome and Edge (not in Brave, Opera or Firefox).',
  'not-allowed': 'The browser blocked the microphone. Click the lock next to the site address and allow the microphone.',
  'service-not-allowed': 'The browser blocked speech recognition. In Chrome or Edge, allow the microphone in the lock next to the address.',
  'audio-capture': 'No working microphone found. Check that it is plugged in and selected as the input in Windows.',
  'language-not-supported': 'This browser does not recognize English. Use Chrome or Edge.',
  'quiet': 'The recording came out almost silent. Check that the right microphone is selected (lock next to the address) and raise its volume or gain.',
  'no-match': 'I heard your voice, but the browser did not recognize the words. Try again a bit slower and closer to the microphone. If your recording below sounds clear, the problem is the browser’s recognition service.',
  'aborted': 'The listening was cut off before the end. Click again and speak.',
 };
 const ERRORS = {
  'no-speech': 'Não ouvi nada. Fala logo depois de clicar, um pouco mais alto, e espera um segundo antes de clicar em Parar.',
  'network': 'O reconhecimento de fala do navegador não respondeu. Ele precisa de internet e só funciona no Chrome e no Edge (no Brave, no Opera e no Firefox não funciona).',
  'not-allowed': 'O navegador bloqueou o microfone. Clica no cadeado ao lado do endereço do site e libera o microfone.',
  'service-not-allowed': 'O navegador bloqueou o reconhecimento de fala. No Chrome ou no Edge, libera o microfone no cadeado ao lado do endereço.',
  'audio-capture': 'Não achei um microfone funcionando. Confere se ele está conectado e escolhido como entrada no Windows.',
  'language-not-supported': 'Este navegador não reconhece inglês. Usa o Chrome ou o Edge.',
  'quiet': 'A gravação ficou quase em silêncio. Confere se o microfone certo está escolhido (no cadeado ao lado do endereço) e aumenta o volume ou o ganho dele.',
  'no-match': 'Ouvi tua voz, mas o navegador não reconheceu as palavras. Tenta de novo um pouco mais devagar e perto do microfone. Se a tua gravação abaixo estiver clara, o problema é o serviço de reconhecimento do navegador.',
  'aborted': 'A escuta foi interrompida antes do fim. Clica de novo e fala.',
 };
 function resultMarkup(target, r, audio, error = '') {
  if (!SR) return `<div class="en-result"><p class="en-muted">${L('Teu navegador não confere a pronúncia. Ouve a tua gravação e compara com a voz.', 'Your browser cannot check pronunciation. Listen to your recording and compare it with the voice.')}</p>${audio ? `<audio controls src="${audio}"></audio>` : ''}</div>`;
  if (!r) return `<div class="en-result is-low"><p>${esc((EN() ? ERRORS_EN : ERRORS)[error] || L('Não consegui entender. Fala a frase inteira logo depois de clicar e espera a gravação parar sozinha.', 'I could not understand. Say the whole sentence right after clicking and let the recording stop by itself.'))}</p>${audio ? `<audio controls src="${audio}"></audio>` : ''}</div>`;
  const [cls, msg] = verdict(r.score);
  return `<div class="en-result is-${cls}"><p class="en-words">${r.shown.map((w, i) => `<span class="${r.marks[i] ? 'is-hit' : 'is-miss'}">${esc(w)}</span>`).join(' ')}</p>
   <p><b>${r.score}%</b> · ${msg} <span class="en-muted">${L('Ouvi', 'I heard')}: “${esc(r.said)}”</span></p>${audio ? `<p class="en-mine"><span>${L('Tua voz', 'Your voice')}:</span><audio controls src="${audio}"></audio></p>` : ''}</div>`;
 }

 /* ---------- navegação interna ---------- */
 let view = {name: 'home'}, session = null;
 const go = v => { synth?.cancel(); take?.stop(); view = v; session = null; render(true); };
 const unitOf = id => D.units.find(u => u.id === id);

 function toolbar() {
  return `<div class="en-toolbar">
   <label>${L('Voz', 'Voice')} <select id="enVoice">${voiceOptions()}</select></label>
   <label>${L('Velocidade', 'Speed')} <select id="enRate">${[[1, L('Normal', 'Normal')], [0.85, L('Um pouco devagar', 'A bit slower')], [0.7, L('Devagar', 'Slow')]].map(([v, l]) => `<option value="${v}" ${st.rate === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
   ${SR ? `<span class="en-chip is-ok">🎙 ${L('Pronúncia conferida pelo navegador', 'Pronunciation checked by the browser')}</span>` : `<span class="en-chip">🎙 ${L('Para conferir a pronúncia, abre no Chrome ou no Edge', 'To check pronunciation, open this in Chrome or Edge')}</span>`}
  </div>`;
 }
 function home() {
  const due = dueWords().length, s = streak(), total = allWords.length, done = learned(allWords);
  return `<header class="en-hero panel"><div>
    <p class="aula-overline">${L('INGLÊS · PELO USO, NÃO POR LIÇÃO', 'ENGLISH · BY USING IT, NOT BY LESSONS')}</p>
    <h1 id="inglesTitle" tabindex="-1">${L('Inglês do jeito leve', 'English, the easy way')}</h1>
    <p>${L('Escolhe um tema da tua vida. Ouve, repete com a tua voz e conversa. Dez minutos por dia rendem mais que uma hora por semana.', 'Pick a topic from your life. Listen, repeat out loud and talk. Ten minutes a day beats one hour a week.')}</p>${EN() ? '<p class="en-muted">Portuguese translations are blurred: tap one when you need it.</p>' : ''}</div>
    <div class="en-stats"><div><b>${s}</b><span>${s === 1 ? L('dia seguido', 'day in a row') : L('dias seguidos', 'days in a row')}</span></div><div><b>${done}<small>/${total}</small></b><span>${L('palavras firmes', 'words learned')}</span></div>
     <button class="primary" data-en="review" ${due ? '' : 'disabled'}>${due ? L(`Revisar ${due} palavra${due > 1 ? 's' : ''} →`, `Review ${due} word${due > 1 ? 's' : ''} →`) : L('Nada para revisar hoje', 'Nothing to review today')}</button></div>
   </header>
   ${toolbar()}
   <section class="en-section"><h2>${L('Temas', 'Topics')}</h2><p class="en-muted">${L('Cada tema tem 10 palavras, 5 frases para shadowing e um diálogo em que tu fala uma das partes.', 'Each topic has 10 words, 5 shadowing sentences and a dialogue where you speak one of the parts.')}</p>
    <div class="en-grid">${D.units.map(u => { const n = learned(u.words.map((_, i) => ({id: `${u.id}:${i}`}))); return `<button class="en-card" data-en="unit" data-id="${u.id}">
     <span class="en-icon" aria-hidden="true">${u.icon}</span><strong>${esc(F(u, 'title'))}</strong><small>${esc(F(u, 'detail'))}</small>
     <span class="en-bar" aria-label="${n}/10"><i style="width:${n * 10}%"></i></span></button>`; }).join('')}</div></section>
   <section class="en-section en-howto"><h2>${L('Como usar', 'How to use it')}</h2><ol>${(EN() ? [
    ['Words:', 'listen, try to remember the meaning and say it out loud. The ones you miss come back sooner.'],
    ['Shadowing:', 'listen to the sentence and repeat it right away, copying rhythm and intonation, like an echo. Then listen to your recording.'],
    ['Dialogue:', 'the site plays the other person and you answer out loud. When it gets easy, hide the English and speak from the translation.'],
    ['Listening:', 'quick games where you hear and pick or type what you heard.']] : [
    ['Palavras:', 'ouve, tenta lembrar o significado e fala em voz alta. As que tu errar voltam antes.'],
    ['Shadowing:', 'ouve a frase e repete logo em seguida, copiando ritmo e entonação, como um eco. Depois escuta a tua gravação.'],
    ['Diálogo:', 'o site faz a outra pessoa e tu responde falando. Quando ficar fácil, esconde o inglês e fala só pela tradução.'],
    ['Ouvido:', 'jogos rápidos de escutar e escolher ou escrever o que ouviu.']]).map(([b, x]) => `<li><b>${b}</b> ${x}</li>`).join('')}</ol>
    <p class="en-muted">${L('Fora daqui: assiste uma cena curta de série com legenda em inglês e repete três falas em voz alta. É o mesmo shadowing, com o que tu já gosta.', 'Outside the site: watch a short scene from a show with English subtitles and repeat three lines out loud. Same shadowing, with something you already like.')}</p></section>`;
 }

 function soundsView() {
  return `<header class="en-unit-head"><div><p class="aula-overline">${L('PRONÚNCIA', 'PRONUNCIATION')}</p><h2 id="inglesTitle" tabindex="-1">${L('Sons que mais confundem', 'Tricky sounds')}</h2></div></header>
   <p class="en-muted">${L('Os pontos em que o português atrapalha. Treina o ouvido com pares de palavras e depois repete as frases.', 'Where Portuguese gets in the way. Train your ear with word pairs, then repeat the sentences.')}</p>
   <div class="en-grid is-sounds">${D.sounds.map(s => `<button class="en-card is-sound" data-en="sound" data-id="${s.id}"><strong>${esc(F(s, 'title'))}</strong><small>${esc(F(s, 'mistake'))}</small>${st.best['sound:' + s.id] != null ? `<span class="en-chip is-ok">${st.best['sound:' + s.id]}/6 ${L('no jogo', 'in the game')}</span>` : ''}</button>`).join('')}</div>`;
 }
 function nextDue() { const d = Object.values(st.words).map(w => w.due).filter(x => x > today()).sort()[0]; return d ? new Date(d + 'T12:00').toLocaleDateString(EN() ? 'en' : 'pt-BR', {day: 'numeric', month: 'long'}) : ''; }

 /* ---------- dicionário ---------- */
 const DICT = (() => {
  const seen = new Set(), words = new Set(), out = [];
  const add = (en, cls, pt, ex, exPt, unit) => { const w = en.toLowerCase(), key = w + '|' + cls; if (seen.has(key) || unit && words.has(w)) return; seen.add(key); words.add(w); out.push({key, en, cls, pt, ex, exPt, unit, n: out.length}); };
  for (const row of globalThis.FURG_EN_DICT || []) { const [en, cls, pt, ex = '', exPt = ''] = row.split('|'); add(en, cls, pt, ex, exPt); }
  for (const w of allWords) add(w.en, w.en.includes(' ') ? 'exp' : '', w.pt, w.ex, w.exPt, w.unit);
  return out;
 })();
 const CLS = {v: ['verbo', 'verb'], s: ['substantivo', 'noun'], a: ['adjetivo', 'adjective'], adv: ['advérbio', 'adverb'], pr: ['preposição', 'preposition'], pron: ['pronome', 'pronoun'], conj: ['conjunção', 'conjunction'], phr: ['phrasal verb', 'phrasal verb'], exp: ['expressão', 'expression'], int: ['interjeição', 'interjection'], num: ['número', 'number'], det: ['determinante', 'determiner']};
 const FILTERS = [['', ['Tudo', 'All']], ['v', ['Verbos', 'Verbs']], ['s', ['Substantivos', 'Nouns']], ['a', ['Adjetivos', 'Adjectives']], ['phr', ['Phrasal verbs', 'Phrasal verbs']], ['exp', ['Expressões', 'Expressions']]];
 const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
 const dict = {q: '', cls: '', open: '', limit: 40, online: {}};
 function dictMatches() {
  const q = norm(dict.q);
  let list = DICT.filter(e => !dict.cls || e.cls === dict.cls || (dict.cls === 'exp' && e.cls === 'exp'));
  if (!q) return list;
  const score = e => { const en = norm(e.en), pt = norm(e.pt);
   if (en === q) return 0; if (en.startsWith(q)) return 1; if (pt.split(/[,;/] ?/).some(x => x.replace(/\s*\(.*?\)\s*/g, '').trim() === q)) return 2; if (new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(en)) return 3; if (pt.includes(q)) return 4; if (en.includes(q)) return 5; if (norm(e.ex).includes(q)) return 6; return 9; };
  return list.map(e => [score(e), e]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].n - b[1].n).map(x => x[1]);
 }
 function dictEntry(e) {
  const open = dict.open === e.key, id = 'dict:' + e.key;
  return `<li class="en-dict-row${open ? ' is-open' : ''}"><div class="en-dict-head"><button class="en-play" data-en="say" data-text="${esc(e.en)}" aria-label="${L('Ouvir', 'Listen to')} ${esc(e.en)}">▶</button>
   <button class="en-dict-word" data-en="dopen" data-v="${esc(e.key)}" aria-expanded="${open}"><b>${esc(e.en)}</b>${e.cls ? `<small>${esc(CLS[e.cls]?.[EN() ? 1 : 0] || '')}</small>` : ''}<span>${esc(e.pt)}</span></button></div>
   ${open ? `<div class="en-dict-body">${e.ex ? `<p class="en-example"><button class="en-play" data-en="say" data-text="${esc(e.ex)}" aria-label="${L('Ouvir o exemplo', 'Listen to the example')}">▶</button><span>${esc(e.ex)}${ptx(e.exPt, 'small')}</span></p>` : ''}
    <div class="en-actions"><button class="outline" data-en="say" data-text="${esc(e.en)}" data-rate="0.7">🐢 ${L('Devagar', 'Slow')}</button><button class="outline" data-en="speak" data-text="${esc(e.en)}" data-id="${esc(id)}">🎙 ${L('Falar', 'Say it')}</button>${e.unit ? `<button class="quiet" data-en="unit" data-id="${e.unit.id}">${L('Tema', 'Topic')}: ${esc(F(e.unit, 'title'))} →</button>` : ''}</div>
    <div class="en-slot">${session?.dict === e.key ? session.result || '' : ''}</div></div>` : ''}</li>`;
 }
 function dictResults() {
  const list = dictMatches(), shown = list.slice(0, dict.limit), q = dict.q.trim();
  const online = q && /^[a-z][a-z' -]*$/i.test(q) ? dict.online[q.toLowerCase()] : null;
  return `<p class="en-muted" role="status">${q ? (list.length ? L(`${list.length} resultado${list.length > 1 ? 's' : ''}`, `${list.length} result${list.length > 1 ? 's' : ''}`) : L('Nada na lista do site.', 'Nothing in the site list.')) : L(`${list.length} ${dict.cls ? 'nesta categoria' : 'palavras e expressões'}, das mais usadas para as menos usadas.`, `${list.length} ${dict.cls ? 'in this category' : 'words and expressions'}, most common first.`)}</p>
   <ul class="en-dict-list">${shown.map(dictEntry).join('')}</ul>
   ${list.length > shown.length ? `<button class="outline en-more" data-en="dmore">${L('Mostrar mais', 'Show more')} (${list.length - shown.length})</button>` : ''}
   ${q && /^[a-z][a-z' -]*$/i.test(q) ? `<section class="en-online panel">${online ? onlineHtml(q, online) : `<p>${L('Busca a definição completa, a pronúncia e os significados em português em dicionários abertos da internet.', 'Look up the full definition, pronunciation and Portuguese meanings in open online dictionaries.')}</p><button class="primary" data-en="donline">${L('Buscar', 'Look up')} “${esc(q)}” ${L('na internet', 'online')} →</button>`}</section>` : ''}`;
 }
 function dictView() {
  return `<header class="en-unit-head"><div><p class="aula-overline">${L('CONSULTA', 'LOOK UP')}</p><h2 id="inglesTitle" tabindex="-1">${L('Dicionário', 'Dictionary')}</h2></div></header>
   <form class="en-dict-search" data-en-form="dict-search" role="search"><span aria-hidden="true">⌕</span><input id="enDictQ" type="search" autocomplete="off" spellcheck="false" placeholder="${L('Palavra em inglês ou em português', 'A word in English or Portuguese')}" value="${esc(dict.q)}" aria-label="${L('Buscar no dicionário', 'Search the dictionary')}"></form>
   <div class="en-dict-filters" role="group" aria-label="${L('Filtrar por tipo', 'Filter by type')}">${FILTERS.map(([v, l]) => `<button class="${dict.cls === v ? 'is-active' : ''}" aria-pressed="${dict.cls === v}" data-en="dcls" data-v="${v}">${l[EN() ? 1 : 0]}</button>`).join('')}</div>
   <div id="enDictResults">${dictResults()}</div>`;
 }
 /* Busca online: pronúncia e definições em inglês (dictionaryapi.dev) e significados em português (pt.wiktionary.org). */
 async function lookupOnline(word) {
  const key = word.toLowerCase(), out = {loading: true};
  dict.online[key] = out; paintDict();
  const [en, pt] = await Promise.all([
   fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(key)).then(r => r.ok ? r.json() : null).catch(() => null),
   fetch('https://pt.wiktionary.org/w/api.php?action=parse&prop=wikitext&format=json&formatversion=2&origin=*&redirects=1&page=' + encodeURIComponent(key)).then(r => r.ok ? r.json() : null).catch(() => null),
  ]);
  out.loading = false;
  if (Array.isArray(en)) {
   out.ipa = en.flatMap(e => [e.phonetic, ...(e.phonetics || []).map(p => p.text)]).find(Boolean) || '';
   out.audio = en.flatMap(e => (e.phonetics || []).map(p => p.audio)).find(a => /-us\.mp3$/.test(a || '')) || en.flatMap(e => (e.phonetics || []).map(p => p.audio)).find(Boolean) || '';
   out.meanings = en.flatMap(e => e.meanings || []).slice(0, 4).map(m => ({pos: m.partOfSpeech, defs: (m.definitions || []).slice(0, 3).map(d => ({d: d.definition, ex: d.example || ''}))}));
  }
  out.pt = ptMeanings(pt?.parse?.wikitext || '');
  if (!out.meanings && !out.pt.length) out.none = true;
  paintDict();
 }
 // Seção {{-en-}} do Wikcionário em português: linhas "# significado" de cada classe gramatical.
 function ptMeanings(wt) {
  const i = wt.search(/=\s*\{\{-en-\}\}\s*=/); if (i < 0) return [];
  const sec = wt.slice(i + 5), stop = sec.search(/\n=\s*\{\{-[a-z]{2,3}-\}\}\s*=/), body = stop < 0 ? sec : sec.slice(0, stop);
  const out = []; let pos = '';
  for (const line of body.split('\n')) {
   const h = line.match(/^==+\s*\{?\{?([^=}]+?)\}?\}?\s*==+/); if (h) { pos = h[1].replace(/\|.*$/, '').trim(); continue; }
   if (/^#(?![*:#])/.test(line)) {
    const text = line.replace(/^#\s*/, '').replace(/\{\{escopo2?\|([^}|]*)[^}]*\}\}/g, '($1)').replace(/\{\{[^}]*\}\}/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'''?/g, '').replace(/<[^>]+>/g, '').trim();
    if (text && out.length < 8) out.push({pos, text});
   }
  }
  return out.filter(x => x.text);
 }
 function onlineHtml(q, o) {
  if (o.loading) return `<p class="en-muted">${L('Buscando…', 'Looking up…')}</p>`;
  if (o.none) return `<p>${L(`Não achei “${esc(q)}” nos dicionários online. Confere a grafia.`, `Could not find “${esc(q)}” online. Check the spelling.`)}</p>`;
  return `<div class="en-online-head"><button class="en-play is-big" data-en="${o.audio ? 'audio' : 'say'}" data-text="${esc(o.audio || q)}" aria-label="${L('Ouvir', 'Listen')}">▶</button><div><strong>${esc(q)}</strong>${o.ipa ? `<span class="en-ipa">${esc(o.ipa)}</span>` : ''}</div></div>
   ${o.pt.length ? `<h4>${L('Em português', 'In Portuguese')}</h4><ul class="en-online-pt">${o.pt.map(x => `<li>${x.pos ? `<small>${esc(x.pos)}</small> ` : ''}${esc(x.text)}</li>`).join('')}</ul>` : ''}
   ${o.meanings?.length ? `<h4>${L('Definições em inglês', 'English definitions')}</h4>${o.meanings.map(m => `<div class="en-online-pos"><small>${esc(m.pos)}</small><ol>${m.defs.map(d => `<li>${esc(d.d)}${d.ex ? `<br><i>“${esc(d.ex)}”</i> <button class="en-play" data-en="say" data-text="${esc(d.ex)}" aria-label="${L('Ouvir o exemplo', 'Listen to the example')}">▶</button>` : ''}</li>`).join('')}</ol></div>`).join('')}` : ''}
   <p class="en-source">${L('Fontes', 'Sources')}: ${o.meanings ? `<a href="https://dictionaryapi.dev/" target="_blank" rel="noopener">Free Dictionary API</a>` : ''}${o.meanings && o.pt.length ? ' · ' : ''}${o.pt.length ? `<a href="https://pt.wiktionary.org/wiki/${encodeURIComponent(q.toLowerCase())}" target="_blank" rel="noopener">Wikcionário</a>` : ''}</p>`;
 }
 function paintDict() { const r = $('enDictResults'); if (r && view.name === 'dict') r.innerHTML = dictResults(); }

 /* ---------- palavras (flashcards com revisão espaçada) ---------- */
 function wordQueue(list) {
  const due = list.filter(w => isDue(w.id)), fresh = list.filter(w => !wordState(w.id)), rest = list.filter(w => wordState(w.id) && !isDue(w.id));
  return [...shuffle(due), ...fresh, ...shuffle(rest)];
 }
 function wordsTab(list, title) {
  if (!session) session = {kind: 'words', queue: wordQueue(list), i: 0, flipped: false, right: 0, result: ''};
  const s = session, w = s.queue[s.i];
  const table = `<details class="en-list"><summary>${L(`Ver as ${list.length} palavras`, `See all ${list.length} words`)}</summary><ul>${list.map(x => `<li><button class="en-play" data-en="say" data-text="${esc(x.en)}" aria-label="${L('Ouvir', 'Listen to')} ${esc(x.en)}">▶</button><b>${esc(x.en)}</b>${ptx(x.pt)}</li>`).join('')}</ul></details>`;
  if (!w) return `<div class="en-done panel"><p class="aula-overline">${esc(title)}</p><h3>${L(`Pronto! ${s.right} de ${s.queue.length} lembradas.`, `Done! You remembered ${s.right} of ${s.queue.length}.`)}</h3><p>${L('As que tu não lembrou voltam na próxima revisão. As outras aparecem de novo em alguns dias.', 'The ones you missed come back in the next review. The others return in a few days.')}</p><button class="primary" data-en="restart">${L('Fazer de novo', 'Do it again')}</button></div>${table}`;
  const ws = wordState(w.id);
  return `<div class="en-flash panel">
   <p class="en-step">${s.i + 1} / ${s.queue.length}${ws ? '' : ` · <span class="en-chip">${L('nova', 'new')}</span>`}</p>
   <div class="en-term"><button class="en-play is-big" data-en="say" data-text="${esc(w.en)}" aria-label="${L('Ouvir', 'Listen')}">▶</button><strong>${esc(w.en)}</strong></div>
   ${s.flipped ? `${ptx(w.pt, 'p').replace('class="en-pt"', 'class="en-pt en-meaning"')}
    <p class="en-example"><button class="en-play" data-en="say" data-text="${esc(w.ex)}" aria-label="${L('Ouvir o exemplo', 'Listen to the example')}">▶</button><span>${esc(w.ex)}${ptx(w.exPt, 'small')}</span></p>
    <div class="en-actions"><button class="outline" data-en="speak" data-text="${esc(w.en)}">🎙 ${/\s/.test(w.en.trim()) ? L('Falar a expressão', 'Say the phrase') : L('Falar a palavra', 'Say the word')}</button><button class="outline" data-en="speak" data-text="${esc(w.ex)}">🎙 ${L('Falar o exemplo', 'Say the example')}</button></div>
    <div class="en-slot" id="enSlot">${s.result}</div>
    <div class="en-grade"><button class="quiet" data-en="grade" data-ok="0">${L('Não lembrava', 'I forgot')}</button><button class="primary" data-en="grade" data-ok="1">${L('Lembrei', 'I knew it')}</button></div>`
   : `<p class="en-muted">${L('Tenta lembrar o significado antes de virar. Fala a palavra em voz alta junto com a voz.', 'Try to remember the meaning before flipping. Say the word out loud along with the voice.')}</p><button class="primary" data-en="flip">${L('Ver significado', 'Show meaning')}</button>`}
  </div>${table}`;
 }

 /* ---------- shadowing ---------- */
 function shadowCard(id, text, pt, tip) {
  const r = session?.results?.[id];
  return `<article class="en-shadow panel" data-id="${esc(id)}">
   <p class="en-phrase ${st.hide ? 'is-hidden' : ''}">${esc(text)}</p>${pt ? ptx(pt, 'p').replace('class="en-pt"', 'class="en-pt en-muted"') : ''}${tip ? `<p class="en-tip">💡 ${esc(tip)}</p>` : ''}
   <div class="en-actions"><button class="outline" data-en="say" data-text="${esc(text)}">▶ ${L('Ouvir', 'Listen')}</button><button class="outline" data-en="say" data-rate="0.7" data-text="${esc(text)}">🐢 ${L('Devagar', 'Slow')}</button>
    <button class="primary" data-en="shadow" data-id="${esc(id)}" data-text="${esc(text)}">🎙 ${L('Repetir', 'Repeat')}</button>${st.best[id] != null ? `<span class="en-chip">${L('melhor', 'best')}: ${st.best[id]}%</span>` : ''}</div>
   <div class="en-slot">${r || ''}</div></article>`;
 }
 const shadowList = (items, prefix) => `<div class="en-shadow-head"><p class="en-muted">${L('Ouve, e repete logo depois copiando o ritmo. As palavras em verde foram entendidas; as sublinhadas em vermelho, não.', 'Listen, then repeat right after, copying the rhythm. Green words were understood; red underlined ones were not.')}</p>
  <label class="en-switch"><input type="checkbox" data-en="hide" ${st.hide ? 'checked' : ''}> ${L('Esconder o texto (só ouvido)', 'Hide the text (ear only)')}</label></div>
  ${items.map((p, i) => shadowCard(`${prefix}:${i}`, p[0], p[1], p[2])).join('')}`;

 /* ---------- diálogo ---------- */
 function dialogueTab(u) {
  const d = u.dialogue, s = session ||= {kind: 'dialogue', i: -1, results: {}, hideEn: false};
  const lines = d.lines.map(([who, en, pt], i) => {
   const me = who === 'B', active = s.i === i, past = s.i > i || s.i === d.lines.length;
   const show = s.i < 0 || past || active;
   if (!show) return '';
   const hidden = me && active && s.hideEn;
   return `<div class="en-line ${me ? 'is-me' : ''} ${active ? 'is-active' : ''}"><span class="en-who">${me ? L('Tu', 'You') : L('Outra pessoa', 'Other person')}</span>
    <p>${hidden ? `<i class="en-muted">${L('Fala em inglês:', 'Say it in English:')}</i>` : esc(en)}${hidden ? `<small>${esc(pt)}</small>` : ptx(pt, 'small')}</p>
    ${!me || !active ? `<button class="en-play" data-en="say" data-text="${esc(en)}" aria-label="${L('Ouvir esta fala', 'Listen to this line')}">▶</button>` : ''}
    ${me && active ? `<div class="en-actions"><button class="primary" data-en="dline" data-text="${esc(en)}">🎙 ${L('Falar minha parte', 'Say my line')}</button><button class="outline" data-en="say" data-text="${esc(en)}">▶ ${L('Ouvir modelo', 'Hear the model')}</button><button class="quiet" data-en="dnext">${L('Pular', 'Skip')}</button></div><div class="en-slot">${s.results[i] || ''}</div>` : (me && s.results[i] ? `<div class="en-slot">${s.results[i]}</div>` : '')}</div>`;
  }).join('');
  const finished = s.i >= d.lines.length;
  return `<div class="en-dialogue"><header class="en-scene panel"><h3>${esc(F(d, 'title'))}</h3><p>${esc(F(d, 'scene'))}</p>
   <div class="en-actions"><button class="outline" data-en="dall">▶ ${L('Ouvir a conversa toda', 'Hear the whole conversation')}</button>${s.i < 0 || finished ? `<button class="primary" data-en="dstart">${finished ? L('Praticar de novo', 'Practice again') : L('Praticar meu papel', 'Practice my part')} →</button>` : ''}
   <label class="en-switch"><input type="checkbox" data-en="dhide" ${s.hideEn ? 'checked' : ''}> ${L('Desafio: esconder o inglês das minhas falas', 'Challenge: hide the English of my lines')}</label></div></header>
   <div class="en-chat">${lines}</div>${finished ? `<div class="en-done panel"><h3>${L('Conversa completa!', 'Conversation complete!')}</h3><p>${L('Repete com o desafio ligado: tu lembra o inglês só pela tradução. É assim que a frase fica pronta para uma conversa de verdade.', 'Do it again with the challenge on: you recall the English from the translation only. That is how a sentence gets ready for a real conversation.')}</p></div>` : ''}</div>`;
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
  if (!q) return `<div class="en-done panel"><h3>${s.right} / ${s.qs.length}</h3><p>${s.right >= s.qs.length - 1 ? L('Ouvido afiado!', 'Sharp ears!') : L('Ouvir de novo é o treino: repete o jogo e presta atenção no fim das palavras.', 'Listening again is the training: play once more and pay attention to the ends of words.')}</p><button class="primary" data-en="restart">${L('Jogar de novo', 'Play again')}</button></div>`;
  const label = EN() ? {word: 'Which expression did you hear?', meaning: 'What does it mean?', dict: 'Type the sentence you heard'}[q.type] : {word: 'Qual expressão tu ouviu?', meaning: 'O que significa o que tu ouviu?', dict: 'Escreve a frase que tu ouviu'}[q.type];
  let body;
  if (q.type === 'dict') {
   const r = s.picked != null ? compare(q.answer, s.typed) : null;
   body = `<form data-en-form="dict"><input id="enDict" autocomplete="off" spellcheck="false" placeholder="${L('Escreve aqui em inglês', 'Type it here in English')}" value="${esc(s.typed)}" ${r ? 'disabled' : ''}><button class="primary" ${r ? 'disabled' : ''}>${L('Conferir', 'Check')}</button></form>
    ${r ? `<div class="en-result is-${verdict(r.score)[0]}"><p class="en-words">${r.shown.map((w, i) => `<span class="${r.marks[i] ? 'is-hit' : 'is-miss'}">${esc(w)}</span>`).join(' ')}</p><p><b>${r.score}%</b> · ${ptx(q.pt)}</p></div>` : ''}`;
  } else {
   body = `<div class="en-opts">${q.opts.map(o => { const st2 = s.picked == null ? '' : o === q.answer ? 'is-right' : o === s.picked ? 'is-wrong' : ''; return `<button class="en-opt ${st2}" data-en="pick" data-v="${esc(o)}" ${s.picked != null ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  }
  return `<div class="en-quiz panel"><p class="en-step">${s.i + 1} / ${s.qs.length} · ${s.right} ${L('certas', 'right')}</p><h3>${label}</h3>
   <div class="en-actions"><button class="primary" data-en="qsay">▶ ${L('Ouvir', 'Listen')}</button><button class="outline" data-en="qsay" data-rate="0.7">🐢 ${L('Devagar', 'Slow')}</button></div>
   ${body}${s.picked != null ? `<p class="en-reveal"><b>${esc(q.say)}</b></p><button class="primary" data-en="qnext">${L('Próxima', 'Next')} →</button>` : ''}</div>`;
 }

 /* ---------- sons ---------- */
 function soundView(snd) {
  if (!session) session = {kind: 'pairs', round: 0, right: 0, cur: null, picked: null, results: {}};
  const s = session, rounds = 6;
  let game;
  if (s.round >= rounds) game = `<p><b>${s.right} / ${rounds}</b> · ${s.right >= 5 ? L('Teu ouvido já separa esses sons.', 'Your ear already tells these sounds apart.') : L('Normal no começo: ouve os pares de novo, devagar, e repete.', 'Normal at first: listen to the pairs again, slowly, and repeat.')}</p><button class="primary" data-en="prestart">${L('Jogar de novo', 'Play again')}</button>`;
  else {
   s.cur ||= (() => { const p = snd.pairs[Math.floor(Math.random() * snd.pairs.length)]; return {pair: shuffle(p), word: p[Math.floor(Math.random() * 2)]}; })();
   game = `<p class="en-step">${L('Rodada', 'Round')} ${s.round + 1} / ${rounds} · ${s.right} ${L('certas', 'right')}</p><div class="en-actions"><button class="primary" data-en="psay">▶ ${L('Ouvir', 'Listen')}</button><button class="outline" data-en="psay" data-rate="0.7">🐢 ${L('Devagar', 'Slow')}</button></div>
    <div class="en-opts is-two">${s.cur.pair.map(w => { const c = s.picked == null ? '' : w === s.cur.word ? 'is-right' : w === s.picked ? 'is-wrong' : ''; return `<button class="en-opt ${c}" data-en="ppick" data-v="${esc(w)}" ${s.picked != null ? 'disabled' : ''}>${esc(w)}</button>`; }).join('')}</div>
    ${s.picked != null ? `<button class="primary" data-en="pnext">${L('Próxima', 'Next')} →</button>` : ''}`;
  }
  return `<header class="en-unit-head"><button class="quiet" data-en="sounds">← ${L('Sons', 'Sounds')}</button><div><p class="aula-overline">${L('SONS DIFÍCEIS', 'TRICKY SOUNDS')}</p><h2 id="inglesTitle" tabindex="-1">${esc(F(snd, 'title'))}</h2></div></header>
   ${toolbar()}
   <div class="en-sound panel"><p>${esc(F(snd, 'what'))}</p><p class="en-tip">⚠️ ${L('Erro comum', 'Common mistake')}: ${esc(F(snd, 'mistake'))}</p>
    <h3>${L('Pares para ouvir', 'Pairs to listen to')}</h3><div class="en-pairs">${snd.pairs.map(([a, b]) => `<span><button class="outline" data-en="say" data-text="${esc(a)}">▶ ${esc(a)}</button><button class="outline" data-en="say" data-text="${esc(b)}">▶ ${esc(b)}</button></span>`).join('')}</div></div>
   <div class="en-quiz panel"><h3>${L('Qual tu ouviu?', 'Which one did you hear?')}</h3>${game}</div>
   <h3 class="en-subtitle">${L('Frases para repetir', 'Sentences to repeat')}</h3>${shadowList(snd.phrases.map(p => [p]), 'sound-' + snd.id)}`;
 }

 /* ---------- unidade ---------- */
 const TABS = () => [['words', L('Palavras', 'Words')], ['shadow', 'Shadowing'], ['dialogue', L('Diálogo', 'Dialogue')], ['quiz', L('Ouvido', 'Listening')]];
 function unitView(u, tab) {
  const words = u.words.map((w, i) => allWords.find(x => x.id === `${u.id}:${i}`));
  const body = tab === 'words' ? wordsTab(words, F(u, 'title')) : tab === 'shadow' ? shadowList(u.phrases, 'phrase-' + u.id) : tab === 'dialogue' ? dialogueTab(u) : quizTab(u);
  return `<header class="en-unit-head"><button class="quiet" data-en="home">← ${L('Temas', 'Topics')}</button><div><p class="aula-overline">${u.icon} ${L('TEMA', 'TOPIC')}</p><h2 id="inglesTitle" tabindex="-1">${esc(F(u, 'title'))}</h2></div></header>
   ${toolbar()}
   <nav class="en-tabs" aria-label="${L('Formatos de prática', 'Practice modes')}">${TABS().map(([id, l]) => `<button class="${tab === id ? 'is-active' : ''}" data-en="tab" data-id="${id}" ${tab === id ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>
   <div class="en-body">${body}</div>`;
 }
 function reviewView() {
  const list = session?.queue ? null : dueWords();
  if (list && !list.length) { const nd = nextDue(); return `<header class="en-unit-head"><div><p class="aula-overline">${L('REVISÃO ESPAÇADA', 'SPACED REVIEW')}</p><h2 id="inglesTitle" tabindex="-1">${L('Palavras para hoje', 'Words for today')}</h2></div></header>
   <div class="en-done panel"><h3>${L('Nada para revisar hoje.', 'Nothing to review today.')}</h3><p>${nd ? L(`A próxima revisão é em ${nd}. Enquanto isso, um tema novo rende palavras novas.`, `Your next review is on ${nd}. Meanwhile, a new topic brings new words.`) : L('Cada palavra que tu estuda num tema volta aqui no dia certo para não ser esquecida.', 'Every word you study in a topic comes back here on the right day so you do not forget it.')}</p><button class="primary" data-en="home">${L('Ver os temas', 'See the topics')} →</button></div>`; }
  const body = wordsTab(list || session.queue, L('Revisão do dia', 'Daily review'));
  return `<header class="en-unit-head"><div><p class="aula-overline">${L('REVISÃO ESPAÇADA', 'SPACED REVIEW')}</p><h2 id="inglesTitle" tabindex="-1">${L('Palavras para hoje', 'Words for today')}</h2></div></header>${toolbar()}<div class="en-body">${body}</div>`;
 }

 const TAB_OF = {home: 'temas', unit: 'temas', sounds: 'sons', sound: 'sons', review: 'revisar', dict: 'dicionario'};
 const VIEW_OF = {temas: 'home', sons: 'sounds', revisar: 'review', dicionario: 'dict'};
 function render(focus = false) {
  const root = $('inglesRoot'); if (!root) return;
  const v = view;
  root.innerHTML = `<div class="en-wrap">${v.name === 'unit' ? unitView(unitOf(v.id), v.tab || 'words') : v.name === 'sound' ? soundView(D.sounds.find(s => s.id === v.id)) : v.name === 'sounds' ? soundsView() : v.name === 'review' ? reviewView() : v.name === 'dict' ? dictView() : home()}</div>`;
  globalThis.FurgStudyAreas?.syncApp('ingles', TAB_OF[v.name] || 'temas');
  if (focus) { root.querySelector('#inglesTitle')?.focus({preventScroll: true}); root.scrollIntoView?.({block: 'start'}); }
 }

 /* ---------- eventos ---------- */
 async function onClick(e) {
  const b = e.target.closest('[data-en]'); if (!b || b.tagName === 'INPUT') return;
  const act = b.dataset.en, s = session;
  if (act === 'tr') { b.classList.toggle('is-open'); return; }
  if (act === 'home') return go({name: 'home'});
  if (act === 'unit') return go({name: 'unit', id: b.dataset.id, tab: 'words'});
  if (act === 'sound') return go({name: 'sound', id: b.dataset.id});
  if (act === 'review') return go({name: 'review'});
  if (act === 'sounds') return go({name: 'sounds'});
  if (act === 'dopen') { dict.open = dict.open === b.dataset.v ? '' : b.dataset.v; if (session?.dict !== dict.open) session = null; return paintDict(); }
  if (act === 'dcls') { dict.cls = b.dataset.v; dict.limit = 40; return render(); }
  if (act === 'dmore') { dict.limit += 60; return paintDict(); }
  if (act === 'donline') return lookupOnline(dict.q.trim());
  if (act === 'audio') { try { new Audio(b.dataset.text).play(); } catch {} return; }
  if (act === 'tab') return go({...view, tab: b.dataset.id});
  if (act === 'say') return speak(b.dataset.text, Number(b.dataset.rate) || st.rate);
  if (act === 'restart') { session = null; return render(); }
  if (act === 'flip') { s.flipped = true; render(); return speak(s.queue[s.i].en); }
  if (act === 'grade') { const w = s.queue[s.i], ok = b.dataset.ok === '1'; grade(w.id, ok); if (ok) s.right++; s.i++; s.flipped = false; s.result = ''; render(); const nx = s.queue[s.i]; if (nx) speak(nx.en); return; }
  if (act === 'speak' || act === 'shadow' || act === 'dline') {
   const text = b.dataset.text, label = b.innerHTML;
   if (take) { take.stop(); return; }
   b.innerHTML = `■ ${L('Parar', 'Stop')}`; b.classList.add('is-rec');
   const out = await listen(); if (!out) return;
   const r = best(text, out.alts), html = resultMarkup(text, r, out.audio, out.error);
   practiced();
   if (act === 'speak' && view.name === 'dict') { session = {kind: 'dict', dict: dict.open, result: html}; paintDict(); return; }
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
  if (f.dataset.enForm === 'dict-search') { const q = dict.q.trim(); if (q && /^[a-z][a-z' -]*$/i.test(q) && !dictMatches().some(x => x.en.toLowerCase() === q.toLowerCase()) && !dict.online[q.toLowerCase()]) lookupOnline(q); else dict.open = dictMatches()[0]?.key || ''; return paintDict(); }
  const s = session, q = s.qs[s.i]; s.typed = $('enDict').value; s.picked = s.typed;
  if (compare(q.answer, s.typed).score >= 80) s.right++;
  practiced(); render();
 }
 let bound = false;
 function show(tab) {
  const root = $('inglesRoot'); if (!root) return;
  if (tab && VIEW_OF[tab] && !(VIEW_OF[tab] === view.name)) { synth?.cancel(); take?.stop(); view = {name: VIEW_OF[tab]}; session = null; }
  else if (!tab && view.name !== 'home' && TAB_OF[view.name] !== 'temas') { view = {name: 'home'}; session = null; }
  if (!bound) {
   bound = true; root.addEventListener('click', onClick); root.addEventListener('change', onChange); root.addEventListener('submit', onSubmit);
   root.addEventListener('input', e => { if (e.target.id === 'enDictQ') { dict.q = e.target.value; dict.limit = 40; dict.open = ''; paintDict(); } });
   root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.en === 'tr') { e.preventDefault(); e.target.classList.toggle('is-open'); } });
   document.addEventListener('furg:lang', () => { if (document.documentElement.dataset.studyView === 'ingles') render(); });
  }
  render();
 }
 globalThis.FurgEnglish = {show, render, compare, words: allWords, dictionary: DICT};
})();
