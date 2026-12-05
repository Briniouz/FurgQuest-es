'use strict';
/* Dicionário da Área 5. Cada entrada:
   n  nome como aparece no código        c  categoria       l  1 = essencial, 2 = geral
   s  [explicação pt, explicação en] (a primeira frase vira o resumo do passo a passo)
   x  exemplo (em C++ e Java vai dentro do main, a não ser que full: true)
   k  o que procurar numa linha para citar esta entrada no passo a passo:
      'nome(' chamada de função, '.nome' método, 'palavra' palavra inteira, outro texto literal
   f  (terminal) opções do comando: {'-a': [pt, en]} */
(() => {
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 const python = [
  // essenciais
  {n: 'print()', c: 'Saída', l: 1, k: ['print('], s: ['Mostra valores na tela. Vários valores separados por vírgula saem com um espaço entre eles; sep= troca o separador e end= troca o fim da linha.', 'Prints values on the screen. Several comma-separated values come out with a space between them; sep= changes the separator and end= changes the line ending.'],
   x: c`
print("Olá, mundo!")
print("nota", 8.5, True)
print(1, 2, 3, sep=" - ")
print("sem quebrar", end=" | ")
print("continua")`},
  {n: 'input()', c: 'Entrada', l: 1, k: ['input('], s: ['Lê o que a pessoa digita e devolve como texto (str). O texto entre parênteses aparece como pergunta.', 'Reads what the person types and returns it as text (str). The text in parentheses is shown as a prompt.'],
   x: c`
nome = input("Teu nome: ")
idade = int(input("Idade: "))
print(nome, "faz", idade + 1, "no ano que vem")`, input: 'Daniel\n19'},
  {n: 'variável =', c: 'Variáveis', l: 1, k: [], s: ['O sinal = guarda um valor num nome. Não é igualdade da matemática: o lado direito é calculado e o resultado vai para o nome da esquerda.', 'The = sign stores a value under a name. It is not mathematical equality: the right side is computed and the result goes to the name on the left.'],
   x: c`
ano = 2026
ano = ano + 1
curso = "Engenharia"
print(curso, ano)`},
  {n: 'int() float() str()', c: 'Conversão', l: 1, k: ['int(', 'float(', 'str('], s: ['Convertem valores: int() para inteiro, float() para decimal e str() para texto. Muito usados com input(), que sempre devolve texto.', 'Convert values: int() to integer, float() to decimal and str() to text. Often used with input(), which always returns text.'],
   x: c`
print(int("42") + 1)
print(float("7.5") * 2)
print("nota: " + str(9))
print(int(3.99))`},
  {n: '+ - * / // % **', c: 'Operadores', l: 1, k: ['//', '**', ' % '], s: ['Operadores aritméticos. / divide com decimais, // divide descartando os decimais, % dá o resto da divisão e ** é potência.', 'Arithmetic operators. / divides with decimals, // divides dropping the decimals, % gives the remainder and ** is power.'],
   x: c`
print(7 / 2)
print(7 // 2)
print(7 % 2)
print(2 ** 10)`},
  {n: '== != < > <= >=', c: 'Operadores', l: 1, k: ['==', '!=', '>=', '<='], s: ['Comparações. Devolvem True ou False. Para testar igualdade usa == (dois iguais); um = só guarda valor.', 'Comparisons. They return True or False. To test equality use == (two signs); a single = stores a value.'],
   x: c`
nota = 7
print(nota == 7)
print(nota != 10)
print(nota >= 6)`},
  {n: 'and or not', c: 'Operadores', l: 1, k: ['and', 'or', 'not'], s: ['Combinam condições: and exige as duas verdadeiras, or exige pelo menos uma e not inverte.', 'Combine conditions: and needs both true, or needs at least one and not inverts.'],
   x: c`
idade, carteira = 19, True
print(idade >= 18 and carteira)
print(idade < 16 or carteira)
print(not carteira)`},
  {n: 'if elif else', c: 'Decisões', l: 1, k: ['if', 'elif', 'else'], s: ['Escolhem o caminho do programa. O bloco recuado embaixo do if só roda se a condição for verdadeira; elif testa outra condição e else pega o resto.', 'Choose the program path. The indented block under if only runs when the condition is true; elif tests another condition and else takes the rest.'],
   x: c`
media = 5.5
if media >= 7:
    print("Aprovado")
elif media >= 4:
    print("Exame")
else:
    print("Reprovado")`},
  {n: 'for', c: 'Repetição', l: 1, k: ['for'], s: ['Repete um bloco uma vez para cada item de uma sequência (lista, texto, range). A variável do for recebe o item da vez.', 'Repeats a block once for each item of a sequence (list, string, range). The loop variable receives the current item.'],
   x: c`
for fruta in ["uva", "kiwi"]:
    print("gosto de", fruta)
for letra in "FURG":
    print(letra)`},
  {n: 'range()', c: 'Repetição', l: 1, k: ['range('], s: ['Gera uma sequência de inteiros. range(5) vai de 0 a 4; range(1, 6) vai de 1 a 5; range(0, 10, 2) anda de 2 em 2. O fim nunca entra.', 'Generates a sequence of integers. range(5) goes from 0 to 4; range(1, 6) from 1 to 5; range(0, 10, 2) steps by 2. The end is never included.'],
   x: c`
for i in range(3):
    print(i)
print(list(range(1, 6)))
print(list(range(10, 0, -3)))`},
  {n: 'while', c: 'Repetição', l: 1, k: ['while'], s: ['Repete o bloco enquanto a condição for verdadeira. Alguma coisa dentro do bloco precisa mudar a condição, senão o laço nunca termina.', 'Repeats the block while the condition is true. Something inside the block must change the condition, or the loop never ends.'],
   x: c`
n = 1
while n < 100:
    n = n * 3
print(n)`},
  {n: 'break continue', c: 'Repetição', l: 1, k: ['break', 'continue'], s: ['break sai do laço na hora; continue pula o resto desta volta e vai para a próxima.', 'break leaves the loop at once; continue skips the rest of this round and goes to the next.'],
   x: c`
for n in range(1, 10):
    if n % 2 == 0:
        continue
    if n > 7:
        break
    print(n)`},
  {n: 'def return', c: 'Funções', l: 1, k: ['def', 'return'], s: ['def cria uma função: um bloco com nome que pode ser chamado várias vezes. return devolve o resultado para quem chamou e encerra a função.', 'def creates a function: a named block you can call many times. return gives the result back to the caller and ends the function.'],
   x: c`
def area(base, altura):
    return base * altura

print(area(3, 4))
print(area(2.5, 2))`},
  {n: 'len()', c: 'Funções prontas', l: 1, k: ['len('], s: ['Conta quantos itens tem uma lista, quantas letras tem um texto ou quantas chaves tem um dicionário.', 'Counts the items in a list, the characters in a string or the keys in a dictionary.'],
   x: c`
print(len("Rio Grande"))
print(len([7, 9, 4]))
print(len({"a": 1, "b": 2}))`},
  {n: 'lista [ ]', c: 'Listas', l: 1, k: [], s: ['Guarda vários valores em ordem, entre colchetes. Cada item tem um índice que começa em 0; índices negativos contam do fim.', 'Stores several values in order, inside brackets. Each item has an index starting at 0; negative indexes count from the end.'],
   x: c`
notas = [7, 9, 4]
print(notas[0])
print(notas[-1])
notas[1] = 10
print(notas)`},
  {n: '.append()', c: 'Listas', l: 1, k: ['.append'], s: ['Coloca um item no fim da lista.', 'Adds an item to the end of the list.'],
   x: c`
compras = ["pão"]
compras.append("café")
compras.append("leite")
print(compras)`},
  {n: 'dicionário { }', c: 'Dicionários', l: 1, k: [], s: ['Guarda pares chave: valor. Em vez de posição, tu acessa cada valor pelo nome da chave.', 'Stores key: value pairs. Instead of a position, you access each value by its key.'],
   x: c`
aluno = {"nome": "Ana", "nota": 8.5}
print(aluno["nome"])
aluno["nota"] = 9
aluno["curso"] = "EC"
print(aluno)`},
  {n: 'f"...{ }"', c: 'Textos', l: 1, k: ['f"', "f'"], s: ['f-string: um texto com f antes das aspas, em que o que estiver entre chaves é calculado e encaixado. {x:.2f} mostra x com 2 casas.', 'f-string: a string with f before the quotes, where anything inside braces is computed and inserted. {x:.2f} shows x with 2 decimals.'],
   x: c`
nome, nota = "Bia", 7.456
print(f"{nome} tirou {nota:.1f}")
print(f"2 + 3 = {2 + 3}")`},
  {n: '# comentário', c: 'Básico', l: 1, k: [], s: ['Tudo depois de # é ignorado pelo Python. Serve para explicar o código para quem lê.', 'Everything after # is ignored by Python. It explains the code to whoever reads it.'],
   x: c`
# isto não roda
print("isto roda")  # comentário no fim da linha`},
  {n: 'True False None', c: 'Básico', l: 1, k: ['True', 'False', 'None'], s: ['True e False são os valores lógicos (verdadeiro e falso). None representa "nada": é o que uma função sem return devolve.', 'True and False are the boolean values. None means "nothing": it is what a function without return gives back.'],
   x: c`
def nada():
    pass

print(3 > 2, 3 < 2)
print(nada())`},
  {n: 'in', c: 'Operadores', l: 1, k: ['in'], s: ['Testa se um valor está dentro de uma lista, texto ou dicionário (nas chaves). Também aparece no for, ligando a variável à sequência.', 'Tests whether a value is inside a list, string or dictionary (its keys). It also appears in for, linking the variable to the sequence.'],
   x: c`
print(9 in [7, 9, 4])
print("rio" in "Rio Grande")
print("Rio" in "Rio Grande")`},
  {n: 'import', c: 'Módulos', l: 1, k: ['import'], s: ['Traz um módulo (uma biblioteca de funções prontas) para o programa. from x import y traz só o y.', 'Brings a module (a library of ready-made functions) into the program. from x import y brings only y.'],
   x: c`
import math
from random import randint
print(math.sqrt(81))
print(1 <= randint(1, 6) <= 6)`},
  // geral
  {n: 'type()', c: 'Funções prontas', l: 2, k: ['type('], s: ['Diz o tipo de um valor: int, float, str, list, dict...', 'Tells the type of a value: int, float, str, list, dict...'],
   x: c`
print(type(7))
print(type(7.0))
print(type("7"))`},
  {n: 'round() abs()', c: 'Funções prontas', l: 2, k: ['round(', 'abs('], s: ['round(x, n) arredonda x para n casas; abs(x) dá o valor sem sinal.', 'round(x, n) rounds x to n decimals; abs(x) gives the value without sign.'],
   x: c`
print(round(3.14159, 2))
print(round(7.5))
print(abs(-12))`},
  {n: 'sum() max() min()', c: 'Funções prontas', l: 2, k: ['sum(', 'max(', 'min('], s: ['Somam, acham o maior e acham o menor valor de uma lista ou de vários valores.', 'Add up, find the largest and find the smallest value of a list or of several values.'],
   x: c`
notas = [7, 9, 4, 8]
print(sum(notas), max(notas), min(notas))
print(sum(notas) / len(notas))`},
  {n: 'sorted() .sort()', c: 'Listas', l: 2, k: ['sorted(', '.sort'], s: ['sorted() devolve uma lista nova ordenada; .sort() ordena a própria lista. reverse=True inverte a ordem.', 'sorted() returns a new sorted list; .sort() sorts the list itself. reverse=True reverses the order.'],
   x: c`
v = [5, 2, 9, 1]
print(sorted(v))
print(v)
v.sort(reverse=True)
print(v)`},
  {n: '.remove() .pop() .insert()', c: 'Listas', l: 2, k: ['.remove', '.pop', '.insert'], s: ['remove tira o primeiro item igual ao valor; pop tira pelo índice (o último, se não disser qual) e devolve o item; insert coloca um item numa posição.', 'remove deletes the first item equal to the value; pop removes by index (the last one if none given) and returns it; insert puts an item at a position.'],
   x: c`
v = ["a", "b", "c", "b"]
v.remove("b")
print(v)
print(v.pop())
v.insert(0, "z")
print(v)`},
  {n: '.index() .count()', c: 'Listas', l: 2, k: ['.index', '.count'], s: ['index diz a posição da primeira ocorrência de um valor; count conta quantas vezes ele aparece. Funcionam em listas e textos.', 'index tells the position of the first occurrence of a value; count counts how many times it appears. They work on lists and strings.'],
   x: c`
v = [3, 7, 3, 1]
print(v.index(7))
print(v.count(3))
print("banana".count("a"))`},
  {n: 'fatias [a:b]', c: 'Listas', l: 2, k: [], s: ['Pega um pedaço: do índice a até antes do b. [:3] são os 3 primeiros, [-2:] os 2 últimos e [::-1] inverte.', 'Takes a slice: from index a up to before b. [:3] are the first 3, [-2:] the last 2 and [::-1] reverses.'],
   x: c`
s = "Engenharia"
print(s[0:3])
print(s[-4:])
print(s[::-1])
print([1, 2, 3, 4][1:3])`},
  {n: '.upper() .lower() .strip()', c: 'Textos', l: 2, k: ['.upper', '.lower', '.strip', '.title', '.capitalize'], s: ['upper põe em maiúsculas, lower em minúsculas e strip tira espaços do começo e do fim. O texto original não muda: eles devolvem um novo.', 'upper makes it uppercase, lower lowercase and strip removes spaces at both ends. The original string does not change: they return a new one.'],
   x: c`
s = "  Rio Grande  "
print(s.strip())
print(s.upper())
print(s.strip().lower())`},
  {n: '.split() .join()', c: 'Textos', l: 2, k: ['.split', '.join'], s: ['split quebra um texto numa lista (por espaços, ou pelo separador que tu passar); join faz o contrário, juntando uma lista com um separador.', 'split breaks a string into a list (by spaces, or by the separator you pass); join does the opposite, joining a list with a separator.'],
   x: c`
partes = "ana;bia;caio".split(";")
print(partes)
print(" - ".join(partes))
print("um dois  três".split())`},
  {n: '.replace() .find()', c: 'Textos', l: 2, k: ['.replace', '.find', '.startswith', '.endswith'], s: ['replace troca um pedaço do texto por outro; find diz a posição de um pedaço (ou -1 se não achar); startswith e endswith testam começo e fim.', 'replace swaps one piece of text for another; find tells where a piece is (or -1 if missing); startswith and endswith test the start and end.'],
   x: c`
s = "feijão com arroz"
print(s.replace("arroz", "farofa"))
print(s.find("com"))
print(s.startswith("fei"))`},
  {n: 'enumerate()', c: 'Repetição', l: 2, k: ['enumerate('], s: ['No for, entrega a posição e o item ao mesmo tempo.', 'In a for loop, gives the position and the item at the same time.'],
   x: c`
for i, nome in enumerate(["Ana", "Bia"], start=1):
    print(i, nome)`},
  {n: 'zip()', c: 'Repetição', l: 2, k: ['zip('], s: ['Anda em duas (ou mais) listas juntas, pegando um item de cada por vez.', 'Walks two (or more) lists together, taking one item from each at a time.'],
   x: c`
nomes = ["Ana", "Bia"]
notas = [8, 6]
for n, x in zip(nomes, notas):
    print(n, x)`},
  {n: '.get() .keys() .values() .items()', c: 'Dicionários', l: 2, k: ['.get', '.keys', '.values', '.items'], s: ['get lê uma chave com valor padrão se ela não existir; keys, values e items dão as chaves, os valores e os pares para percorrer com for.', 'get reads a key with a default if it does not exist; keys, values and items give the keys, values and pairs to loop over.'],
   x: c`
estoque = {"pão": 3, "leite": 0}
print(estoque.get("café", 0))
for produto, qtd in estoque.items():
    print(produto, qtd)
print(list(estoque.keys()))`},
  {n: 'set()', c: 'Coleções', l: 2, k: ['set('], s: ['Conjunto: guarda valores sem repetição e sem ordem. Ótimo para tirar repetidos.', 'Set: stores values without repetition and without order. Great for removing duplicates.'],
   x: c`
frutas = ["uva", "kiwi", "uva"]
print(len(set(frutas)))
print(sorted(set(frutas)))`},
  {n: 'tupla ( )', c: 'Coleções', l: 2, k: [], s: ['Como uma lista, mas não pode ser alterada depois de criada. Aparece quando uma função devolve vários valores.', 'Like a list, but it cannot be changed after creation. It shows up when a function returns several values.'],
   x: c`
ponto = (3, 4)
x, y = ponto
print(x + y)
def minmax(v):
    return min(v), max(v)
print(minmax([5, 1, 8]))`},
  {n: 'try except', c: 'Erros', l: 2, k: ['try', 'except', 'finally'], s: ['try tenta rodar um bloco; se der o erro indicado no except, o programa não para: roda o bloco do except.', 'try runs a block; if the error named in except happens, the program does not stop: it runs the except block.'],
   x: c`
for texto in ["10", "dez"]:
    try:
        print(int(texto) * 2)
    except ValueError:
        print(texto, "não é número")`},
  {n: 'raise', c: 'Erros', l: 2, k: ['raise'], s: ['Dispara um erro de propósito, quando o programa recebe algo que não faz sentido.', 'Raises an error on purpose, when the program gets something that makes no sense.'],
   x: c`
def raiz(x):
    if x < 0:
        raise ValueError("negativo não tem raiz real")
    return x ** 0.5

print(raiz(16))`},
  {n: 'with open()', c: 'Arquivos', l: 2, k: ['open(', 'with'], s: ['Abre um arquivo: "w" escreve, "a" acrescenta e "r" lê. Com with, o arquivo é fechado sozinho no fim do bloco.', 'Opens a file: "w" writes, "a" appends and "r" reads. With with, the file closes by itself at the end of the block.'],
   x: c`
with open("notas.txt", "w") as f:
    f.write("ana 8\nbia 6\n")
with open("notas.txt") as f:
    for linha in f:
        print(linha.strip())`},
  {n: 'lista por compreensão', c: 'Listas', l: 2, k: [], s: ['Cria uma lista nova numa linha: [expressão for x in sequência if condição].', 'Builds a new list in one line: [expression for x in sequence if condition].'],
   x: c`
quadrados = [n * n for n in range(1, 6)]
pares = [n for n in range(10) if n % 2 == 0]
print(quadrados)
print(pares)`},
  {n: 'lambda', c: 'Funções', l: 2, k: ['lambda'], s: ['Uma função pequena de uma linha, sem nome. Muito usada como key= ao ordenar.', 'A small one-line function without a name. Often used as key= when sorting.'],
   x: c`
alunos = [("Ana", 8), ("Bia", 9), ("Caio", 6)]
alunos.sort(key=lambda a: a[1], reverse=True)
print(alunos)`},
  {n: 'math', c: 'Módulos', l: 2, k: ['math.'], s: ['Módulo de matemática: sqrt (raiz), pi, sin, cos, radians, floor, ceil...', 'Math module: sqrt, pi, sin, cos, radians, floor, ceil...'],
   x: c`
import math
print(math.sqrt(2))
print(math.pi)
print(math.sin(math.radians(30)))
print(math.ceil(4.1), math.floor(4.9))`},
  {n: 'random', c: 'Módulos', l: 2, k: ['random.', 'randint(', 'choice(', 'shuffle('], s: ['Módulo de sorteio: randint(a, b) sorteia um inteiro de a até b, choice escolhe um item e shuffle embaralha uma lista.', 'Random module: randint(a, b) picks an integer from a to b, choice picks an item and shuffle shuffles a list.'],
   x: c`
import random
random.seed(1)
print(random.randint(1, 6))
print(random.choice(["pedra", "papel", "tesoura"]))`},
  {n: 'class', c: 'Objetos', l: 2, k: ['class', '__init__', 'self'], s: ['Cria um molde de objetos. __init__ prepara cada objeto novo e self é o próprio objeto.', 'Creates a blueprint for objects. __init__ sets up each new object and self is the object itself.'],
   x: c`
class Conta:
    def __init__(self, dono):
        self.dono = dono
        self.saldo = 0

    def depositar(self, valor):
        self.saldo += valor

c = Conta("Daniel")
c.depositar(50)
print(c.dono, c.saldo)`},
  {n: 'pass', c: 'Básico', l: 2, k: ['pass'], s: ['Não faz nada. Serve para deixar um bloco vazio que tu vai preencher depois.', 'Does nothing. It keeps a block empty for you to fill in later.'],
   x: c`
def fazer_depois():
    pass

print("ok")`},
  {n: 'isinstance()', c: 'Funções prontas', l: 2, k: ['isinstance('], s: ['Testa se um valor é de um tipo: isinstance(x, int).', 'Tests whether a value is of a type: isinstance(x, int).'],
   x: c`
for v in [3, "3", 3.0]:
    print(v, isinstance(v, int))`},
  {n: '+= -= *=', c: 'Operadores', l: 2, k: ['+=', '-=', '*=', '/='], s: ['Atalhos: x += 2 é o mesmo que x = x + 2. Valem para os outros operadores também.', 'Shortcuts: x += 2 is the same as x = x + 2. They work for the other operators too.'],
   x: c`
total = 0
for preco in [10, 5, 7]:
    total += preco
print(total)`},
 ];

 const cpp = [
  {n: '#include', c: 'Básico', l: 1, full: true, k: ['#include'], s: ['Inclui uma biblioteca antes de compilar. <iostream> traz cin e cout; <vector>, <string>, <cmath> e <algorithm> trazem o resto que a gente usa.', 'Includes a library before compiling. <iostream> brings cin and cout; <vector>, <string>, <cmath> and <algorithm> bring the rest we use.'],
   x: c`
#include <iostream>
#include <cmath>
using namespace std;

int main() {
    cout << sqrt(81) << endl;
}`},
  {n: 'using namespace std;', c: 'Básico', l: 1, full: true, k: ['using namespace'], s: ['Deixa usar cout, cin, string e vector sem escrever std:: na frente de cada um.', 'Lets you use cout, cin, string and vector without writing std:: before each one.'],
   x: c`
#include <iostream>

int main() {
    std::cout << "com std::" << std::endl;
}`},
  {n: 'int main()', c: 'Básico', l: 1, full: true, k: ['main('], s: ['A função principal: todo programa C++ começa a rodar por ela. return 0 no fim avisa ao sistema que deu tudo certo.', 'The main function: every C++ program starts running here. return 0 at the end tells the system everything went fine.'],
   x: c`
#include <iostream>
using namespace std;

int main() {
    cout << "começou pelo main" << endl;
    return 0;
}`},
  {n: 'cout <<', c: 'Saída', l: 1, k: ['cout'], s: ['Mostra na tela. Cada << manda mais um pedaço; endl (ou "\\n") quebra a linha.', 'Prints on the screen. Each << sends one more piece; endl (or "\\n") ends the line.'],
   x: c`
int nota = 9;
cout << "nota: " << nota << endl;
cout << 2 + 3 << " e " << 7 / 2 << "\n";`},
  {n: 'cin >>', c: 'Entrada', l: 1, k: ['cin'], s: ['Lê o que é digitado e guarda nas variáveis, na ordem. Para em espaço ou Enter, então lê uma palavra ou um número por vez.', 'Reads what is typed into the variables, in order. It stops at a space or Enter, so it reads one word or number at a time.'],
   x: c`
string nome;
int idade;
cin >> nome >> idade;
cout << nome << " tem " << idade << " anos" << endl;`, input: 'Daniel 19'},
  {n: 'endl', c: 'Saída', l: 1, k: ['endl'], s: ['Quebra a linha na saída (e esvazia o buffer). "\\n" também quebra a linha e é um pouco mais rápido.', 'Ends the line in the output (and flushes the buffer). "\\n" also ends the line and is a bit faster.'],
   x: c`
cout << "linha 1" << endl;
cout << "linha 2\n";`},
  {n: 'int double char bool string', c: 'Tipos', l: 1, k: ['int', 'double', 'char', 'bool', 'string'], s: ['Os tipos mais usados: int (inteiro), double (decimal), char (um caractere entre aspas simples), bool (true/false) e string (texto).', 'The most used types: int (integer), double (decimal), char (one character in single quotes), bool (true/false) and string (text).'],
   x: c`
int ano = 2026;
double nota = 8.5;
char turma = 'B';
bool aprovado = nota >= 7;
string curso = "EC";
cout << ano << " " << nota << " " << turma << " " << aprovado << " " << curso << endl;`},
  {n: '+ - * / %', c: 'Operadores', l: 1, k: [' % '], s: ['Operadores aritméticos. Divisão entre dois int descarta os decimais (7 / 2 dá 3); % dá o resto.', 'Arithmetic operators. Dividing two ints drops the decimals (7 / 2 gives 3); % gives the remainder.'],
   x: c`
cout << 7 / 2 << endl;
cout << 7 / 2.0 << endl;
cout << 7 % 2 << endl;`},
  {n: 'if else', c: 'Decisões', l: 1, k: ['if', 'else'], s: ['Escolhem o caminho. A condição fica entre parênteses e o bloco entre chaves; else if testa outra condição.', 'Choose the path. The condition goes in parentheses and the block in braces; else if tests another condition.'],
   x: c`
double media = 5.5;
if (media >= 7) {
    cout << "Aprovado" << endl;
} else if (media >= 4) {
    cout << "Exame" << endl;
} else {
    cout << "Reprovado" << endl;
}`},
  {n: '== != && || !', c: 'Operadores', l: 1, k: ['&&', '||', '==', '!='], s: ['Comparações e lógica: == igual, != diferente, && (e), || (ou) e ! (não).', 'Comparisons and logic: == equal, != different, && (and), || (or) and ! (not).'],
   x: c`
int idade = 19;
bool carteira = true;
cout << (idade >= 18 && carteira) << endl;
cout << (idade == 18 || !carteira) << endl;`},
  {n: 'for', c: 'Repetição', l: 1, k: ['for'], s: ['Repete com contador. Entre os parênteses vão três partes: onde começa, até quando continua e quanto muda a cada volta.', 'Repeats with a counter. Inside the parentheses go three parts: where it starts, how long it keeps going and how it changes each round.'],
   x: c`
for (int i = 1; i <= 5; i++) {
    cout << i << " x 7 = " << i * 7 << endl;
}`},
  {n: 'while', c: 'Repetição', l: 1, k: ['while'], s: ['Repete o bloco enquanto a condição for verdadeira. while (cin >> x) lê até acabar a entrada.', 'Repeats the block while the condition is true. while (cin >> x) reads until the input ends.'],
   x: c`
int n = 1;
while (n < 100) {
    n *= 3;
}
cout << n << endl;`},
  {n: 'função', c: 'Funções', l: 1, full: true, k: [], s: ['Bloco com nome, tipo de retorno e parâmetros: int dobro(int x) { return 2 * x; }. void indica que não devolve nada. Precisa vir antes de ser usada.', 'A named block with a return type and parameters: int dobro(int x) { return 2 * x; }. void means it returns nothing. It must come before it is used.'],
   x: c`
#include <iostream>
using namespace std;

int dobro(int x) {
    return 2 * x;
}

void linha() {
    cout << "----------" << endl;
}

int main() {
    linha();
    cout << dobro(21) << endl;
    linha();
}`},
  {n: 'return', c: 'Funções', l: 1, k: ['return'], s: ['Devolve um valor para quem chamou a função e termina a função na hora.', 'Gives a value back to the caller and ends the function immediately.'],
   x: c`
cout << max(3, 8) << endl;`},
  {n: 'vector', c: 'Coleções', l: 1, k: ['vector'], s: ['Lista que cresce: vector<int> v = {7, 9}; push_back coloca no fim, v[i] acessa e v.size() conta. Precisa de #include <vector>.', 'A growing list: vector<int> v = {7, 9}; push_back adds to the end, v[i] accesses and v.size() counts. Needs #include <vector>.'],
   x: c`
vector<int> notas = {7, 9};
notas.push_back(4);
cout << notas[0] << " " << notas.size() << endl;
for (int n : notas) cout << n << " ";
cout << endl;`},
  {n: '// comentário', c: 'Básico', l: 1, k: [], s: ['// comenta até o fim da linha e /* ... */ comenta um trecho. O compilador ignora os comentários.', '// comments to the end of the line and /* ... */ comments a block. The compiler ignores comments.'],
   x: c`
// isto não é compilado
cout << "isto é" << endl; /* nem isto */`},
  {n: '++ --', c: 'Operadores', l: 1, k: ['++', '--'], s: ['i++ soma 1 à variável e i-- tira 1. Muito usados no for.', 'i++ adds 1 to the variable and i-- subtracts 1. Common in for loops.'],
   x: c`
int vidas = 3;
vidas--;
vidas--;
vidas++;
cout << vidas << endl;`},
  // geral
  {n: 'getline()', c: 'Entrada', l: 2, k: ['getline('], s: ['Lê a linha inteira, com espaços, para uma string: getline(cin, s).', 'Reads the whole line, spaces included, into a string: getline(cin, s).'],
   x: c`
string nome;
getline(cin, nome);
cout << "Oi, " << nome << "!" << endl;`, input: 'Daniel Brinio'},
  {n: '+= -= *= /=', c: 'Operadores', l: 2, k: ['+=', '-=', '*=', '/='], s: ['Atalhos: x += 2 é o mesmo que x = x + 2.', 'Shortcuts: x += 2 is the same as x = x + 2.'],
   x: c`
int total = 0;
for (int preco : {10, 5, 7}) total += preco;
cout << total << endl;`},
  {n: 'long long', c: 'Tipos', l: 2, k: ['long long'], s: ['Inteiro grande (até cerca de 9 × 10¹⁸). Use quando o resultado pode passar de 2 bilhões, como em fatoriais.', 'A big integer (up to about 9 × 10¹⁸). Use it when the result may exceed 2 billion, as in factorials.'],
   x: c`
long long f = 1;
for (int i = 2; i <= 20; i++) f *= i;
cout << f << endl;`},
  {n: 'const', c: 'Tipos', l: 2, k: ['const'], s: ['Marca um valor que não pode mudar depois de criado.', 'Marks a value that cannot change after it is created.'],
   x: c`
const double PI = 3.14159;
double r = 2;
cout << PI * r * r << endl;`},
  {n: 'auto', c: 'Tipos', l: 2, k: ['auto'], s: ['Deixa o compilador descobrir o tipo pelo valor.', 'Lets the compiler work out the type from the value.'],
   x: c`
auto x = 7;
auto y = 2.5;
cout << x * y << endl;`},
  {n: 'do while', c: 'Repetição', l: 2, k: ['do'], s: ['Como o while, mas testa a condição no fim: o bloco roda pelo menos uma vez.', 'Like while, but tests the condition at the end: the block runs at least once.'],
   x: c`
int n = 10;
do {
    cout << n << endl;
    n++;
} while (n < 5);`},
  {n: 'break continue', c: 'Repetição', l: 2, k: ['break', 'continue'], s: ['break sai do laço; continue pula para a próxima volta.', 'break leaves the loop; continue jumps to the next round.'],
   x: c`
for (int n = 1; n < 10; n++) {
    if (n % 2 == 0) continue;
    if (n > 7) break;
    cout << n << " ";
}
cout << endl;`},
  {n: 'for (x : v)', c: 'Repetição', l: 2, k: [], s: ['For de intervalo: percorre todos os itens de um vector ou string sem índice.', 'Range-based for: walks every item of a vector or string without an index.'],
   x: c`
string s = "FURG";
for (char letra : s) cout << letra << "-";
cout << endl;`},
  {n: 'switch', c: 'Decisões', l: 2, k: ['switch', 'case'], s: ['Escolhe entre vários casos de um valor inteiro ou char. Cada case termina com break.', 'Chooses among several cases of an int or char value. Each case ends with break.'],
   x: c`
int dia = 3;
switch (dia) {
    case 1: cout << "domingo" << endl; break;
    case 3: cout << "terça" << endl; break;
    default: cout << "outro dia" << endl;
}`},
  {n: '.push_back() .size() .back()', c: 'Coleções', l: 2, k: ['.push_back', '.size', '.back', '.pop_back', '.empty', '.front'], s: ['Métodos do vector: push_back coloca no fim, pop_back tira o último, size conta, back e front dão o último e o primeiro, empty testa se está vazio.', 'Vector methods: push_back adds to the end, pop_back removes the last, size counts, back and front give the last and first, empty tests if it is empty.'],
   x: c`
vector<string> fila;
fila.push_back("Ana");
fila.push_back("Bia");
cout << fila.front() << " " << fila.back() << " " << fila.size() << endl;
fila.pop_back();
cout << fila.size() << endl;`},
  {n: 'sort()', c: 'Algoritmos', l: 2, k: ['sort('], s: ['Ordena um vector: sort(v.begin(), v.end()). Precisa de <algorithm>.', 'Sorts a vector: sort(v.begin(), v.end()). Needs <algorithm>.'],
   x: c`
vector<int> v = {5, 2, 9, 1};
sort(v.begin(), v.end());
for (int x : v) cout << x << " ";
cout << endl;`},
  {n: 'max() min() swap()', c: 'Algoritmos', l: 2, k: ['max(', 'min(', 'swap('], s: ['max e min devolvem o maior e o menor de dois valores; swap troca o conteúdo de duas variáveis.', 'max and min return the larger and smaller of two values; swap exchanges two variables.'],
   x: c`
int a = 3, b = 8;
cout << max(a, b) << " " << min(a, b) << endl;
swap(a, b);
cout << a << " " << b << endl;`},
  {n: 'string: .size() .substr() .find()', c: 'Textos', l: 2, k: ['.substr', '.find', '.length'], s: ['size (ou length) conta as letras, substr(i, n) pega n letras a partir de i e find diz a posição de um pedaço (ou string::npos). + junta textos.', 'size (or length) counts characters, substr(i, n) takes n characters from i and find tells where a piece is (or string::npos). + joins strings.'],
   x: c`
string s = "Rio Grande";
cout << s.size() << endl;
cout << s.substr(4, 6) << endl;
cout << s.find("Grande") << endl;
cout << s + " do Sul" << endl;`},
  {n: 'to_string() stoi()', c: 'Conversão', l: 2, k: ['to_string(', 'stoi(', 'stod('], s: ['to_string transforma número em texto; stoi e stod transformam texto em int e double.', 'to_string turns a number into text; stoi and stod turn text into int and double.'],
   x: c`
string s = "ano " + to_string(2026);
int n = stoi("42") + 1;
cout << s << " " << n << endl;`},
  {n: 'ponteiro * &', c: 'Memória', l: 2, k: ['&', '*'], s: ['&x dá o endereço de x na memória; int* p guarda um endereço; *p lê ou muda o valor que está lá.', '&x gives the memory address of x; int* p stores an address; *p reads or changes the value there.'],
   x: c`
int x = 10;
int* p = &x;
*p = 25;
cout << x << endl;`},
  {n: 'referência &', c: 'Memória', l: 2, full: true, k: [], s: ['Num parâmetro, int& x faz a função mexer na variável original em vez de numa cópia.', 'In a parameter, int& x makes the function change the original variable instead of a copy.'],
   x: c`
#include <iostream>
using namespace std;

void dobrar(int& x) {
    x *= 2;
}

int main() {
    int n = 21;
    dobrar(n);
    cout << n << endl;
}`},
  {n: 'struct', c: 'Objetos', l: 2, full: true, k: ['struct'], s: ['Junta vários dados num tipo novo: struct Aluno { string nome; double nota; };', 'Groups several pieces of data into a new type: struct Aluno { string nome; double nota; };'],
   x: c`
#include <iostream>
#include <string>
using namespace std;

struct Aluno {
    string nome;
    double nota;
};

int main() {
    Aluno a = {"Ana", 8.5};
    cout << a.nome << " " << a.nota << endl;
}`},
  {n: 'class', c: 'Objetos', l: 2, full: true, k: ['class', 'public', 'private'], s: ['Como struct, mas com partes private (só a classe mexe) e public (o resto do programa usa).', 'Like struct, but with private parts (only the class touches them) and public parts (the rest of the program uses them).'],
   x: c`
#include <iostream>
using namespace std;

class Conta {
private:
    double saldo = 0;
public:
    void depositar(double v) { if (v > 0) saldo += v; }
    double getSaldo() { return saldo; }
};

int main() {
    Conta c;
    c.depositar(100);
    c.depositar(-5);
    cout << c.getSaldo() << endl;
}`},
  {n: 'cmath: sqrt() pow() abs()', c: 'Matemática', l: 2, k: ['sqrt(', 'pow(', 'abs(', 'fabs('], s: ['sqrt é a raiz quadrada, pow(a, b) é a elevado a b e abs é o valor absoluto. Precisa de <cmath>.', 'sqrt is the square root, pow(a, b) is a to the power b and abs is the absolute value. Needs <cmath>.'],
   x: c`
cout << sqrt(2) << endl;
cout << pow(2, 10) << endl;
cout << abs(-7) << endl;`},
  {n: 'fixed setprecision()', c: 'Saída', l: 2, k: ['setprecision(', 'fixed'], s: ['Com <iomanip>, cout << fixed << setprecision(2) mostra os números com 2 casas decimais.', 'With <iomanip>, cout << fixed << setprecision(2) prints numbers with 2 decimal places.'],
   x: c`
cout << fixed << setprecision(2) << 10.0 / 3 << endl;`},
  {n: 'array int v[n]', c: 'Coleções', l: 2, k: [], s: ['Vetor de tamanho fixo, herdado do C: int v[5] tem posições de v[0] a v[4]. Na maioria dos casos, vector é mais prático.', 'Fixed-size array from C: int v[5] has slots v[0] to v[4]. In most cases vector is more practical.'],
   x: c`
int v[5] = {3, 1, 4, 1, 5};
int soma = 0;
for (int i = 0; i < 5; i++) soma += v[i];
cout << soma << endl;`},
  {n: 'condição ? a : b', c: 'Operadores', l: 2, k: [' ? '], s: ['Operador ternário: se a condição for verdadeira vale a, senão vale b.', 'Ternary operator: if the condition is true it is a, otherwise b.'],
   x: c`
int n = 7;
cout << (n % 2 == 0 ? "par" : "impar") << endl;`},
  {n: 'map', c: 'Coleções', l: 2, k: ['map<'], s: ['Guarda pares chave → valor em ordem de chave, como um dicionário. Precisa de <map>.', 'Stores key → value pairs ordered by key, like a dictionary. Needs <map>.'],
   x: c`
map<string, int> estoque;
estoque["pão"] = 3;
estoque["leite"] += 2;
for (auto [produto, qtd] : estoque) cout << produto << " " << qtd << endl;`},
 ];

 const java = [
  {n: 'public class Main', c: 'Básico', l: 1, full: true, k: ['class'], s: ['Em Java todo código mora dentro de uma classe. O arquivo Main.java precisa ter a classe Main.', 'In Java all code lives inside a class. The file Main.java must contain the class Main.'],
   x: c`
public class Main {
    public static void main(String[] args) {
        System.out.println("dentro da classe Main");
    }
}`},
  {n: 'public static void main', c: 'Básico', l: 1, full: true, k: ['main('], s: ['O método principal: o programa começa a rodar por ele. A linha é sempre igual, então vale decorar.', 'The main method: the program starts running here. The line is always the same, so it is worth memorizing.'],
   x: c`
public class Main {
    public static void main(String[] args) {
        System.out.println("começou pelo main");
    }
}`},
  {n: 'System.out.println()', c: 'Saída', l: 1, k: ['System.out.println', 'System.out.print'], s: ['Mostra na tela e quebra a linha. System.out.print mostra sem quebrar. O + junta textos e números.', 'Prints on the screen and ends the line. System.out.print prints without ending it. + joins strings and numbers.'],
   x: c`
System.out.println("Olá, Java!");
System.out.print("sem quebra... ");
System.out.println("2 + 3 = " + (2 + 3));`},
  {n: 'int double boolean char String', c: 'Tipos', l: 1, k: ['int', 'double', 'boolean', 'char', 'String'], s: ['Os tipos mais usados: int (inteiro), double (decimal), boolean (true/false), char (um caractere) e String (texto, com S maiúsculo).', 'The most used types: int (integer), double (decimal), boolean (true/false), char (one character) and String (text, capital S).'],
   x: c`
int ano = 2026;
double nota = 8.5;
boolean aprovado = nota >= 7;
char turma = 'B';
String curso = "EC";
System.out.println(ano + " " + nota + " " + aprovado + " " + turma + " " + curso);`},
  {n: 'Scanner', c: 'Entrada', l: 1, k: ['Scanner'], s: ['Lê o teclado. Precisa de import java.util.Scanner e de Scanner sc = new Scanner(System.in);', 'Reads the keyboard. Needs import java.util.Scanner and Scanner sc = new Scanner(System.in);'],
   x: c`
Scanner sc = new Scanner(System.in);
String nome = sc.next();
int idade = sc.nextInt();
System.out.println(nome + " tem " + idade + " anos");`, input: 'Daniel 19'},
  {n: '.nextInt() .nextDouble() .next() .nextLine()', c: 'Entrada', l: 1, k: ['.nextInt', '.nextDouble', '.nextLine', '.next', '.hasNextInt', '.hasNext'], s: ['Métodos do Scanner: nextInt lê um inteiro, nextDouble um decimal, next uma palavra e nextLine a linha inteira. hasNextInt e hasNext avisam se ainda tem o que ler.', 'Scanner methods: nextInt reads an int, nextDouble a decimal, next a word and nextLine the whole line. hasNextInt and hasNext tell whether there is more to read.'],
   x: c`
Scanner sc = new Scanner(System.in);
int soma = 0;
while (sc.hasNextInt()) soma += sc.nextInt();
System.out.println(soma);`, input: '4 9 7'},
  {n: '+ - * / %', c: 'Operadores', l: 1, k: [' % '], s: ['Operadores aritméticos. Dividir dois int descarta os decimais (7 / 2 dá 3); % dá o resto.', 'Arithmetic operators. Dividing two ints drops the decimals (7 / 2 gives 3); % gives the remainder.'],
   x: c`
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println(7 % 2);`},
  {n: 'if else', c: 'Decisões', l: 1, k: ['if', 'else'], s: ['Escolhem o caminho. A condição fica entre parênteses e o bloco entre chaves.', 'Choose the path. The condition goes in parentheses and the block in braces.'],
   x: c`
double media = 5.5;
if (media >= 7) {
    System.out.println("Aprovado");
} else if (media >= 4) {
    System.out.println("Exame");
} else {
    System.out.println("Reprovado");
}`},
  {n: '== != && || !', c: 'Operadores', l: 1, k: ['&&', '||', '==', '!='], s: ['Comparações e lógica. Atenção: para comparar String usa equals, não ==.', 'Comparisons and logic. Careful: to compare Strings use equals, not ==.'],
   x: c`
int idade = 19;
boolean carteira = true;
System.out.println(idade >= 18 && carteira);
System.out.println(idade == 18 || !carteira);`},
  {n: '.equals()', c: 'Textos', l: 1, k: ['.equals', '.equalsIgnoreCase'], s: ['Compara o conteúdo de duas Strings. O == compara se são o mesmo objeto e pode dar false com o mesmo texto.', 'Compares the content of two Strings. == checks whether they are the same object and can be false with the same text.'],
   x: c`
String a = "furg";
String b = new String("furg");
System.out.println(a == b);
System.out.println(a.equals(b));
System.out.println("FURG".equalsIgnoreCase(a));`},
  {n: 'for', c: 'Repetição', l: 1, k: ['for'], s: ['Repete com contador: for (int i = 0; i < n; i++). O for-each, for (int x : v), percorre todos os itens.', 'Repeats with a counter: for (int i = 0; i < n; i++). The for-each, for (int x : v), walks every item.'],
   x: c`
for (int i = 1; i <= 3; i++) {
    System.out.println(i + " x 7 = " + i * 7);
}
for (String s : new String[]{"a", "b"}) System.out.println(s);`},
  {n: 'while', c: 'Repetição', l: 1, k: ['while'], s: ['Repete enquanto a condição for verdadeira.', 'Repeats while the condition is true.'],
   x: c`
int n = 1;
while (n < 100) n *= 3;
System.out.println(n);`},
  {n: 'método static', c: 'Métodos', l: 1, full: true, k: ['static'], s: ['Função do Java: static tipo nome(parâmetros) { ... }. Chamado de dentro do main, precisa ser static.', 'A Java function: static type name(parameters) { ... }. Called from main, it must be static.'],
   x: c`
public class Main {
    static int dobro(int x) {
        return 2 * x;
    }

    public static void main(String[] args) {
        System.out.println(dobro(21));
    }
}`},
  {n: 'return', c: 'Métodos', l: 1, k: ['return'], s: ['Devolve um valor para quem chamou o método e termina o método.', 'Gives a value back to the caller and ends the method.'],
   x: c`
System.out.println(Math.max(3, 8));`},
  {n: 'array int[]', c: 'Coleções', l: 1, k: ['[]'], s: ['Vetor de tamanho fixo: int[] v = new int[5] ou int[] v = {7, 9, 4}. v.length é o tamanho e v[0] o primeiro item.', 'Fixed-size array: int[] v = new int[5] or int[] v = {7, 9, 4}. v.length is the size and v[0] the first item.'],
   x: c`
int[] notas = {7, 9, 4};
notas[2] = 10;
System.out.println(notas[0] + " " + notas.length);
for (int n : notas) System.out.print(n + " ");
System.out.println();`},
  {n: '// comentário', c: 'Básico', l: 1, k: [], s: ['// comenta até o fim da linha e /* ... */ comenta um trecho.', '// comments to the end of the line and /* ... */ comments a block.'],
   x: c`
// ignorado
System.out.println("roda"); /* também ignorado */`},
  {n: 'import', c: 'Básico', l: 1, full: true, k: ['import'], s: ['Traz classes de outros pacotes: import java.util.Scanner; ou import java.util.*; para todas de java.util.', 'Brings classes from other packages: import java.util.Scanner; or import java.util.*; for all of java.util.'],
   x: c`
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> lista = new ArrayList<>();
        lista.add("ok");
        System.out.println(lista);
    }
}`},
  // geral
  {n: 'printf() String.format()', c: 'Saída', l: 2, k: ['printf(', 'String.format('], s: ['Formata a saída: %d inteiro, %s texto, %.2f decimal com 2 casas, %n quebra de linha.', 'Formats output: %d integer, %s text, %.2f decimal with 2 places, %n new line.'],
   x: c`
String nome = "Ana";
int idade = 19;
System.out.printf("%s tem %d anos%n", nome, idade);
System.out.println(String.format("%d%%", 50));`},
  {n: 'ArrayList', c: 'Coleções', l: 2, k: ['ArrayList', '.add', '.get', '.size', '.remove', '.contains'], s: ['Lista que cresce: add coloca, get(i) lê, size() conta, remove tira e contains testa se tem. Usa tipos como Integer e String.', 'A growing list: add inserts, get(i) reads, size() counts, remove deletes and contains checks. Uses types like Integer and String.'],
   x: c`
ArrayList<String> materias = new ArrayList<>();
materias.add("Cálculo");
materias.add("Física");
materias.remove("Física");
System.out.println(materias + " " + materias.size() + " " + materias.contains("Cálculo"));`},
  {n: 'Math', c: 'Matemática', l: 2, k: ['Math.'], s: ['Funções prontas de matemática: Math.sqrt, Math.pow, Math.max, Math.min, Math.abs, Math.round, Math.PI.', 'Ready-made math functions: Math.sqrt, Math.pow, Math.max, Math.min, Math.abs, Math.round, Math.PI.'],
   x: c`
System.out.println(Math.sqrt(81));
System.out.println(Math.pow(2, 10));
System.out.println(Math.max(3, 8) + " " + Math.abs(-7));
System.out.println(Math.round(7.5));`},
  {n: 'Integer.parseInt()', c: 'Conversão', l: 2, k: ['Integer.parseInt(', 'Double.parseDouble(', 'String.valueOf('], s: ['Converte texto em número: Integer.parseInt("42"), Double.parseDouble("7.5"). String.valueOf faz o contrário.', 'Converts text to a number: Integer.parseInt("42"), Double.parseDouble("7.5"). String.valueOf does the opposite.'],
   x: c`
int n = Integer.parseInt("42") + 1;
double d = Double.parseDouble("7.5") * 2;
System.out.println(n + " " + d + " " + String.valueOf(99).length());`},
  {n: '(int) conversão', c: 'Conversão', l: 2, k: ['(int)', '(double)'], s: ['Cast: força a conversão de tipo. (int) 3.9 dá 3; (double) soma / n evita a divisão inteira.', 'Cast: forces a type conversion. (int) 3.9 gives 3; (double) sum / n avoids integer division.'],
   x: c`
System.out.println((int) 3.9);
int soma = 7, n = 2;
System.out.println((double) soma / n);`},
  {n: '.length() .charAt() .substring()', c: 'Textos', l: 2, k: ['.length', '.charAt', '.substring', '.indexOf'], s: ['length() conta as letras, charAt(i) dá a letra da posição i, substring(a, b) corta do a até antes do b e indexOf diz a posição de um pedaço.', 'length() counts characters, charAt(i) gives the character at i, substring(a, b) cuts from a to before b and indexOf tells where a piece is.'],
   x: c`
String s = "Rio Grande";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(4, 10));
System.out.println(s.indexOf("Grande"));`},
  {n: '.split() .toUpperCase() .trim()', c: 'Textos', l: 2, k: ['.split', '.toUpperCase', '.toLowerCase', '.trim', '.replace', '.contains'], s: ['split quebra o texto num array, toUpperCase e toLowerCase mudam as letras, trim tira espaços das pontas e replace troca pedaços.', 'split breaks the string into an array, toUpperCase and toLowerCase change case, trim removes spaces at both ends and replace swaps pieces.'],
   x: c`
String s = "  ana;bia;caio ";
String[] p = s.trim().split(";");
System.out.println(p.length + " " + p[1].toUpperCase());
System.out.println("feijão".replace("ã", "a"));`},
  {n: 'StringBuilder', c: 'Textos', l: 2, k: ['StringBuilder', '.append', '.reverse'], s: ['Monta textos aos poucos com append, sem criar uma String nova a cada passo. reverse() inverte.', 'Builds text piece by piece with append, without creating a new String each time. reverse() reverses it.'],
   x: c`
StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) sb.append(i);
System.out.println(sb);
System.out.println(sb.reverse());`},
  {n: 'Arrays.sort() Arrays.toString()', c: 'Coleções', l: 2, k: ['Arrays.'], s: ['Arrays.sort ordena um array e Arrays.toString mostra ele inteiro entre colchetes.', 'Arrays.sort sorts an array and Arrays.toString shows it whole in brackets.'],
   x: c`
int[] v = {5, 2, 9, 1};
Arrays.sort(v);
System.out.println(Arrays.toString(v));`},
  {n: 'Collections.sort()', c: 'Coleções', l: 2, k: ['Collections.'], s: ['Ordena uma ArrayList (Collections.reverse inverte, Collections.max acha o maior).', 'Sorts an ArrayList (Collections.reverse reverses it, Collections.max finds the largest).'],
   x: c`
ArrayList<Integer> v = new ArrayList<>(List.of(5, 2, 9));
Collections.sort(v);
System.out.println(v + " " + Collections.max(v));`},
  {n: 'HashMap', c: 'Coleções', l: 2, k: ['HashMap', '.put', '.getOrDefault', '.containsKey'], s: ['Guarda pares chave → valor: put grava, get lê, getOrDefault lê com valor padrão e containsKey testa se a chave existe.', 'Stores key → value pairs: put writes, get reads, getOrDefault reads with a default and containsKey tests whether the key exists.'],
   x: c`
HashMap<String, Integer> estoque = new HashMap<>();
estoque.put("pão", 3);
estoque.put("leite", estoque.getOrDefault("leite", 0) + 2);
System.out.println(estoque.get("pão") + " " + estoque.get("leite") + " " + estoque.containsKey("café"));`},
  {n: 'classe e objeto', c: 'Objetos', l: 2, full: true, k: ['new'], s: ['A classe é o molde com atributos e métodos; new cria um objeto a partir dela.', 'The class is the blueprint with fields and methods; new creates an object from it.'],
   x: c`
class Aluno {
    String nome;
    double nota;

    boolean aprovado() { return nota >= 7; }
}

public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno();
        a.nome = "Ana";
        a.nota = 8.5;
        System.out.println(a.nome + " " + a.aprovado());
    }
}`},
  {n: 'construtor e this', c: 'Objetos', l: 2, full: true, k: ['this'], s: ['O construtor tem o mesmo nome da classe e prepara o objeto no new. this.nome é o atributo do próprio objeto.', 'The constructor has the class name and sets up the object at new. this.nome is the object\'s own field.'],
   x: c`
class Ponto {
    int x, y;

    Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 4);
        System.out.println(p.x + p.y);
    }
}`},
  {n: 'private e getter', c: 'Objetos', l: 2, full: true, k: ['private', 'public'], s: ['private esconde o atributo: só a própria classe mexe nele. O resto do programa usa métodos como getSaldo().', 'private hides the field: only the class itself touches it. The rest of the program uses methods like getSaldo().'],
   x: c`
class Conta {
    private double saldo;

    void depositar(double v) { if (v > 0) saldo += v; }
    double getSaldo() { return saldo; }
}

public class Main {
    public static void main(String[] args) {
        Conta c = new Conta();
        c.depositar(100);
        c.depositar(-5);
        System.out.println(c.getSaldo());
    }
}`},
  {n: 'switch', c: 'Decisões', l: 2, k: ['switch', 'case'], s: ['Escolhe entre vários valores. No Java moderno: case 1 -> ... sem precisar de break.', 'Chooses among several values. In modern Java: case 1 -> ... without needing break.'],
   x: c`
int dia = 3;
String nome = switch (dia) {
    case 1 -> "domingo";
    case 3 -> "terça";
    default -> "outro dia";
};
System.out.println(nome);`},
  {n: 'break continue', c: 'Repetição', l: 2, k: ['break', 'continue'], s: ['break sai do laço; continue pula para a próxima volta.', 'break leaves the loop; continue jumps to the next round.'],
   x: c`
for (int n = 1; n < 10; n++) {
    if (n % 2 == 0) continue;
    if (n > 7) break;
    System.out.print(n + " ");
}
System.out.println();`},
  {n: 'condição ? a : b', c: 'Operadores', l: 2, k: [' ? '], s: ['Operador ternário: se a condição for verdadeira vale a, senão vale b.', 'Ternary operator: if the condition is true it is a, otherwise b.'],
   x: c`
int n = 7;
System.out.println(n % 2 == 0 ? "par" : "impar");`},
  {n: 'try catch', c: 'Erros', l: 2, k: ['try', 'catch', 'finally'], s: ['try tenta rodar um bloco; se der a exceção do catch, o programa continua pelo catch.', 'try runs a block; if the exception in catch happens, the program continues in catch.'],
   x: c`
for (String t : new String[]{"10", "dez"}) {
    try {
        System.out.println(Integer.parseInt(t) * 2);
    } catch (NumberFormatException e) {
        System.out.println(t + " não é número");
    }
}`},
  {n: 'final', c: 'Tipos', l: 2, k: ['final'], s: ['Marca uma variável que não pode mudar depois de receber valor.', 'Marks a variable that cannot change after it gets a value.'],
   x: c`
final double PI = 3.14159;
System.out.println(PI * 2 * 2);`},
  {n: '++ -- += -=', c: 'Operadores', l: 2, k: ['++', '--', '+=', '-='], s: ['i++ soma 1, i-- tira 1 e x += 2 é o mesmo que x = x + 2.', 'i++ adds 1, i-- subtracts 1 and x += 2 is the same as x = x + 2.'],
   x: c`
int vidas = 3;
vidas--;
vidas += 5;
System.out.println(vidas);`},
 ];

 const bash = [
  {n: 'pwd', c: 'Navegar', l: 1, k: ['pwd'], s: ['Mostra a pasta em que tu estás (print working directory).', 'Prints the folder you are in (print working directory).'], x: 'pwd'},
  {n: 'ls', c: 'Navegar', l: 1, k: ['ls'], s: ['Lista o que tem numa pasta (a atual, se não disser qual).', 'Lists what is in a folder (the current one if none is given).'],
   f: {'-a': ['mostra também os ocultos (que começam com .)', 'also shows hidden files (starting with .)'], '-l': ['formato longo: permissões, tamanho e data', 'long format: permissions, size and date'], '-la': ['formato longo incluindo os ocultos', 'long format including hidden files'], '-al': ['formato longo incluindo os ocultos', 'long format including hidden files']},
   x: c`
ls
ls -a
ls fotos`},
  {n: 'cd', c: 'Navegar', l: 1, k: ['cd'], s: ['Entra numa pasta. cd .. sobe uma pasta, cd ~ (ou só cd) volta para a pasta pessoal e cd - volta para a anterior.', 'Changes folder. cd .. goes up one folder, cd ~ (or just cd) returns home and cd - goes back to the previous one.'],
   x: c`
cd projetos/site
pwd
cd ..
pwd
cd
pwd`},
  {n: 'mkdir', c: 'Arquivos', l: 1, k: ['mkdir'], s: ['Cria uma pasta.', 'Creates a folder.'], f: {'-p': ['cria também as pastas do meio do caminho, sem erro se já existir', 'also creates the folders along the way, no error if it exists']},
   x: c`
mkdir aulas
mkdir -p faculdade/semestre1
ls`},
  {n: 'touch', c: 'Arquivos', l: 1, k: ['touch'], s: ['Cria um arquivo vazio (ou atualiza a data de um que já existe).', 'Creates an empty file (or updates the date of an existing one).'],
   x: c`
touch anotacoes.txt
ls *.txt`},
  {n: 'cp', c: 'Arquivos', l: 1, k: ['cp'], s: ['Copia um arquivo: cp origem destino.', 'Copies a file: cp source destination.'], f: {'-r': ['copia pastas inteiras, com tudo dentro', 'copies whole folders, with everything inside']},
   x: c`
cp notas.txt notas-copia.txt
cp -r projetos backup
ls`},
  {n: 'mv', c: 'Arquivos', l: 1, k: ['mv'], s: ['Move ou renomeia: mv origem destino.', 'Moves or renames: mv source destination.'],
   x: c`
mv notas.txt notas-2026.txt
mv frutas.txt docs/
ls
ls docs`},
  {n: 'rm', c: 'Arquivos', l: 1, k: ['rm'], s: ['Apaga arquivos. No terminal não tem lixeira: o que o rm apaga some de vez.', 'Deletes files. The terminal has no trash: what rm deletes is gone for good.'], f: {'-r': ['apaga pastas com tudo dentro', 'deletes folders with everything inside'], '-f': ['não pergunta e não reclama se não existir', 'does not ask and does not complain if missing'], '-rf': ['apaga pastas com tudo dentro, sem perguntar', 'deletes folders with everything inside, without asking']},
   x: c`
rm log.txt
rm -r fotos
ls`},
  {n: 'cat', c: 'Ler', l: 1, k: ['cat'], s: ['Mostra o conteúdo de um arquivo (ou junta vários).', 'Prints the contents of a file (or joins several).'], f: {'-n': ['numera as linhas', 'numbers the lines']},
   x: c`
cat notas.txt
cat -n frutas.txt`},
  {n: 'echo', c: 'Saída', l: 1, k: ['echo'], s: ['Mostra um texto. Entre aspas duplas as variáveis são trocadas pelo valor.', 'Prints text. Inside double quotes variables are replaced by their values.'], f: {'-n': ['não quebra a linha no fim', 'does not end the line'], '-e': ['entende \\n e \\t dentro do texto', 'understands \\n and \\t in the text']},
   x: c`
echo "Olá, terminal!"
echo "usuário: $USER"
echo -e "a\tb"`},
  {n: 'head tail', c: 'Ler', l: 1, k: ['head', 'tail'], s: ['head mostra o começo de um arquivo e tail o fim (10 linhas por padrão).', 'head shows the start of a file and tail the end (10 lines by default).'], f: {'-n': ['quantas linhas mostrar', 'how many lines to show']},
   x: c`
head -n 2 log.txt
tail -n 1 log.txt`},
  {n: 'grep', c: 'Filtrar', l: 1, k: ['grep'], s: ['Mostra só as linhas que contêm um texto.', 'Shows only the lines that contain some text.'],
   f: {'-i': ['ignora maiúsculas e minúsculas', 'ignores case'], '-v': ['inverte: mostra as linhas que NÃO têm o texto', 'inverts: shows lines that do NOT contain the text'], '-c': ['conta as linhas em vez de mostrar', 'counts the lines instead of printing them'], '-n': ['mostra o número de cada linha', 'shows the line numbers'], '-r': ['procura em todos os arquivos das pastas', 'searches every file in the folders'], '-l': ['mostra só o nome dos arquivos que têm o texto', 'shows only the names of matching files']},
   x: c`
grep ERRO log.txt
grep -c INFO log.txt
grep -i "backup" log.txt`},
  {n: '| pipe', c: 'Encadear', l: 1, k: ['|'], s: ['Liga comandos: a saída do comando da esquerda vira a entrada do da direita.', 'Chains commands: the output of the command on the left becomes the input of the one on the right.'],
   x: c`
grep ERRO log.txt | wc -l
cat frutas.txt | sort | uniq`},
  {n: '> >>', c: 'Redirecionar', l: 1, k: ['>>', '>'], s: ['> grava a saída num arquivo (apagando o que tinha); >> acrescenta no fim.', '> writes the output into a file (erasing what was there); >> appends to the end.'],
   x: c`
echo "segunda: cálculo" > agenda.txt
echo "terça: academia" >> agenda.txt
cat agenda.txt`},
  {n: 'chmod', c: 'Permissões', l: 1, k: ['chmod'], s: ['Muda as permissões de um arquivo. chmod +x deixa executar como programa.', 'Changes a file\'s permissions. chmod +x makes it runnable as a program.'], f: {'+x': ['dá permissão de execução', 'adds execute permission'], '-x': ['tira a permissão de execução', 'removes execute permission']},
   x: c`
echo 'echo "oi do script"' > oi.sh
chmod +x oi.sh
./oi.sh`},
  {n: './script.sh', c: 'Scripts', l: 1, k: ['./'], s: ['Roda um programa ou script da pasta atual. O ./ diz "este arquivo aqui". Precisa de permissão de execução.', 'Runs a program or script from the current folder. The ./ means "this file here". It needs execute permission.'],
   x: c`
echo 'echo rodou' > teste.sh
chmod +x teste.sh
./teste.sh`},
  {n: 'variável=valor', c: 'Variáveis', l: 1, k: [], s: ['Cria uma variável, sem espaços em volta do =. $nome usa o valor.', 'Creates a variable, with no spaces around =. $name uses the value.'],
   x: c`
curso="Engenharia"
ano=2027
echo "$curso em $ano"`},
  {n: 'clear', c: 'Básico', l: 1, k: ['clear'], s: ['Limpa a tela do terminal (Ctrl + L faz o mesmo).', 'Clears the terminal screen (Ctrl + L does the same).'], x: 'clear'},
  {n: 'help man', c: 'Básico', l: 1, k: ['help', 'man'], s: ['Mostram ajuda. No terminal do site, help lista os comandos; num Linux de verdade, man comando abre o manual completo.', 'Show help. In the site terminal, help lists the commands; on a real Linux, man command opens the full manual.'], x: 'help'},
  // geral
  {n: 'wc', c: 'Ler', l: 2, k: ['wc'], s: ['Conta linhas, palavras e bytes.', 'Counts lines, words and bytes.'], f: {'-l': ['só as linhas', 'lines only'], '-w': ['só as palavras', 'words only'], '-c': ['só os bytes', 'bytes only']},
   x: c`
wc notas.txt
wc -l < log.txt`},
  {n: 'sort', c: 'Filtrar', l: 2, k: ['sort'], s: ['Ordena as linhas.', 'Sorts the lines.'], f: {'-n': ['ordena como número', 'sorts as numbers'], '-r': ['ordem inversa', 'reverse order'], '-nr': ['números do maior para o menor', 'numbers from largest to smallest'], '-k2': ['ordena pela 2ª coluna', 'sorts by the 2nd column'], '-k': ['escolhe a coluna usada para ordenar', 'picks the column used to sort']},
   x: c`
sort frutas.txt
sort -k2 -n notas.txt`},
  {n: 'uniq', c: 'Filtrar', l: 2, k: ['uniq'], s: ['Junta linhas repetidas que estão lado a lado (por isso vem depois do sort).', 'Merges repeated lines that are next to each other (that is why it comes after sort).'], f: {'-c': ['conta quantas vezes cada linha aparece', 'counts how many times each line appears']},
   x: c`
sort frutas.txt | uniq -c`},
  {n: 'cut', c: 'Filtrar', l: 2, k: ['cut'], s: ['Corta colunas de cada linha.', 'Cuts columns out of each line.'], f: {'-d': ['define o separador das colunas', 'sets the column separator'], '-f': ['quais colunas pegar', 'which columns to keep']},
   x: c`
cut -d " " -f 1 notas.txt`},
  {n: 'tr', c: 'Filtrar', l: 2, k: ['tr'], s: ['Troca ou apaga caracteres: tr a-z A-Z põe em maiúsculas.', 'Translates or deletes characters: tr a-z A-Z makes it uppercase.'], f: {'-d': ['apaga os caracteres indicados', 'deletes the given characters']},
   x: c`
echo "rio grande" | tr a-z A-Z
echo "1-2-3" | tr -d "-"`},
  {n: 'tee', c: 'Redirecionar', l: 2, k: ['tee'], s: ['Mostra na tela e grava num arquivo ao mesmo tempo.', 'Prints on screen and writes a file at the same time.'], f: {'-a': ['acrescenta em vez de apagar o arquivo', 'appends instead of erasing the file']},
   x: c`
grep ERRO log.txt | tee erros.txt
cat erros.txt`},
  {n: 'find', c: 'Navegar', l: 2, k: ['find'], s: ['Procura arquivos e pastas a partir de uma pasta.', 'Searches for files and folders starting from a folder.'], f: {'-name': ['pelo nome (aceita *)', 'by name (accepts *)'], '-type': ['f para arquivos, d para pastas', 'f for files, d for folders']},
   x: c`
find . -name "*.txt"
find projetos -type f`},
  {n: '< 2> /dev/null', c: 'Redirecionar', l: 2, k: ['2>', '<', '/dev/null'], s: ['< usa um arquivo como entrada; 2> manda os erros para um arquivo; /dev/null é um ralo que descarta tudo.', '< uses a file as input; 2> sends errors to a file; /dev/null is a drain that discards everything.'],
   x: c`
wc -l < notas.txt
ls nada 2> erros.txt
cat erros.txt
ls nada 2> /dev/null`},
  {n: '$( )', c: 'Variáveis', l: 2, k: ['$('], s: ['Substituição de comando: roda o comando e coloca a saída dele no lugar.', 'Command substitution: runs the command and puts its output in place.'],
   x: c`
total=$(wc -l < notas.txt)
echo "A turma tem $total alunos"`},
  {n: '$(( ))', c: 'Variáveis', l: 2, k: ['$(('], s: ['Faz contas com inteiros: $((2 + 3 * 4)).', 'Does integer math: $((2 + 3 * 4)).'],
   x: c`
a=7
echo $((a * 2 + 1))
echo $((17 / 5)) $((17 % 5))`},
  {n: 'read', c: 'Entrada', l: 2, k: ['read'], s: ['Lê uma linha digitada e guarda numa variável. while read linha lê um arquivo linha por linha.', 'Reads a typed line into a variable. while read line reads a file line by line.'],
   x: c`
read nome
echo "Oi, $nome!"`, input: 'Daniel'},
  {n: 'if [ ]', c: 'Scripts', l: 2, k: ['if', 'then', 'else', 'elif', 'fi'], s: ['Decide com um teste entre colchetes (com espaços dentro): if [ condição ]; then ... fi.', 'Decides with a test in brackets (with spaces inside): if [ condition ]; then ... fi.'],
   x: c`
if [ -d fotos ]; then
  echo "tem a pasta fotos"
else
  echo "não tem"
fi`},
  {n: 'testes -f -d -eq -gt', c: 'Scripts', l: 2, k: ['-eq', '-gt', '-lt', '-ge', '-le', '-ne', '-f', '-d', '-z'], s: ['Dentro de [ ]: -f arquivo existe, -d pasta existe, -z texto vazio, = textos iguais, e para números -eq (igual), -ne, -gt (maior), -lt (menor), -ge, -le.', 'Inside [ ]: -f file exists, -d folder exists, -z empty string, = equal strings, and for numbers -eq (equal), -ne, -gt (greater), -lt (less), -ge, -le.'],
   x: c`
n=7
if [ $n -gt 5 ]; then echo "maior que 5"; fi
[ -f notas.txt ] && echo "notas.txt existe"`},
  {n: 'for', c: 'Scripts', l: 2, k: ['for', 'do', 'done'], s: ['Repete para cada item: for x in lista; do ... done.', 'Repeats for each item: for x in list; do ... done.'],
   x: c`
for f in *.txt; do
  echo "$f: $(wc -l < $f) linhas"
done`},
  {n: 'while', c: 'Scripts', l: 2, k: ['while', 'until'], s: ['Repete enquanto a condição der certo: while [ ... ]; do ... done. until repete até ela dar certo.', 'Repeats while the condition succeeds: while [ ... ]; do ... done. until repeats until it succeeds.'],
   x: c`
n=1
while [ $n -le 3 ]; do
  echo "volta $n"
  n=$((n + 1))
done`},
  {n: 'seq', c: 'Scripts', l: 2, k: ['seq'], s: ['Gera uma sequência de números: seq 5, seq 2 10, seq 0 5 20.', 'Generates a sequence of numbers: seq 5, seq 2 10, seq 0 5 20.'],
   x: c`
seq 3
seq 0 5 20`},
  {n: '&& ||', c: 'Encadear', l: 2, k: ['&&', '||'], s: ['a && b roda b só se a der certo; a || b roda b só se a falhar.', 'a && b runs b only if a succeeds; a || b runs b only if a fails.'],
   x: c`
mkdir teste && echo "criei"
cd nada 2> /dev/null || echo "não existe"`},
  {n: '#!/bin/bash', c: 'Scripts', l: 2, k: ['#!'], s: ['Shebang: a primeira linha do script diz qual programa vai rodar o arquivo.', 'Shebang: the first line of a script says which program runs the file.'],
   x: c`
echo '#!/bin/bash' > ola.sh
echo 'echo "Olá do script"' >> ola.sh
chmod +x ola.sh
./ola.sh`},
  {n: '~ . .. * ?', c: 'Navegar', l: 2, k: ['~', '..', '*'], s: ['~ é a pasta pessoal, . a pasta atual, .. a de cima. * casa com qualquer texto e ? com uma letra.', '~ is the home folder, . the current folder, .. the one above. * matches any text and ? one character.'],
   x: c`
ls ~/fotos
ls *.txt
ls ?ota*`},
  {n: 'rmdir', c: 'Arquivos', l: 2, k: ['rmdir'], s: ['Apaga uma pasta vazia.', 'Deletes an empty folder.'],
   x: c`
mkdir vazia
rmdir vazia
ls`},
  {n: 'history', c: 'Básico', l: 2, k: ['history'], s: ['Lista os comandos que tu já digitou. A seta ↑ traz o último.', 'Lists the commands you typed. The ↑ arrow brings back the last one.'], x: 'history'},
  {n: 'whoami hostname date', c: 'Básico', l: 2, k: ['whoami', 'hostname', 'date'], s: ['whoami diz o usuário, hostname o nome da máquina e date a data e a hora.', 'whoami tells the user, hostname the machine name and date the date and time.'],
   x: c`
whoami
hostname`},
  {n: 'basename dirname', c: 'Navegar', l: 2, k: ['basename', 'dirname'], s: ['basename tira a pasta de um caminho e deixa o nome do arquivo; dirname faz o contrário.', 'basename strips the folder from a path, leaving the file name; dirname does the opposite.'],
   x: c`
basename /home/daniel/fotos/praia.jpg
dirname /home/daniel/fotos/praia.jpg`},
  {n: 'export', c: 'Variáveis', l: 2, k: ['export'], s: ['Deixa a variável disponível para os scripts e programas que este terminal abrir.', 'Makes the variable available to the scripts and programs this terminal starts.'],
   x: c`
export CIDADE="Rio Grande"
echo 'echo "moro em $CIDADE"' > c.sh
bash c.sh`},
  {n: 'sleep', c: 'Básico', l: 2, k: ['sleep'], s: ['Espera alguns segundos antes de seguir.', 'Waits a few seconds before going on.'], x: c`
echo "espera..."
sleep 1
echo "pronto"`},
  {n: 'which', c: 'Básico', l: 2, k: ['which'], s: ['Diz onde fica o programa de um comando.', 'Tells where a command\'s program lives.'], x: 'which ls'},
  {n: 'exit $?', c: 'Scripts', l: 2, k: ['exit', '$?'], s: ['Todo comando termina com um código: 0 é sucesso e outro número é erro. $? mostra o código do último comando; exit encerra o script com um código.', 'Every command ends with a status: 0 is success and any other number is an error. $? shows the last status; exit ends a script with a status.'],
   x: c`
ls notas.txt
echo $?
ls nada 2> /dev/null
echo $?`},
  {n: 'sed', c: 'Texto', l: 2, k: ['sed'], s: ['Edita texto linha por linha: troca palavras (s/velho/novo/), apaga linhas (/padrão/d) e mostra só algumas (-n \'3p\'). Sem -i, o arquivo não muda.', 'Edits text line by line: replaces words (s/old/new/), deletes lines (/pattern/d) and prints only some (-n \'3p\'). Without -i, the file does not change.'],
   f: {'-n': ['só mostra o que o comando mandar imprimir com p', 'prints only what the script prints with p'], '-i': ['muda o próprio arquivo', 'edits the file itself'], '-E': ['expressões regulares estendidas', 'extended regular expressions']},
   x: c`
sed 's/ERRO/FALHA/' log.txt
sed '/INFO/d' log.txt
sed -n '2p' notas.txt`},
  {n: 'awk', c: 'Texto', l: 2, k: ['awk'], s: ['Lê cada linha separando as colunas em $1, $2… Filtra (\'$2 >= 7\'), mostra colunas ({print $1}) e soma valores, com o bloco END rodando no fim.', 'Reads each line splitting the columns into $1, $2… Filters (\'$2 >= 7\'), prints columns ({print $1}) and adds values, with the END block running at the end.'],
   f: {'-F': ['escolhe o separador de colunas (-F, para CSV)', 'picks the column separator (-F, for CSV)'], '-F,': ['colunas separadas por vírgula', 'comma-separated columns'], '-v': ['cria uma variável antes de começar', 'creates a variable before starting']},
   x: c`
awk '{print $1}' notas.txt
awk '$2 >= 7 {print $1}' notas.txt
awk '{s += $2} END {print s / NR}' notas.txt`},
  {n: 'função()', c: 'Scripts', l: 2, k: ['local', 'return'], s: ['nome() { ...; } cria um comando novo. Dentro, $1, $2 e $# são os argumentos; local cria variáveis só da função; return dá o código de saída (para devolver um valor, usa echo e $(nome)).', 'name() { ...; } creates a new command. Inside, $1, $2 and $# are the arguments; local creates function-only variables; return gives the exit status (to return a value, use echo and $(name)).'],
   x: c`
dobro() {
  local r=$(( $1 * 2 ))
  echo $r
}
dobro 4
x=$(dobro 21)
echo "x vale $x"`},
  {n: '$1 $# $@', c: 'Scripts', l: 2, k: ['shift'], s: ['Argumentos de um script ou função: $1 é o primeiro, $2 o segundo, $# a quantidade e "$@" todos eles. shift descarta o $1 e anda a fila.', 'Arguments of a script or function: $1 is the first, $2 the second, $# the count and "$@" all of them. shift drops $1 and moves the queue.'],
   x: c`
mostrar() {
  echo "vieram $#: $@"
  echo "primeiro: $1"
  shift
  echo "depois do shift: $1"
}
mostrar ana bia caio`},
  {n: 'case', c: 'Scripts', l: 2, k: ['case', 'esac', ';;'], s: ['Compara um texto com padrões e roda o primeiro que combinar. Cada opção termina em ;; e *) pega o resto.', 'Compares a text with patterns and runs the first match. Each option ends with ;; and *) catches the rest.'],
   x: c`
f=foto.jpg
case $f in
  *.jpg|*.png) echo "imagem" ;;
  *.txt) echo "texto" ;;
  *) echo "outro" ;;
esac`},
  {n: '[[ ]]', c: 'Scripts', l: 2, k: ['[['], s: ['Teste melhorado: aceita && e || dentro, coringas (== *.txt) e expressões regulares (=~).', 'Improved test: accepts && and || inside, wildcards (== *.txt) and regular expressions (=~).'],
   x: c`
f=notas.txt
[[ $f == *.txt && -f $f ]] && echo "é um arquivo de texto"
[[ "furg2027" =~ [0-9] ]] && echo "tem número"`},
  {n: '(( ))', c: 'Scripts', l: 2, k: ['(('], s: ['Contas e testes numéricos sem $ nas variáveis: (( x > 5 )), (( x++ )), (( total += n )). Também serve de contador no for (( i=1; i<=5; i++ )).', 'Arithmetic and numeric tests without $ on variables: (( x > 5 )), (( x++ )), (( total += n )). Also the counter in for (( i=1; i<=5; i++ )).'],
   x: c`
x=4
(( x++ ))
(( x > 3 )) && echo "x = $x"
for (( i = 1; i <= 3; i++ )); do echo "volta $i"; done`},
  {n: "<<'FIM'", c: 'Scripts', l: 2, k: ['<<'], s: ['Heredoc: usa as linhas seguintes, até a palavra de fim, como entrada. Com cat > arquivo, escreve um arquivo de várias linhas de uma vez.', 'Heredoc: uses the following lines, up to the end word, as input. With cat > file, it writes a multi-line file at once.'],
   x: c`
cat > oi.sh <<'FIM'
#!/bin/bash
echo "oi, $1"
FIM
chmod +x oi.sh
./oi.sh Ana`},
 ];
 // Programa completo que roda o exemplo: em C++ e Java o trecho vai dentro do main.
 const indent = (code, n) => code.split('\n').map(l => l ? ' '.repeat(n) + l : l).join('\n');
 function program(lang, e) {
  if (e.full || lang === 'python' || lang === 'bash') return e.x;
  if (lang === 'cpp') return `#include <iostream>\n#include <iomanip>\n#include <string>\n#include <vector>\n#include <map>\n#include <cmath>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n${indent(e.x, 4)}\n}`;
  return `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n${indent(e.x, 8)}\n    }\n}`;
 }
 globalThis.FURG_PROG_DICT = {python, cpp, java, bash, program};
})();
