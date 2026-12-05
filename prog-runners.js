'use strict';
/* Execução de C++ e Java para a área de Programação: compila no Compiler Explorer (godbolt.org) e,
   se ele não responder, no Wandbox. Também traduz erros de compilação e de execução e avalia os testes
   das trilhas C++, Java e Terminal (saída, código e arquivos). */
(function (root) {
 const CFG = {
  cpp: {godbolt: 'g132', args: '-std=c++20 -O1', wandbox: /^gcc-\d/, file: 'main.cpp', wbOptions: 'c++20'},
  java: {godbolt: 'java2601', args: '', wandbox: /^openjdk-jdk-/, file: 'Main.java', wbOptions: ''},
 };
 const strip = s => String(s || '').replace(/\u001b\[[0-9;]*[A-Za-z]/g, '');
 const T = (lang, pt, en) => lang === 'en' ? en : pt;

 // Java no Compiler Explorer: a classe não pode ser public e a saída precisa ser UTF-8 para acentos.
 function prepJava(src) {
  let s = src.replace(/\bpublic\s+((?:final\s+)?class\s+Main\b)/, '$1');
  return s.replace(/(\bclass\s+Main\b[^{]*\{)/, '$1 static { try { System.setOut(new java.io.PrintStream(new java.io.FileOutputStream(java.io.FileDescriptor.out), true, "UTF-8")); } catch (Exception e) {} }');
 }
 function withTimeout(ms) { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); return {signal: c.signal, done: () => clearTimeout(t)}; }

 async function viaGodbolt(lang, code, stdin) {
  const cfg = CFG[lang], t = withTimeout(30000);
  try {
   const r = await fetch(`https://godbolt.org/api/compiler/${cfg.godbolt}/compile`, {method: 'POST', signal: t.signal, headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify({source: lang === 'java' ? prepJava(code) : code, options: {userArguments: cfg.args, executeParameters: {args: [], stdin}, compilerOptions: {executorRequest: true}, filters: {execute: true}}})});
   if (!r.ok) throw new Error('HTTP ' + r.status);
   const d = await r.json();
   const build = d.buildResult || {}, compileErr = (build.stderr || []).map(x => x.text).join('\n');
   if (build.code && build.code !== 0) return {compileError: strip(compileErr)};
   return {stdout: (d.stdout || []).map(x => x.text).join('\n') + ((d.stdout || []).length ? '\n' : ''), stderr: strip((d.stderr || []).map(x => x.text).join('\n')), code: d.code, timedOut: !!d.timedOut, warnings: strip(compileErr)};
  } finally { t.done(); }
 }
 let wbNames = null;
 async function viaWandbox(lang, code, stdin) {
  const cfg = CFG[lang], t = withTimeout(60000);
  try {
   if (!wbNames) { const l = await (await fetch('https://wandbox.org/api/list.json', {signal: t.signal})).json(); wbNames = {cpp: l.find(c => cfg && CFG.cpp.wandbox.test(c.name) && c.language === 'C++')?.name, java: l.find(c => CFG.java.wandbox.test(c.name) && c.language === 'Java')?.name}; }
   const r = await fetch('https://wandbox.org/api/compile.json', {method: 'POST', signal: t.signal, headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({compiler: wbNames[lang], code, stdin, options: cfg.wbOptions})});
   const d = await r.json();
   if (d.compiler_error && String(d.status) !== '0' && !d.program_output) return {compileError: strip(d.compiler_error).replace(/prog\.(cc|java)/g, '<source>')};
   return {stdout: d.program_output || '', stderr: strip(d.program_error || ''), code: Number(d.status) || 0, timedOut: /Killed|time limit/i.test(d.signal || '')};
  } finally { t.done(); }
 }
 async function compileRun(lang, code, stdin = '') {
  try { return await viaGodbolt(lang, code, stdin); }
  catch (e) {
   try { return await viaWandbox(lang, code, stdin); }
   catch (e2) { return {falha: String(e2?.message || e?.message || e)}; }
  }
 }

 /* ---------- erros explicados ---------- */
 const HINTS = {
  cpp: [
   [/was not declared in this scope/, 'Esse nome não foi declarado. Confere a escrita (maiúsculas contam), se declarou a variável antes e se incluiu a biblioteca certa.', 'That name was not declared. Check the spelling (capitals matter), that you declared it first and included the right library.'],
   [/expected ';'/, "Faltou ponto e vírgula (;) no fim da linha anterior.", 'A semicolon (;) is missing at the end of the previous line.'],
   [/expected '}'|expected declaration before '}'/, 'As chaves { } não fecham direito. Cada { precisa de um }.', 'The braces { } do not match. Every { needs a }.'],
   [/no match for 'operator/, 'Tipos que não combinam nesse operador, como somar texto com número ou ler com cin um tipo errado.', 'Types that do not match this operator, like adding text to a number.'],
   [/cannot convert|invalid conversion/, 'Tipos incompatíveis: o valor não pode virar o tipo pedido.', 'Incompatible types: the value cannot become the requested type.'],
   [/no matching function for call/, 'A função foi chamada com argumentos diferentes dos parâmetros dela.', 'The function was called with arguments that do not match its parameters.'],
   [/'main' must return 'int'/, 'main precisa ser int main().', 'main must be int main().'],
   [/missing terminating " character/, 'Faltou fechar as aspas do texto.', 'The string quotes are not closed.'],
  ],
  java: [
   [/cannot find symbol/, 'Esse nome não existe. Confere a escrita (maiúsculas contam), se declarou a variável e se importou a classe (java.util.*).', 'That name does not exist. Check the spelling (capitals matter), that you declared it and imported the class (java.util.*).'],
   [/';' expected/, 'Faltou ponto e vírgula (;) no fim da linha.', 'A semicolon (;) is missing at the end of the line.'],
   [/incompatible types/, 'Tipos incompatíveis, como guardar texto num int. Converte com Integer.parseInt() ou String.valueOf().', 'Incompatible types, like storing text in an int. Convert with Integer.parseInt() or String.valueOf().'],
   [/missing return statement/, 'O método promete devolver um valor, mas tem um caminho sem return.', 'The method promises to return a value, but one path has no return.'],
   [/might not have been initialized/, 'A variável pode ser usada sem ter recebido um valor. Dá um valor inicial a ela.', 'The variable may be used before getting a value. Give it an initial value.'],
   [/reached end of file while parsing|class, interface, enum, or record expected/, 'As chaves { } não fecham direito. Cada { precisa de um }.', 'The braces { } do not match. Every { needs a }.'],
   [/unclosed string literal/, 'Faltou fechar as aspas do texto.', 'The string quotes are not closed.'],
   [/non-static (method|variable)/, 'Dentro de main (static) só dá para chamar métodos static, ou criar um objeto antes.', 'Inside main (static) you can only call static methods, or create an object first.'],
  ],
  runtime: [
   [/ArrayIndexOutOfBoundsException|IndexOutOfBoundsException|StringIndexOutOfBounds/, 'Posição fora do vetor ou do texto. As posições vão de 0 até o tamanho − 1.', 'Index outside the array or string. Positions go from 0 to length − 1.'],
   [/ArithmeticException/, 'Divisão de inteiro por zero.', 'Integer division by zero.'],
   [/NullPointerException/, 'Um objeto ainda não foi criado (está null) e o código tentou usá-lo.', 'An object was not created yet (it is null) and the code tried to use it.'],
   [/InputMismatchException|NumberFormatException/, 'A entrada não é do tipo esperado, como ler um número e receber texto.', 'The input is not of the expected type, like reading a number and getting text.'],
   [/NoSuchElementException/, 'O programa pediu mais entradas do que as linhas da caixa Entrada.', 'The program asked for more input than the lines in the Input box.'],
   [/SIGSEGV/, 'Falha de segmentação: acesso a uma posição de memória inválida, quase sempre índice fora do vetor ou ponteiro inválido.', 'Segmentation fault: invalid memory access, usually an index outside the array or a bad pointer.'],
   [/SIGFPE/, 'Divisão de inteiro por zero.', 'Integer division by zero.'],
  ],
 };
 const hintFor = (list, text, lang) => { const h = list.find(([re]) => re.test(text)); return h ? T(lang, h[1], h[2]) : ''; };
 function explain(langCode, r, ui = 'pt') {
  // Converte o resultado do compilador num erro no mesmo formato do Python: {tipo, mensagem, linha, dica}.
  if (r.compileError != null) {
   const text = r.compileError.replace(/<source>/g, CFG[langCode].file);
   const lines = text.split('\n');
   const first = lines.find(l => /\berror\b/.test(l)) || lines[0] || '';
   const m = langCode === 'cpp' ? /:(\d+):\d+: (?:fatal )?error: (.*)$/.exec(first) : /:(\d+): error: (.*)$/.exec(first);
   return {tipo: T(ui, 'Erro de compilação', 'Compile error'), mensagem: m ? m[2] : first, linha: m ? +m[1] : null, dica: hintFor(HINTS[langCode], text, ui), completo: text.trim()};
  }
  if (r.timedOut) return {tipo: T(ui, 'Tempo esgotado', 'Time limit'), mensagem: T(ui, 'O programa demorou demais e foi parado.', 'The program took too long and was stopped.'), linha: null, dica: T(ui, 'Provavelmente um laço que nunca termina: confere se a condição muda dentro dele.', 'Probably a loop that never ends: check that its condition changes inside it.')};
  const err = r.stderr || '';
  if (langCode === 'java') {
   const m = /Exception in thread "main" ([\w.$]+)(?::\s*(.*))?/.exec(err);
   if (m) { const ln = /\((?:example|Main)\.java:(\d+)\)/.exec(err); return {tipo: m[1].split('.').pop(), mensagem: m[2] || m[1], linha: ln ? +ln[1] : null, dica: hintFor(HINTS.runtime, err, ui)}; }
  }
  if (r.code && r.code !== 0) {
   const sig = /signal: (\w+)/.exec(err);
   return {tipo: sig ? sig[1] : T(ui, 'Erro na execução', 'Runtime error'), mensagem: sig ? T(ui, `O programa foi encerrado pelo sinal ${sig[1]}.`, `The program was stopped by signal ${sig[1]}.`) : T(ui, `O programa terminou com o código ${r.code}.`, `The program ended with exit code ${r.code}.`), linha: null, dica: hintFor(HINTS.runtime, err, ui)};
  }
  return null;
 }

 /* ---------- testes das trilhas C++, Java e Terminal ---------- */
 // Um teste é um objeto: {n: rótulo, in: entrada, has, not, last, lines, eq, src, nosrc, file, dir, missing, content, status}.
 const tokens = s => s.trim().split(/\s+/);
 function evaluate(t, r, ui = 'pt') {
  const out = r.out ?? '', lines = out.split('\n').map(s => s.trim()).filter(Boolean), last = lines[lines.length - 1] ?? '';
  const fail = msg => ({ok: false, detalhe: msg});
  for (const s of [].concat(t.has ?? [])) if (!out.includes(s)) return fail(T(ui, `A saída não tem “${s}”.`, `The output does not contain “${s}”.`));
  for (const s of [].concat(t.not ?? [])) if (out.includes(s)) return fail(T(ui, `A saída não deveria ter “${s}”.`, `The output should not contain “${s}”.`));
  if (t.last != null) { const want = String(t.last); if (!(last === want || tokens(last).pop() === want)) return fail(T(ui, `A última linha deveria terminar em “${want}”, mas foi “${last}”.`, `The last line should end with “${want}”, but it was “${last}”.`)); }
  if (t.lines) { const got = lines.slice(-t.lines.length); if (JSON.stringify(lines) !== JSON.stringify(t.lines) && JSON.stringify(got) !== JSON.stringify(t.lines)) return fail(T(ui, `Esperava as linhas: ${t.lines.join(' / ')}`, `Expected the lines: ${t.lines.join(' / ')}`)); }
  if (t.eq != null && out.trim() !== String(t.eq).trim()) return fail(T(ui, `Esperava exatamente: ${t.eq}`, `Expected exactly: ${t.eq}`));
  const src = r.src || '';
  const clean = src.replace(/\/\/.*$|#(?!include|!).*$/gm, '');
  for (const s of [].concat(t.src ?? [])) if (!clean.includes(s)) return fail(T(ui, `O código precisa usar “${s}”.`, `The code must use “${s}”.`));
  for (const s of [].concat(t.nosrc ?? [])) if (clean.includes(s)) return fail(T(ui, `O código não pode usar “${s}”.`, `The code must not use “${s}”.`));
  if (t.status != null && r.status !== t.status) return fail(T(ui, `O código de saída deveria ser ${t.status}.`, `The exit status should be ${t.status}.`));
  if (t.file || t.dir || t.missing) {
   const fs = r.fs; if (!fs) return fail('sem sistema de arquivos');
   const sh = root.FurgShell, abs = p => p.startsWith('/') ? p : sh.HOME + '/' + p;
   if (t.dir) { const n = fs.get(abs(t.dir)); if (!n || n.t !== 'd') return fail(T(ui, `Não existe a pasta ${t.dir}.`, `The folder ${t.dir} does not exist.`)); }
   if (t.missing) { if (fs.get(abs(t.missing))) return fail(T(ui, `${t.missing} ainda existe.`, `${t.missing} still exists.`)); }
   if (t.file) {
    const n = fs.get(abs(t.file));
    if (!n || n.t !== 'f') return fail(T(ui, `Não existe o arquivo ${t.file}.`, `The file ${t.file} does not exist.`));
    for (const s of [].concat(t.content ?? [])) if (!n.d.includes(s)) return fail(T(ui, `${t.file} não contém “${s}”.`, `${t.file} does not contain “${s}”.`));
    if (t.exec && !(n.m & 0o100)) return fail(T(ui, `${t.file} não tem permissão de execução (chmod +x).`, `${t.file} is not executable (chmod +x).`));
   }
  }
  return {ok: true, detalhe: ''};
 }

 const api = {compileRun, explain, evaluate, prepJava, CFG};
 root.FurgRunners = api;
 if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
