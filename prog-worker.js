// Worker da área de Programação: carrega o Python (Pyodide) uma vez e roda o código fora da tela,
// para um laço infinito nunca travar o site (a página encerra o worker se passar do tempo).
const VERSAO = '314.0.8';
const ORIGENS = [`https://cdn.jsdelivr.net/pyodide/v${VERSAO}/full/`, `https://cdn.jsdelivr.net/npm/pyodide@${VERSAO}/`];
let py = null;

async function iniciar() {
 let ultimoErro;
 for (const base of ORIGENS) {
  try {
   const {loadPyodide} = await import(base + 'pyodide.mjs');
   py = await loadPyodide({indexURL: base});
   break;
  } catch (e) { ultimoErro = e; }
 }
 if (!py) throw ultimoErro || new Error('Pyodide indisponível');
 const harness = await (await fetch(new URL('prog-harness.py?v=20261205-prog', import.meta.url))).text();
 py.runPython(harness);
}

const pronto = iniciar();
pronto.then(() => postMessage({tipo: 'pronto'}), e => postMessage({tipo: 'falhou', mensagem: String(e?.message || e)}));

self.onmessage = async ({data}) => {
 const {id, codigo, entradas, testes, lang} = data;
 try {
  await pronto;
  py.globals.set('_codigo', codigo);
  py.globals.set('_entradas', JSON.stringify(entradas || []));
  py.globals.set('_testes', testes ? JSON.stringify(testes) : 'null');
  py.globals.set('_lang', lang || 'pt');
  const json = py.runPython('principal(_codigo, json.loads(_entradas), json.loads(_testes), _lang)');
  postMessage({tipo: 'resultado', id, ...JSON.parse(json)});
 } catch (e) {
  postMessage({tipo: 'resultado', id, falha: String(e?.message || e)});
 }
};
