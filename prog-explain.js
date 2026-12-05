'use strict';
/* Explica um código linha por linha para o passo a passo da Área 5.
   FurgExplain.lines(lang, code, ui) → [{head, notes, blank}] na mesma ordem das linhas.
   head: o que a linha faz (HTML curto); notes: detalhes, incluindo o significado das funções usadas
   (vindo de prog-dict.js). Uma aula pode trocar a explicação de uma linha com notes: {nº: [pt, en]}. */
(() => {
 const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
 const code = s => `<code>${esc(String(s).trim())}</code>`;
 let UI = 'pt';
 const L = (pt, en) => UI === 'en' ? en : pt;
 const DICT = () => globalThis.FURG_PROG_DICT || {};
 const first = s => String(s).split(/(?<=[.!?])\s/)[0];
 const listJoin = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + L(' e ', ' and ') + a.at(-1);

 /* ---------- ferramentas de texto ---------- */
 // Troca o conteúdo de textos por espaços (mantém as aspas) para as regras não olharem dentro deles.
 function mask(line) {
  let out = '', q = '';
  for (let i = 0; i < line.length; i++) {
   const ch = line[i];
   if (q) { if (ch === '\\') { out += '  '; i++; continue; } if (ch === q) { q = ''; out += ch; } else out += ' '; continue; }
   if (ch === '"' || ch === "'" || ch === '`') { q = ch; out += ch; continue; }
   out += ch;
  }
  return out;
 }
 // Separa por um separador fora de parênteses, colchetes, chaves e textos.
 function splitTop(s, sep) {
  const m = mask(s), parts = []; let depth = 0, last = 0;
  for (let i = 0; i < m.length; i++) {
   const ch = m[i];
   if ('([{'.includes(ch)) depth++; else if (')]}'.includes(ch)) depth--;
   else if (!depth && m.startsWith(sep, i)) { parts.push(s.slice(last, i)); last = i + sep.length; i += sep.length - 1; }
  }
  parts.push(s.slice(last));
  return parts.map(x => x.trim()).filter(x => x !== '');
 }
 function stripComment(line, lang) {
  if (lang !== 'python' && lang !== 'bash') { const mm = mask(line), b = mm.indexOf('/*'); if (b >= 0 && mm.indexOf('//') < 0) { const e = mm.indexOf('*/', b); return [line.slice(0, b) + (e >= 0 ? line.slice(e + 2) : ''), line.slice(b + 2, e >= 0 ? e : undefined).trim()]; } }
  const m = mask(line);
  const at = lang === 'python' || lang === 'bash' ? (lang === 'bash' ? m.search(/(^|\s)#(?!!)/) : m.indexOf('#')) : m.indexOf('//');
  if (at < 0) return [line, ''];
  const cut = lang === 'bash' && m[at] !== '#' ? at + 1 : at;
  return [line.slice(0, cut), line.slice(cut).replace(/^(#|\/\/)\s?/, '')];
 }
 const inner = (s, open = '(', close = ')') => { const a = s.indexOf(open); if (a < 0) return ''; let d = 0; for (let i = a; i < s.length; i++) { if (s[i] === open) d++; else if (s[i] === close && --d === 0) return s.slice(a + 1, i); } return s.slice(a + 1); };

 /* ---------- termos do dicionário citados na linha ---------- */
 function terms(lang, line, skip = []) {
  const m = mask(line), out = [], seen = new Set(), lead = line.trim();
  const primary = k => k === 'main(' || /^(print\(|System\.out\.print|cout|cin|getline\(|input\()/.test(k) && lead.replace(/^std::/, '').startsWith(k.replace(/\($/, ''));
  for (const e of DICT()[lang] || []) for (const k of e.k || []) {
   if (/^\w+$/.test(k) || skip.includes(k) || primary(k)) continue; // palavras-chave e a ação principal já entram na frase principal
   let hit;
   if (k.endsWith('(') && !k.includes('.')) hit = new RegExp(`(?<![\\w.])${k.slice(0, -1).replace(/[$]/g, '\\$')}\\s*\\(`).test(m);
   else if (k.startsWith('.')) hit = new RegExp(`\\.${k.slice(1)}\\b`).test(m);
   else if (/^[\w.]+$/.test(k)) hit = m.includes(k);
   else continue;
   if (hit && !seen.has(e.n)) { seen.add(e.n); out.push(`${code(e.n)} ${esc(first(e.s[UI === 'en' ? 1 : 0]))}`); }
  }
  return out.slice(0, 3);
 }
 function indexNotes(line) {
  const m = mask(line), out = [];
  for (const x of m.matchAll(/([A-Za-z_]\w*)\[(-?\d+)\]/g)) {
   const i = Number(x[2]);
   out.push(i === -1 ? L(`${code(x[0])} é o último item de ${code(x[1])}.`, `${code(x[0])} is the last item of ${code(x[1])}.`) : i === 0 ? L(`${code(x[0])} é o primeiro item (os índices começam em 0).`, `${code(x[0])} is the first item (indexes start at 0).`) : i > 0 ? L(`${code(x[0])} é o item da posição ${i}, ou seja, o ${i + 1}º.`, `${code(x[0])} is the item at position ${i}, that is, item number ${i + 1}.`) : L(`${code(x[0])} conta ${-i} a partir do fim.`, `${code(x[0])} counts ${-i} from the end.`));
  }
  for (const x of m.matchAll(/([A-Za-z_]\w*)\[(-?\d*):(-?\d*)(?::(-?\d+))?\]/g)) out.push(x[4] === '-1' && !x[2] && !x[3] ? L(`${code(x[0])} inverte a ordem.`, `${code(x[0])} reverses the order.`) : L(`${code(x[0])} pega um pedaço${x[2] ? ` a partir da posição ${x[2]}` : ' do começo'}${x[3] ? ` até antes da ${x[3]}` : ' até o fim'}.`, `${code(x[0])} takes a slice${x[2] ? ` from position ${x[2]}` : ' from the start'}${x[3] ? ` up to before ${x[3]}` : ' to the end'}.`));
  return out.slice(0, 2);
 }
 function opNotes(lang, line) {
  const m = mask(line), out = [];
  if (/\d\s*\/\/\s*\d|\w\s*\/\/\s*\w/.test(m) && lang === 'python') out.push(L(`${code('//')} divide e descarta os decimais.`, `${code('//')} divides and drops the decimals.`));
  if (/\w\s*%\s*\w/.test(m) && !/printf|format|%[sdnf]/.test(m)) out.push(L(`${code('%')} dá o resto da divisão.`, `${code('%')} gives the remainder of the division.`));
  if (lang === 'python' && /\*\*/.test(m)) out.push(L(`${code('**')} é potência.`, `${code('**')} is power.`));
  if (lang === 'python' && /\bf["']/.test(m)) out.push(L(`O ${code('f')} antes das aspas encaixa no texto o que estiver entre chaves.`, `The ${code('f')} before the quotes inserts whatever is in braces into the text.`));
  if ((lang === 'cpp' || lang === 'java') && /\b\d+\s*\/\s*\d+\b/.test(m) && !/\d\.\d/.test(m)) out.push(L('Divisão entre dois inteiros descarta os decimais.', 'Dividing two integers drops the decimals.'));
  return out;
 }

 /* ---------- descrições de valores ---------- */
 const TYPES = {
  int: ['inteiro', 'integer'], double: ['número com casas decimais', 'decimal number'], float: ['número com casas decimais', 'decimal number'], char: ['um caractere', 'one character'],
  bool: ['verdadeiro ou falso', 'true or false'], boolean: ['verdadeiro ou falso', 'true or false'], string: ['texto', 'text'], String: ['texto', 'text'], long: ['inteiro grande', 'big integer'],
  'long long': ['inteiro grande', 'big integer'], auto: ['tipo descoberto pelo valor', 'type worked out from the value'], size_t: ['inteiro sem sinal', 'unsigned integer'],
  Scanner: ['leitor do teclado', 'keyboard reader'], StringBuilder: ['texto montado aos poucos', 'text built piece by piece'], Integer: ['inteiro', 'integer'],
 };
 function typeName(t) {
  t = t.trim();
  const v = t.match(/^(vector|ArrayList|List)<(.+)>$/); if (v) return L(`lista de ${typeName(v[2])}`, `list of ${typeName(v[2])}`);
  const mp = t.match(/^(map|HashMap|Map)<(.+?),\s*(.+)>$/); if (mp) return L(`dicionário de ${typeName(mp[2])} para ${typeName(mp[3])}`, `dictionary from ${typeName(mp[2])} to ${typeName(mp[3])}`);
  const arr = t.match(/^(.+)\[\]$/); if (arr) return L(`array de ${typeName(arr[1])}`, `array of ${typeName(arr[1])}`);
  const ptr = t.match(/^(.+?)\s*\*$/); if (ptr) return L(`ponteiro para ${typeName(ptr[1])}`, `pointer to ${typeName(ptr[1])}`);
  return TYPES[t] ? TYPES[t][UI === 'en' ? 1 : 0] : t;
 }
 function valueDesc(lang, v) {
  v = v.trim().replace(/;$/, '');
  const m = mask(v);
  if (lang === 'python') {
   let x;
   if (/^input\(/.test(v)) return L(`o que a pessoa digitar${inner(v) ? `, depois de mostrar ${code(inner(v))}` : ''} (sempre como texto)`, `whatever the person types${inner(v) ? `, after showing ${code(inner(v))}` : ''} (always as text)`);
   if ((x = v.match(/^(int|float)\(input\(/))) return L(`o que a pessoa digitar, convertido para ${x[1] === 'int' ? 'inteiro' : 'decimal'}`, `whatever the person types, converted to ${x[1] === 'int' ? 'an integer' : 'a decimal'}`);
   if (/^\[.*\bfor\b.*\]$/.test(m)) return L('uma lista nova, montada por compreensão', 'a new list, built with a comprehension');
   if (/^\[\s*\]$/.test(v)) return L('uma lista vazia', 'an empty list');
   if (/^\[.*\]$/.test(m) && !/\]\s*\[/.test(m)) { const n = splitTop(v.slice(1, -1), ',').length; return L(`uma lista com ${n} ${n === 1 ? 'item' : 'itens'}`, `a list with ${n} item${n === 1 ? '' : 's'}`); }
   if (/^\{\s*\}$/.test(v)) return L('um dicionário vazio', 'an empty dictionary');
   if (/^\{.*:.*\}$/.test(m)) { const n = splitTop(v.slice(1, -1), ',').length; return L(`um dicionário com ${n} par${n === 1 ? '' : 'es'} chave: valor`, `a dictionary with ${n} key: value pair${n === 1 ? '' : 's'}`); }
   if (/^(True|False)$/.test(v)) return L(`o valor lógico ${code(v)}`, `the boolean ${code(v)}`);
  }
  if (/^-?\d+$/.test(v)) return L(`o número ${code(v)}`, `the number ${code(v)}`);
  if (/^-?\d*\.\d+[fF]?$/.test(v)) return L(`o número decimal ${code(v)}`, `the decimal number ${code(v)}`);
  if (/^f?"[^"]*"$|^'[^']*'$/.test(v)) return v.length === 3 && v[0] === "'" ? L(`o caractere ${code(v)}`, `the character ${code(v)}`) : L(`o texto ${code(v)}`, `the text ${code(v)}`);
  if (/^(true|false)$/.test(v)) return L(`o valor lógico ${code(v)}`, `the boolean ${code(v)}`);
  if (lang === 'java') {
   let x;
   if ((x = v.match(/^(\w+)\.(nextInt|nextDouble|nextLine|next|nextLong)\(\)$/))) return {nextInt: L('o próximo inteiro digitado', 'the next integer typed'), nextDouble: L('o próximo número decimal digitado', 'the next decimal number typed'), nextLine: L('a linha inteira digitada', 'the whole line typed'), next: L('a próxima palavra digitada', 'the next word typed'), nextLong: L('o próximo inteiro grande digitado', 'the next big integer typed')}[x[2]];
   if ((x = v.match(/^new Scanner\(System\.in\)(\.\w+\(\))?$/))) return x[1] ? valueDesc(lang, 'sc' + x[1]) : L('um leitor do teclado (System.in)', 'a keyboard reader (System.in)');
   if ((x = v.match(/^new (\w+)(<[^>]*>)?\((.*)\)$/))) return x[3] ? L(`um objeto ${code(x[1])} novo, criado com ${code(x[3])}`, `a new ${code(x[1])} object, created with ${code(x[3])}`) : L(`um objeto ${code(x[1])} novo (vazio)`, `a new, empty ${code(x[1])} object`);
   if ((x = v.match(/^new (\w+)\[(.+)\]$/))) return L(`um array com ${code(x[2])} posições`, `an array with ${code(x[2])} slots`);
   if (/^\{.*\}$/.test(m)) { const n = splitTop(v.slice(1, -1), ',').length; return L(`um array com ${n} valores`, `an array with ${n} values`); }
  }
  if (lang === 'cpp' && /^\{.*\}$/.test(m)) { const n = splitTop(v.slice(1, -1), ',').length; return L(`os ${n} valores entre chaves`, `the ${n} values in braces`); }
  if (lang === 'cpp' && /^&\w+$/.test(v)) return L(`o endereço de ${code(v.slice(1))} na memória`, `the memory address of ${code(v.slice(1))}`);
  if (/^[A-Za-z_][\w.]*$/.test(v)) return L(`o valor de ${code(v)}`, `the value of ${code(v)}`);
  if (/^[\w.]+\(.*\)$/.test(m)) return L(`o resultado de ${code(v)}`, `the result of ${code(v)}`);
  return L(`o resultado de ${code(v)}`, `the result of ${code(v)}`);
 }
 const AUG = {'+=': ['Soma %v ao valor atual de %x.', 'Adds %v to the current value of %x.'], '-=': ['Tira %v do valor atual de %x.', 'Subtracts %v from %x.'], '*=': ['Multiplica %x por %v.', 'Multiplies %x by %v.'],
  '/=': ['Divide %x por %v.', 'Divides %x by %v.'], '//=': ['Divide %x por %v, sem decimais.', 'Divides %x by %v, without decimals.'], '%=': ['Troca %x pelo resto da divisão por %v.', 'Replaces %x with the remainder of dividing by %v.'], '**=': ['Eleva %x à potência %v.', 'Raises %x to the power %v.']};
 const aug = (op, x, v) => AUG[op][UI === 'en' ? 1 : 0].replace('%x', code(x)).replace('%v', code(v));

 /* ---------- chamadas de métodos e funções ---------- */
 function callDesc(lang, obj, meth, argsText) {
  const a = argsText ? splitTop(argsText, ',') : [], A = i => code(a[i] ?? ''), O = code(obj);
  if (obj === 'Arrays' && meth === 'sort') return L(`Ordena o array ${A(0)} do menor para o maior.`, `Sorts the array ${A(0)} from smallest to largest.`);
  if (obj === 'Collections' && meth === 'sort') return L(`Ordena a lista ${A(0)}.`, `Sorts the list ${A(0)}.`);
  const M = {
   append: () => lang === 'python' ? L(`Coloca ${A(0)} no fim da lista ${O}.`, `Adds ${A(0)} to the end of the list ${O}.`) : L(`Acrescenta ${A(0)} no fim de ${O}.`, `Appends ${A(0)} to ${O}.`),
   push_back: () => L(`Coloca ${A(0)} no fim de ${O}.`, `Adds ${A(0)} to the end of ${O}.`),
   add: () => a.length > 1 ? L(`Coloca ${A(1)} na posição ${A(0)} de ${O}.`, `Puts ${A(1)} at position ${A(0)} of ${O}.`) : L(`Coloca ${A(0)} no fim da lista ${O}.`, `Adds ${A(0)} to the end of the list ${O}.`),
   remove: () => L(`Tira ${A(0)} de ${O}.`, `Removes ${A(0)} from ${O}.`),
   pop: () => a.length ? L(`Tira de ${O} o item da posição ${A(0)}.`, `Removes the item at position ${A(0)} from ${O}.`) : L(`Tira o último item de ${O}.`, `Removes the last item of ${O}.`),
   pop_back: () => L(`Tira o último item de ${O}.`, `Removes the last item of ${O}.`),
   insert: () => L(`Coloca ${A(1)} na posição ${A(0)} de ${O}.`, `Puts ${A(1)} at position ${A(0)} of ${O}.`),
   put: () => L(`Guarda ${A(1)} na chave ${A(0)} de ${O}.`, `Stores ${A(1)} under the key ${A(0)} of ${O}.`),
   sort: () => L(`Ordena a própria lista ${O}${/reverse=True/.test(argsText) ? ' do maior para o menor' : ''}${/key=/.test(argsText) ? `, usando ${code(argsText)}` : ''}.`, `Sorts the list ${O} itself${/reverse=True/.test(argsText) ? ' from largest to smallest' : ''}${/key=/.test(argsText) ? `, using ${code(argsText)}` : ''}.`),
   reverse: () => L(`Inverte a ordem de ${O}.`, `Reverses the order of ${O}.`),
   write: () => L(`Escreve ${A(0)} no arquivo ${O}.`, `Writes ${A(0)} to the file ${O}.`),
   clear: () => L(`Esvazia ${O}.`, `Empties ${O}.`),
   extend: () => L(`Coloca no fim de ${O} todos os itens de ${A(0)}.`, `Adds every item of ${A(0)} to the end of ${O}.`),
   close: () => L(`Fecha ${O}.`, `Closes ${O}.`),
  }[meth];
  if (M) return M();
  return L(`Chama o método ${code(meth)} de ${O}${a.length ? `, passando ${listJoin(a.map(code))}` : ''}.`, `Calls the method ${code(meth)} of ${O}${a.length ? `, passing ${listJoin(a.map(code))}` : ''}.`);
 }
 const funcCall = (f, args) => L(`Chama a função ${code(f)}${args ? ` passando ${code(args)}` : ''}: o programa entra nela, roda o bloco dela e volta para a linha seguinte.`, `Calls the function ${code(f)}${args ? ` passing ${code(args)}` : ''}: the program goes into it, runs its block and comes back to the next line.`);

 /* ---------- Python ---------- */
 function rangeDesc(args) {
  const a = splitTop(args, ',');
  if (a.length === 1) return L(`de 0 até ${code(a[0])} − 1`, `from 0 to ${code(a[0])} − 1`);
  if (a.length === 2) return L(`de ${code(a[0])} até ${code(a[1])} − 1`, `from ${code(a[0])} to ${code(a[1])} − 1`);
  return L(`de ${code(a[0])} até antes de ${code(a[1])}, andando de ${code(a[2])} em ${code(a[2])}`, `from ${code(a[0])} up to before ${code(a[1])}, stepping by ${code(a[2])}`);
 }
 function python(t, ctx) {
  let x;
  const m = mask(t);
  if ((x = t.match(/^from\s+([\w.]+)\s+import\s+(.+)$/))) return L(`Traz ${code(x[2])} do módulo ${code(x[1])} para usar direto pelo nome.`, `Brings ${code(x[2])} from the module ${code(x[1])} so you can use it by name.`);
  if ((x = t.match(/^import\s+(.+)$/))) return L(`Importa o módulo ${code(x[1])}: uma biblioteca de funções prontas, usadas como ${code(x[1].split(',')[0].trim() + '.algo')}.`, `Imports the module ${code(x[1])}: a library of ready-made functions, used as ${code(x[1].split(',')[0].trim() + '.something')}.`);
  if ((x = t.match(/^def\s+(\w+)\s*\((.*)\)\s*:$/))) { ctx.fn = x[1]; return x[1] === '__init__' ? L(`Construtor: prepara cada objeto novo. ${code('self')} é o próprio objeto${x[2].replace(/^self,?\s*/, '') ? ` e ele recebe ${code(x[2].replace(/^self,?\s*/, ''))}` : ''}.`, `Constructor: sets up each new object. ${code('self')} is the object itself${x[2].replace(/^self,?\s*/, '') ? ` and it receives ${code(x[2].replace(/^self,?\s*/, ''))}` : ''}.`) : L(`Cria a função ${code(x[1])}${x[2].trim() ? `, que recebe ${code(x[2])}` : ', que não recebe nada'}. O bloco recuado abaixo é o que ela faz quando for chamada.`, `Creates the function ${code(x[1])}${x[2].trim() ? `, which receives ${code(x[2])}` : ', which receives nothing'}. The indented block below is what it does when called.`); }
  if ((x = t.match(/^class\s+(\w+).*:$/))) return L(`Cria a classe ${code(x[1])}: um molde para criar objetos com os mesmos dados e métodos.`, `Creates the class ${code(x[1])}: a blueprint for objects with the same data and methods.`);
  if ((x = t.match(/^return\b\s*(.*)$/))) return x[1] ? L(`Devolve ${code(x[1])} para quem chamou a função${ctx.fn ? ` ${code(ctx.fn)}` : ''} e termina a função.`, `Gives ${code(x[1])} back to the caller${ctx.fn ? ` of ${code(ctx.fn)}` : ''} and ends the function.`) : L('Termina a função sem devolver valor.', 'Ends the function without returning a value.');
  if ((x = t.match(/^if\s+(.+):$/))) return L(`Testa se ${code(x[1])} é verdadeiro. Se for, roda o bloco recuado abaixo.`, `Tests whether ${code(x[1])} is true. If it is, runs the indented block below.`);
  if ((x = t.match(/^elif\s+(.+):$/))) return L(`Se as condições de cima falharam, testa ${code(x[1])}.`, `If the conditions above failed, tests ${code(x[1])}.`);
  if (/^else\s*:$/.test(t)) return L('Se nenhuma condição de cima deu certo, roda este bloco.', 'If none of the conditions above held, runs this block.');
  if ((x = t.match(/^for\s+(.+?)\s+in\s+range\((.*)\)\s*:$/))) return L(`Repete o bloco com ${code(x[1])} indo ${rangeDesc(x[2])}.`, `Repeats the block with ${code(x[1])} going ${rangeDesc(x[2])}.`);
  if ((x = t.match(/^for\s+(.+?)\s+in\s+(.+):$/))) return L(`Repete o bloco para cada item de ${code(x[2])}; a cada volta, ${code(x[1])} recebe o item da vez.`, `Repeats the block for each item of ${code(x[2])}; each round, ${code(x[1])} gets the current item.`);
  if ((x = t.match(/^while\s+(.+):$/))) return /^True$/.test(x[1]) ? L('Repete o bloco para sempre, até um break sair do laço.', 'Repeats the block forever, until a break leaves the loop.') : L(`Repete o bloco enquanto ${code(x[1])} for verdadeiro.`, `Repeats the block while ${code(x[1])} is true.`);
  if (t === 'break') return L('Sai do laço agora, mesmo que ele ainda tivesse voltas.', 'Leaves the loop now, even if it had rounds left.');
  if (t === 'continue') return L('Pula o resto desta volta e vai para a próxima.', 'Skips the rest of this round and goes to the next.');
  if (t === 'pass') return L('Não faz nada: só mantém o bloco vazio.', 'Does nothing: it just keeps the block empty.');
  if (/^try\s*:$/.test(t)) return L('Tenta rodar o bloco abaixo; se der erro, o programa pula para o except em vez de parar.', 'Tries the block below; if an error happens, the program jumps to except instead of stopping.');
  if ((x = t.match(/^except\s*(\w+)?.*:$/))) return x[1] ? L(`Se o bloco do try deu ${code(x[1])}, roda este bloco.`, `If the try block raised ${code(x[1])}, runs this block.`) : L('Se o bloco do try deu qualquer erro, roda este bloco.', 'If the try block raised any error, runs this block.');
  if (/^finally\s*:$/.test(t)) return L('Roda este bloco no fim, com erro ou sem erro.', 'Runs this block at the end, error or not.');
  if ((x = t.match(/^raise\s+(\w+)\((.*)\)$/))) return L(`Dispara o erro ${code(x[1])} com a mensagem ${code(x[2])} e para a função.`, `Raises the error ${code(x[1])} with the message ${code(x[2])} and stops the function.`);
  if ((x = t.match(/^with\s+open\((.+)\)\s+as\s+(\w+)\s*:$/))) { const a = splitTop(x[1], ','); const mode = (a[1] || '"r"').replace(/["']/g, ''); return L(`Abre o arquivo ${code(a[0])} para ${mode.includes('w') ? 'escrever (apaga o que tinha)' : mode.includes('a') ? 'acrescentar no fim' : 'ler'} e chama ele de ${code(x[2])}. Fecha sozinho no fim do bloco.`, `Opens the file ${code(a[0])} to ${mode.includes('w') ? 'write (erasing it)' : mode.includes('a') ? 'append' : 'read'} and calls it ${code(x[2])}. It closes by itself at the end of the block.`); }
  if ((x = t.match(/^print\((.*)\)$/))) {
   const args = splitTop(x[1], ','), kw = args.filter(a => /^(sep|end)\s*=/.test(a)), pos = args.filter(a => !/^(sep|end)\s*=/.test(a));
   let h = pos.length ? L(`Mostra na tela ${listJoin(pos.map(code))}`, `Prints ${listJoin(pos.map(code))}`) : L('Mostra uma linha vazia', 'Prints an empty line');
   if (pos.length > 1 && !kw.some(k => k.startsWith('sep'))) h += L(', com um espaço entre cada valor', ', with a space between values');
   for (const k of kw) h += k.startsWith('sep') ? L(`, separando com ${code(k.split('=')[1])}`, `, separated by ${code(k.split('=')[1])}`) : L(`, terminando com ${code(k.split('=')[1])} em vez de quebrar a linha`, `, ending with ${code(k.split('=')[1])} instead of a new line`);
   return h + '.';
  }
  if ((x = m.match(/^([A-Za-z_][\w.]*(?:\[[^\]]*\])?(?:\s*,\s*[A-Za-z_][\w.]*(?:\[[^\]]*\])?)*)\s*(\+=|-=|\*\*=|\*=|\/\/=|\/=|%=|=)(?!=)\s*(.+)$/))) {
   const target = t.slice(0, x[1].length).trim(), op = x[2], val = t.slice(t.indexOf(op, x[1].length) + op.length).trim();
   if (op !== '=') return aug(op, target, val);
   const many = splitTop(target, ',');
   if (many.length > 1) { const vals = splitTop(val, ',');
    if (many.length === 2 && vals.length === 2 && vals[0] === many[1] && vals[1] === many[0]) return L(`Troca de lugar os valores de ${code(many[0])} e ${code(many[1])}, numa linha só.`, `Swaps the values of ${code(many[0])} and ${code(many[1])} in one line.`); return vals.length === many.length ? L(`Guarda vários valores de uma vez: ${many.map((n, i) => `${code(n)} recebe ${code(vals[i])}`).join(', ')}.`, `Stores several values at once: ${many.map((n, i) => `${code(n)} gets ${code(vals[i])}`).join(', ')}.`) : L(`Desempacota ${code(val)}: ${listJoin(many.map(code))} recebem um valor cada, na ordem.`, `Unpacks ${code(val)}: ${listJoin(many.map(code))} get one value each, in order.`); }
   const idx = target.match(/^(\w+)\[(.+)\]$/);
   if (idx) return /^["']/.test(idx[2]) ? L(`Guarda ${code(val)} na chave ${code(idx[2])} do dicionário ${code(idx[1])} (cria a chave se ela não existir).`, `Stores ${code(val)} under the key ${code(idx[2])} of the dictionary ${code(idx[1])} (creating it if needed).`) : L(`Troca o item da posição ${code(idx[2])} de ${code(idx[1])} por ${code(val)}.`, `Replaces the item at position ${code(idx[2])} of ${code(idx[1])} with ${code(val)}.`);
   if (target.startsWith('self.')) return L(`Guarda ${valueDesc('python', val)} no atributo ${code(target.slice(5))} deste objeto.`, `Stores ${valueDesc('python', val)} in this object's attribute ${code(target.slice(5))}.`);
   const same = new RegExp(`(^|[^\\w.])${target}([^\\w]|$)`).test(mask(val));
   return same ? L(`Calcula ${code(val)} com o valor atual de ${code(target)} e guarda o resultado de volta em ${code(target)}.`, `Computes ${code(val)} with the current value of ${code(target)} and stores the result back in ${code(target)}.`) : L(`Guarda em ${code(target)} ${valueDesc('python', val)}.`, `Stores in ${code(target)} ${valueDesc('python', val)}.`);
  }
  if ((x = t.match(/^([\w.]+)\.(\w+)\((.*)\)$/))) return callDesc('python', x[1], x[2], x[3]);
  if ((x = t.match(/^(\w+)\((.*)\)$/))) return funcCall(x[1], x[2]);
  return L(`Executa ${code(t)}.`, `Runs ${code(t)}.`);
 }

 /* ---------- C++ e Java ---------- */
 const INCLUDES = {iostream: ['entrada e saída: cin e cout', 'input and output: cin and cout'], vector: ['o tipo vector (lista que cresce)', 'the vector type (a growing list)'], string: ['o tipo string (texto)', 'the string type (text)'],
  cmath: ['funções de matemática: sqrt, pow, abs…', 'math functions: sqrt, pow, abs…'], algorithm: ['algoritmos prontos: sort, max, min, swap…', 'ready-made algorithms: sort, max, min, swap…'], iomanip: ['formatação da saída: setprecision, fixed…', 'output formatting: setprecision, fixed…'], map: ['o tipo map (dicionário)', 'the map type (dictionary)']};
 const TYPE_RE = '(?:const\\s+)?(?:unsigned\\s+)?(?:long long|long|int|double|float|char|bool|boolean|string|String|auto|size_t|void|Integer|Double|Scanner|StringBuilder|(?:vector|map|ArrayList|HashMap|List|Map)<[^;=()]*?>|[A-Z]\\w*)(?:\\[\\])?(?:\\s*[*&])?';
 const DECL = new RegExp(`^(?:(?:public|private|protected|static|final)\\s+)*(${TYPE_RE})\\s+(?!\\()(.+);$`);
 const FUNC = new RegExp(`^(?:(?:public|private|protected|static|final)\\s+)*(${TYPE_RE})\\s+(\\w+)\\s*\\(([^)]*)\\)\\s*(?:const\\s*)?\\{?\\s*(.*)$`);
 function block(ctx, kind, line) { ctx.stack.push({kind, line}); }
 function closeDesc(ctx) { const b = ctx.stack.pop(); return b ? L(`Fecha o bloco ${b.kind} aberto na linha ${b.line}.`, `Closes the ${b.kindEn || b.kind} block opened on line ${b.line}.`) : L('Fecha um bloco.', 'Closes a block.'); }
 function clike(lang, t, ctx, n) {
  let x;
  const m = mask(t), opens = (m.match(/\{/g) || []).length - (m.match(/\}/g) || []).length;
  const kindOf = (pt, en) => ({pt, en});
  const push = k => { if (opens > 0 || /\{\s*$/.test(m)) ctx.stack.push({kind: UI === 'en' ? k.en : k.pt, line: n}); };
  // fechamentos e else
  if (/^\}\s*;?$/.test(t)) return closeDesc(ctx);
  if ((x = t.match(/^\}\s*else\s+if\s*\((.*)\)\s*\{$/))) { ctx.stack.pop(); push(kindOf('do else if', 'else if')); return L(`Fecha o bloco anterior. Se as condições de cima falharam, testa ${code(x[1])}.`, `Closes the previous block. If the conditions above failed, tests ${code(x[1])}.`); }
  if (/^\}\s*else\s*\{$/.test(t)) { ctx.stack.pop(); push(kindOf('do else', 'else')); return L('Fecha o bloco anterior e abre o else: roda se nenhuma condição de cima deu certo.', 'Closes the previous block and opens else: runs if none of the conditions above held.'); }
  if ((x = t.match(/^\}\s*while\s*\((.*)\)\s*;$/))) { ctx.stack.pop(); return L(`Fecha o bloco do do e testa ${code(x[1])}: se for verdadeiro, repete.`, `Closes the do block and tests ${code(x[1])}: if true, repeats.`); }
  if ((x = t.match(/^#include\s*<(\w+)>/))) { const i = INCLUDES[x[1]]; return L(`Inclui a biblioteca ${code('<' + x[1] + '>')}${i ? `, que traz ${i[0]}` : ''}.`, `Includes the library ${code('<' + x[1] + '>')}${i ? `, which brings ${i[1]}` : ''}.`); }
  if (/^using namespace std;$/.test(t)) return L(`Permite escrever ${code('cout')} e ${code('string')} sem ${code('std::')} na frente.`, `Lets you write ${code('cout')} and ${code('string')} without ${code('std::')} in front.`);
  if ((x = t.match(/^import\s+([\w.]+)(\.\*)?;$/))) return x[2] ? L(`Importa todas as classes do pacote ${code(x[1])} (Scanner, ArrayList, HashMap…).`, `Imports every class of the package ${code(x[1])} (Scanner, ArrayList, HashMap…).`) : L(`Importa a classe ${code(x[1].split('.').pop())} do pacote ${code(x[1].split('.').slice(0, -1).join('.'))}.`, `Imports the class ${code(x[1].split('.').pop())} from the package ${code(x[1].split('.').slice(0, -1).join('.'))}.`);
  if ((x = t.match(/^(?:public\s+)?(?:class|struct)\s+(\w+)/))) { ctx.classes.add(x[1]); push(kindOf(`da classe ${x[1]}`, `class ${x[1]}`)); if (ctx.stack.at(-1)) ctx.stack.at(-1).cls = x[1]; return lang === 'java' && /public/.test(t) ? L(`Começa a classe ${code(x[1])}. Em Java todo código fica dentro de uma classe.`, `Starts the class ${code(x[1])}. In Java all code lives inside a class.`) : /struct/.test(t) ? L(`Cria o tipo ${code(x[1])}: junta vários dados num só.`, `Creates the type ${code(x[1])}: bundles several pieces of data.`) : L(`Cria a classe ${code(x[1])}: o molde dos objetos, com atributos e métodos.`, `Creates the class ${code(x[1])}: the blueprint for objects, with fields and methods.`); }
  if (/^(public|private|protected):$/.test(t)) return t.startsWith('private') ? L('Daqui para baixo, só a própria classe mexe (private).', 'From here on, only the class itself can touch it (private).') : L('Daqui para baixo, o resto do programa pode usar (public).', 'From here on, the rest of the program can use it (public).');
  if (/\bmain\s*\(/.test(t) && /\{\s*$/.test(t)) { push(kindOf('do main', 'main')); return L(`Começa o ${code('main')}: o programa sempre começa a rodar por aqui.`, `Starts ${code('main')}: the program always starts running here.`); }
  // construtor Java
  if ((x = t.match(/^(?:public\s+)?([A-Z]\w*)\s*\(([^)]*)\)\s*\{/)) && ctx.classes.has(x[1])) { push(kindOf(`do construtor de ${x[1]}`, `${x[1]} constructor`)); return L(`Construtor de ${code(x[1])}: prepara cada objeto criado com ${code('new')}${x[2] ? ` e recebe ${code(x[2])}` : ''}.`, `${code(x[1])} constructor: sets up each object created with ${code('new')}${x[2] ? ` and receives ${code(x[2])}` : ''}.`); }
  if ((x = t.match(/^(if|while|switch)\s*\((.*)\)\s*(\{?)\s*(.*)$/))) {
   const rest = x[4].replace(/\}?\s*$/, '').trim();
   if (x[3]) push(kindOf(`do ${x[1]}`, x[1]));
   const head = x[1] === 'if' ? L(`Testa se ${code(x[2])} é verdadeiro. Se for, roda ${rest ? code(rest) : 'o bloco entre chaves'}.`, `Tests whether ${code(x[2])} is true. If so, runs ${rest ? code(rest) : 'the block in braces'}.`)
    : x[1] === 'while' ? (/>>/.test(x[2]) || /hasNext/.test(x[2]) ? L(`Repete enquanto ainda houver o que ler da entrada (${code(x[2])}).`, `Repeats while there is still input to read (${code(x[2])}).`) : L(`Repete ${rest ? code(rest) : 'o bloco'} enquanto ${code(x[2])} for verdadeiro.`, `Repeats ${rest ? code(rest) : 'the block'} while ${code(x[2])} is true.`))
    : L(`Escolhe um caminho conforme o valor de ${code(x[2])}.`, `Picks a path according to the value of ${code(x[2])}.`);
   return head;
  }
  if ((x = t.match(/^else\s+if\s*\((.*)\)\s*(\{?)/))) { if (x[2]) push(kindOf('do else if', 'else if')); return L(`Se as condições de cima falharam, testa ${code(x[1])}.`, `If the conditions above failed, tests ${code(x[1])}.`); }
  if ((x = t.match(/^else\s*(\{?)\s*(.*)$/))) { if (x[1]) push(kindOf('do else', 'else')); return L(`Se nenhuma condição de cima deu certo, roda ${x[2] ? code(x[2].replace(/\}$/, '')) : 'este bloco'}.`, `If none of the conditions above held, runs ${x[2] ? code(x[2].replace(/\}$/, '')) : 'this block'}.`); }
  if ((x = t.match(/^for\s*\((.*)\)\s*(\{?)\s*(.*)$/))) {
   if (x[2]) push(kindOf('do for', 'for'));
   const body = x[3].replace(/\}?\s*$/, '').trim(), each = splitTop(x[1], ':'), parts = splitTop(x[1], ';');
   if (each.length === 2 && parts.length === 1) { const v = each[0].split(/\s+/).pop(); return L(`Repete ${body ? code(body) : 'o bloco'} para cada item de ${code(each[1])}; a cada volta, ${code(v)} é o item da vez.`, `Repeats ${body ? code(body) : 'the block'} for each item of ${code(each[1])}; each round, ${code(v)} is the current item.`); }
   const [ini, cond, step] = [parts[0] || '', parts[1] || '', parts[2] || ''];
   return L(`Repete ${body ? code(body) : 'o bloco'}: começa com ${code(ini)}, continua enquanto ${code(cond)} e faz ${code(step)} depois de cada volta.`, `Repeats ${body ? code(body) : 'the block'}: starts with ${code(ini)}, keeps going while ${code(cond)} and does ${code(step)} after each round.`);
  }
  if (/^try\s*\{$/.test(t)) { push(kindOf('do try', 'try')); return L('Tenta rodar o bloco abaixo; se der uma exceção, pula para o catch em vez de parar o programa.', 'Tries the block below; if an exception happens, jumps to catch instead of stopping the program.'); }
  if ((x = t.match(/^\}\s*catch\s*\((\w+)\s+(\w+)\)\s*\{$/))) { ctx.stack.pop(); push(kindOf('do catch', 'catch')); return L(`Fecha o try. Se lá dentro deu ${code(x[1])}, roda este bloco (a exceção fica em ${code(x[2])}).`, `Closes try. If ${code(x[1])} happened inside it, runs this block (the exception is in ${code(x[2])}).`); }
  if (/^\}\s*finally\s*\{$/.test(t)) { ctx.stack.pop(); push(kindOf('do finally', 'finally')); return L('Roda este bloco no fim, com exceção ou sem.', 'Runs this block at the end, exception or not.'); }
  if ((x = t.match(/^(\w[\w<>\[\]]*)\s+(\w+)\s*=\s*switch\s*\((.*)\)\s*\{$/))) { push(kindOf('do switch', 'switch')); return L(`Cria ${code(x[2])} (${typeName(x[1])}) com o valor escolhido conforme ${code(x[3])}, caso a caso.`, `Creates ${code(x[2])} (${typeName(x[1])}) with a value picked according to ${code(x[3])}, case by case.`); }
  if (/^do\s*\{$/.test(t)) { push(kindOf('do do', 'do')); return L('Começa um bloco que roda pelo menos uma vez; a condição fica no fim.', 'Starts a block that runs at least once; the condition comes at the end.'); }
  if ((x = t.match(/^case\s+(.+?)\s*(:|->)\s*(.*)$/))) return L(`Caso o valor seja ${code(x[1])}: ${x[3] ? code(x[3]) : 'roda as linhas abaixo'}.`, `If the value is ${code(x[1])}: ${x[3] ? code(x[3]) : 'runs the lines below'}.`);
  if ((x = t.match(/^default\s*(:|->)\s*(.*)$/))) return L(`Se nenhum caso bateu: ${x[2] ? code(x[2]) : 'roda as linhas abaixo'}.`, `If no case matched: ${x[2] ? code(x[2]) : 'runs the lines below'}.`);
  if ((x = t.match(/^return\s*(.*);$/))) return ctx.stack.some(b => /main/.test(b.kind)) && x[1] === '0' ? L('Termina o main avisando ao sistema que deu tudo certo (0).', 'Ends main telling the system everything went fine (0).') : x[1] ? L(`Devolve ${code(x[1])} para quem chamou e termina a função.`, `Gives ${code(x[1])} back to the caller and ends the function.`) : L('Termina a função aqui.', 'Ends the function here.');
  if (t === 'break;') return L('Sai do laço (ou do switch) agora.', 'Leaves the loop (or switch) now.');
  if (t === 'continue;') return L('Pula para a próxima volta do laço.', 'Jumps to the next round of the loop.');
  // cout e cin
  if (/^(std::)?cout\s*<</.test(t)) {
   const parts = splitTop(t.replace(/;$/, ''), '<<').slice(1).filter(p => !/^(fixed|setprecision\(.*\))$/.test(p));
   const fmt = /setprecision\((\d+)\)/.exec(t);
   const items = parts.map(p => /^(std::)?endl$/.test(p) ? null : p === '"\\n"' || p === "'\\n'" ? null : code(p)).filter(Boolean);
   const nl = parts.some(p => /^(std::)?endl$|^"\\n"$|^'\\n'$/.test(p)) || /\\n"\s*;?$/.test(t);
   return L(`Mostra na tela ${items.length ? listJoin(items) : 'uma linha vazia'}${fmt ? ` com ${fmt[1]} casas decimais` : ''}${nl ? ' e quebra a linha' : ''}.`, `Prints ${items.length ? listJoin(items) : 'an empty line'}${fmt ? ` with ${fmt[1]} decimal places` : ''}${nl ? ' and ends the line' : ''}.`);
  }
  if (/^(std::)?cin\s*>>/.test(t)) { const vars = splitTop(t.replace(/;$/, ''), '>>').slice(1); return L(`Lê o que for digitado e guarda em ${listJoin(vars.map(code))}${vars.length > 1 ? ', nessa ordem' : ''}.`, `Reads what is typed into ${listJoin(vars.map(code))}${vars.length > 1 ? ', in that order' : ''}.`); }
  if ((x = t.match(/^getline\(\s*cin\s*,\s*(\w+)\s*\);$/))) return L(`Lê a linha inteira digitada (com espaços) para ${code(x[1])}.`, `Reads the whole typed line (spaces included) into ${code(x[1])}.`);
  if ((x = t.match(/^System\.out\.(println|print|printf)\((.*)\);$/))) {
   const a = x[2].trim();
   if (x[1] === 'printf') { const args = splitTop(a, ','); return L(`Mostra na tela o modelo ${code(args[0])}, trocando cada %… por ${listJoin(args.slice(1).map(code))}.`, `Prints the template ${code(args[0])}, replacing each %… with ${listJoin(args.slice(1).map(code))}.`); }
   const pieces = splitTop(a, '+'), joins = pieces.length > 1 && pieces.some(p => /^"/.test(p));
   return x[1] === 'println' ? (a ? L(`Mostra na tela ${code(a)}${joins ? ' (o + junta textos e valores)' : ''} e quebra a linha.`, `Prints ${code(a)}${joins ? ' (+ joins text and values)' : ''} and ends the line.`) : L('Quebra a linha.', 'Ends the line.')) : L(`Mostra na tela ${code(a)} sem quebrar a linha.`, `Prints ${code(a)} without ending the line.`);
  }
  if ((x = t.match(/^this\.(\w+)\s*=\s*(.+);$/))) return L(`Guarda ${code(x[2])} no atributo ${code(x[1])} deste objeto (${code('this')}).`, `Stores ${code(x[2])} in this object's field ${code(x[1])} (${code('this')}).`);
  // funções e métodos (definição)
  if ((x = t.match(FUNC)) && !/^(return|new|else|delete)$/.test(x[1]) && x[2] !== 'main' && /\{/.test(t)) {
   const body = x[4].replace(/\}\s*$/, '').trim();
   if (!/\}\s*$/.test(x[4])) push(lang === 'java' ? kindOf(`do método ${x[2]}`, `${x[2]} method`) : kindOf(`da função ${x[2]}`, `${x[2]} function`));
   const ret = x[1].replace(/^(?:const\s+)?/, '').trim();
   return L(`Cria ${lang === 'java' ? 'o método' : 'a função'} ${code(x[2])}${x[3].trim() ? `, que recebe ${code(x[3])}` : ', sem parâmetros'}, e ${ret === 'void' ? 'não devolve nada (void)' : `devolve ${typeName(ret)} (${code(ret)})`}.${body ? ` Corpo: ${code(body)}` : ''}`, `Creates the ${lang === 'java' ? 'method' : 'function'} ${code(x[2])}${x[3].trim() ? `, which receives ${code(x[3])}` : ', with no parameters'}, and ${ret === 'void' ? 'returns nothing (void)' : `returns ${typeName(ret)} (${code(ret)})`}.${body ? ` Body: ${code(body)}` : ''}`);
  }
  // declarações
  if ((x = t.match(DECL)) && !/^(return|new|else|delete|throw)$/.test(x[1])) {
   const type = x[1].replace(/^const\s+/, '').trim(), isConst = /^const\s/.test(x[1]) || /\bfinal\b/.test(t);
   const top = ctx.stack.at(-1), inClass = top?.cls || '';
   const decls = splitTop(x[2], ',').map(d => { const eq = splitTop(d, '='); return {name: eq[0].replace(/\[.*\]/, ''), arr: /\[(.*)\]/.exec(eq[0])?.[1], val: eq.slice(1).join('=')}; });
   if (decls.every(d => /^[\w*&]+$/.test(d.name.replace(/\s/g, '')))) {
    const tn = typeName(type);
    if (decls.length === 1) { const d = decls[0]; const what = d.arr !== undefined ? L(`um array de ${tn} com ${code(d.arr || '?')} posições`, `an array of ${tn} with ${code(d.arr || '?')} slots`) : tn === type ? code(type) : `${code(type)} (${tn})`;
     if (inClass && !d.val) return L(`Atributo ${code(d.name)} (${tn}): cada objeto ${code(inClass)} vai ter o seu.`, `Field ${code(d.name)} (${tn}): every ${code(inClass)} object gets its own.`);
     return d.val ? L(`Cria ${isConst ? 'a constante' : 'a variável'} ${code(d.name)} do tipo ${what} e guarda ${valueDesc(lang, d.val)}.`, `Creates the ${isConst ? 'constant' : 'variable'} ${code(d.name)} of type ${what} and stores ${valueDesc(lang, d.val)}.`)
      : L(`Cria a variável ${code(d.name)} do tipo ${what}, ainda sem valor definido.`, `Creates the variable ${code(d.name)} of type ${what}, with no value yet.`); }
    return L(`Cria ${decls.length} variáveis do tipo ${code(type)} (${tn}): ${listJoin(decls.map(d => d.val ? `${code(d.name)} = ${code(d.val)}` : code(d.name)))}.`, `Creates ${decls.length} variables of type ${code(type)} (${tn}): ${listJoin(decls.map(d => d.val ? `${code(d.name)} = ${code(d.val)}` : code(d.name)))}.`);
   }
  }
  // atribuições
  if ((x = m.match(/^([*]?[A-Za-z_][\w.]*(?:\[[^\]]*\])?)\s*(\+=|-=|\*=|\/=|%=|=)(?!=)\s*(.+);$/))) {
   const target = t.slice(0, x[1].length).trim(), op = x[2], val = t.slice(t.indexOf(op, x[1].length) + op.length).replace(/;$/, '').trim();
   if (op !== '=') return aug(op, target, val);
   if (target.startsWith('*')) return L(`Muda o valor que está no endereço guardado em ${code(target.slice(1))} para ${code(val)}.`, `Changes the value at the address stored in ${code(target.slice(1))} to ${code(val)}.`);
   const idx = target.match(/^(\w+)\[(.+)\]$/);
   if (idx) return L(`Guarda ${code(val)} na posição ${code(idx[2])} de ${code(idx[1])}.`, `Stores ${code(val)} at position ${code(idx[2])} of ${code(idx[1])}.`);
   return L(`Guarda em ${code(target)} ${valueDesc(lang, val)}.`, `Stores in ${code(target)} ${valueDesc(lang, val)}.`);
  }
  if ((x = t.match(/^(\w+)(\+\+|--);$|^(\+\+|--)(\w+);$/))) { const v = x[1] || x[4], inc = (x[2] || x[3]) === '++'; return inc ? L(`Soma 1 a ${code(v)}.`, `Adds 1 to ${code(v)}.`) : L(`Tira 1 de ${code(v)}.`, `Subtracts 1 from ${code(v)}.`); }
  if ((x = t.match(/^([\w.]+)\.(\w+)\((.*)\);$/))) return callDesc(lang, x[1], x[2], x[3]);
  if ((x = t.match(/^(\w+)\((.*)\);$/))) return x[1] === 'sort' ? L(`Ordena ${code(x[2])} do menor para o maior.`, `Sorts ${code(x[2])} from smallest to largest.`) : x[1] === 'swap' ? L(`Troca os valores de ${listJoin(splitTop(x[2], ',').map(code))}.`, `Swaps the values of ${listJoin(splitTop(x[2], ',').map(code))}.`) : funcCall(x[1], x[2]);
  if (/\{\s*$/.test(t)) { push(kindOf('', '')); }
  return L(`Executa ${code(t)}.`, `Runs ${code(t)}.`);
 }

 /* ---------- Bash ---------- */
 const SH_ARGS = {
  cd: a => a.length ? L(`Entra em ${code(a[0])}${a[0] === '..' ? ' (sobe uma pasta)' : a[0] === '~' ? ' (a pasta pessoal)' : a[0] === '-' ? ' (a pasta anterior)' : ''}.`, `Goes into ${code(a[0])}${a[0] === '..' ? ' (one folder up)' : a[0] === '~' ? ' (the home folder)' : a[0] === '-' ? ' (the previous folder)' : ''}.`) : L('Sem pasta: volta para a pasta pessoal.', 'With no folder: goes back home.'),
  mkdir: a => L(`Cria ${listJoin(a.map(code))}.`, `Creates ${listJoin(a.map(code))}.`), touch: a => L(`Cria ${listJoin(a.map(code))} vazio.`, `Creates ${listJoin(a.map(code))}, empty.`),
  rm: a => L(`Apaga ${listJoin(a.map(code))}.`, `Deletes ${listJoin(a.map(code))}.`), rmdir: a => L(`Apaga a pasta vazia ${listJoin(a.map(code))}.`, `Deletes the empty folder ${listJoin(a.map(code))}.`),
  cp: a => L(`Copia ${listJoin(a.slice(0, -1).map(code))} para ${code(a.at(-1))}.`, `Copies ${listJoin(a.slice(0, -1).map(code))} to ${code(a.at(-1))}.`),
  mv: a => L(`Move ${listJoin(a.slice(0, -1).map(code))} para ${code(a.at(-1))}${a.length === 2 && !a[1].includes('/') && a[0].includes('.') && a[1].includes('.') ? ' (como fica na mesma pasta, é renomear)' : ''}.`, `Moves ${listJoin(a.slice(0, -1).map(code))} to ${code(a.at(-1))}${a.length === 2 && !a[1].includes('/') && a[0].includes('.') && a[1].includes('.') ? ' (same folder, so it renames)' : ''}.`),
  cat: a => L(`Mostra o conteúdo de ${listJoin(a.map(code))}.`, `Prints the contents of ${listJoin(a.map(code))}.`), ls: a => L(`Olha dentro de ${listJoin(a.map(code))}.`, `Looks inside ${listJoin(a.map(code))}.`),
  echo: a => L(`Mostra ${code(a.join(' '))}${/\$/.test(a.join(' ')) ? ' (com as variáveis trocadas pelo valor)' : ''}.`, `Prints ${code(a.join(' '))}${/\$/.test(a.join(' ')) ? ' (with variables replaced by their values)' : ''}.`),
  grep: a => L(`Procura ${code(a[0])}${a.length > 1 ? ` em ${listJoin(a.slice(1).map(code))}` : ' no que chega pelo pipe'}.`, `Looks for ${code(a[0])}${a.length > 1 ? ` in ${listJoin(a.slice(1).map(code))}` : ' in what comes through the pipe'}.`),
  head: a => L(`Lê de ${listJoin(a.map(code))}.`, `Reads from ${listJoin(a.map(code))}.`), tail: a => L(`Lê de ${listJoin(a.map(code))}.`, `Reads from ${listJoin(a.map(code))}.`),
  chmod: a => L(`Aplica ${code(a[0])} em ${listJoin(a.slice(1).map(code))}.`, `Applies ${code(a[0])} to ${listJoin(a.slice(1).map(code))}.`), read: a => L(`Guarda a linha digitada em ${listJoin(a.map(code))}.`, `Stores the typed line in ${listJoin(a.map(code))}.`),
  seq: a => a.length === 1 ? L(`De 1 até ${code(a[0])}.`, `From 1 to ${code(a[0])}.`) : a.length === 2 ? L(`De ${code(a[0])} até ${code(a[1])}.`, `From ${code(a[0])} to ${code(a[1])}.`) : L(`De ${code(a[0])} até ${code(a[2])}, de ${code(a[1])} em ${code(a[1])}.`, `From ${code(a[0])} to ${code(a[2])}, stepping by ${code(a[1])}.`),
 };
 function shWords(s) { const out = []; let cur = '', q = ''; for (const ch of s) { if (q) { cur += ch; if (ch === q) q = ''; continue; } if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; } if (/\s/.test(ch)) { if (cur) out.push(cur); cur = ''; continue; } cur += ch; } if (cur) out.push(cur); return out; }
 function shEntry(name) { return (DICT().bash || []).find(e => (e.k || []).includes(name) || e.n.split(/\s+/).includes(name)); }
 function shSimple(cmd) {
  const notes = [];
  let x;
  const w = shWords(cmd);
  // redirecionamentos
  const redir = [], args = [];
  for (let i = 0; i < w.length; i++) {
   const r = w[i].match(/^(2>>|2>|&>|>>|>|<)(.*)$/);
   if (r) { const target = r[2] || w[++i] || ''; redir.push([r[1], target]); } else args.push(w[i]);
  }
  for (const [op, f] of redir) notes.push({'>': L(`${code('> ' + f)} grava a saída em ${code(f)}, apagando o que tinha.`, `${code('> ' + f)} writes the output to ${code(f)}, erasing what was there.`), '>>': L(`${code('>> ' + f)} acrescenta a saída no fim de ${code(f)}.`, `${code('>> ' + f)} appends the output to ${code(f)}.`), '<': L(`${code('< ' + f)} usa ${code(f)} como entrada.`, `${code('< ' + f)} uses ${code(f)} as input.`), '2>': f === '/dev/null' ? L(`${code('2> /dev/null')} joga as mensagens de erro fora.`, `${code('2> /dev/null')} throws error messages away.`) : L(`${code('2> ' + f)} manda os erros para ${code(f)}.`, `${code('2> ' + f)} sends errors to ${code(f)}.`), '2>>': L(`${code('2>> ' + f)} acrescenta os erros em ${code(f)}.`, `${code('2>> ' + f)} appends errors to ${code(f)}.`), '&>': L(`${code('&> ' + f)} manda saída e erros para ${code(f)}.`, `${code('&> ' + f)} sends output and errors to ${code(f)}.`)}[op]);
  const [name, ...rest] = args;
  if (!name) return {head: '', notes};
  if ((x = name.match(/^([A-Za-z_]\w*)=(.*)$/))) {
   const v = [x[2], ...rest].join(' ');
   return {head: /^\$\(\(/.test(v) ? L(`Faz a conta ${code(v)} e guarda o resultado na variável ${code(x[1])}.`, `Computes ${code(v)} and stores the result in the variable ${code(x[1])}.`) : /^\$\(/.test(v) ? L(`Roda ${code(v.slice(2, -1))} e guarda a saída dele na variável ${code(x[1])}.`, `Runs ${code(v.slice(2, -1))} and stores its output in the variable ${code(x[1])}.`) : L(`Cria a variável ${code(x[1])} com o valor ${code(v)}.`, `Creates the variable ${code(x[1])} with the value ${code(v)}.`), notes};
  }
  if (/^\.\/|^bash$|^sh$|^source$/.test(name)) return {head: name.startsWith('./') ? L(`Roda o script ${code(name.slice(2))} desta pasta (precisa de permissão de execução).`, `Runs the script ${code(name.slice(2))} from this folder (needs execute permission).`) : L(`Roda o script ${code(rest[0] || '')} com o bash.`, `Runs the script ${code(rest[0] || '')} with bash.`), notes};
  if (name === '[' || name === 'test') return {head: L(`Testa ${code(args.join(' ').replace(/^\[\s*|\s*\]$/g, ''))}.`, `Tests ${code(args.join(' ').replace(/^\[\s*|\s*\]$/g, ''))}.`), notes};
  const e = shEntry(name), flags = rest.filter(a => /^[-+]\w/.test(a) && !/^-\d/.test(a)), plain = rest.filter(a => !flags.includes(a));
  const head = e ? `${code(name)}: ${esc(first(e.s[UI === 'en' ? 1 : 0]))}` : L(`Roda o comando ${code(name)}.`, `Runs the command ${code(name)}.`);
  for (const f of flags) { const d = e?.f?.[f] || (f.length > 2 && f[0] === '-' && /^-[a-z]+$/.test(f) ? null : null); if (d) notes.push(`${code(f)} ${esc(d[UI === 'en' ? 1 : 0])}.`); else if (e?.f && /^-[a-z]{2,}$/.test(f)) { for (const ch of f.slice(1)) { const dd = e.f['-' + ch]; if (dd) notes.push(`${code('-' + ch)} ${esc(dd[UI === 'en' ? 1 : 0])}.`); } } }
  const argFlag = flags.find(f => /^-n$|^-d$|^-f$|^-k\d*$|^-name$|^-type$/.test(f));
  const cleanArgs = plain.filter((a, i) => !(argFlag && rest.indexOf(a) === rest.indexOf(argFlag) + 1));
  if (SH_ARGS[name] && plain.length) notes.unshift(SH_ARGS[name](name === 'head' || name === 'tail' ? cleanArgs : plain));
  return {head, notes};
 }
 function bash(t, ctx) {
  let x;
  if (/^#!/.test(t)) return {head: L(`Shebang: avisa que este arquivo deve ser rodado pelo ${code(t.slice(2))}.`, `Shebang: says this file should be run by ${code(t.slice(2))}.`), notes: []};
  if ((x = t.match(/^for\s+(\w+)\s+in\s+(.+?)\s*;\s*do$/))) return {head: L(`Repete o bloco até o ${code('done')} para cada item de ${code(x[2])}; a cada volta, ${code('$' + x[1])} é o item da vez.`, `Repeats the block up to ${code('done')} for each item of ${code(x[2])}; each round, ${code('$' + x[1])} is the current item.`), notes: /\*/.test(x[2]) ? [L(`${code(x[2])} vira a lista de arquivos que combinam com o padrão.`, `${code(x[2])} becomes the list of files matching the pattern.`)] : []};
  if ((x = t.match(/^(while|until)\s+(.+?)\s*;\s*do$/))) return {head: x[1] === 'while' ? (/^read\b/.test(x[2]) ? L(`Lê uma linha por volta (${code(x[2])}) até a entrada acabar.`, `Reads one line per round (${code(x[2])}) until the input ends.`) : L(`Repete o bloco enquanto ${code(x[2])} der certo.`, `Repeats the block while ${code(x[2])} succeeds.`)) : L(`Repete o bloco até ${code(x[2])} dar certo.`, `Repeats the block until ${code(x[2])} succeeds.`), notes: []};
  if ((x = t.match(/^(if|elif)\s+(.+?)\s*;\s*then\s*(.*)$/))) { const extra = x[3] ? splitTop(x[3], ';').filter(c => c !== 'fi').map(c => shSimple(c).head).filter(Boolean) : []; return {head: (x[1] === 'if' ? L(`Testa ${code(x[2])}. Se der certo, roda as linhas até o ${code('else')} ou ${code('fi')}.`, `Tests ${code(x[2])}. If it succeeds, runs the lines up to ${code('else')} or ${code('fi')}.`) : L(`Se o teste de cima falhou, testa ${code(x[2])}.`, `If the test above failed, tests ${code(x[2])}.`)), notes: [...testNotes(x[2]), ...extra]}; }
  if (t === 'then') return {head: L('Começa o que roda quando o teste dá certo.', 'Starts what runs when the test succeeds.'), notes: []};
  if (t === 'else') return {head: L('Se o teste falhou, roda as linhas a partir daqui.', 'If the test failed, runs the lines from here.'), notes: []};
  if (t === 'fi') return {head: L(`Fecha o ${code('if')}.`, `Closes the ${code('if')}.`), notes: []};
  if (t === 'do') return {head: L('Começa o bloco que vai ser repetido.', 'Starts the block to be repeated.'), notes: []};
  if (t === 'done') return {head: L(`Fecha o laço: volta para o começo do ${code('for')} ou ${code('while')} até acabar.`, `Closes the loop: goes back to the start of the ${code('for')} or ${code('while')} until it is over.`), notes: []};
  // vários comandos na mesma linha
  const seq = splitTop(t, ';');
  if (seq.length > 1) { const parts = seq.map(c => bash(c, ctx)); return {head: L(`${seq.length} comandos em sequência (separados por ${code(';')}).`, `${seq.length} commands in a row (separated by ${code(';')}).`), notes: parts.map(p => p.head).concat(parts.flatMap(p => p.notes)).slice(0, 5)}; }
  for (const [op, pt, en] of [['&&', 'só se o primeiro der certo', 'only if the first succeeds'], ['||', 'só se o primeiro falhar', 'only if the first fails']]) {
   const parts = splitTop(t, op);
   if (parts.length > 1) { const a = bash(parts[0], ctx), b = bash(parts.slice(1).join(` ${op} `), ctx); return {head: L(`Roda ${code(parts[0])} e depois ${code(parts.slice(1).join(` ${op} `))} ${pt}.`, `Runs ${code(parts[0])} and then ${code(parts.slice(1).join(` ${op} `))} ${en}.`), notes: [a.head, b.head, ...a.notes, ...b.notes].filter(Boolean).slice(0, 5)}; }
  }
  const pipe = splitTop(t, '|');
  if (pipe.length > 1) { const steps = pipe.map(shSimple); return {head: L(`Encadeia ${pipe.length} comandos com ${code('|')}: a saída de cada um vira a entrada do próximo.`, `Chains ${pipe.length} commands with ${code('|')}: each output becomes the next input.`), notes: steps.map((s, i) => `${i + 1}. ${s.head}${s.notes.length ? ' ' + s.notes.join(' ') : ''}`)}; }
  return shSimple(t);
 }
 function testNotes(cond) {
  const out = [], m = cond.match(/(-[a-z]{1,2})\s/g) || [];
  const D = {'-f': ['-f: o arquivo existe?', '-f: does the file exist?'], '-d': ['-d: a pasta existe?', '-d: does the folder exist?'], '-z': ['-z: o texto está vazio?', '-z: is the string empty?'], '-eq': ['-eq: os números são iguais?', '-eq: are the numbers equal?'], '-ne': ['-ne: os números são diferentes?', '-ne: are the numbers different?'], '-gt': ['-gt: o primeiro é maior?', '-gt: is the first greater?'], '-lt': ['-lt: o primeiro é menor?', '-lt: is the first smaller?'], '-ge': ['-ge: maior ou igual?', '-ge: greater or equal?'], '-le': ['-le: menor ou igual?', '-le: less or equal?']};
  for (const f of m) { const d = D[f.trim()]; if (d) out.push(esc(d[UI === 'en' ? 1 : 0])); }
  return out;
 }

 /* ---------- entrada principal ---------- */
 function lines(lang, src, ui = 'pt', manual = null) {
  UI = ui;
  const ctx = {stack: [], classes: new Set(), fn: ''};
  return String(src).split('\n').map((raw, i) => {
   const n = i + 1, override = manual?.[n];
   if (!raw.trim()) return {blank: true, head: '', notes: []};
   const [body, comment] = stripComment(raw, lang);
   const t = body.trim();
   let head = '', notes = [];
   if (!t) head = lang === 'bash' && /^\s*#!/.test(raw) ? bash(raw.trim(), ctx).head : L(`Comentário: o computador ignora. Serve para explicar o código: “${esc(comment)}”.`, `Comment: the computer ignores it. It explains the code: “${esc(comment)}”.`);
   else if (lang === 'python') { head = python(t, ctx); notes = [...indexNotes(t), ...opNotes(lang, t), ...terms(lang, t)]; }
   else if (lang === 'bash') { const r = bash(t, ctx); head = r.head; notes = r.notes; }
   else { head = clike(lang, t, ctx, n); notes = /^\}/.test(t) ? [] : [...indexNotes(t), ...opNotes(lang, t), ...terms(lang, t)]; }
   if (t && comment) notes.push(L(`O texto depois de ${code(lang === 'python' || lang === 'bash' ? '#' : '//')} é um comentário: “${esc(comment)}”.`, `The text after ${code(lang === 'python' || lang === 'bash' ? '#' : '//')} is a comment: “${esc(comment)}”.`));
   if (override) head = esc(override[ui === 'en' ? 1 : 0]);
   return {blank: false, head, notes: [...new Set(notes)].slice(0, 5)};
  });
 }
 const api = {lines, splitTop};
 globalThis.FurgExplain = api;
 if (typeof module !== 'undefined') module.exports = api;
})();
