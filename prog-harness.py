# Roda o código do aluno com saída capturada, input() vindo da caixa Entrada,
# erros explicados e testes. Usado pelo worker (Pyodide) da área de Programação.
import builtins
import io
import json
import re
import sys
import traceback

ARQUIVO = '<teu código>'
LIMITE_SAIDA = 20000

DICAS = {
    'pt': {
        'SyntaxError': 'O Python não entendeu a escrita desta linha. Confere parênteses, aspas e os dois-pontos (:) no fim de if, for, while e def.',
        'IndentationError': 'A indentação (espaços no começo da linha) está errada. Dentro de if, for, while e def, usa 4 espaços.',
        'TabError': 'Misturou tab e espaços na indentação. Usa só espaços.',
        'NameError': 'Esse nome não existe. Confere se escreveu igual (maiúsculas contam) e se criou a variável antes de usar.',
        'TypeError': 'Tipos que não combinam, como somar texto com número. Converte com int(), float() ou str().',
        'ValueError': 'Um valor não pôde ser convertido. Por exemplo, int("abc") falha.',
        'ZeroDivisionError': 'Divisão por zero.',
        'IndexError': 'Essa posição não existe. As posições vão de 0 até len(lista) - 1.',
        'KeyError': 'Essa chave não existe no dicionário. Usa .get(chave, padrão) para buscar sem erro.',
        'AttributeError': 'Esse tipo de valor não tem esse método ou atributo.',
        'EOFError': 'Coloca um valor por linha na caixa Entrada, um para cada input().',
        'RecursionError': 'A função se chamou vezes demais. Falta um caso que pare a recursão.',
        'ModuleNotFoundError': 'Essa biblioteca não existe aqui. As do próprio Python (math, random, datetime...) funcionam.',
    },
    'en': {
        'SyntaxError': 'Python could not read this line. Check parentheses, quotes and the colon (:) at the end of if, for, while and def.',
        'IndentationError': 'The indentation (spaces at the start of the line) is wrong. Inside if, for, while and def, use 4 spaces.',
        'TabError': 'Tabs and spaces are mixed in the indentation. Use spaces only.',
        'NameError': 'That name does not exist. Check the spelling (capital letters matter) and that you created the variable before using it.',
        'TypeError': 'These types do not match, like adding text to a number. Convert with int(), float() or str().',
        'ValueError': 'A value could not be converted. For example, int("abc") fails.',
        'ZeroDivisionError': 'Division by zero.',
        'IndexError': 'That position does not exist. Positions go from 0 to len(list) - 1.',
        'KeyError': 'That key is not in the dictionary. Use .get(key, default) to look it up safely.',
        'AttributeError': 'This kind of value does not have that method or attribute.',
        'EOFError': 'Put one value per line in the Input box, one for each input().',
        'RecursionError': 'The function called itself too many times. A stopping case is missing.',
        'ModuleNotFoundError': 'That library is not available here. Python\'s own libraries (math, random, datetime...) work.',
    },
}
MSG = {
    'pt': {'eof': 'O programa pediu um input() a mais do que as linhas da caixa Entrada.', 'parou': 'O código parou com erro, então os testes não rodaram.',
           'cortada': '\n... (saída cortada: grande demais)'},
    'en': {'eof': 'The program asked for one more input() than the lines in the Input box.', 'parou': 'The code stopped with an error, so the tests did not run.',
           'cortada': '\n... (output cut: too long)'},
}


class _Entradas:
    def __init__(self, linhas, lang):
        self.linhas = list(linhas)
        self.i = 0
        self.lang = lang

    def __call__(self, prompt=''):
        sys.stdout.write(str(prompt))
        if self.i >= len(self.linhas):
            raise EOFError(MSG[self.lang]['eof'])
        valor = self.linhas[self.i]
        self.i += 1
        sys.stdout.write(valor + '\n')
        return valor


def _erro(e, lang):
    tipo = type(e).__name__
    linha = None
    if isinstance(e, SyntaxError) and e.filename == ARQUIVO:
        linha = e.lineno
    else:
        for quadro in traceback.extract_tb(e.__traceback__):
            if quadro.filename == ARQUIVO:
                linha = quadro.lineno
    dicas = DICAS[lang]
    dica = dicas.get(tipo) or next((dicas[t.__name__] for t in type(e).__mro__ if t.__name__ in dicas), '')
    mensagem = e.msg if isinstance(e, SyntaxError) and e.msg else str(e)
    return {'tipo': tipo, 'mensagem': mensagem, 'linha': linha, 'dica': dica}


def _executar(codigo, entradas, lang):
    buf = io.StringIO()
    ns = {'__name__': '__main__'}
    velho = sys.stdout, sys.stderr, builtins.input
    sys.stdout = sys.stderr = buf
    builtins.input = _Entradas(entradas, lang)
    erro = None
    try:
        exec(compile(codigo, ARQUIVO, 'exec'), ns)
    except SystemExit as e:
        if e.code not in (None, 0):
            erro = _erro(e, lang)
    except BaseException as e:
        erro = _erro(e, lang)
    finally:
        sys.stdout, sys.stderr, builtins.input = velho
    saida = buf.getvalue()
    if len(saida) > LIMITE_SAIDA:
        saida = saida[:LIMITE_SAIDA] + MSG[lang]['cortada']
    return saida, ns, erro


def _sem_comentarios(codigo):
    return '\n'.join(re.sub(r'#.*$', '', linha) for linha in codigo.splitlines())


def principal(codigo, entradas, testes, lang='pt'):
    lang = lang if lang in DICAS else 'pt'
    saida, ns, erro = _executar(codigo, entradas, lang)
    resultado = {'saida': saida, 'erro': erro, 'testes': None}
    if testes is not None:
        resultado['testes'] = []
        if erro:
            resultado['testesParados'] = MSG[lang]['parou']
        else:
            limpo = _sem_comentarios(codigo)

            def rodar(ent=()):
                return _executar(codigo, [str(x) for x in ent], lang)[0]

            def ultima(ent=()):
                linhas = [l.strip() for l in rodar(ent).splitlines() if l.strip()]
                return linhas[-1] if linhas else ''

            env = dict(ns)
            env.update(
                saida=saida,
                linhas=[l.strip() for l in saida.splitlines() if l.strip()],
                rodar=rodar,
                ultima=ultima,
                usou=lambda trecho: trecho in limpo,
                aprox=lambda a, b, tol=1e-6: a is not None and abs(a - b) <= tol,
            )
            for nome, expressao in testes:
                detalhe = ''
                try:
                    velho = sys.stdout
                    sys.stdout = io.StringIO()
                    try:
                        ok = bool(eval(expressao, env))
                    finally:
                        sys.stdout = velho
                except BaseException as e:
                    ok = False
                    detalhe = f'{type(e).__name__}: {e}'
                resultado['testes'].append({'nome': nome, 'ok': ok, 'detalhe': detalhe})
    return json.dumps(resultado, ensure_ascii=False)
