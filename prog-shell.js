'use strict';
/* Terminal Linux simulado para a área de Programação: um interpretador de Bash em JavaScript com
   sistema de arquivos virtual. Cobre o que se usa no dia a dia e nas aulas: navegação, arquivos,
   pipes, redirecionamento, variáveis, if/for/while, test, scripts e os comandos de texto mais comuns.
   Puro e determinístico: roda igual no navegador e no Node (usado nos testes contra o bash real). */
(function (root) {
 const HOME = '/home/daniel', USER = 'daniel', HOST = 'brinio';
 const LIMIT_STEPS = 200000, LIMIT_LOOP = 10000, LIMIT_OUT = 200000;

 class ShellError extends Error { constructor(msg, code = 1) { super(msg); this.code = code; } }
 class ExitSignal { constructor(code) { this.code = code; } }
 class FlowSignal { constructor(kind) { this.kind = kind; } }

 /* ---------- sistema de arquivos ---------- */
 const dir = (m = 0o755) => ({t: 'd', c: {}, m});
 const file = (d = '', m = 0o644) => ({t: 'f', d, m});
 function baseFS() {
  const r = dir();
  r.c.home = dir(); r.c.home.c.daniel = dir(); r.c.tmp = dir(0o777); r.c.etc = dir(); r.c.usr = dir(); r.c.usr.c.bin = dir(); r.c.dev = dir();
  r.c.etc.c.hostname = file(HOST + '\n');
  r.c.etc.c['os-release'] = file('NAME="Ubuntu"\nVERSION="24.04 LTS (Noble Numbat)"\nID=ubuntu\n');
  r.c.dev.c.null = file('', 0o666);
  return r;
 }
 function split(path) { return path.split('/').filter(Boolean); }
 function normalize(cwd, path, home = HOME) {
  if (path === '~' || path.startsWith('~/')) path = home + path.slice(1);
  const parts = path.startsWith('/') ? [] : split(cwd);
  for (const p of split(path)) { if (p === '.') continue; if (p === '..') parts.pop(); else parts.push(p); }
  return '/' + parts.join('/');
 }
 class FS {
  constructor(root) { this.root = root || baseFS(); }
  get(abs) { let n = this.root; for (const p of split(abs)) { if (!n || n.t !== 'd') return null; n = n.c[p]; } return n || null; }
  parent(abs) { const parts = split(abs), name = parts.pop(); return {dir: this.get('/' + parts.join('/')), name}; }
  json() { return JSON.stringify(this.root); }
 }
 function seedFS(files = {}, dirs = []) {
  const fs = new FS();
  for (const d of dirs) mkdirp(fs, normalize(HOME, d));
  for (const [p, content] of Object.entries(files)) {
   const abs = normalize(HOME, p), {name} = fs.parent(abs);
   mkdirp(fs, abs.slice(0, abs.length - name.length - 1) || '/');
   fs.parent(abs).dir.c[name] = file(content);
  }
  return fs;
 }
 function mkdirp(fs, abs) { let n = fs.root; for (const p of split(abs)) { if (!n.c[p]) n.c[p] = dir(); n = n.c[p]; if (n.t !== 'd') throw new ShellError(`mkdir: cannot create directory ‘${abs}': Not a directory`); } return n; }

 /* ---------- léxico ---------- */
 const isNameStart = c => /[A-Za-z_]/.test(c), isName = c => /[A-Za-z0-9_]/.test(c);
 function readBalanced(s, i, open, close) {
  // i aponta logo depois do delimitador de abertura; devolve [conteúdo, índice depois do fechamento]
  let depth = 1, j = i, q = null;
  for (; j < s.length; j++) {
   const ch = s[j];
   if (q) { if (ch === '\\' && q === '"') { j++; continue; } if (ch === q) q = null; continue; }
   if (ch === '\\') { j++; continue; }
   if (ch === '"' || ch === "'") { q = ch; continue; }
   if (s.startsWith(open, j)) { depth++; j += open.length - 1; continue; }
   if (s.startsWith(close, j)) { depth--; if (!depth) return [s.slice(i, j), j + close.length]; j += close.length - 1; }
  }
  throw new ShellError(`bash: syntax error: unexpected end of file (faltou fechar ${close})`, 2);
 }
 function readDollar(s, i, q) {
  // s[i] === '$'
  const n = s[i + 1];
  if (s.startsWith('$((', i)) { const [body, end] = readBalanced(s, i + 3, '((', '))'); return [{t: 'arith', v: body, q}, end]; }
  if (n === '(') { const [body, end] = readBalanced(s, i + 2, '(', ')'); return [{t: 'cmd', v: body, q}, end]; }
  if (n === '{') { const close = s.indexOf('}', i + 2); if (close < 0) throw new ShellError('bash: bad substitution', 1); return [{t: 'brace', v: s.slice(i + 2, close), q}, close + 1]; }
  if (n && isNameStart(n)) { let j = i + 1; while (j < s.length && isName(s[j])) j++; return [{t: 'var', v: s.slice(i + 1, j), q}, j]; }
  if (n && /[0-9?#$@*!]/.test(n)) return [{t: 'var', v: n, q}, i + 2];
  return [{t: 'lit', v: '$', q}, i + 1];
 }
 const OPS = ['2>&1', '&>>', '&>', '2>>', '2>', '>&2', '>>', '&&', '||', ';;', '|', '&', ';', '<', '>', '(', ')', '\n'];
 function lex(src) {
  const toks = []; let i = 0, parts = null, raw = '';
  const lit = (v, q) => { parts ||= []; const last = parts[parts.length - 1]; if (last && last.t === 'lit' && last.q === q) last.v += v; else parts.push({t: 'lit', v, q}); };
  const end = () => { if (parts) toks.push({type: 'word', parts, raw}); parts = null; raw = ''; };
  while (i < src.length) {
   const ch = src[i];
   if (ch === ' ' || ch === '\t' || ch === '\r') { end(); i++; continue; }
   if (ch === '#' && !parts) { while (i < src.length && src[i] !== '\n') i++; continue; }
   if (ch === '\\') { if (src[i + 1] === '\n') { i += 2; continue; } lit(src[i + 1] ?? '', true); raw += src.slice(i, i + 2); i += 2; continue; }
   if (ch === "'") { const j = src.indexOf("'", i + 1); if (j < 0) throw new ShellError("bash: unexpected EOF while looking for matching `''", 2); lit(src.slice(i + 1, j), true); (parts ||= []); raw += src.slice(i, j + 1); i = j + 1; continue; }
   if (ch === '"') {
    let j = i + 1; parts ||= [];
    let buf = '';
    const flush = () => { if (buf) { parts.push({t: 'lit', v: buf, q: true}); buf = ''; } };
    for (;;) {
     if (j >= src.length) throw new ShellError('bash: unexpected EOF while looking for matching `"\'', 2);
     const c = src[j];
     if (c === '"') { j++; break; }
     if (c === '\\' && '"\\$`\n'.includes(src[j + 1])) { if (src[j + 1] !== '\n') buf += src[j + 1]; j += 2; continue; }
     if (c === '$') { flush(); const [p, k] = readDollar(src, j, true); parts.push(p); j = k; continue; }
     if (c === '`') { flush(); const k = src.indexOf('`', j + 1); if (k < 0) throw new ShellError('bash: unexpected EOF while looking for matching ``\'', 2); parts.push({t: 'cmd', v: src.slice(j + 1, k), q: true}); j = k + 1; continue; }
     buf += c; j++;
    }
    flush(); if (!parts.length) parts.push({t: 'lit', v: '', q: true});
    raw += src.slice(i, j); i = j; continue;
   }
   if (ch === '$') { const [p, k] = readDollar(src, i, false); (parts ||= []).push(p); raw += src.slice(i, k); i = k; continue; }
   if (ch === '`') { const k = src.indexOf('`', i + 1); if (k < 0) throw new ShellError('bash: unexpected EOF while looking for matching ``\'', 2); (parts ||= []).push({t: 'cmd', v: src.slice(i + 1, k), q: false}); raw += src.slice(i, k + 1); i = k + 1; continue; }
   // operadores (2> só quando o "2" está sozinho)
   if (!parts || (raw === '2' && src[i] === '>') || (raw === '' )) {
    const op = OPS.find(o => src.startsWith(o, raw === '2' ? i - 1 : i) && (o.startsWith('2') ? raw === '2' : !parts));
    if (op) { if (op.startsWith('2')) { parts = null; raw = ''; i += op.length - 1; } else { i += op.length; } toks.push({type: 'op', v: op}); continue; }
   }
   if (parts && '|&;<>()\n'.includes(ch)) { end(); continue; }
   lit(ch, false); raw += ch; i++;
  }
  end();
  return toks;
 }

 /* ---------- sintaxe ---------- */
 const KEYWORDS = new Set(['if', 'then', 'elif', 'else', 'fi', 'for', 'in', 'do', 'done', 'while', 'until', '!', '{', '}']);
 const wordText = t => t && t.type === 'word' && t.parts.length === 1 && t.parts[0].t === 'lit' && !t.parts[0].q ? t.parts[0].v : null;
 function parse(src) {
  const toks = lex(src); let i = 0;
  const peek = () => toks[i], next = () => toks[i++];
  const isOp = (v) => toks[i] && toks[i].type === 'op' && toks[i].v === v;
  const isKw = (v) => wordText(toks[i]) === v;
  const skipNl = () => { while (isOp('\n') || isOp(';')) i++; };
  const expectKw = (v) => { skipNl(); if (!isKw(v)) throw new ShellError(`bash: syntax error near unexpected token \`${peek() ? (peek().v ?? peek().raw) : 'fim do arquivo'}'${v ? ` (esperava ${v})` : ''}`, 2); i++; };
  function list(stops) {
   const items = [];
   for (;;) {
    while (isOp('\n') || isOp(';')) i++;
    if (!peek() || stops.some(isKw) || isOp(')')) break;
    const node = andOr(stops);
    let sep = ';';
    if (isOp(';') || isOp('\n') || isOp('&')) sep = next().v;
    items.push({node, sep});
   }
   return {k: 'list', items};
  }
  function andOr(stops) {
   const first = pipeline(stops), rest = [];
   while (isOp('&&') || isOp('||')) { const op = next().v; while (isOp('\n')) i++; rest.push([op, pipeline(stops)]); }
   return rest.length ? {k: 'andor', first, rest} : first;
  }
  function pipeline(stops) {
   let bang = false; if (isKw('!')) { bang = true; i++; }
   const cmds = [command(stops)];
   while (isOp('|')) { i++; while (isOp('\n')) i++; cmds.push(command(stops)); }
   return cmds.length > 1 || bang ? {k: 'pipe', bang, cmds} : cmds[0];
  }
  function redirs(node) {
   while (peek() && peek().type === 'op' && ['>', '>>', '<', '2>', '2>>', '&>', '&>>', '2>&1', '>&2'].includes(peek().v)) {
    const op = next().v;
    if (op === '2>&1' || op === '>&2') { node.redirs.push({op}); continue; }
    const t = next(); if (!t || t.type !== 'word') throw new ShellError(`bash: syntax error near unexpected token \`${t ? t.v : 'newline'}'`, 2);
    node.redirs.push({op, target: t.parts});
   }
   return node;
  }
  function command(stops) {
   const kw = wordText(peek());
   if (kw === 'if') {
    i++; const clauses = []; let otherwise = null;
    const cond = list(['then']); expectKw('then'); const body = list(['elif', 'else', 'fi']); clauses.push([cond, body]);
    for (;;) {
     if (isKw('elif')) { i++; const c = list(['then']); expectKw('then'); clauses.push([c, list(['elif', 'else', 'fi'])]); continue; }
     if (isKw('else')) { i++; otherwise = list(['fi']); }
     expectKw('fi'); break;
    }
    return redirs({k: 'if', clauses, otherwise, redirs: []});
   }
   if (kw === 'for') {
    i++; const v = next(); const name = wordText(v);
    if (!name || !/^[A-Za-z_]\w*$/.test(name)) throw new ShellError(`bash: \`${v ? v.raw : ''}': not a valid identifier`, 2);
    let items = null;
    while (isOp('\n')) i++;
    if (isKw('in')) { i++; items = []; while (peek() && peek().type === 'word' && !isOp(';')) items.push(next().parts); }
    expectKw('do'); const body = list(['done']); expectKw('done');
    return redirs({k: 'for', name, items, body, redirs: []});
   }
   if (kw === 'while' || kw === 'until') {
    i++; const cond = list(['do']); expectKw('do'); const body = list(['done']); expectKw('done');
    return redirs({k: 'while', until: kw === 'until', cond, body, redirs: []});
   }
   if (kw === '{') { i++; const body = list(['}']); expectKw('}'); return redirs({k: 'group', body, redirs: []}); }
   if (isOp('(')) { i++; const body = list([]); if (!isOp(')')) throw new ShellError("bash: syntax error: faltou ')'", 2); i++; return redirs({k: 'subshell', body, redirs: []}); }
   if (kw && ['then', 'elif', 'else', 'fi', 'do', 'done', 'in', '}'].includes(kw)) throw new ShellError(`bash: syntax error near unexpected token \`${kw}'`, 2);
   const node = {k: 'simple', assigns: [], words: [], redirs: []};
   for (;;) {
    const t = peek();
    if (!t) break;
    if (t.type === 'op') {
     if (['>', '>>', '<', '2>', '2>>', '&>', '&>>', '2>&1', '>&2'].includes(t.v)) { redirs(node); continue; }
     if (t.v === '(' && node.words.length === 1) throw new ShellError('bash: funções não são suportadas neste terminal', 2);
     break;
    }
    const m = !node.words.length && t.parts[0].t === 'lit' && !t.parts[0].q && /^([A-Za-z_]\w*)=/.exec(t.parts[0].v);
    if (m) { i++; const rest = [{...t.parts[0], v: t.parts[0].v.slice(m[0].length)}, ...t.parts.slice(1)].filter(p => !(p.t === 'lit' && p.v === '' && !p.q)); node.assigns.push([m[1], rest]); continue; }
    node.words.push(next().parts);
   }
   if (!node.words.length && !node.assigns.length && !node.redirs.length) {
    const t = peek(); throw new ShellError(`bash: syntax error near unexpected token \`${t ? (t.v ?? t.raw) : 'newline'}'`, 2);
   }
   return node;
  }
  const prog = list([]);
  if (i < toks.length) { const t = peek(); throw new ShellError(`bash: syntax error near unexpected token \`${t.v ?? t.raw}'`, 2); }
  return prog;
 }

 /* ---------- aritmética $(( )) ---------- */
 function arith(expr, sh) {
  const src = expr.replace(/\$\{?([A-Za-z_]\w*)\}?/g, (_, n) => sh.vars[n] ?? '0');
  const toks = src.match(/\d+|[A-Za-z_]\w*|\*\*|<=|>=|==|!=|&&|\|\||[-+*/%()<>!]/g) || [];
  let i = 0;
  const val = t => /^\d+$/.test(t) ? parseInt(t, 10) : parseInt(sh.vars[t] ?? '0', 10) || 0;
  const prec = {'||': 1, '&&': 2, '==': 3, '!=': 3, '<': 4, '>': 4, '<=': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, '**': 7};
  function unary() {
   const t = toks[i++];
   if (t === '(') { const v = expr2(0); if (toks[i++] !== ')') throw new ShellError(`bash: ${expr}: syntax error in expression`); return v; }
   if (t === '-') return -unary(); if (t === '+') return unary(); if (t === '!') return unary() ? 0 : 1;
   if (t === undefined) throw new ShellError(`bash: ${expr}: syntax error: operand expected`);
   return val(t);
  }
  function expr2(min) {
   let left = unary();
   for (;;) {
    const op = toks[i]; const p = prec[op]; if (!p || p < min) break; i++;
    const right = expr2(op === '**' ? p : p + 1);
    if ((op === '/' || op === '%') && right === 0) throw new ShellError(`bash: ${expr}: division by 0 (error token is "${expr.trim().split(/[/%]/).pop().trim()}")`);
    left = {'+': left + right, '-': left - right, '*': left * right, '/': Math.trunc(left / right), '%': left % right, '**': left ** right, '<': +(left < right), '>': +(left > right), '<=': +(left <= right), '>=': +(left >= right), '==': +(left === right), '!=': +(left !== right), '&&': +(!!left && !!right), '||': +(!!left || !!right)}[op];
   }
   return left;
  }
  if (!toks.length) return 0;
  const v = expr2(0); if (i < toks.length) throw new ShellError(`bash: ${expr}: syntax error in expression (error token is "${toks.slice(i).join(' ')}")`);
  return v;
 }

 /* ---------- glob ---------- */
 const hasGlob = s => /[*?[]/.test(s);
 function globRe(pat) {
  let re = '';
  for (let k = 0; k < pat.length; k++) {
   const ch = pat[k];
   if (ch === '*') re += '[^/]*';
   else if (ch === '?') re += '[^/]';
   else if (ch === '[' && pat.indexOf(']', k + 2) > k) { const end = pat.indexOf(']', k + 2); re += '[' + pat.slice(k + 1, end).replace(/^!/, '^').replace(/\\/g, '\\\\') + ']'; k = end; }
   else re += ch.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp('^' + re + '$');
 }
 function glob(sh, pattern) {
  const abs = pattern.startsWith('/'), segs = split(pattern);
  let paths = [abs ? '/' : ''];
  for (let k = 0; k < segs.length; k++) {
   const seg = segs[k], out = [];
   for (const base of paths) {
    const full = normalize(sh.cwd, base || '.');
    if (!hasGlob(seg)) { const cand = base ? (base.endsWith('/') ? base + seg : base + '/' + seg) : seg; if (sh.fs.get(normalize(sh.cwd, cand))) out.push(cand); continue; }
    const node = sh.fs.get(full); if (!node || node.t !== 'd') continue;
    const re = globRe(seg);
    for (const name of Object.keys(node.c).sort()) if (re.test(name) && (!name.startsWith('.') || seg.startsWith('.'))) out.push(base ? (base.endsWith('/') ? base + name : base + '/' + name) : name);
   }
   paths = out;
  }
  return paths.sort();
 }

 /* ---------- shell ---------- */
 class Shell {
  constructor({fs, cwd = HOME, vars = {}, stdinLines = []} = {}) {
   this.fs = fs || seedFS();
   this.cwd = cwd;
   this.vars = {HOME, USER, PWD: cwd, SHELL: '/bin/bash', PATH: '/usr/local/bin:/usr/bin:/bin', HOSTNAME: HOST, ...vars};
   this.status = 0; this.steps = 0; this.history = []; this.stdinLines = [...stdinLines]; this.tty = false; this.clearRequested = false;
  }
  tick() { if (++this.steps > LIMIT_STEPS) throw new ShellError('bash: execução interrompida: comandos demais (laço infinito?)', 130); }
  run(src, {tty = false} = {}) {
   // Executa um script; devolve {stdout, stderr, status}.
   this.tty = tty; this.steps = 0; this.clearRequested = false;
   let out = '', err = '';
   const io = {stdin: '', rd: null, out: s => { out += s; if (out.length > LIMIT_OUT) throw new ShellError('bash: saída grande demais, interrompida', 1); }, err: s => { err += s; }};
   try { const ast = parse(src); this.execList(ast, io); }
   catch (e) {
    if (e instanceof ExitSignal) this.status = e.code;
    else if (e instanceof FlowSignal) this.status = 0;
    else if (e instanceof ShellError) { io.err(e.message.replace(/\n?$/, '\n')); this.status = e.code; }
    else throw e;
   }
   return {stdout: out, stderr: err, status: this.status, clear: this.clearRequested};
  }
  /* expansão */
  expandPart(p) {
   if (p.t === 'lit') return p.v;
   if (p.t === 'var') return this.getVar(p.v);
   if (p.t === 'brace') {
    const b = p.v; let m;
    if ((m = /^#([A-Za-z_]\w*)$/.exec(b))) return String((this.vars[m[1]] ?? '').length);
    if ((m = /^([A-Za-z_]\w*):-(.*)$/.exec(b))) return this.vars[m[1]] ? this.vars[m[1]] : m[2];
    if ((m = /^([A-Za-z_]\w*|[0-9?#$])$/.exec(b))) return this.getVar(m[1]);
    throw new ShellError(`bash: \${${b}}: bad substitution`);
   }
   if (p.t === 'arith') return String(arith(p.v, this));
   if (p.t === 'cmd') return this.substitute(p.v);
   return '';
  }
  getVar(n) { if (n === '?') return String(this.status); if (n === '$') return '4242'; if (n === '#') return '0'; if (n === '0') return 'bash'; if (/^[1-9@*!]$/.test(n)) return ''; return this.vars[n] ?? ''; }
  substitute(src) {
   const sub = new Shell({fs: this.fs, cwd: this.cwd, vars: {...this.vars}}); sub.steps = this.steps; sub.stdinLines = this.stdinLines;
   let out = '';
   try { const ast = parse(src); sub.execList(ast, {stdin: '', out: s => { out += s; }, err: s => this._err?.(s)}); }
   catch (e) { if (e instanceof ShellError) this._err?.(e.message + '\n'); else if (!(e instanceof ExitSignal)) throw e; }
   this.steps = sub.steps; this.status = sub.status;
   return out.replace(/\n+$/, '');
  }
  expandWord(parts) {
   // Uma palavra pode virar várias (divisão por espaço em expansões sem aspas) e casar arquivos (glob).
   const fields = [['', false, false]]; // [texto, temAspas, globAtivo]
   if (parts[0] && parts[0].t === 'lit' && !parts[0].q && /^~(\/|$)/.test(parts[0].v)) parts = [{...parts[0], v: this.vars.HOME + parts[0].v.slice(1)}, ...parts.slice(1)];
   for (const p of parts) {
    const v = this.expandPart(p);
    if (p.q || p.t === 'lit') {
     const f = fields[fields.length - 1]; f[0] += v; if (p.q) f[1] = true; else if (hasGlob(v)) f[2] = true;
     continue;
    }
    const pieces = v.split(/[ \t\n]+/);
    pieces.forEach((piece, k) => {
     if (k > 0) fields.push(['', false, false]);
     fields[fields.length - 1][0] += piece;
    });
   }
   const out = [];
   for (const [text, quoted, globbing] of fields) {
    if (!text && !quoted && parts.some(p => p.t !== 'lit')) continue;
    if (globbing) { const m = glob(this, text); if (m.length) { out.push(...m); continue; } }
    out.push(text);
   }
   return out;
  }
  expandOne(parts) { return parts.map(p => this.expandPart(p)).join(''); }
  /* execução */
  execList(list, io) { for (const {node} of list.items) this.exec(node, io); return this.status; }
  exec(node, io) {
   this.tick();
   switch (node.k) {
    case 'list': return this.execList(node, io);
    case 'andor': {
     this.exec(node.first, io);
     for (const [op, n] of node.rest) { if ((op === '&&') === (this.status === 0)) this.exec(n, io); }
     return this.status;
    }
    case 'pipe': {
     let data = io.stdin;
     node.cmds.forEach((c, k) => {
      const last = k === node.cmds.length - 1; let buf = '';
      this.exec(c, {stdin: data, rd: k ? {buf: data} : io.rd, out: last ? io.out : s => { buf += s; }, err: io.err, piped: !last || io.piped});
      data = buf;
     });
     if (node.bang) this.status = this.status ? 0 : 1;
     return this.status;
    }
    case 'if': return this.withRedirs(node, io, io2 => {
     for (const [cond, body] of node.clauses) { this.execList(cond, io2); if (this.status === 0) return this.execList(body, io2); }
     if (node.otherwise) return this.execList(node.otherwise, io2);
     this.status = 0; return 0;
    });
    case 'for': return this.withRedirs(node, io, io2 => {
     const items = node.items ? node.items.flatMap(w => this.expandWord(w)) : [];
     let n = 0; this.status = 0;
     for (const it of items) {
      if (++n > LIMIT_LOOP) throw new ShellError('bash: laço interrompido: voltas demais', 130);
      this.vars[node.name] = it;
      try { this.execList(node.body, io2); } catch (e) { if (e instanceof FlowSignal) { if (e.kind === 'break') break; continue; } throw e; }
     }
     return this.status;
    });
    case 'while': return this.withRedirs(node, io, io2 => {
     let n = 0, last = 0;
     for (;;) {
      this.execList(node.cond, io2);
      if ((this.status === 0) === node.until) break;
      if (++n > LIMIT_LOOP) throw new ShellError('bash: laço interrompido: voltas demais (a condição nunca ficou falsa?)', 130);
      try { this.execList(node.body, io2); last = this.status; } catch (e) { if (e instanceof FlowSignal) { if (e.kind === 'break') break; continue; } throw e; }
     }
     this.status = last; return last;
    });
    case 'group': return this.withRedirs(node, io, io2 => this.execList(node.body, io2));
    case 'subshell': return this.withRedirs(node, io, io2 => {
     const sub = new Shell({fs: this.fs, cwd: this.cwd, vars: {...this.vars}}); sub.steps = this.steps; sub.stdinLines = this.stdinLines;
     try { sub.execList(node.body, io2); } catch (e) { if (!(e instanceof ExitSignal)) throw e; sub.status = e.code; }
     this.steps = sub.steps; this.status = sub.status; return this.status;
    });
    case 'simple': return this.execSimple(node, io);
   }
  }
  withRedirs(node, io, fn) {
   if (!node.redirs.length) return fn(io);
   const r = this.applyRedirs(node.redirs, io);
   if (!r) return this.status;
   try { return fn(r.io); } finally { r.flush(); }
  }
  applyRedirs(redirs, io) {
   // Devolve {io, flush}; arquivos de saída são truncados antes do comando, como no bash.
   let stdin = io.stdin, rd = io.rd, outT = null, errT = null, toErr = false, errToOut = false;
   const prev = this._err; this._err = io.err;
   for (const r of redirs) {
    if (r.op === '2>&1') { errToOut = true; continue; }
    if (r.op === '>&2') { toErr = true; continue; }
    const target = this.expandOne(r.target);
    const abs = normalize(this.cwd, target, this.vars.HOME);
    if (r.op === '<') {
     const n = this.fs.get(abs);
     if (!n) { io.err(`bash: ${target}: No such file or directory\n`); this.status = 1; return null; }
     if (n.t === 'd') { io.err(`bash: ${target}: Is a directory\n`); this.status = 1; return null; }
     stdin = n.d; rd = {buf: n.d}; continue;
    }
    const append = r.op.endsWith('>>');
    if (abs !== '/dev/null') {
     const {dir: d, name} = this.fs.parent(abs);
     if (!d || d.t !== 'd') { io.err(`bash: ${target}: No such file or directory\n`); this.status = 1; return null; }
     if (d.c[name]?.t === 'd') { io.err(`bash: ${target}: Is a directory\n`); this.status = 1; return null; }
     if (!d.c[name]) d.c[name] = file(''); else if (!append) d.c[name].d = '';
    }
    const t = {abs, buf: ''};
    if (r.op === '>' || r.op === '>>') outT = t;
    else if (r.op === '2>' || r.op === '2>>') errT = t;
    else { outT = t; errT = t; }
   }
   this._err = prev;
   const write = t => s => { if (t.abs !== '/dev/null') this.fs.get(t.abs).d += s; };
   const out = outT ? write(outT) : toErr ? io.err : io.out;
   const err = errT ? write(errT) : errToOut ? out : io.err;
   return {io: {stdin, rd, out, err, piped: io.piped || !!outT}, flush: () => {}};
  }
  execSimple(node, io) {
   this._err = io.err;
   try { return this.execSimple2(node, io); }
   catch (e) { if (e instanceof ShellError) { io.err(e.message.replace(/\n?$/, '\n')); this.status = e.code; return this.status; } throw e; }
  }
  execSimple2(node, io) {
   const words = node.words.flatMap(w => this.expandWord(w));
   if (!words.length) {
    for (const [n, v] of node.assigns) this.vars[n] = this.expandOne(v);
    if (node.redirs.length) { const r = this.applyRedirs(node.redirs, io); if (!r) return this.status; }
    this.status = 0; return 0;
   }
   const saved = {};
   for (const [n, v] of node.assigns) { saved[n] = this.vars[n]; this.vars[n] = this.expandOne(v); }
   const r = this.applyRedirs(node.redirs, io);
   if (!r) return this.status;
   const [name, ...args] = words;
   try { this.status = this.call(name, args, r.io); }
   catch (e) { if (e instanceof ShellError) { r.io.err(e.message.replace(/\n?$/, '\n')); this.status = e.code; } else throw e; }
   finally { for (const n of Object.keys(saved)) { if (saved[n] === undefined) delete this.vars[n]; else this.vars[n] = saved[n]; } }
   return this.status;
  }
  call(name, args, io) {
   if (name.includes('/')) return this.runScript(name, args, io, true);
   const fn = COMMANDS[name];
   if (!fn) { io.err(`bash: ${name}: command not found\n`); return 127; }
   return fn.call(this, args, io) ?? 0;
  }
  runScript(path, args, io, needExec) {
   const abs = normalize(this.cwd, path, this.vars.HOME), n = this.fs.get(abs);
   if (!n) { io.err(`bash: ${path}: No such file or directory\n`); return 127; }
   if (n.t === 'd') { io.err(`bash: ${path}: Is a directory\n`); return 126; }
   if (needExec && !(n.m & 0o100)) { io.err(`bash: ${path}: Permission denied\n`); return 126; }
   const sub = new Shell({fs: this.fs, cwd: this.cwd, vars: {...this.vars}}); sub.steps = this.steps; sub.stdinLines = this.stdinLines;
   args.forEach((a, k) => { sub.vars[String(k + 1)] = a; });
   sub.getVar = function (v) { if (v === '#') return String(args.length); if (v === '@' || v === '*') return args.join(' '); if (v === '0') return path; return Shell.prototype.getVar.call(this, v); };
   try { const ast = parse(n.d); sub.execList(ast, {stdin: io.stdin, out: io.out, err: io.err}); }
   catch (e) { if (e instanceof ExitSignal) sub.status = e.code; else if (e instanceof ShellError) { io.err(`${path}: ${e.message.replace(/^bash: /, '')}\n`); sub.status = e.code; } else if (!(e instanceof FlowSignal)) throw e; }
   this.steps = sub.steps;
   return sub.status;
  }
  abs(p) { return normalize(this.cwd, p, this.vars.HOME); }
  node(p) { return this.fs.get(this.abs(p)); }
  readText(cmd, p, io) {
   const n = this.node(p);
   const open = cmd === 'head' || cmd === 'tail';
   if (!n) { io.err(open ? `${cmd}: cannot open '${p}' for reading: No such file or directory\n` : `${cmd}: ${p}: No such file or directory\n`); return null; }
   if (n.t === 'd') { io.err(open ? `${cmd}: error reading '${p}': Is a directory\n` : `${cmd}: ${p}: Is a directory\n`); return null; }
   return n.d;
  }
 }

 /* ---------- utilidades dos comandos ---------- */
 function opts(args, flagsWithValue = '') {
  // Separa flags curtas (-la, -n 3, -n3) dos operandos.
  const f = {}, rest = []; let only = false;
  for (let k = 0; k < args.length; k++) {
   const a = args[k];
   if (only || a === '-' || !a.startsWith('-') || a.length === 1) { rest.push(a); continue; }
   if (a === '--') { only = true; continue; }
   if (a.startsWith('--')) { f[a.slice(2)] = true; continue; }
   if (/^-\d+$/.test(a)) { f.n = a.slice(1); continue; }
   for (let j = 1; j < a.length; j++) {
    const ch = a[j];
    if (flagsWithValue.includes(ch)) { f[ch] = a.slice(j + 1) || args[++k]; break; }
    f[ch] = true;
   }
  }
  return {f, rest};
 }
 const lines = text => { if (!text) return []; const l = text.split('\n'); if (l[l.length - 1] === '') l.pop(); return l; };
 const join = l => l.length ? l.join('\n') + '\n' : '';
 const mode = (n) => (n.t === 'd' ? 'd' : '-') + [6, 3, 0].map(s => { const v = (n.m >> s) & 7; return (v & 4 ? 'r' : '-') + (v & 2 ? 'w' : '-') + (v & 1 ? 'x' : '-'); }).join('');
 const size = n => n.t === 'd' ? 4096 : new TextEncoder().encode(n.d).length;
 function inputs(sh, cmd, files, io) {
  // Conteúdo de cada arquivo (ou da entrada padrão quando não há arquivos).
  if (!files.length) return [{name: null, text: io.stdin}];
  const out = [];
  for (const f of files) { const t = f === '-' ? io.stdin : sh.readText(cmd, f, io); if (t !== null) out.push({name: f, text: t}); else out.push(null); }
  return out;
 }
 function toRegex(pattern, {i = false, E = false, F = false, w = false} = {}) {
  let src = F ? pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : pattern;
  if (!F && !E) src = src.replace(/\\([|+?(){}])/g, '\u0000$1').replace(/(?<!\u0000)([|+?(){}])/g, '\\$1').replace(/\u0000/g, '');
  if (w) src = `(?<![\\w])(?:${src})(?![\\w])`;
  try { return new RegExp(src, i ? 'i' : ''); } catch { throw new ShellError(`grep: Invalid regular expression`, 2); }
 }
 function printf(fmt, args) {
  let out = '', k = 0;
  const esc = s => s.replace(/\\(n|t|\\|a|r|e)/g, (_, c) => ({n: '\n', t: '\t', '\\': '\\', a: '', r: '\r', e: ''}[c]));
  do {
   out += esc(fmt).replace(/%(-?)(\d*)(?:\.(\d+))?([sdifc%])/g, (m, left, width, prec, type) => {
    if (type === '%') return '%';
    let a = args[k++] ?? '';
    let s;
    if (type === 'd' || type === 'i') { const v = parseInt(a, 10); s = String(Number.isFinite(v) ? v : 0); }
    else if (type === 'f') { const v = parseFloat(a); s = (Number.isFinite(v) ? v : 0).toFixed(prec === undefined ? 6 : +prec); }
    else if (type === 'c') s = String(a)[0] || '';
    else s = prec !== undefined ? String(a).slice(0, +prec) : String(a);
    if (width) s = left ? s.padEnd(+width) : s.padStart(+width);
    return s;
   });
  } while (k < args.length && /%[^%]/.test(fmt) && k > 0);
  return out;
 }
 const DATE = 'Sat Dec  5 10:00:00 -03 2026';
 const HELP = {
  pt: 'Comandos disponíveis: pwd ls cd mkdir rmdir touch rm cp mv cat echo printf head tail wc grep sort uniq cut tr tee find chmod seq basename dirname date whoami hostname clear history help test [ read export unset true false exit sleep which man\nTambém: | > >> < 2> && || ; $VAR $(...) $((...)) if/then/else/fi for/do/done while/do/done ./script.sh bash script.sh',
 };

 const COMMANDS = {
  echo(args, io) {
   let nl = true, esc = false, k = 0;
   while (k < args.length && /^-[neE]+$/.test(args[k])) { if (args[k].includes('n')) nl = false; if (args[k].includes('e')) esc = true; k++; }
   let s = args.slice(k).join(' ');
   if (esc) s = s.replace(/\\(n|t|\\)/g, (_, c) => ({n: '\n', t: '\t', '\\': '\\'}[c]));
   io.out(s + (nl ? '\n' : ''));
  },
  printf(args, io) { if (!args.length) { io.err('printf: usage: printf format [arguments]\n'); return 2; } io.out(printf(args[0], args.slice(1))); },
  pwd(args, io) { io.out(this.cwd + '\n'); },
  cd(args, io) {
   const target = args[0] === undefined ? this.vars.HOME : args[0] === '-' ? (this.vars.OLDPWD || this.cwd) : args[0];
   if (args.length > 1) { io.err('bash: cd: too many arguments\n'); return 1; }
   const abs = this.abs(target), n = this.fs.get(abs);
   if (!n) { io.err(`bash: cd: ${target}: No such file or directory\n`); return 1; }
   if (n.t !== 'd') { io.err(`bash: cd: ${target}: Not a directory\n`); return 1; }
   this.vars.OLDPWD = this.cwd; this.cwd = abs; this.vars.PWD = abs;
   if (args[0] === '-') io.out(abs + '\n');
  },
  ls(args, io) {
   const {f, rest} = opts(args);
   const targets = rest.length ? rest : ['.'];
   const files = [], dirs = []; let status = 0;
   for (const t of targets) { const n = this.node(t); if (!n) { io.err(`ls: cannot access '${t}': No such file or directory\n`); status = 2; continue; } (n.t === 'd' && !f.d ? dirs : files).push([t, n]); }
   const show = (entries) => {
    if (f.l) {
     const w = Math.max(0, ...entries.map(([, n]) => String(size(n)).length));
     return entries.map(([name, n]) => `${mode(n)} ${n.t === 'd' ? 2 : 1} ${USER} ${USER} ${String(size(n)).padStart(w)} Dec  5 10:00 ${name}`).join('\n') + (entries.length ? '\n' : '');
    }
    if (!entries.length) return '';
    return (this.tty && !io.piped && !f[1] ? entries.map(e => e[0]).join('  ') : entries.map(e => e[0]).join('\n')) + '\n';
   };
   let out = show(files.sort((a, b) => a[0] < b[0] ? -1 : 1));
   dirs.sort((a, b) => a[0] < b[0] ? -1 : 1).forEach(([t, n], k) => {
    let names = Object.keys(n.c).sort();
    if (!f.a && !f.A) names = names.filter(x => !x.startsWith('.'));
    let entries = names.map(x => [x, n.c[x]]);
    if (f.a) entries = [['.', n], ['..', n], ...entries];
    if (f.r) entries.reverse();
    if (targets.length > 1) out += (out ? '\n' : '') + `${t}:\n`;
    if (f.l) out += `total ${entries.length * 4}\n`;
    out += show(entries);
   });
   io.out(out);
   return status;
  },
  mkdir(args, io) {
   const {f, rest} = opts(args); let status = 0;
   if (!rest.length) { io.err('mkdir: missing operand\n'); return 1; }
   for (const p of rest) {
    const abs = this.abs(p);
    if (f.p) { try { mkdirp(this.fs, abs); } catch (e) { io.err(e.message + '\n'); status = 1; } continue; }
    const {dir: d, name} = this.fs.parent(abs);
    if (!d || d.t !== 'd') { io.err(`mkdir: cannot create directory ‘${p}’: No such file or directory\n`); status = 1; continue; }
    if (d.c[name]) { io.err(`mkdir: cannot create directory ‘${p}’: File exists\n`); status = 1; continue; }
    d.c[name] = dir();
   }
   return status;
  },
  rmdir(args, io) {
   let status = 0;
   for (const p of args) {
    const abs = this.abs(p), n = this.fs.get(abs), {dir: d, name} = this.fs.parent(abs);
    if (!n) { io.err(`rmdir: failed to remove '${p}': No such file or directory\n`); status = 1; continue; }
    if (n.t !== 'd') { io.err(`rmdir: failed to remove '${p}': Not a directory\n`); status = 1; continue; }
    if (Object.keys(n.c).length) { io.err(`rmdir: failed to remove '${p}': Directory not empty\n`); status = 1; continue; }
    delete d.c[name];
   }
   return status;
  },
  touch(args, io) {
   let status = 0;
   if (!args.length) { io.err('touch: missing file operand\n'); return 1; }
   for (const p of args) {
    const {dir: d, name} = this.fs.parent(this.abs(p));
    if (!d || d.t !== 'd') { io.err(`touch: cannot touch '${p}': No such file or directory\n`); status = 1; continue; }
    if (!d.c[name]) d.c[name] = file('');
   }
   return status;
  },
  rm(args, io) {
   const {f, rest} = opts(args); let status = 0;
   if (!rest.length) { if (!f.f) { io.err('rm: missing operand\n'); return 1; } return 0; }
   for (const p of rest) {
    const abs = this.abs(p), n = this.fs.get(abs), {dir: d, name} = this.fs.parent(abs);
    if (!n) { if (!f.f) { io.err(`rm: cannot remove '${p}': No such file or directory\n`); status = 1; } continue; }
    if (n.t === 'd' && !(f.r || f.R)) { io.err(`rm: cannot remove '${p}': Is a directory\n`); status = 1; continue; }
    if (abs === '/' || abs === this.vars.HOME) { io.err(`rm: não vou apagar '${p}' neste terminal de estudo\n`); status = 1; continue; }
    delete d.c[name];
   }
   return status;
  },
  cp(args, io) {
   const {f, rest} = opts(args);
   if (rest.length < 2) { io.err(`cp: missing destination file operand after '${rest[0] ?? ''}'\n`); return 1; }
   const dest = rest.pop(), destN = this.node(dest); let status = 0;
   if (rest.length > 1 && (!destN || destN.t !== 'd')) { io.err(`cp: target '${dest}' is not a directory\n`); return 1; }
   for (const src of rest) {
    const n = this.node(src);
    if (!n) { io.err(`cp: cannot stat '${src}': No such file or directory\n`); status = 1; continue; }
    if (n.t === 'd' && !(f.r || f.R)) { io.err(`cp: -r not specified; omitting directory '${src}'\n`); status = 1; continue; }
    const target = destN && destN.t === 'd' ? this.abs(dest) + '/' + split(this.abs(src)).pop() : this.abs(dest);
    const {dir: d, name} = this.fs.parent(target);
    if (!d || d.t !== 'd') { io.err(`cp: cannot create regular file '${dest}': No such file or directory\n`); status = 1; continue; }
    d.c[name] = JSON.parse(JSON.stringify(n));
   }
   return status;
  },
  mv(args, io) {
   const {rest} = opts(args);
   if (rest.length < 2) { io.err(`mv: missing destination file operand after '${rest[0] ?? ''}'\n`); return 1; }
   const dest = rest.pop(), destN = this.node(dest); let status = 0;
   if (rest.length > 1 && (!destN || destN.t !== 'd')) { io.err(`mv: target '${dest}' is not a directory\n`); return 1; }
   for (const src of rest) {
    const abs = this.abs(src), n = this.fs.get(abs);
    if (!n) { io.err(`mv: cannot stat '${src}': No such file or directory\n`); status = 1; continue; }
    const target = destN && destN.t === 'd' ? this.abs(dest) + '/' + split(abs).pop() : this.abs(dest);
    if (target === abs) continue;
    const {dir: d, name} = this.fs.parent(target);
    if (!d || d.t !== 'd') { io.err(`mv: cannot move '${src}' to '${dest}': No such file or directory\n`); status = 1; continue; }
    const from = this.fs.parent(abs); delete from.dir.c[from.name]; d.c[name] = n;
   }
   return status;
  },
  cat(args, io) {
   const {f, rest} = opts(args); let status = 0, out = '', ln = 0;
   for (const it of inputs(this, 'cat', rest, io)) {
    if (!it) { status = 1; continue; }
    out += f.n ? join(lines(it.text).map(l => `${String(++ln).padStart(6)}\t${l}`)) : it.text;
   }
   io.out(out); return status;
  },
  head(args, io) { return headTail.call(this, 'head', args, io); },
  tail(args, io) { return headTail.call(this, 'tail', args, io); },
  wc(args, io) {
   const {f, rest} = opts(args);
   const pick = (f.l || f.w || f.c || f.m) ? [f.l && 'l', f.w && 'w', (f.c || f.m) && 'c'].filter(Boolean) : ['l', 'w', 'c'];
   const count = t => ({l: (t.match(/\n/g) || []).length, w: t.split(/\s+/).filter(Boolean).length, c: new TextEncoder().encode(t).length});
   const rows = [], total = {l: 0, w: 0, c: 0}; let status = 0;
   for (const it of inputs(this, 'wc', rest, io)) {
    if (!it) { status = 1; continue; }
    const c = count(it.text); rows.push([c, it.name]); for (const k of 'lwc') total[k] += c[k];
   }
   if (rest.length > 1) rows.push([total, 'total']);
   const single = rows.length === 1 && pick.length === 1;
   const width = single ? 0 : !rest.length || rest.includes('-') ? 7 : Math.max(1, String(total.c).length);
   io.out(rows.map(([c, name]) => pick.map(k => String(c[k]).padStart(width)).join(' ') + (name ? ' ' + name : '')).join('\n') + (rows.length ? '\n' : ''));
   return status;
  },
  grep(args, io) {
   const {f, rest} = opts(args, 'e');
   const pattern = f.e ?? rest.shift();
   if (pattern === undefined) { io.err('Usage: grep [OPTION]... PATTERNS [FILE]...\n'); return 2; }
   const re = toRegex(pattern, {i: f.i, E: f.E, F: f.F, w: f.w});
   let found = false, out = '', status = 0;
   const its = inputs(this, 'grep', rest, io), many = rest.length > 1;
   for (const it of its) {
    if (!it) { status = 2; continue; }
    let count = 0;
    lines(it.text).forEach((l, k) => {
     if (re.test(l) !== !!f.v) { count++; found = true; if (!f.c && !f.q && !f.l) out += (many ? it.name + ':' : '') + (f.n ? (k + 1) + ':' : '') + l + '\n'; }
    });
    if (f.c) out += (many ? it.name + ':' : '') + count + '\n';
    if (f.l && count) out += it.name + '\n';
   }
   if (!f.q) io.out(out);
   return status === 2 && !found ? 2 : found ? 0 : 1;
  },
  sort(args, io) {
   const {f, rest} = opts(args, 'kt');
   let all = []; let status = 0;
   for (const it of inputs(this, 'sort', rest, io)) { if (!it) { status = 2; continue; } all.push(...lines(it.text)); }
   const key = l => { if (!f.k) return l; const fields = f.t ? l.split(f.t) : l.trim().split(/\s+/); return fields.slice(parseInt(f.k, 10) - 1).join(f.t || ' '); };
   const num = s => { const m = /^\s*(-?\d+(?:\.\d+)?)/.exec(s); return m ? parseFloat(m[1]) : 0; };
   all.sort((a, b) => { const x = key(a), y = key(b); const c = f.n ? num(x) - num(y) : x < y ? -1 : x > y ? 1 : 0; return c || (a < b ? -1 : a > b ? 1 : 0); });
   if (f.r) all.reverse();
   if (f.u) all = all.filter((l, k) => k === 0 || (f.n ? num(key(l)) !== num(key(all[k - 1])) : key(l) !== key(all[k - 1])));
   io.out(join(all)); return status;
  },
  uniq(args, io) {
   const {f, rest} = opts(args);
   const it = inputs(this, 'uniq', rest.slice(0, 1), io)[0]; if (!it) return 1;
   const groups = [];
   for (const l of lines(it.text)) { const g = groups[groups.length - 1]; if (g && g[0] === l) g[1]++; else groups.push([l, 1]); }
   const sel = groups.filter(([, n]) => f.d ? n > 1 : f.u ? n === 1 : true);
   io.out(join(sel.map(([l, n]) => f.c ? `${String(n).padStart(7)} ${l}` : l)));
  },
  cut(args, io) {
   const {f, rest} = opts(args, 'dfc');
   if (!f.f && !f.c) { io.err('cut: you must specify a list of bytes, characters, or fields\n'); return 1; }
   const spec = String(f.f || f.c), idx = [];
   for (const part of spec.split(',')) { const m = /^(\d*)-(\d*)$/.exec(part); if (m) { const a = +(m[1] || 1), b = m[2] ? +m[2] : 999; for (let k = a; k <= b; k++) idx.push(k); } else idx.push(+part); }
   const d = f.d ?? '\t'; let status = 0, out = [];
   for (const it of inputs(this, 'cut', rest, io)) {
    if (!it) { status = 1; continue; }
    for (const l of lines(it.text)) {
     if (f.c) { out.push(idx.filter(k => k <= l.length).map(k => l[k - 1]).join('')); continue; }
     if (!l.includes(d)) { out.push(l); continue; }
     const fields = l.split(d); out.push(idx.filter(k => k <= fields.length).map(k => fields[k - 1]).join(d));
    }
   }
   io.out(join(out)); return status;
  },
  tr(args, io) {
   const {f, rest} = opts(args);
   const expand = s => s.replace(/\\n/g, '\n').replace(/\[:upper:\]/g, 'A-Z').replace(/\[:lower:\]/g, 'a-z').replace(/\[:digit:\]/g, '0-9').replace(/\[:space:\]/g, ' \t\n').replace(/(.)-(.)/g, (_, a, b) => { let r = ''; for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) r += String.fromCharCode(c); return r; });
   const a = expand(rest[0] ?? ''), b = expand(rest[1] ?? '');
   let out = '';
   for (const ch of io.stdin) {
    const k = a.indexOf(ch);
    if (f.d) { if (k < 0) out += ch; continue; }
    out += k < 0 ? ch : (b[Math.min(k, b.length - 1)] ?? ch);
   }
   if (f.s) { const set = f.d ? '' : (rest[1] ? b : a); out = out.replace(new RegExp(`([${set.replace(/[\]\\^-]/g, '\\$&')}])\\1+`, 'g'), '$1'); }
   io.out(out);
  },
  tee(args, io) {
   const {f, rest} = opts(args);
   for (const p of rest) { const {dir: d, name} = this.fs.parent(this.abs(p)); if (!d) { io.err(`tee: ${p}: No such file or directory\n`); continue; } if (!d.c[name] || !f.a) d.c[name] = file(f.a && d.c[name] ? d.c[name].d + io.stdin : io.stdin); else d.c[name].d += io.stdin; }
   io.out(io.stdin);
  },
  find(args, io) {
   let k = 0; const starts = [];
   while (k < args.length && !args[k].startsWith('-')) starts.push(args[k++]);
   if (!starts.length) starts.push('.');
   let name = null, type = null, iname = false;
   for (; k < args.length; k++) {
    if (args[k] === '-name' || args[k] === '-iname') { iname = args[k] === '-iname'; name = args[++k]; }
    else if (args[k] === '-type') type = args[++k];
    else { io.err(`find: unknown predicate '${args[k]}'\n`); return 1; }
   }
   const re = name ? new RegExp(globRe(name).source, iname ? 'i' : '') : null, out = []; let status = 0;
   const walk = (path, n) => {
    const base = path === '.' ? '.' : split(path).pop() || path;
    if ((!re || re.test(base)) && (!type || (type === 'd') === (n.t === 'd'))) out.push(path);
    if (n.t === 'd') for (const c of Object.keys(n.c).sort()) walk(path.endsWith('/') ? path + c : path + '/' + c, n.c[c]);
   };
   for (const s of starts) { const n = this.node(s); if (!n) { io.err(`find: '${s}': No such file or directory\n`); status = 1; continue; } walk(s, n); }
   io.out(join(out)); return status;
  },
  chmod(args, io) {
   if (args.length < 2) { io.err('chmod: missing operand\n'); return 1; }
   const [spec, ...paths] = args; let status = 0;
   for (const p of paths) {
    const n = this.node(p);
    if (!n) { io.err(`chmod: cannot access '${p}': No such file or directory\n`); status = 1; continue; }
    if (/^[0-7]{3}$/.test(spec)) { n.m = parseInt(spec, 8); continue; }
    const m = /^([ugoa]*)([+-=])([rwx]+)$/.exec(spec);
    if (!m) { io.err(`chmod: invalid mode: '${spec}'\n`); return 1; }
    const who = m[1] || 'a', bits = [...m[3]].reduce((v, c) => v | {r: 4, w: 2, x: 1}[c], 0);
    let mask = 0; for (const w of who) mask |= {u: bits << 6, g: bits << 3, o: bits, a: bits << 6 | bits << 3 | bits}[w];
    n.m = m[2] === '+' ? n.m | mask : m[2] === '-' ? n.m & ~mask : (n.m & ~({u: 0o700, g: 0o70, o: 0o7, a: 0o777}[who[0]] || 0o777)) | mask;
   }
   return status;
  },
  seq(args, io) {
   const n = args.map(Number); if (!args.length || n.some(isNaN)) { io.err('seq: missing operand\n'); return 1; }
   const [a, step, b] = n.length === 1 ? [1, 1, n[0]] : n.length === 2 ? [n[0], 1, n[1]] : n;
   const out = []; for (let x = a; step > 0 ? x <= b : x >= b; x += step) { out.push(String(x)); if (out.length > LIMIT_LOOP) break; }
   io.out(join(out));
  },
  basename(args, io) { const p = split(args[0] || '').pop() || '/'; io.out((args[1] && p.endsWith(args[1]) ? p.slice(0, -args[1].length) : p) + '\n'); },
  dirname(args, io) { const parts = split(args[0] || '.'); parts.pop(); io.out((args[0]?.startsWith('/') ? '/' : '') + (parts.join('/') || (args[0]?.startsWith('/') ? '' : '.')) + '\n'); },
  date(args, io) { io.out(DATE + '\n'); },
  whoami(args, io) { io.out(USER + '\n'); },
  hostname(args, io) { io.out(HOST + '\n'); },
  clear() { this.clearRequested = true; },
  history(args, io) { io.out(this.history.map((h, k) => `${String(k + 1).padStart(5)}  ${h}`).join('\n') + (this.history.length ? '\n' : '')); },
  help(args, io) { io.out(HELP.pt + '\n'); },
  man(args, io) { io.out(`Aqui não há manual completo. Tenta: ${args[0] || 'comando'} --help não existe neste terminal; usa "help" para ver os comandos.\n`); },
  which(args, io) { let s = 0; for (const a of args) { if (COMMANDS[a]) io.out(`/usr/bin/${a}\n`); else s = 1; } return s; },
  sleep() {},
  true() { return 0; },
  false() { return 1; },
  exit(args) { throw new ExitSignal(args[0] === undefined ? this.status : (parseInt(args[0], 10) & 255)); },
  break() { throw new FlowSignal('break'); },
  continue() { throw new FlowSignal('continue'); },
  export(args) { for (const a of args) { const m = /^([A-Za-z_]\w*)=(.*)$/s.exec(a); if (m) this.vars[m[1]] = m[2]; } },
  unset(args) { for (const a of args) delete this.vars[a]; },
  read(args, io) {
   const {f, rest} = opts(args, 'p');
   if (f.p) io.err(f.p);
   let line;
   if (io.rd) { if (!io.rd.buf) return 1; const k = io.rd.buf.indexOf('\n'); line = k < 0 ? io.rd.buf : io.rd.buf.slice(0, k); io.rd.buf = k < 0 ? '' : io.rd.buf.slice(k + 1); }
   else line = this.stdinLines.shift();
   if (line === undefined) return 1;
   const names = rest.length ? rest : ['REPLY'], words = line.trim().split(/\s+/);
   names.forEach((n, k) => { this.vars[n] = k === names.length - 1 ? words.slice(k).join(' ') : (words[k] ?? ''); });
  },
  test(args, io) { return testExpr.call(this, args, io); },
  '['(args, io) { if (args[args.length - 1] !== ']') { io.err("bash: [: missing `]'\n"); return 2; } return testExpr.call(this, args.slice(0, -1), io, '['); },
  '[['(args, io) { if (args[args.length - 1] !== ']]') { io.err("bash: [[: missing `]]'\n"); return 2; } return testExpr.call(this, args.slice(0, -1), io, '[['); },
  bash(args, io) { if (!args.length) { io.err('bash: este terminal já é o bash\n'); return 0; } return this.runScript(args[0], args.slice(1), io, false); },
  sh(args, io) { return COMMANDS.bash.call(this, args, io); },
  source(args, io) {
   const n = this.node(args[0] || ''); if (!n || n.t !== 'f') { io.err(`bash: ${args[0]}: No such file or directory\n`); return 1; }
   this.execList(parse(n.d), io); return this.status;
  },
  nano(args, io) { io.err('nano: editores de tela não existem neste terminal. Usa echo "texto" > arquivo ou echo "texto" >> arquivo.\n'); return 1; },
  vim(args, io) { return COMMANDS.nano.call(this, args, io); },
  sudo(args, io) { io.err('sudo: aqui tu já tem tudo o que precisa; roda o comando sem sudo.\n'); return 1; },
 };
 COMMANDS['.'] = COMMANDS.source;
 function headTail(cmd, args, io) {
  const {f, rest} = opts(args, 'n');
  const n = parseInt(f.n ?? '10', 10); let status = 0, out = '';
  const its = inputs(this, cmd, rest, io);
  its.forEach((it, k) => {
   if (!it) { status = 1; return; }
   if (rest.length > 1) out += (k ? '\n' : '') + `==> ${it.name} <==\n`;
   const l = lines(it.text);
   out += join(cmd === 'head' ? l.slice(0, n) : l.slice(Math.max(0, l.length - n)));
  });
  io.out(out); return status;
 }
 function testExpr(a, io, cmd = 'test') {
  const t = (args) => {
   if (!args.length) return false;
   if (args[0] === '!') return !t(args.slice(1));
   if (args.length === 1) return args[0] !== '';
   if (args.length === 2) {
    const [op, x] = args, n = this.node(x);
    switch (op) {
     case '-e': return !!n; case '-f': return !!n && n.t === 'f'; case '-d': return !!n && n.t === 'd'; case '-s': return !!n && n.t === 'f' && n.d.length > 0;
     case '-x': return !!n && !!(n.m & 0o100); case '-r': return !!n; case '-w': return !!n;
     case '-z': return x === ''; case '-n': return x !== '';
    }
    throw new ShellError(`bash: ${cmd}: ${args[0]}: unary operator expected`, 2);
   }
   if (args.length === 3) {
    const [x, op, y] = args;
    if (op === '=' || op === '==') return x === y; if (op === '!=') return x !== y;
    if (op === '<') return x < y; if (op === '>') return x > y;
    const nx = Number(x), ny = Number(y);
    if (['-eq', '-ne', '-lt', '-le', '-gt', '-ge'].includes(op)) {
     if (!/^-?\d+$/.test(x.trim())) throw new ShellError(`bash: ${cmd}: ${x}: integer expression expected`, 2);
     if (!/^-?\d+$/.test(y.trim())) throw new ShellError(`bash: ${cmd}: ${y}: integer expression expected`, 2);
     return {'-eq': nx === ny, '-ne': nx !== ny, '-lt': nx < ny, '-le': nx <= ny, '-gt': nx > ny, '-ge': nx >= ny}[op];
    }
    throw new ShellError(`bash: ${cmd}: ${op}: binary operator expected`, 2);
   }
   const and = args.indexOf('-a'), or = args.indexOf('-o');
   if (or > 0) return t(args.slice(0, or)) || t(args.slice(or + 1));
   if (and > 0) return t(args.slice(0, and)) && t(args.slice(and + 1));
   throw new ShellError(`bash: ${cmd}: too many arguments`, 2);
  };
  return t(a) ? 0 : 1;
 }

 function prompt(sh) { const p = sh.cwd === sh.vars.HOME ? '~' : sh.cwd.startsWith(sh.vars.HOME + '/') ? '~' + sh.cwd.slice(sh.vars.HOME.length) : sh.cwd; return `${USER}@${HOST}:${p}$ `; }
 function fromJSON(json) { try { const r = JSON.parse(json); if (r && r.t === 'd') return new FS(r); } catch {} return null; }

 const api = {Shell, FS, seedFS, parse, prompt, fromJSON, HOME, USER, HOST, commands: Object.keys(COMMANDS)};
 root.FurgShell = api;
 if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
