'use strict';
/* Área 5 · Programação em Python. Textos em [português, inglês]; código e testes iguais nos dois idiomas.
   Testes: [rótulo, expressão Python]. Na expressão valem os nomes do código do aluno e:
   saida (tudo que foi impresso), linhas (linhas não vazias), rodar([entradas]) (roda de novo e devolve a saída),
   ultima([entradas]) (última linha da saída), usou('trecho') (o trecho aparece no código, fora de comentários),
   aprox(a, b, tol). */
(() => {
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');

 const modules = [
 {id: 'm1', title: ['Primeiros passos', 'First steps'], lessons: [
  {id: 'ola', title: ['Olá, Python', 'Hello, Python'],
   lead: ['Programar é escrever instruções que o computador segue em ordem, de cima para baixo.', 'Programming is writing instructions that the computer follows in order, from top to bottom.'],
   blocks: [
    {t: ['print() mostra na tela o que estiver dentro dos parênteses. Texto vai entre aspas; número não precisa.', 'print() shows on the screen whatever is inside the parentheses. Text goes between quotes; numbers do not need them.']},
    {code: c`
print("Olá, mundo!")
print(2026)
print("Moro em", "Rio Grande")`},
    {t: ['Com vírgulas, o print junta vários valores e coloca um espaço entre eles. Linhas que começam com # são comentários: o Python ignora.', 'With commas, print joins several values with a space between them. Lines that start with # are comments: Python ignores them.']},
    {code: c`
# isto é um comentário
print("O Python lê de cima para baixo")
print("linha por linha")`},
    {t: ['Se algo estiver escrito errado, o Python para e mostra o erro com o número da linha. Ler o erro é metade do trabalho.', 'If something is written wrong, Python stops and shows the error with the line number. Reading the error is half the job.']},
   ],
   map: {center: ['print e comentários', 'print and comments'], branches: [
    [['print()', 'print()'], [['mostra na tela', 'shows on screen'], ['texto entre aspas', 'text in quotes']]],
    [['Vírgulas', 'Commas'], [['juntam valores', 'join values'], ['põem um espaço', 'add a space']]],
    [['Comentários', 'Comments'], [['começam com #', 'start with #'], ['o Python ignora', 'Python ignores them']]],
    [['Ordem', 'Order'], [['de cima para baixo', 'top to bottom'], ['o erro mostra a linha', 'errors show the line']]],
   ]},
   exercises: [
    {id: 'ola-1', title: ['Primeiro programa', 'First program'], prompt: ['Mostra a frase Olá, mundo! na tela.', 'Print the sentence Olá, mundo! on the screen.'],
     starter: c`
# escreve teu código aqui
`, tests: [[['Mostra "Olá, mundo!"', 'Prints "Olá, mundo!"'], `'Olá, mundo!' in saida`]],
     hint: ['Usa print("...") com o texto entre aspas.', 'Use print("...") with the text in quotes.'], solution: c`
print("Olá, mundo!")`},
    {id: 'ola-2', title: ['Três linhas', 'Three lines'], prompt: ['Mostra teu nome, tua cidade e o curso que tu quer fazer, cada um numa linha.', 'Print your name, your city and the course you want to take, each on its own line.'],
     starter: '', tests: [[['Mostra pelo menos 3 linhas', 'Prints at least 3 lines'], `len(linhas) >= 3`]],
     hint: ['Um print() para cada linha.', 'One print() for each line.'], solution: c`
print("Daniel")
print("Rio Grande")
print("Engenharia da Computação")`},
    {id: 'ola-3', title: ['Conserta o erro', 'Fix the error'], prompt: ['Este código tem um erro. Roda, lê a mensagem e corrige.', 'This code has an error. Run it, read the message and fix it.'],
     starter: c`
print("Python é legal)
print("Vamos começar")`, tests: [[['Mostra "Python é legal"', 'Prints "Python é legal"'], `'Python é legal' in saida`], [['Mostra "Vamos começar"', 'Prints "Vamos começar"'], `'Vamos começar' in saida`]],
     hint: ['Falta fechar as aspas na primeira linha.', 'The quotes on the first line are not closed.'], solution: c`
print("Python é legal")
print("Vamos começar")`},
   ]},

  {id: 'variaveis', title: ['Variáveis e tipos', 'Variables and types'],
   lead: ['Variável é um nome que guarda um valor para usar depois.', 'A variable is a name that stores a value to use later.'],
   blocks: [
    {t: ['O sinal = quer dizer “guarda”, não “é igual”. O nome fica à esquerda e o valor à direita.', 'The = sign means “store”, not “is equal to”. The name goes on the left and the value on the right.']},
    {code: c`
cidade = "Rio Grande"
ano = 2026
nota = 8.5
aprovado = True
print(cidade, ano, nota, aprovado)`},
    {t: ['Cada valor tem um tipo: int (inteiro), float (decimal, escrito com ponto), str (texto) e bool (True ou False). type() mostra o tipo.', 'Every value has a type: int (whole number), float (decimal, written with a dot), str (text) and bool (True or False). type() shows the type.']},
    {code: c`
print(type(2026))
print(type(8.5))
print(type("oi"))
print(type(True))`},
    {t: ['Dá para trocar o valor de uma variável a qualquer momento, inclusive usando o valor antigo. int(), float() e str() convertem de um tipo para outro.', 'You can change a variable at any time, even using its old value. int(), float() and str() convert between types.']},
    {code: c`
pontos = 10
pontos = pontos + 5
print(pontos)

texto = "42"
numero = int(texto)
print(numero + 1)`},
   ],
   map: {center: ['Variáveis', 'Variables'], branches: [
    [['Guardar', 'Store'], ['nome = valor', ['= quer dizer guarda', '= means store']]],
    [['Tipos', 'Types'], ['int, float', 'str, bool']],
    [['Ver o tipo', 'Check the type'], ['type(valor)']],
    [['Converter', 'Convert'], ['int(), float()', 'str()']],
   ]},
   exercises: [
    {id: 'var-1', title: ['Cria variáveis', 'Create variables'], prompt: ['Cria a variável cidade com o texto Rio Grande e a variável ano com o número 2026. Depois mostra as duas.', 'Create the variable cidade with the text Rio Grande and the variable ano with the number 2026. Then print both.'],
     starter: '', tests: [[['cidade vale "Rio Grande"', 'cidade is "Rio Grande"'], `cidade == 'Rio Grande'`], [['ano é o número 2026, sem aspas', 'ano is the number 2026, without quotes'], `ano == 2026 and type(ano) is int`], [['Mostra as duas', 'Prints both'], `'Rio Grande' in saida and '2026' in saida`]],
     hint: ['Texto vai entre aspas; número, não.', 'Text goes in quotes; numbers do not.'], solution: c`
cidade = "Rio Grande"
ano = 2026
print(cidade, ano)`},
    {id: 'var-2', title: ['Saldo', 'Balance'], prompt: ['Atualiza saldo usando a própria variável: tira 35 e depois soma 50.', 'Update saldo using the variable itself: subtract 35 and then add 50.'],
     starter: c`
saldo = 100
# gastou 35

# recebeu 50

print(saldo)`, tests: [[['saldo termina em 115', 'saldo ends at 115'], `saldo == 115`], [['Mostra 115', 'Prints 115'], `'115' in linhas`]],
     hint: ['saldo = saldo - 35', 'saldo = saldo - 35'], solution: c`
saldo = 100
saldo = saldo - 35
saldo = saldo + 50
print(saldo)`},
    {id: 'var-3', title: ['Converter', 'Convert'], prompt: ['texto guarda "7" como texto. Converte para número e mostra o dobro.', 'texto stores "7" as text. Convert it to a number and print its double.'],
     starter: c`
texto = "7"
`, tests: [[['Mostra 14', 'Prints 14'], `'14' in linhas`]],
     hint: ['"7" * 2 dá "77". int(texto) vira o número 7.', '"7" * 2 gives "77". int(texto) becomes the number 7.'], solution: c`
texto = "7"
numero = int(texto)
print(numero * 2)`},
   ]},

  {id: 'contas', title: ['Contas e operadores', 'Math and operators'],
   lead: ['O Python é uma calculadora que segue a ordem da matemática.', 'Python is a calculator that follows the order of math.'],
   blocks: [
    {t: ['+ - * / funcionam como na matemática, e os parênteses vêm primeiro. A divisão / sempre dá um float.', '+ - * / work like in math, and parentheses come first. Division / always gives a float.']},
    {code: c`
print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 / 4)`},
    {t: ['Três operadores aparecem muito em lógica: // é a divisão inteira, % é o resto e ** é a potência.', 'Three operators show up a lot in logic: // is integer division, % is the remainder and ** is power.']},
    {code: c`
print(17 // 5)   # 3
print(17 % 5)    # 2
print(2 ** 10)   # 1024`},
    {t: ['O resto serve para testar se um número é par: n % 2 dá 0 quando n é par. round(x, 2) arredonda com 2 casas.', 'The remainder tells if a number is even: n % 2 is 0 when n is even. round(x, 2) rounds to 2 decimal places.']},
    {code: c`
print(8 % 2, 7 % 2)
print(round(3.14159, 2))`},
   ],
   map: {center: ['Operadores', 'Operators'], branches: [
    [['Básicos', 'Basics'], ['+ - * /', ['parênteses primeiro', 'parentheses first']]],
    [['Divisão inteira', 'Integer division'], ['17 // 5 = 3']],
    [['Resto', 'Remainder'], ['17 % 5 = 2', ['par: n % 2 == 0', 'even: n % 2 == 0']]],
    [['Potência e arredondar', 'Power and rounding'], ['2 ** 10', 'round(x, 2)']],
   ]},
   exercises: [
    {id: 'contas-1', title: ['Média de três notas', 'Average of three grades'], prompt: ['Calcula em media a média das três notas e mostra.', 'Store the average of the three grades in media and print it.'],
     starter: c`
n1 = 7
n2 = 8.5
n3 = 6
media = 0
print(media)`, tests: [['media ≈ 7.1667', `aprox(media, 21.5 / 3)`], [['Mostra a média', 'Prints the average'], `bool(linhas) and linhas[-1].startswith('7.16')`]],
     hint: ['Soma tudo entre parênteses antes de dividir por 3.', 'Add everything inside parentheses before dividing by 3.'], solution: c`
n1 = 7
n2 = 8.5
n3 = 6
media = (n1 + n2 + n3) / 3
print(media)`},
    {id: 'contas-2', title: ['Minutos em horas', 'Minutes to hours'], prompt: ['Converte 135 minutos em horas e minutos que sobram.', 'Convert 135 minutes into hours and leftover minutes.'],
     starter: c`
minutos = 135
horas = 0
resto = 0
print(horas, "h e", resto, "min")`, tests: [['horas == 2', `horas == 2`], ['resto == 15', `resto == 15`]],
     hint: ['// dá as horas inteiras e % dá os minutos que sobram.', '// gives the whole hours and % gives the leftover minutes.'], solution: c`
minutos = 135
horas = minutos // 60
resto = minutos % 60
print(horas, "h e", resto, "min")`},
    {id: 'contas-3', title: ['Área do círculo', 'Circle area'], prompt: ['Calcula a área de um círculo de raio 3 (área = π · r²) e mostra arredondada com 2 casas.', 'Compute the area of a circle with radius 3 (area = π · r²) and print it rounded to 2 places.'],
     starter: c`
pi = 3.14159
raio = 3
`, tests: [[['Mostra 28.27', 'Prints 28.27'], `'28.27' in linhas`]],
     hint: ['raio ** 2 é o raio ao quadrado. round(valor, 2).', 'raio ** 2 is the radius squared. round(value, 2).'], solution: c`
pi = 3.14159
raio = 3
area = pi * raio ** 2
print(round(area, 2))`},
   ]},

  {id: 'textos', title: ['Textos (strings)', 'Text (strings)'],
   lead: ['Texto é o tipo str. Dá para juntar, medir, transformar e cortar.', 'Text is the str type. You can join, measure, transform and slice it.'],
   blocks: [
    {t: ['+ junta textos e * repete.', '+ joins strings and * repeats them.']},
    {code: c`
nome = "Daniel"
print("Oi, " + nome + "!")
print("ha" * 3)`},
    {t: ['O jeito mais limpo de montar frases é a f-string: f antes das aspas e variáveis entre chaves. {x:.1f} mostra com 1 casa decimal.', 'The cleanest way to build sentences is an f-string: f before the quotes and variables inside braces. {x:.1f} shows 1 decimal place.']},
    {code: c`
nome = "Daniel"
nota = 8.456
print(f"{nome} tirou {nota:.1f}")`},
    {t: ['len() conta os caracteres. upper(), lower() e replace() transformam. Colchetes pegam pedaços: a primeira posição é 0 e -1 é a última.', 'len() counts the characters. upper(), lower() and replace() transform the text. Brackets take pieces: the first position is 0 and -1 is the last.']},
    {code: c`
palavra = "Python"
print(len(palavra))
print(palavra.upper())
print(palavra[0], palavra[-1])
print(palavra[0:3])`},
   ],
   map: {center: ['Strings', 'Strings'], branches: [
    [['Juntar', 'Join'], [['+ concatena', '+ concatenates'], ['* repete', '* repeats']]],
    [['f-string', 'f-string'], ['f"Oi, {nome}"', ['{x:.2f} formata', '{x:.2f} formats']]],
    [['Medir e mudar', 'Measure and change'], ['len()', 'upper(), lower(), replace()']],
    [['Fatiar', 'Slice'], [['[0] é o primeiro', '[0] is the first'], ['[-1] é o último', '[-1] is the last'], 'texto[0:3]']],
   ]},
   exercises: [
    {id: 'textos-1', title: ['Frase com f-string', 'Sentence with an f-string'], prompt: ['Mostra a frase Ana vai cursar Engenharia usando as variáveis.', 'Print the sentence Ana vai cursar Engenharia using the variables.'],
     starter: c`
nome = "Ana"
curso = "Engenharia"
`, tests: [[['Mostra "Ana vai cursar Engenharia"', 'Prints "Ana vai cursar Engenharia"'], `'Ana vai cursar Engenharia' in saida`], [['Usa as variáveis', 'Uses the variables'], `usou('nome') and usou('curso')`]],
     hint: ['print(f"{nome} vai cursar {curso}")', 'print(f"{nome} vai cursar {curso}")'], solution: c`
nome = "Ana"
curso = "Engenharia"
print(f"{nome} vai cursar {curso}")`},
    {id: 'textos-2', title: ['Iniciais', 'Initials'], prompt: ['Mostra as iniciais em maiúsculas, juntas: DC.', 'Print the initials in capital letters, together: DC.'],
     starter: c`
nome = "daniel"
sobrenome = "carvalho"
`, tests: [[['Mostra DC', 'Prints DC'], `'DC' in linhas`]],
     hint: ['nome[0] é a primeira letra. .upper() deixa maiúscula.', 'nome[0] is the first letter. .upper() makes it uppercase.'], solution: c`
nome = "daniel"
sobrenome = "carvalho"
print((nome[0] + sobrenome[0]).upper())`},
    {id: 'textos-3', title: ['Tamanho da senha', 'Password length'], prompt: ['Mostra A senha tem 8 caracteres calculando o número com len().', 'Print A senha tem 8 caracteres, computing the number with len().'],
     starter: c`
senha = "furg2027"
`, tests: [[['Mostra a frase com 8', 'Prints the sentence with 8'], `'A senha tem 8 caracteres' in saida`], [['Usa len()', 'Uses len()'], `usou('len(')`]],
     hint: ['f"A senha tem {len(senha)} caracteres"', 'f"A senha tem {len(senha)} caracteres"'], solution: c`
senha = "furg2027"
print(f"A senha tem {len(senha)} caracteres")`},
   ]},

  {id: 'entrada', title: ['Entrada de dados', 'Reading input'],
   lead: ['input() deixa o programa conversar com quem usa.', 'input() lets the program talk to the person using it.'],
   blocks: [
    {t: ['input() espera a pessoa digitar e devolve o que foi digitado. O que vem do input é sempre texto (str). Aqui no site, cada linha da caixa Entrada responde um input().', 'input() waits for the person to type and returns what was typed. What comes from input is always text (str). Here on the site, each line of the Input box answers one input().']},
    {code: c`
nome = input("Qual teu nome? ")
print(f"Prazer, {nome}!")`, input: 'Daniel'},
    {t: ['Para fazer conta, converte: int(input()) para inteiro e float(input()) para decimal.', 'To do math, convert: int(input()) for whole numbers and float(input()) for decimals.']},
    {code: c`
a = int(input("Primeiro número: "))
b = int(input("Segundo número: "))
print("Soma:", a + b)`, input: '5\n8'},
   ],
   map: {center: ['input()', 'input()'], branches: [
    [['Lê do teclado', 'Reads the keyboard'], [['espera digitar', 'waits for typing'], ['aceita uma pergunta', 'takes a prompt']]],
    [['Sempre texto', 'Always text'], [['"5" não é 5', '"5" is not 5']]],
    [['Converter', 'Convert'], ['int(input())', 'float(input())']],
    [['Aqui no site', 'On this site'], [['caixa Entrada', 'Input box'], ['uma linha por input()', 'one line per input()']]],
   ]},
   exercises: [
    {id: 'entrada-1', title: ['Dobro', 'Double'], prompt: ['Este código mostra 2121 em vez de 42. Conserta para mostrar o dobro do número.', 'This code prints 2121 instead of 42. Fix it to print the double of the number.'],
     starter: c`
n = input("Número: ")
print(n * 2)`, input: '21', tests: [[['Com 21, mostra 42', 'With 21, prints 42'], `ultima(['21']).endswith('42')`], [['Com 5, mostra 10', 'With 5, prints 10'], `ultima(['5']).endswith('10')`]],
     hint: ['Converte com int() antes de multiplicar.', 'Convert with int() before multiplying.'], solution: c`
n = int(input("Número: "))
print(n * 2)`},
    {id: 'entrada-2', title: ['Celsius para Fahrenheit', 'Celsius to Fahrenheit'], prompt: ['Lê uma temperatura em °C e mostra em °F (F = C × 9/5 + 32).', 'Read a temperature in °C and print it in °F (F = C × 9/5 + 32).'],
     starter: '', input: '25', tests: [[['25 °C → 77.0', '25 °C → 77.0'], `ultima(['25']).endswith('77.0')`], [['0 °C → 32.0', '0 °C → 32.0'], `ultima(['0']).endswith('32.0')`]],
     hint: ['c = float(input()) e depois a fórmula.', 'c = float(input()) and then the formula.'], solution: c`
c = float(input("°C: "))
print(c * 9 / 5 + 32)`},
    {id: 'entrada-3', title: ['Troco', 'Change'], prompt: ['Lê o valor da compra e o valor pago, e mostra o troco.', 'Read the price and the amount paid, and print the change.'],
     starter: '', input: '37.5\n50', tests: [[['37.5 e 50 → 12.5', '37.5 and 50 → 12.5'], `ultima(['37.5', '50']).endswith('12.5')`], [['30 e 50 → 20.0', '30 and 50 → 20.0'], `ultima(['30', '50']).endswith('20.0')`]],
     hint: ['Dois float(input()) e uma subtração.', 'Two float(input()) and one subtraction.'], solution: c`
compra = float(input("Compra: "))
pago = float(input("Pago: "))
print(pago - compra)`},
   ]},
 ]},

 {id: 'm2', title: ['Decisões e repetições', 'Decisions and loops'], lessons: [
  {id: 'condicoes', title: ['Condições: if, elif, else', 'Conditions: if, elif, else'],
   lead: ['Com if o programa escolhe um caminho.', 'With if, the program chooses a path.'],
   blocks: [
    {t: ['if executa um bloco só quando a condição é verdadeira. O bloco é o que fica indentado (4 espaços) depois dos dois-pontos.', 'if runs a block only when the condition is true. The block is what is indented (4 spaces) after the colon.']},
    {code: c`
nota = 7.5
if nota >= 7:
    print("Aprovado")
else:
    print("Não passou direto")`},
    {t: ['Comparações: == igual, != diferente, > < >= <=. Para mais de dois caminhos, usa elif; o Python para no primeiro verdadeiro.', 'Comparisons: == equal, != not equal, > < >= <=. For more than two paths, use elif; Python stops at the first true one.']},
    {code: c`
nota = 5
if nota >= 7:
    print("Aprovado")
elif nota >= 4:
    print("Exame")
else:
    print("Reprovado")`},
    {t: ['and exige as duas condições, or aceita uma delas e not inverte.', 'and requires both conditions, or accepts either one and not inverts.']},
    {code: c`
idade = 17
tem_autorizacao = True
if idade >= 18 or tem_autorizacao:
    print("Pode ir")`},
   ],
   map: {center: ['if / elif / else', 'if / elif / else'], branches: [
    [['Estrutura', 'Structure'], ['if condição:', ['bloco com 4 espaços', 'block with 4 spaces']]],
    [['Comparar', 'Compare'], ['== !=', '> < >= <=']],
    [['Vários caminhos', 'Many paths'], [['elif', 'elif'], ['else pega o resto', 'else takes the rest']]],
    [['Combinar', 'Combine'], [['and: as duas', 'and: both'], ['or: uma delas', 'or: either'], ['not: inverte', 'not: inverts']]],
   ]},
   exercises: [
    {id: 'cond-1', title: ['Par ou ímpar', 'Even or odd'], prompt: ['Lê um número e mostra par ou ímpar.', 'Read a number and print par (even) or ímpar (odd).'],
     starter: c`
n = int(input("Número: "))
`, input: '7', tests: [[['7 → ímpar', '7 → ímpar'], `ultima(['7']).lower().endswith('ímpar')`], [['10 → par', '10 → par'], `ultima(['10']).lower().endswith('par') and not ultima(['10']).lower().endswith('ímpar')`]],
     hint: ['if n % 2 == 0:', 'if n % 2 == 0:'], solution: c`
n = int(input("Número: "))
if n % 2 == 0:
    print("par")
else:
    print("ímpar")`},
    {id: 'cond-2', title: ['Situação do aluno', 'Student status'], prompt: ['Lê a média e mostra Aprovado (7 ou mais), Exame (4 até menos de 7) ou Reprovado.', 'Read the average and print Aprovado (7 or more), Exame (4 up to less than 7) or Reprovado.'],
     starter: c`
media = float(input("Média: "))
`, input: '6.5', tests: [['8 → Aprovado', `ultima(['8']).endswith('Aprovado')`], ['7 → Aprovado', `ultima(['7']).endswith('Aprovado')`], ['6.5 → Exame', `ultima(['6.5']).endswith('Exame')`], ['4 → Exame', `ultima(['4']).endswith('Exame')`], ['3.9 → Reprovado', `ultima(['3.9']).endswith('Reprovado')`]],
     hint: ['Começa pelo maior: if media >= 7, depois elif media >= 4.', 'Start with the highest: if media >= 7, then elif media >= 4.'], solution: c`
media = float(input("Média: "))
if media >= 7:
    print("Aprovado")
elif media >= 4:
    print("Exame")
else:
    print("Reprovado")`},
    {id: 'cond-3', title: ['Maior de três', 'Largest of three'], prompt: ['Lê três números inteiros e mostra o maior na última linha, sem usar max().', 'Read three integers and print the largest on the last line, without using max().'],
     starter: c`
a = int(input())
b = int(input())
c = int(input())
`, input: '4\n9\n2', tests: [['4, 9, 2 → 9', `ultima(['4', '9', '2']).endswith('9')`], ['10, 3, 7 → 10', `ultima(['10', '3', '7']).endswith('10')`], ['1, 2, 8 → 8', `ultima(['1', '2', '8']).endswith('8')`], [['Não usa max()', 'Does not use max()'], `not usou('max(')`]],
     hint: ['if a >= b and a >= c: ... elif b >= c: ... else: ...', 'if a >= b and a >= c: ... elif b >= c: ... else: ...'], solution: c`
a = int(input())
b = int(input())
c = int(input())
if a >= b and a >= c:
    print(a)
elif b >= c:
    print(b)
else:
    print(c)`},
   ]},

  {id: 'while', title: ['Repetição com while', 'Loops with while'],
   lead: ['while repete enquanto a condição for verdadeira.', 'while repeats as long as the condition is true.'],
   blocks: [
    {t: ['Algo dentro do laço precisa mudar, senão ele nunca termina. contador += 1 é o mesmo que contador = contador + 1.', 'Something inside the loop has to change, or it never ends. contador += 1 is the same as contador = contador + 1.']},
    {code: c`
contador = 1
while contador <= 5:
    print(contador)
    contador += 1
print("Fim")`},
    {t: ['Usa while quando não dá para saber quantas voltas vão ser, como pedir uma senha até acertar. break sai do laço na hora.', 'Use while when you cannot know how many rounds there will be, like asking for a password until it is right. break leaves the loop right away.']},
    {code: c`
senha = ""
while senha != "furg":
    senha = input("Senha: ")
print("Entrou!")`, input: 'abc\n123\nfurg'},
    {t: ['Se o laço não terminar em alguns segundos, o site para o Python e avisa.', 'If the loop does not end within a few seconds, the site stops Python and tells you.']},
   ],
   map: {center: ['while', 'while'], branches: [
    [['Repete', 'Repeats'], [['enquanto for True', 'while it is True'], ['testa antes de cada volta', 'checks before each round']]],
    [['Precisa mudar', 'Must change'], [['senão é infinito', 'or it never ends'], 'contador += 1']],
    [['Quando usar', 'When to use'], [['não sabe quantas vezes', 'unknown number of rounds'], ['esperar uma resposta', 'waiting for an answer']]],
    [['Sair antes', 'Leave early'], ['break']],
   ]},
   exercises: [
    {id: 'while-1', title: ['Contagem regressiva', 'Countdown'], prompt: ['Com while, mostra 10, 9, ..., 1, um por linha, e depois Lançar!', 'With while, print 10, 9, ..., 1, one per line, and then Lançar!'],
     starter: '', tests: [[['Mostra de 10 até 1', 'Prints 10 down to 1'], `linhas[:10] == [str(i) for i in range(10, 0, -1)]`], [['Termina com Lançar!', 'Ends with Lançar!'], `bool(linhas) and linhas[-1] == 'Lançar!'`], [['Usa while', 'Uses while'], `usou('while')`]],
     hint: ['Começa n = 10 e repete while n >= 1, diminuindo n.', 'Start with n = 10 and repeat while n >= 1, decreasing n.'], solution: c`
n = 10
while n >= 1:
    print(n)
    n -= 1
print("Lançar!")`},
    {id: 'while-2', title: ['Soma até zero', 'Sum until zero'], prompt: ['Lê números até a pessoa digitar 0 e mostra a soma.', 'Read numbers until the person types 0 and print the sum.'],
     starter: '', input: '5\n3\n10\n0', tests: [['5, 3, 10, 0 → 18', `ultima(['5', '3', '10', '0']).endswith('18')`], [['Só 0 → 0', 'Just 0 → 0'], `ultima(['0']).endswith('0')`]],
     hint: ['Lê o primeiro número antes do laço e o próximo no fim de cada volta.', 'Read the first number before the loop and the next one at the end of each round.'], solution: c`
soma = 0
n = int(input())
while n != 0:
    soma += n
    n = int(input())
print(soma)`},
    {id: 'while-3', title: ['Dobrar até passar de 1000', 'Double past 1000'], prompt: ['Começa em 1 e dobra até passar de 1000. Mostra quantas vezes dobrou.', 'Start at 1 and double until it passes 1000. Print how many times it doubled.'],
     starter: '', tests: [[['Mostra 10', 'Prints 10'], `bool(linhas) and linhas[-1].endswith('10')`]],
     hint: ['Uma variável para o valor e outra para contar as voltas.', 'One variable for the value and another to count the rounds.'], solution: c`
valor = 1
vezes = 0
while valor <= 1000:
    valor *= 2
    vezes += 1
print(vezes)`},
   ]},

  {id: 'for', title: ['Repetição com for', 'Loops with for'],
   lead: ['for percorre uma sequência, um item por volta.', 'for walks through a sequence, one item per round.'],
   blocks: [
    {t: ['range(n) gera os números de 0 até n − 1.', 'range(n) generates the numbers from 0 to n − 1.']},
    {code: c`
for i in range(5):
    print(i)`},
    {t: ['range(início, fim, passo): o fim nunca entra. range(1, 11) vai de 1 a 10 e range(0, 20, 5) pula de 5 em 5.', 'range(start, stop, step): stop is never included. range(1, 11) goes from 1 to 10 and range(0, 20, 5) jumps by 5.']},
    {code: c`
for n in range(1, 11):
    print(n, "x 7 =", n * 7)`},
    {t: ['for também percorre texto (letra por letra) e listas (item por item).', 'for also walks through text (letter by letter) and lists (item by item).']},
    {code: c`
for letra in "FURG":
    print(letra)`},
   ],
   map: {center: ['for', 'for'], branches: [
    [['Percorre', 'Walks through'], [['um item por volta', 'one item per round'], ['texto, lista, range', 'text, list, range']]],
    [['range(n)', 'range(n)'], [['de 0 a n − 1', 'from 0 to n − 1']]],
    [['range(a, b, passo)', 'range(a, b, step)'], [['b nunca entra', 'b is never included'], ['passo pode ser negativo', 'step can be negative']]],
    [['for ou while?', 'for or while?'], [['for: sabe quantas vezes', 'for: known count'], ['while: depende de condição', 'while: depends on a condition']]],
   ]},
   exercises: [
    {id: 'for-1', title: ['Tabuada', 'Times table'], prompt: ['Lê um número e mostra a tabuada de 1 a 10 no formato 8 x 1 = 8.', 'Read a number and print its times table from 1 to 10 in the format 8 x 1 = 8.'],
     starter: c`
n = int(input("Número: "))
`, input: '8', tests: [[['Tem 10 linhas de conta', 'Has 10 lines'], `len([l for l in rodar(['8']).splitlines() if ' x ' in l]) == 10`], ['8 x 7 = 56', `'8 x 7 = 56' in rodar(['8'])`], ['3 x 10 = 30', `'3 x 10 = 30' in rodar(['3'])`]],
     hint: ['for i in range(1, 11): e print(n, "x", i, "=", n * i)', 'for i in range(1, 11): and print(n, "x", i, "=", n * i)'], solution: c`
n = int(input("Número: "))
for i in range(1, 11):
    print(n, "x", i, "=", n * i)`},
    {id: 'for-2', title: ['Soma de 1 a 100', 'Sum from 1 to 100'], prompt: ['Usa for para somar os números de 1 a 100 e mostra o total.', 'Use for to add the numbers from 1 to 100 and print the total.'],
     starter: '', tests: [[['Mostra 5050', 'Prints 5050'], `'5050' in linhas`], [['Usa for', 'Uses for'], `usou('for')`]],
     hint: ['total = 0 antes do laço e total += i dentro.', 'total = 0 before the loop and total += i inside it.'], solution: c`
total = 0
for i in range(1, 101):
    total += i
print(total)`},
    {id: 'for-3', title: ['Pares até 20', 'Even numbers to 20'], prompt: ['Mostra os pares de 2 a 20, um por linha, usando range com passo.', 'Print the even numbers from 2 to 20, one per line, using range with a step.'],
     starter: '', tests: [[['Mostra 2, 4, ..., 20', 'Prints 2, 4, ..., 20'], `linhas == [str(i) for i in range(2, 21, 2)]`]],
     hint: ['range(2, 21, 2)', 'range(2, 21, 2)'], solution: c`
for n in range(2, 21, 2):
    print(n)`},
   ]},

  {id: 'padroes', title: ['Padrões de laço', 'Loop patterns'],
   lead: ['Quase todo problema com laço usa um destes padrões.', 'Almost every loop problem uses one of these patterns.'],
   blocks: [
    {t: ['Contador: começa em 0 e soma 1 quando algo acontece.', 'Counter: starts at 0 and adds 1 when something happens.']},
    {code: c`
contador = 0
for n in range(1, 101):
    if n % 3 == 0:
        contador += 1
print("Múltiplos de 3 até 100:", contador)`},
    {t: ['Maior e menor: guarda o primeiro valor e troca sempre que aparecer um melhor. None quer dizer “nada ainda”.', 'Largest and smallest: keep the first value and replace it whenever a better one shows up. None means “nothing yet”.']},
    {code: c`
maior = None
for i in range(4):
    n = int(input("Número: "))
    if maior is None or n > maior:
        maior = n
print("Maior:", maior)`, input: '12\n45\n7\n30'},
    {t: ['Laço dentro de laço: o de dentro roda inteiro para cada volta do de fora.', 'Loop inside a loop: the inner one runs completely for each round of the outer one.']},
    {code: c`
for linha in range(1, 4):
    print("*" * linha)`},
   ],
   map: {center: ['Padrões de laço', 'Loop patterns'], branches: [
    [['Contador', 'Counter'], [['começa em 0', 'starts at 0'], ['+= 1 quando acontece', '+= 1 when it happens']]],
    [['Acumulador', 'Accumulator'], [['começa em 0', 'starts at 0'], ['+= valor a cada volta', '+= value each round']]],
    [['Maior e menor', 'Max and min'], [['guarda o primeiro', 'keep the first'], ['troca se achar melhor', 'replace if better']]],
    [['Laço no laço', 'Nested loops'], [['o de dentro roda inteiro', 'inner runs fully'], ['tabelas e desenhos', 'tables and drawings']]],
   ]},
   exercises: [
    {id: 'padroes-1', title: ['Quantos divisores', 'How many divisors'], prompt: ['Lê um número e mostra quantos divisores ele tem.', 'Read a number and print how many divisors it has.'],
     starter: c`
n = int(input("Número: "))
`, input: '12', tests: [[['12 tem 6', '12 has 6'], `ultima(['12']).endswith('6')`], [['7 tem 2', '7 has 2'], `ultima(['7']).endswith('2')`], [['1 tem 1', '1 has 1'], `ultima(['1']).endswith('1')`]],
     hint: ['Testa todos de 1 até n: se n % d == 0, conta.', 'Try every d from 1 to n: if n % d == 0, count it.'], solution: c`
n = int(input("Número: "))
total = 0
for d in range(1, n + 1):
    if n % d == 0:
        total += 1
print(total)`},
    {id: 'padroes-2', title: ['Média de 5 notas', 'Average of 5 grades'], prompt: ['Lê 5 notas com um laço e mostra a média.', 'Read 5 grades with a loop and print the average.'],
     starter: '', input: '7\n8\n6\n9\n10', tests: [['7, 8, 6, 9, 10 → 8.0', `ultima(['7', '8', '6', '9', '10']).endswith('8.0')`], [['Usa um laço', 'Uses a loop'], `usou('for') or usou('while')`]],
     hint: ['Acumula a soma dentro do laço e divide por 5 no fim.', 'Add up inside the loop and divide by 5 at the end.'], solution: c`
soma = 0
for i in range(5):
    soma += float(input())
print(soma / 5)`},
    {id: 'padroes-3', title: ['Escada de números', 'Number staircase'], prompt: ['Mostra exatamente estas 4 linhas: 1, 12, 123, 1234.', 'Print exactly these 4 lines: 1, 12, 123, 1234.'],
     starter: '', tests: [[['As 4 linhas certas', 'The right 4 lines'], `linhas == ['1', '12', '123', '1234']`]],
     hint: ['Laço de 1 a 4; dentro, outro laço que junta os números num texto.', 'Loop from 1 to 4; inside, another loop that joins the numbers into a string.'], solution: c`
for i in range(1, 5):
    linha = ""
    for j in range(1, i + 1):
        linha += str(j)
    print(linha)`},
   ]},
 ]},

 {id: 'm3', title: ['Organizando o código', 'Organizing code'], lessons: [
  {id: 'funcoes', title: ['Funções', 'Functions'],
   lead: ['Função é um bloco com nome que tu usa quantas vezes quiser.', 'A function is a named block you can use as many times as you want.'],
   blocks: [
    {t: ['def cria a função, os parâmetros recebem valores e return devolve o resultado.', 'def creates the function, parameters receive values and return gives back the result.']},
    {code: c`
def dobro(x):
    return x * 2

print(dobro(5))
print(dobro(21))`},
    {t: ['print só mostra na tela. return entrega o valor para quem chamou, que pode guardar ou fazer conta com ele.', 'print only shows on the screen. return hands the value to the caller, who can store it or do math with it.']},
    {code: c`
def media(a, b):
    return (a + b) / 2

m = media(7, 9)
if m >= 7:
    print("Aprovado com", m)`},
    {t: ['Parâmetros podem ter valor padrão. Variáveis criadas dentro da função só existem lá dentro.', 'Parameters can have default values. Variables created inside a function only exist inside it.']},
    {code: c`
def saudacao(nome, idioma="pt"):
    if idioma == "en":
        return f"Hello, {nome}!"
    return f"Olá, {nome}!"

print(saudacao("Daniel"))
print(saudacao("Daniel", "en"))`},
   ],
   map: {center: ['Funções', 'Functions'], branches: [
    [['Criar', 'Create'], ['def nome(parâmetros):', ['bloco indentado', 'indented block']]],
    [['Devolver', 'Return'], ['return valor', ['encerra a função', 'ends the function']]],
    [['print × return', 'print × return'], [['print mostra', 'print shows'], ['return entrega', 'return hands back']]],
    [['Extras', 'Extras'], [['valor padrão', 'default value'], ['variáveis locais', 'local variables']]],
   ]},
   exercises: [
    {id: 'func-1', title: ['Área do retângulo', 'Rectangle area'], prompt: ['Completa area(base, altura) para devolver base vezes altura.', 'Complete area(base, altura) so it returns base times height.'],
     starter: c`
def area(base, altura):
    pass
`, tests: [['area(3, 4) == 12', `area(3, 4) == 12`], ['area(2.5, 2) == 5.0', `aprox(area(2.5, 2), 5.0)`], [['Usa return, não só print', 'Uses return, not just print'], `area(1, 1) is not None`]],
     hint: ['Troca pass por return base * altura.', 'Replace pass with return base * altura.'], solution: c`
def area(base, altura):
    return base * altura`},
    {id: 'func-2', title: ['É par?', 'Is it even?'], prompt: ['Completa eh_par(n) para devolver True se n for par e False se não.', 'Complete eh_par(n) to return True if n is even and False otherwise.'],
     starter: c`
def eh_par(n):
    pass
`, tests: [['eh_par(4) is True', `eh_par(4) is True`], ['eh_par(7) is False', `eh_par(7) is False`], ['eh_par(0) is True', `eh_par(0) is True`]],
     hint: ['A própria comparação já é True ou False: return n % 2 == 0', 'The comparison itself is True or False: return n % 2 == 0'], solution: c`
def eh_par(n):
    return n % 2 == 0`},
    {id: 'func-3', title: ['IMC', 'BMI'], prompt: ['imc(peso, altura) devolve peso ÷ altura² com 1 casa. classifica(valor) devolve "abaixo" (menos de 18.5), "normal" (menos de 25) ou "acima".', 'imc(peso, altura) returns weight ÷ height² with 1 decimal place. classifica(valor) returns "abaixo" (under 18.5), "normal" (under 25) or "acima".'],
     starter: c`
def imc(peso, altura):
    pass

def classifica(valor):
    pass
`, tests: [['imc(70, 1.75) == 22.9', `imc(70, 1.75) == 22.9`], ["classifica(17) == 'abaixo'", `classifica(17) == 'abaixo'`], ["classifica(22.9) == 'normal'", `classifica(22.9) == 'normal'`], ["classifica(25) == 'acima'", `classifica(25) == 'acima'`]],
     hint: ['round(peso / altura ** 2, 1). Na classificação, if/elif/else com return.', 'round(peso / altura ** 2, 1). For the label, if/elif/else with return.'], solution: c`
def imc(peso, altura):
    return round(peso / altura ** 2, 1)

def classifica(valor):
    if valor < 18.5:
        return "abaixo"
    elif valor < 25:
        return "normal"
    return "acima"`},
   ]},

  {id: 'listas', title: ['Listas', 'Lists'],
   lead: ['Lista guarda vários valores em ordem.', 'A list stores several values in order.'],
   blocks: [
    {t: ['Os itens ficam entre colchetes. Cada um tem uma posição (índice) que começa em 0.', 'Items go between brackets. Each one has a position (index) that starts at 0.']},
    {code: c`
materias = ["Cálculo", "Física", "Algoritmos"]
print(materias[0])
print(materias[-1])
print(len(materias))`},
    {t: ['append() coloca no fim, remove() tira, lista[i] = valor troca um item e in testa se um valor está na lista.', 'append() adds to the end, remove() takes out, list[i] = value replaces an item and in checks if a value is in the list.']},
    {code: c`
notas = [7, 5]
notas.append(9)
notas[1] = 6
print(notas)
print(9 in notas)`},
    {t: ['sum(), max(), min() e sorted() resolvem muita coisa. for percorre item por item.', 'sum(), max(), min() and sorted() solve a lot. for goes item by item.']},
    {code: c`
notas = [7, 9.5, 4, 8]
print(sum(notas) / len(notas))
print(max(notas), min(notas))
print(sorted(notas))
for n in notas:
    print(n, n >= 7)`},
   ],
   map: {center: ['Listas', 'Lists'], branches: [
    [['Criar e ler', 'Create and read'], ['[a, b, c]', 'lista[0], lista[-1]']],
    [['Mudar', 'Change'], ['append(), remove()', 'lista[i] = novo']],
    [['Prontas', 'Built-ins'], ['len, sum', 'max, min, sorted']],
    [['Percorrer', 'Loop'], ['for item in lista', ['in testa se existe', 'in checks membership']]],
   ]},
   exercises: [
    {id: 'listas-1', title: ['Média da lista', 'List average'], prompt: ['Completa media(valores) para devolver a média da lista.', 'Complete media(valores) to return the average of the list.'],
     starter: c`
def media(valores):
    pass
`, tests: [['media([7, 8, 9]) == 8.0', `aprox(media([7, 8, 9]), 8.0)`], ['media([10]) == 10', `aprox(media([10]), 10)`], ['media([5, 6]) == 5.5', `aprox(media([5, 6]), 5.5)`]],
     hint: ['sum(valores) / len(valores)', 'sum(valores) / len(valores)'], solution: c`
def media(valores):
    return sum(valores) / len(valores)`},
    {id: 'listas-2', title: ['Só os aprovados', 'Only passing grades'], prompt: ['aprovados(notas) devolve uma lista nova só com as notas 7 ou mais.', 'aprovados(notas) returns a new list with only the grades 7 or above.'],
     starter: c`
def aprovados(notas):
    pass
`, tests: [['aprovados([5, 7, 9, 6.9]) == [7, 9]', `aprovados([5, 7, 9, 6.9]) == [7, 9]`], ['aprovados([]) == []', `aprovados([]) == []`]],
     hint: ['Cria resultado = [] e faz append das notas que passarem.', 'Create resultado = [] and append the grades that pass.'], solution: c`
def aprovados(notas):
    resultado = []
    for n in notas:
        if n >= 7:
            resultado.append(n)
    return resultado`},
    {id: 'listas-3', title: ['Maior sem max()', 'Largest without max()'], prompt: ['maior(lista) devolve o maior valor sem usar max().', 'maior(lista) returns the largest value without using max().'],
     starter: c`
def maior(lista):
    pass
`, tests: [['maior([3, 8, 2]) == 8', `maior([3, 8, 2]) == 8`], ['maior([-5, -2, -9]) == -2', `maior([-5, -2, -9]) == -2`], [['Não usa max()', 'Does not use max()'], `not usou('max(')`]],
     hint: ['Começa com o primeiro item e troca quando achar um maior. Cuidado: começar em 0 falha com negativos.', 'Start with the first item and replace it when you find a larger one. Careful: starting at 0 fails with negatives.'], solution: c`
def maior(lista):
    m = lista[0]
    for x in lista:
        if x > m:
            m = x
    return m`},
   ]},

  {id: 'dicionarios', title: ['Dicionários', 'Dictionaries'],
   lead: ['Dicionário guarda pares chave e valor.', 'A dictionary stores key and value pairs.'],
   blocks: [
    {t: ['Os pares ficam entre chaves. Tu acessa pelo nome da chave, não pela posição.', 'Pairs go between braces. You access them by the key, not by position.']},
    {code: c`
aluno = {"nome": "Daniel", "curso": "Eng. Computação", "nota": 8.5}
print(aluno["nome"])
aluno["nota"] = 9
print(aluno)`},
    {t: ['get() busca sem dar erro se a chave não existir. items() entrega chave e valor juntos no for.', 'get() looks up without an error if the key is missing. items() gives key and value together in a for.']},
    {code: c`
precos = {"pão": 1.5, "café": 12, "leite": 5.8}
print(precos.get("açúcar", 0))
for produto, preco in precos.items():
    print(f"{produto}: R$ {preco:.2f}")`},
    {t: ['Um uso clássico é contar quantas vezes cada coisa aparece.', 'A classic use is counting how many times each thing appears.']},
    {code: c`
contagem = {}
for letra in "banana":
    contagem[letra] = contagem.get(letra, 0) + 1
print(contagem)`},
   ],
   map: {center: ['Dicionários', 'Dictionaries'], branches: [
    [['Pares', 'Pairs'], ['{"chave": valor}', ['acessa pela chave', 'access by key']]],
    [['Mudar', 'Change'], ['d[chave] = valor', ['cria ou troca', 'creates or replaces']]],
    [['Buscar', 'Look up'], ['d.get(chave, padrão)', 'chave in d']],
    [['Percorrer', 'Loop'], ['for chave in d', 'd.items()']],
   ]},
   exercises: [
    {id: 'dic-1', title: ['Agenda', 'Phone book'], prompt: ['Adiciona a Bia com o telefone 9777-3333 e mostra o telefone do Leo.', 'Add Bia with the number 9777-3333 and print Leo\'s number.'],
     starter: c`
agenda = {"Ana": "9999-1111", "Leo": "9888-2222"}
`, tests: [[['A agenda tem a Bia', 'The book has Bia'], `agenda.get('Bia') == '9777-3333'`], [['Mostra o telefone do Leo', 'Prints Leo\'s number'], `'9888-2222' in saida`]],
     hint: ['agenda["Bia"] = "9777-3333"', 'agenda["Bia"] = "9777-3333"'], solution: c`
agenda = {"Ana": "9999-1111", "Leo": "9888-2222"}
agenda["Bia"] = "9777-3333"
print(agenda["Leo"])`},
    {id: 'dic-2', title: ['Contar palavras', 'Count words'], prompt: ['contar(frase) devolve um dicionário palavra → quantas vezes aparece.', 'contar(frase) returns a dictionary word → how many times it appears.'],
     starter: c`
def contar(frase):
    pass
`, tests: [["contar('a b a') == {'a': 2, 'b': 1}", `contar('a b a') == {'a': 2, 'b': 1}`], ["contar('o rato roeu o queijo')['o'] == 2", `contar('o rato roeu o queijo')['o'] == 2`]],
     hint: ['frase.split() separa as palavras. Depois é o mesmo padrão da contagem de letras.', 'frase.split() splits the words. Then it is the same pattern as counting letters.'], solution: c`
def contar(frase):
    contagem = {}
    for palavra in frase.split():
        contagem[palavra] = contagem.get(palavra, 0) + 1
    return contagem`},
    {id: 'dic-3', title: ['Total do carrinho', 'Cart total'], prompt: ['total(carrinho) recebe produto → quantidade e devolve o valor total usando precos.', 'total(carrinho) receives product → quantity and returns the total using precos.'],
     starter: c`
precos = {"pão": 1.5, "café": 12.0, "leite": 5.8}

def total(carrinho):
    pass
`, tests: [[['2 pães e 1 café = 15.0', '2 bread and 1 coffee = 15.0'], `aprox(total({'pão': 2, 'café': 1}), 15.0)`], [['Carrinho vazio = 0', 'Empty cart = 0'], `aprox(total({}), 0)`], [['3 leites = 17.4', '3 milk = 17.4'], `aprox(total({'leite': 3}), 17.4)`]],
     hint: ['for produto, qtd in carrinho.items(): soma precos[produto] * qtd', 'for produto, qtd in carrinho.items(): add precos[produto] * qtd'], solution: c`
precos = {"pão": 1.5, "café": 12.0, "leite": 5.8}

def total(carrinho):
    soma = 0
    for produto, qtd in carrinho.items():
        soma += precos[produto] * qtd
    return soma`},
   ]},

  {id: 'erros', title: ['Erros e depuração', 'Errors and debugging'],
   lead: ['Errar faz parte. Saber ler o erro é o que acelera.', 'Errors are normal. Knowing how to read them is what speeds you up.'],
   blocks: [
    {t: ['A mensagem diz o tipo do erro e a linha. Os mais comuns: SyntaxError (escrita), NameError (nome que não existe), TypeError (tipos que não combinam), IndexError (posição que não existe) e ValueError (conversão impossível).', 'The message tells the error type and the line. The most common: SyntaxError (spelling), NameError (unknown name), TypeError (types that do not match), IndexError (missing position) and ValueError (impossible conversion).']},
    {code: c`
nota = "8"
print(nota + 2)`},
    {t: ['Roda o código acima para ver o TypeError. Para tratar um erro esperado sem o programa parar, usa try e except.', 'Run the code above to see the TypeError. To handle an expected error without stopping the program, use try and except.']},
    {code: c`
texto = input("Digite um número: ")
try:
    n = int(texto)
    print("Dobro:", n * 2)
except ValueError:
    print("Isso não é um número.")`, input: 'abc'},
    {t: ['Para achar um erro de lógica, coloca print() no meio do código mostrando os valores, e testa com casos pequenos que tu sabe a resposta.', 'To find a logic error, add print() in the middle of the code to show the values, and test small cases where you know the answer.']},
   ],
   map: {center: ['Erros', 'Errors'], branches: [
    [['Ler a mensagem', 'Read the message'], [['tipo do erro', 'error type'], ['número da linha', 'line number']]],
    [['Mais comuns', 'Most common'], ['SyntaxError, NameError', 'TypeError, IndexError, ValueError']],
    [['Tratar', 'Handle'], ['try:', 'except TipoDoErro:']],
    [['Depurar', 'Debug'], [['print() dos valores', 'print() the values'], ['casos pequenos', 'small cases']]],
   ]},
   exercises: [
    {id: 'erros-1', title: ['Conserta 3 erros', 'Fix 3 errors'], prompt: ['Este código tem três erros. Corrige um de cada vez, rodando depois de cada correção.', 'This code has three errors. Fix one at a time, running after each fix.'],
     starter: c`
nomes = ["Ana", "Bia", "Caio"]
for nome in nomes
    print("Oi, " + Nome)
print("Total: " + len(nomes))`, tests: [[['Cumprimenta os 3', 'Greets all 3'], `all(f'Oi, {n}' in saida for n in ['Ana', 'Bia', 'Caio'])`], [['Mostra Total: 3', 'Prints Total: 3'], `'Total: 3' in saida`]],
     hint: ['Faltam dois-pontos no for, Nome está com maiúscula e len() precisa virar texto com str().', 'The for is missing a colon, Nome has a capital letter and len() must become text with str().'], solution: c`
nomes = ["Ana", "Bia", "Caio"]
for nome in nomes:
    print("Oi, " + nome)
print("Total: " + str(len(nomes)))`},
    {id: 'erros-2', title: ['Número seguro', 'Safe number'], prompt: ['ler_numero(texto) devolve int(texto); se não der para converter, devolve 0.', 'ler_numero(texto) returns int(texto); if it cannot be converted, return 0.'],
     starter: c`
def ler_numero(texto):
    pass
`, tests: [["ler_numero('42') == 42", `ler_numero('42') == 42`], ["ler_numero('abc') == 0", `ler_numero('abc') == 0`], ["ler_numero('') == 0", `ler_numero('') == 0`]],
     hint: ['try: return int(texto) / except ValueError: return 0', 'try: return int(texto) / except ValueError: return 0'], solution: c`
def ler_numero(texto):
    try:
        return int(texto)
    except ValueError:
        return 0`},
    {id: 'erros-3', title: ['Erro de lógica', 'Logic error'], prompt: ['soma_ate(n) deveria somar 1 + 2 + ... + n, mas dá o resultado errado. Acha e corrige.', 'soma_ate(n) should add 1 + 2 + ... + n, but gives the wrong result. Find it and fix it.'],
     starter: c`
def soma_ate(n):
    total = 0
    for i in range(n):
        total += i
    return total

print(soma_ate(4))  # deveria dar 10`, tests: [['soma_ate(4) == 10', `soma_ate(4) == 10`], ['soma_ate(100) == 5050', `soma_ate(100) == 5050`]],
     hint: ['range(n) vai de 0 a n − 1. Coloca print(i) no laço para ver.', 'range(n) goes from 0 to n − 1. Put print(i) in the loop to see.'], solution: c`
def soma_ate(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(soma_ate(4))`},
   ]},
 ]},

 {id: 'm4', title: ['Programação na prática', 'Programming in practice'], lessons: [
  {id: 'dados', title: ['Textos e dados', 'Text and data'],
   lead: ['Dados chegam como texto. O trabalho é quebrar, converter e organizar.', 'Data arrives as text. The job is to split, convert and organize it.'],
   blocks: [
    {t: ['split() quebra um texto numa lista, join() faz o contrário e strip() tira os espaços das pontas.', 'split() breaks text into a list, join() does the opposite and strip() removes spaces at the ends.']},
    {code: c`
linha = "Ana;8.5;Rio Grande"
partes = linha.split(";")
print(partes)
print(" | ".join(partes))`},
    {t: ['Um arquivo CSV é um monte de linhas assim. O caminho é sempre o mesmo: quebrar cada linha, converter os números e guardar numa estrutura.', 'A CSV file is many lines like that. The path is always the same: split each line, convert the numbers and store them in a structure.']},
    {code: c`
dados = "nome;nota\nAna;8.5\nBia;6\nCaio;9.2"
alunos = {}
for linha in dados.split("\n")[1:]:
    nome, nota = linha.split(";")
    alunos[nome] = float(nota)
print(alunos)
print("Melhor:", max(alunos, key=alunos.get))`},
    {t: ['List comprehension cria uma lista numa linha só: [expressão for item in lista if condição].', 'A list comprehension builds a list in one line: [expression for item in list if condition].']},
    {code: c`
numeros = [3, -1, 4, 0, 5]
positivos = [n for n in numeros if n > 0]
quadrados = [n ** 2 for n in positivos]
print(positivos, quadrados)`},
   ],
   map: {center: ['Textos e dados', 'Text and data'], branches: [
    [['Quebrar', 'Split'], ['split(";")', ['strip() limpa', 'strip() cleans']]],
    [['Juntar', 'Join'], ['", ".join(lista)']],
    [['CSV', 'CSV'], [['uma linha por registro', 'one line per record'], ['converter os números', 'convert the numbers']]],
    [['Compreensão de lista', 'List comprehension'], ['[x for x in lista]', ['if no fim filtra', 'if at the end filters']]],
   ]},
   exercises: [
    {id: 'dados-1', title: ['Nome arrumado', 'Clean name'], prompt: ['formatar(nome) tira espaços extras e deixa cada palavra com a primeira letra maiúscula.', 'formatar(nome) removes extra spaces and capitalizes the first letter of each word.'],
     starter: c`
def formatar(nome):
    pass
`, tests: [["formatar('  dANIEL   carvalho ') == 'Daniel Carvalho'", `formatar('  dANIEL   carvalho ') == 'Daniel Carvalho'`], ["formatar('ana') == 'Ana'", `formatar('ana') == 'Ana'`]],
     hint: ['split() sem argumento já ignora espaços repetidos. capitalize() arruma cada palavra e " ".join() junta.', 'split() with no argument already ignores repeated spaces. capitalize() fixes each word and " ".join() joins them.'], solution: c`
def formatar(nome):
    return " ".join(p.capitalize() for p in nome.split())`},
    {id: 'dados-2', title: ['Média de um CSV', 'CSV average'], prompt: ['media_csv(texto) recebe linhas nome;nota (sem cabeçalho) e devolve a média das notas.', 'media_csv(texto) receives lines name;grade (no header) and returns the average grade.'],
     starter: c`
def media_csv(texto):
    pass
`, tests: [[String.raw`media_csv('Ana;8\nBia;6') == 7.0`, String.raw`aprox(media_csv('Ana;8\nBia;6'), 7.0)`], [String.raw`media_csv('A;10\nB;5\nC;6') == 7.0`, String.raw`aprox(media_csv('A;10\nB;5\nC;6'), 7.0)`]],
     hint: ['texto.split("\\n") dá as linhas; linha.split(";")[1] é a nota.', 'texto.split("\\n") gives the lines; linha.split(";")[1] is the grade.'], solution: c`
def media_csv(texto):
    notas = [float(linha.split(";")[1]) for linha in texto.split("\n")]
    return sum(notas) / len(notas)`},
    {id: 'dados-3', title: ['Quadrados dos pares', 'Squares of even numbers'], prompt: ['quadrados_pares(lista) devolve os quadrados só dos números pares, com list comprehension.', 'quadrados_pares(lista) returns the squares of only the even numbers, using a list comprehension.'],
     starter: c`
def quadrados_pares(lista):
    pass
`, tests: [['quadrados_pares([1, 2, 3, 4]) == [4, 16]', `quadrados_pares([1, 2, 3, 4]) == [4, 16]`], ['quadrados_pares([]) == []', `quadrados_pares([]) == []`]],
     hint: ['[n ** 2 for n in lista if n % 2 == 0]', '[n ** 2 for n in lista if n % 2 == 0]'], solution: c`
def quadrados_pares(lista):
    return [n ** 2 for n in lista if n % 2 == 0]`},
   ]},

  {id: 'algoritmos', title: ['Algoritmos clássicos', 'Classic algorithms'],
   lead: ['Algoritmo é uma receita passo a passo. Estes caem em toda disciplina de algoritmos.', 'An algorithm is a step-by-step recipe. These show up in every algorithms course.'],
   blocks: [
    {t: ['Busca linear: olha um por um até achar. Devolve a posição, ou -1 se não achar.', 'Linear search: look at each item until you find it. Return the position, or -1 if not found.']},
    {code: c`
def buscar(lista, alvo):
    for i in range(len(lista)):
        if lista[i] == alvo:
            return i
    return -1

print(buscar([4, 8, 15, 16, 23, 42], 16))
print(buscar([4, 8, 15], 7))`},
    {t: ['Busca binária é muito mais rápida, mas só funciona com a lista ordenada: olha o meio e descarta metade a cada passo.', 'Binary search is much faster, but only works on a sorted list: look at the middle and discard half at each step.']},
    {code: c`
def busca_binaria(lista, alvo):
    ini, fim = 0, len(lista) - 1
    while ini <= fim:
        meio = (ini + fim) // 2
        print("olhando a posição", meio)
        if lista[meio] == alvo:
            return meio
        if lista[meio] < alvo:
            ini = meio + 1
        else:
            fim = meio - 1
    return -1

print(busca_binaria(list(range(0, 100, 3)), 63))`},
    {t: ['Ordenação por seleção: acha o menor, coloca na frente e repete com o resto. O Python já tem sorted(), mas é a ideia que cai em prova.', 'Selection sort: find the smallest, put it first and repeat with the rest. Python already has sorted(), but the idea is what shows up in exams.']},
    {code: c`
def ordenar(lista):
    v = lista[:]
    for i in range(len(v)):
        menor = i
        for j in range(i + 1, len(v)):
            if v[j] < v[menor]:
                menor = j
        v[i], v[menor] = v[menor], v[i]
    return v

print(ordenar([5, 2, 9, 1, 7]))`},
   ],
   map: {center: ['Algoritmos', 'Algorithms'], branches: [
    [['Busca linear', 'Linear search'], [['olha um por um', 'one by one'], ['qualquer lista', 'any list']]],
    [['Busca binária', 'Binary search'], [['lista ordenada', 'sorted list'], ['descarta metade', 'discards half']]],
    [['Ordenação', 'Sorting'], [['acha o menor', 'find the smallest'], ['troca de lugar', 'swap places']]],
    [['Antes de codar', 'Before coding'], [['resolve no papel', 'solve on paper'], ['testa casos pequenos', 'test small cases']]],
   ]},
   exercises: [
    {id: 'alg-1', title: ['É primo?', 'Is it prime?'], prompt: ['eh_primo(n) devolve True se n for primo (só divisível por 1 e por ele mesmo) e False se não.', 'eh_primo(n) returns True if n is prime (only divisible by 1 and itself) and False otherwise.'],
     starter: c`
def eh_primo(n):
    pass
`, tests: [['eh_primo(2) is True', `eh_primo(2) is True`], ['eh_primo(17) is True', `eh_primo(17) is True`], ['eh_primo(1) is False', `eh_primo(1) is False`], ['eh_primo(21) is False', `eh_primo(21) is False`]],
     hint: ['Números menores que 2 não são primos. Depois testa os divisores de 2 até n − 1.', 'Numbers below 2 are not prime. Then try divisors from 2 to n − 1.'], solution: c`
def eh_primo(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True`},
    {id: 'alg-2', title: ['Inverter sem atalhos', 'Reverse without shortcuts'], prompt: ['inverter(lista) devolve uma lista nova de trás para frente, sem reverse() e sem [::-1].', 'inverter(lista) returns a new list in reverse order, without reverse() and without [::-1].'],
     starter: c`
def inverter(lista):
    pass
`, tests: [['inverter([1, 2, 3]) == [3, 2, 1]', `inverter([1, 2, 3]) == [3, 2, 1]`], ['inverter([]) == []', `inverter([]) == []`], [['Sem atalhos', 'No shortcuts'], `not usou('reverse') and not usou('[::-1]')`]],
     hint: ['Percorre os índices de trás para frente com range(len(lista) - 1, -1, -1).', 'Go through the indexes backwards with range(len(lista) - 1, -1, -1).'], solution: c`
def inverter(lista):
    nova = []
    for i in range(len(lista) - 1, -1, -1):
        nova.append(lista[i])
    return nova`},
    {id: 'alg-3', title: ['Fibonacci', 'Fibonacci'], prompt: ['fibonacci(n) devolve os n primeiros termos: 0, 1, 1, 2, 3, 5, 8...', 'fibonacci(n) returns the first n terms: 0, 1, 1, 2, 3, 5, 8...'],
     starter: c`
def fibonacci(n):
    pass
`, tests: [['fibonacci(1) == [0]', `fibonacci(1) == [0]`], ['fibonacci(7) == [0, 1, 1, 2, 3, 5, 8]', `fibonacci(7) == [0, 1, 1, 2, 3, 5, 8]`], ['fibonacci(0) == []', `fibonacci(0) == []`]],
     hint: ['Guarda os dois últimos termos (a, b) e a cada volta faz a, b = b, a + b.', 'Keep the last two terms (a, b) and each round do a, b = b, a + b.'], solution: c`
def fibonacci(n):
    termos = []
    a, b = 0, 1
    for i in range(n):
        termos.append(a)
        a, b = b, a + b
    return termos`},
   ]},

  {id: 'bibliotecas', title: ['Bibliotecas', 'Libraries'],
   lead: ['O Python vem com bibliotecas prontas. import traz uma para o teu código.', 'Python comes with ready-made libraries. import brings one into your code.'],
   blocks: [
    {t: ['math tem raiz, π, arredondamento para cima e para baixo e trigonometria.', 'math has square root, π, rounding up and down, and trigonometry.']},
    {code: c`
import math
print(math.sqrt(16))
print(math.pi)
print(math.floor(3.7), math.ceil(3.2))`},
    {t: ['random sorteia e datetime trabalha com datas.', 'random picks at random and datetime works with dates.']},
    {code: c`
import random
from datetime import date

print(random.randint(1, 6))
print(random.choice(["pedra", "papel", "tesoura"]))
print(date.today().year)`},
    {t: ['Em Engenharia e Geoprocessamento, cuidado: seno e cosseno usam radianos. math.radians() converte de graus.', 'In Engineering and GIS, careful: sine and cosine use radians. math.radians() converts from degrees.']},
    {code: c`
import math
angulo = 30
print(round(math.sin(math.radians(angulo)), 2))`},
   ],
   map: {center: ['Bibliotecas', 'Libraries'], branches: [
    [['import', 'import'], ['import math', 'from x import y']],
    [['math', 'math'], ['sqrt, pi', ['sin, cos em radianos', 'sin, cos in radians']]],
    [['random', 'random'], ['randint(a, b)', 'choice(lista)']],
    [['datetime', 'datetime'], ['date.today()']],
   ]},
   exercises: [
    {id: 'bib-1', title: ['Hipotenusa', 'Hypotenuse'], prompt: ['hipotenusa(a, b) devolve √(a² + b²).', 'hipotenusa(a, b) returns √(a² + b²).'],
     starter: c`
import math

def hipotenusa(a, b):
    pass
`, tests: [['hipotenusa(3, 4) == 5.0', `aprox(hipotenusa(3, 4), 5)`], ['hipotenusa(5, 12) == 13.0', `aprox(hipotenusa(5, 12), 13)`]],
     hint: ['math.sqrt(a ** 2 + b ** 2)', 'math.sqrt(a ** 2 + b ** 2)'], solution: c`
import math

def hipotenusa(a, b):
    return math.sqrt(a ** 2 + b ** 2)`},
    {id: 'bib-2', title: ['Dado', 'Dice'], prompt: ['rolar() devolve um número sorteado de 1 a 6.', 'rolar() returns a random number from 1 to 6.'],
     starter: c`
import random

def rolar():
    pass
`, tests: [[['Sempre entre 1 e 6', 'Always between 1 and 6'], `all(1 <= rolar() <= 6 for _ in range(300))`], [['Os 6 valores aparecem', 'All 6 values appear'], `len({rolar() for _ in range(600)}) == 6`]],
     hint: ['random.randint(1, 6) inclui as duas pontas.', 'random.randint(1, 6) includes both ends.'], solution: c`
import random

def rolar():
    return random.randint(1, 6)`},
    {id: 'bib-3', title: ['Distância no plano', 'Distance on a plane'], prompt: ['distancia(x1, y1, x2, y2) devolve a distância entre os dois pontos.', 'distancia(x1, y1, x2, y2) returns the distance between the two points.'],
     starter: c`
import math

def distancia(x1, y1, x2, y2):
    pass
`, tests: [[['(0, 0) até (3, 4) = 5', '(0, 0) to (3, 4) = 5'], `aprox(distancia(0, 0, 3, 4), 5)`], [['(1, 1) até (4, 5) = 5', '(1, 1) to (4, 5) = 5'], `aprox(distancia(1, 1, 4, 5), 5)`]],
     hint: ['É Pitágoras com dx = x2 − x1 e dy = y2 − y1.', 'It is Pythagoras with dx = x2 − x1 and dy = y2 − y1.'], solution: c`
import math

def distancia(x1, y1, x2, y2):
    return math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)`},
   ]},
 ]},
 ];

 /* Projetos: cada etapa só abre quando a anterior passa. Os testes de uma etapa incluem os das anteriores. */
 const projects = [
  {id: 'boletim', title: ['Boletim da turma', 'Class report card'], detail: ['Funções, listas e dicionários num sistema de notas.', 'Functions, lists and dictionaries in a grading system.'],
   starter: c`
turma = {
    "Ana": [8, 7.5, 9],
    "Bia": [5, 6, 4.5],
    "Caio": [9.5, 10, 8],
    "Davi": [3, 4, 2.5],
}

def media(notas):
    pass
`,
   steps: [
    {title: ['Média', 'Average'], prompt: ['Completa media(notas): devolve a média arredondada com 1 casa.', 'Complete media(notas): return the average rounded to 1 decimal place.'],
     tests: [['media([8, 7.5, 9]) == 8.2', `media([8, 7.5, 9]) == 8.2`], ['media([10]) == 10', `media([10]) == 10`]]},
    {title: ['Situação', 'Status'], prompt: ['Cria situacao(m): "Aprovado" se m for 7 ou mais, "Exame" se for 4 ou mais, senão "Reprovado".', 'Create situacao(m): "Aprovado" if m is 7 or more, "Exame" if 4 or more, otherwise "Reprovado".'],
     tests: [["situacao(8.2) == 'Aprovado'", `situacao(8.2) == 'Aprovado'`], ["situacao(4) == 'Exame'", `situacao(4) == 'Exame'`], ["situacao(3.9) == 'Reprovado'", `situacao(3.9) == 'Reprovado'`]]},
    {title: ['Boletim', 'Report'], prompt: ['Cria boletim(turma): devolve um dicionário nome → (média, situação).', 'Create boletim(turma): return a dictionary name → (average, status).'],
     tests: [["boletim(turma)['Ana'] == (8.2, 'Aprovado')", `boletim(turma)['Ana'] == (8.2, 'Aprovado')`], ["boletim(turma)['Bia'] == (5.2, 'Exame')", `boletim(turma)['Bia'] == (5.2, 'Exame')`], ["len(boletim(turma)) == 4", `len(boletim(turma)) == 4`]]},
    {title: ['Destaque', 'Top student'], prompt: ['Cria melhor_aluno(turma): devolve o nome com a maior média.', 'Create melhor_aluno(turma): return the name with the highest average.'],
     tests: [["melhor_aluno(turma) == 'Caio'", `melhor_aluno(turma) == 'Caio'`], ["melhor_aluno({'X': [5], 'Y': [6]}) == 'Y'", `melhor_aluno({'X': [5], 'Y': [6]}) == 'Y'`]]},
    {title: ['Relatório', 'Printout'], prompt: ['Mostra uma linha por aluno, em ordem alfabética, no formato Ana: 8.2 (Aprovado).', 'Print one line per student, in alphabetical order, in the format Ana: 8.2 (Aprovado).'],
     tests: [['Ana: 8.2 (Aprovado)', `'Ana: 8.2 (Aprovado)' in saida`], ['Davi: 3.2 (Reprovado)', `'Davi: 3.2 (Reprovado)' in saida`], [['Em ordem alfabética', 'In alphabetical order'], `[l.split(':')[0] for l in linhas if '(' in l] == ['Ana', 'Bia', 'Caio', 'Davi']`]]},
   ],
   solution: c`
turma = {
    "Ana": [8, 7.5, 9],
    "Bia": [5, 6, 4.5],
    "Caio": [9.5, 10, 8],
    "Davi": [3, 4, 2.5],
}

def media(notas):
    return round(sum(notas) / len(notas), 1)

def situacao(m):
    if m >= 7:
        return "Aprovado"
    elif m >= 4:
        return "Exame"
    return "Reprovado"

def boletim(turma):
    resultado = {}
    for nome, notas in turma.items():
        m = media(notas)
        resultado[nome] = (m, situacao(m))
    return resultado

def melhor_aluno(turma):
    melhor = None
    for nome, notas in turma.items():
        if melhor is None or media(notas) > media(turma[melhor]):
            melhor = nome
    return melhor

for nome, (m, s) in sorted(boletim(turma).items()):
    print(f"{nome}: {m} ({s})")`},

  {id: 'cidades', title: ['Distância entre cidades', 'Distance between cities'], detail: ['Coordenadas, trigonometria e a fórmula de Haversine, como num SIG.', 'Coordinates, trigonometry and the Haversine formula, like in a GIS.'],
   starter: c`
import math

cidades = {
    "Rio Grande": (-32.035, -52.099),
    "Pelotas": (-31.772, -52.343),
    "Porto Alegre": (-30.035, -51.218),
    "Mostardas": (-31.107, -50.921),
}

def rad(graus):
    pass
`,
   steps: [
    {title: ['Graus para radianos', 'Degrees to radians'], prompt: ['Completa rad(graus) com a fórmula graus × π ÷ 180, sem usar math.radians.', 'Complete rad(graus) with the formula degrees × π ÷ 180, without math.radians.'],
     tests: [['rad(180) == π', `aprox(rad(180), math.pi)`], ['rad(90) == π/2', `aprox(rad(90), math.pi / 2)`], [['Sem math.radians', 'Without math.radians'], `not usou('radians')`]]},
    {title: ['Fórmula de Haversine', 'Haversine formula'], prompt: ['Cria distancia(a, b), com a e b no formato (lat, lon), que devolve a distância em km. Com R = 6371: h = sen²(Δlat/2) + cos(lat1)·cos(lat2)·sen²(Δlon/2) e d = 2·R·asen(√h). Ângulos em radianos.', 'Create distancia(a, b), with a and b as (lat, lon), returning the distance in km. With R = 6371: h = sin²(Δlat/2) + cos(lat1)·cos(lat2)·sin²(Δlon/2) and d = 2·R·asin(√h). Angles in radians.'],
     tests: [[['Mesmo ponto = 0', 'Same point = 0'], `aprox(distancia((0, 0), (0, 0)), 0)`], [['1° no equador ≈ 111.19 km', '1° at the equator ≈ 111.19 km'], `aprox(distancia((0, 0), (0, 1)), 111.19, 0.01)`], [['Rio Grande–Pelotas ≈ 37 km', 'Rio Grande–Pelotas ≈ 37 km'], `aprox(distancia(cidades['Rio Grande'], cidades['Pelotas']), 37.2, 0.5)`]]},
    {title: ['Mais próxima', 'Nearest'], prompt: ['Cria mais_proxima(nome, cidades): devolve a cidade mais perto de nome, sem contar ela mesma.', 'Create mais_proxima(nome, cidades): return the city closest to nome, not counting itself.'],
     tests: [["mais_proxima('Rio Grande', cidades) == 'Pelotas'", `mais_proxima('Rio Grande', cidades) == 'Pelotas'`], ["mais_proxima('Mostardas', cidades) == 'Porto Alegre'", `mais_proxima('Mostardas', cidades) == 'Porto Alegre'`]]},
    {title: ['Ranking', 'Ranking'], prompt: ['Cria ranking(nome, cidades): lista de (cidade, distância com 1 casa), da mais perto para a mais longe, sem a própria cidade.', 'Create ranking(nome, cidades): a list of (city, distance with 1 decimal), nearest first, without the city itself.'],
     tests: [["len(ranking('Rio Grande', cidades)) == 3", `len(ranking('Rio Grande', cidades)) == 3`], [['Começa por Pelotas', 'Starts with Pelotas'], `ranking('Rio Grande', cidades)[0][0] == 'Pelotas'`], [['Distâncias em ordem crescente', 'Distances in ascending order'], `[d for _, d in ranking('Porto Alegre', cidades)] == sorted(d for _, d in ranking('Porto Alegre', cidades))`]]},
    {title: ['Relatório', 'Printout'], prompt: ['Mostra o ranking a partir de Rio Grande, uma cidade por linha, no formato Pelotas: 37.2 km.', 'Print the ranking from Rio Grande, one city per line, in the format Pelotas: 37.2 km.'],
     tests: [['Pelotas: 37.2 km', `'Pelotas: 37.2 km' in saida`], [['Três linhas em km', 'Three lines in km'], `len([l for l in linhas if l.endswith(' km')]) == 3`]]},
   ],
   solution: c`
import math

cidades = {
    "Rio Grande": (-32.035, -52.099),
    "Pelotas": (-31.772, -52.343),
    "Porto Alegre": (-30.035, -51.218),
    "Mostardas": (-31.107, -50.921),
}

def rad(graus):
    return graus * math.pi / 180

def distancia(a, b):
    lat1, lon1 = rad(a[0]), rad(a[1])
    lat2, lon2 = rad(b[0]), rad(b[1])
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lon2 - lon1) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))

def mais_proxima(nome, cidades):
    melhor = None
    for outra in cidades:
        if outra == nome:
            continue
        if melhor is None or distancia(cidades[nome], cidades[outra]) < distancia(cidades[nome], cidades[melhor]):
            melhor = outra
    return melhor

def ranking(nome, cidades):
    lista = [(outra, round(distancia(cidades[nome], cidades[outra]), 1)) for outra in cidades if outra != nome]
    return sorted(lista, key=lambda par: par[1])

for cidade, km in ranking("Rio Grande", cidades):
    print(f"{cidade}: {km} km")`},
 ];

 globalThis.FURG_PROG = {
  modules, projects,
  lab: c`
# Laboratório: escreve qualquer código Python e aperta Rodar (Ctrl + Enter).
nome = input("Teu nome: ")
print(f"Olá, {nome}! Bora programar.")

for i in range(1, 4):
    print(i, "x", i, "=", i * i)`,
  labInput: 'Daniel',
 };
})();
