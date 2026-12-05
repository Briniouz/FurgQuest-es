'use strict';
/* Trilha C++ da Área 5. Textos em [português, inglês]; código igual nos dois idiomas.
   Testes: {n: rótulo, in: entrada, has: texto na saída, last: fim da última linha, lines, eq, src, nosrc}. */
(() => {
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 const track = {id: 'cpp', lang: 'cpp', name: 'C++', icon: 'C++',
  title: ['C++ do zero', 'C++ from scratch'],
  sub: ['A linguagem por trás de jogos, sistemas e engenharia. O código é compilado de verdade, com o GCC.', 'The language behind games, systems and engineering. Your code is really compiled with GCC.'],
  modules: [
  {id: 'cpp-m1', title: ['Fundamentos', 'Fundamentals'], lessons: [
   {id: 'cpp-ola', title: ['Olá, C++', 'Hello, C++'],
    lead: ['Em C++ o código é traduzido inteiro para linguagem de máquina antes de rodar. Essa tradução se chama compilação.', 'In C++ the whole program is translated into machine code before it runs. That translation is called compiling.'],
    blocks: [
     {t: ['Todo programa começa em main(). #include <iostream> traz a parte da biblioteca que escreve na tela, e cout << manda o texto para lá. Cada instrução termina com ponto e vírgula.', 'Every program starts at main(). #include <iostream> brings in the library part that writes to the screen, and cout << sends text there. Every statement ends with a semicolon.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    cout << "Olá, mundo!" << endl;
    cout << "2 + 3 = " << 2 + 3 << endl;
    return 0;
}`},
     {t: ['endl (ou "\\n") quebra a linha. Dá para encadear vários << na mesma linha. using namespace std evita escrever std::cout toda vez.', 'endl (or "\\n") ends the line. You can chain several << in one statement. using namespace std saves you from writing std::cout every time.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    cout << "Linha 1\n";
    cout << "Linha " << 2 << "\n";
    cout << "Sem quebra... ";
    cout << "continua aqui" << endl;
}`},
     {t: ['Quando o código tem erro de escrita, o compilador nem gera o programa: ele mostra o erro com o número da linha. Aqui no site, o código é compilado num servidor (Compiler Explorer) e o resultado volta em segundos.', 'When the code has a typo, the compiler does not even build the program: it shows the error with the line number. Here, your code is compiled on a server (Compiler Explorer) and the result comes back in seconds.']},
    ],
    map: {center: ['Olá, C++', 'Hello, C++'], branches: [
     [['Estrutura', 'Structure'], ['#include <iostream>', 'int main() { }']],
     [['Mostrar', 'Print'], ['cout << valor', ['endl quebra a linha', 'endl ends the line']]],
     [['Regras', 'Rules'], [['; no fim', '; at the end'], ['maiúsculas contam', 'case matters']]],
     [['Compilar', 'Compile'], [['vira código de máquina', 'becomes machine code'], ['erro antes de rodar', 'errors before running']]],
    ]},
    exercises: [
     {id: 'cpp-ola-1', title: ['Primeiro programa', 'First program'], prompt: ['Mostra a frase Olá, C++! na tela.', 'Print the sentence Olá, C++! on the screen.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    // escreve aqui
    return 0;
}`, tests: [{n: ['Mostra “Olá, C++!”', 'Prints “Olá, C++!”'], has: 'Olá, C++!'}],
      hint: ['cout << "Olá, C++!" << endl;', 'cout << "Olá, C++!" << endl;'], solution: c`
#include <iostream>
using namespace std;

int main() {
    cout << "Olá, C++!" << endl;
    return 0;
}`},
     {id: 'cpp-ola-2', title: ['Conserta o erro', 'Fix the error'], prompt: ['Este código não compila. Roda, lê o erro e corrige.', 'This code does not compile. Run it, read the error and fix it.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    cout << "Compilou!" << endl
    cout << "Agora roda." << endl;
    return 0;
}`, tests: [{n: ['Mostra as duas linhas', 'Prints both lines'], has: ['Compilou!', 'Agora roda.']}],
      hint: ['Falta ponto e vírgula no fim da primeira linha de cout.', 'The first cout line is missing a semicolon.'], solution: c`
#include <iostream>
using namespace std;

int main() {
    cout << "Compilou!" << endl;
    cout << "Agora roda." << endl;
    return 0;
}`},
    ]},

   {id: 'cpp-variaveis', title: ['Variáveis, tipos e cin', 'Variables, types and cin'],
    lead: ['Em C++ toda variável tem um tipo declarado, e ele não muda depois.', 'In C++ every variable has a declared type, and it never changes.'],
    blocks: [
     {t: ['int guarda inteiros, double guarda números com casas decimais, string guarda texto, char um caractere e bool verdadeiro ou falso.', 'int holds whole numbers, double holds decimals, string holds text, char one character and bool true or false.']},
     {code: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    int ano = 2026;
    double nota = 8.5;
    string cidade = "Rio Grande";
    bool aprovado = true;
    cout << cidade << " " << ano << " " << nota << " " << aprovado << endl;
}`},
     {t: ['cin >> lê da entrada e guarda na variável. Divisão entre dois int descarta a parte decimal: 7 / 2 dá 3. Para obter 3.5, um dos lados precisa ser double.', 'cin >> reads input into a variable. Dividing two ints drops the decimal part: 7 / 2 is 3. To get 3.5, one side must be a double.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << "soma: " << a + b << endl;
    cout << "divisão inteira: " << a / b << endl;
    cout << "divisão real: " << (double) a / b << endl;
}`, input: '7 2'},
    ],
    map: {center: ['Tipos', 'Types'], branches: [
     [['Números', 'Numbers'], [['int: inteiro', 'int: whole'], ['double: decimal', 'double: decimal']]],
     [['Texto e lógica', 'Text and logic'], ['string, char', 'bool']],
     [['Ler', 'Read'], ['cin >> x', ['espaço ou linha separa', 'space or newline separates']]],
     [['Cuidado', 'Careful'], [['7 / 2 dá 3', '7 / 2 gives 3'], '(double) a / b']],
    ]},
    exercises: [
     {id: 'cpp-var-1', title: ['Soma de dois números', 'Sum of two numbers'], prompt: ['Lê dois inteiros e mostra a soma.', 'Read two integers and print their sum.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int a, b;
    // lê a e b e mostra a soma
}`, input: '4 9', tests: [{n: '4 9 → 13', in: '4 9', last: '13'}, {n: '-5 20 → 15', in: '-5 20', last: '15'}],
      hint: ['cin >> a >> b; e depois cout << a + b << endl;', 'cin >> a >> b; then cout << a + b << endl;'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
}`},
     {id: 'cpp-var-2', title: ['Média real', 'Real average'], prompt: ['Lê duas notas inteiras e mostra a média com casas decimais (7 e 8 dão 7.5).', 'Read two integer grades and print the average with decimals (7 and 8 give 7.5).'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int n1, n2;
    cin >> n1 >> n2;
    cout << (n1 + n2) / 2 << endl;
}`, input: '7 8', tests: [{n: '7 8 → 7.5', in: '7 8', last: '7.5'}, {n: '9 10 → 9.5', in: '9 10', last: '9.5'}],
      hint: ['(n1 + n2) / 2 é divisão inteira. Usa 2.0 ou converte para double.', '(n1 + n2) / 2 is integer division. Use 2.0 or convert to double.'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int n1, n2;
    cin >> n1 >> n2;
    cout << (n1 + n2) / 2.0 << endl;
}`},
    ]},

   {id: 'cpp-condicoes', title: ['Condições', 'Conditions'],
    lead: ['if escolhe um caminho; as chaves { } marcam o que pertence a ele.', 'if picks a path; braces { } mark what belongs to it.'],
    blocks: [
     {t: ['A condição vai entre parênteses. Comparações: == igual, != diferente, < > <= >=. && é “e”, || é “ou” e ! é “não”.', 'The condition goes inside parentheses. Comparisons: == equal, != not equal, < > <= >=. && means “and”, || means “or” and ! means “not”.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    double media;
    cin >> media;
    if (media >= 7) {
        cout << "Aprovado" << endl;
    } else if (media >= 4) {
        cout << "Exame" << endl;
    } else {
        cout << "Reprovado" << endl;
    }
}`, input: '5.5'},
     {t: ['Cuidado com = e ==: um sinal guarda, dois comparam. if (x = 5) compila, mas guarda 5 em x e sempre entra no bloco.', 'Watch out for = and ==: one stores, two compare. if (x = 5) compiles, but it stores 5 in x and always runs the block.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    int idade = 17;
    bool autorizado = true;
    if (idade >= 18 || autorizado) cout << "Pode ir" << endl;
    if (idade % 2 != 0) cout << "Idade ímpar" << endl;
}`},
    ],
    map: {center: ['if / else', 'if / else'], branches: [
     [['Estrutura', 'Structure'], ['if (cond) { }', 'else if, else']],
     [['Comparar', 'Compare'], ['== !=', '< > <= >=']],
     [['Combinar', 'Combine'], [['&& e', '&& and'], ['|| ou', '|| or'], ['! não', '! not']]],
     [['Armadilha', 'Trap'], [['= guarda', '= stores'], ['== compara', '== compares']]],
    ]},
    exercises: [
     {id: 'cpp-cond-1', title: ['Par ou ímpar', 'Even or odd'], prompt: ['Lê um inteiro e mostra par ou impar.', 'Read an integer and print par or impar.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
}`, input: '7', tests: [{n: '7 → impar', in: '7', last: 'impar'}, {n: '10 → par', in: '10', last: 'par'}, {n: '0 → par', in: '0', last: 'par'}],
      hint: ['if (n % 2 == 0)', 'if (n % 2 == 0)'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "par" << endl;
    else cout << "impar" << endl;
}`},
     {id: 'cpp-cond-2', title: ['Ano bissexto', 'Leap year'], prompt: ['Lê um ano e mostra bissexto ou comum. É bissexto se for divisível por 4 e não por 100, ou se for divisível por 400.', 'Read a year and print bissexto or comum. It is a leap year if divisible by 4 and not by 100, or divisible by 400.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int ano;
    cin >> ano;
}`, input: '2024', tests: [{n: '2024 → bissexto', in: '2024', last: 'bissexto'}, {n: '1900 → comum', in: '1900', last: 'comum'}, {n: '2000 → bissexto', in: '2000', last: 'bissexto'}, {n: '2026 → comum', in: '2026', last: 'comum'}],
      hint: ['(ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0', '(ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int ano;
    cin >> ano;
    if ((ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0) cout << "bissexto" << endl;
    else cout << "comum" << endl;
}`},
    ]},

   {id: 'cpp-lacos', title: ['Laços: for e while', 'Loops: for and while'],
    lead: ['O for junta, numa linha só, começo, condição e passo do laço.', 'A for loop puts start, condition and step on a single line.'],
    blocks: [
     {t: ['for (início; condição; passo): i++ soma 1 em i. O laço roda enquanto a condição for verdadeira.', 'for (start; condition; step): i++ adds 1 to i. The loop runs while the condition is true.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " x 3 = " << i * 3 << endl;
    }
}`},
     {t: ['while repete enquanto a condição for verdadeira e serve quando não dá para saber quantas voltas serão. Ler números até acabar a entrada é um caso clássico: while (cin >> x).', 'while repeats as long as the condition holds and fits when you cannot know how many rounds there will be. Reading numbers until the input ends is the classic case: while (cin >> x).']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    int x, soma = 0, quantos = 0;
    while (cin >> x) {
        soma += x;
        quantos++;
    }
    cout << quantos << " números, soma " << soma << endl;
}`, input: '4 8 15 16 23 42'},
    ],
    map: {center: ['Laços', 'Loops'], branches: [
     [['for', 'for'], ['for (int i = 0; i < n; i++)', ['sabe quantas voltas', 'known count']]],
     [['while', 'while'], ['while (cond) { }', ['depende da condição', 'depends on a condition']]],
     [['Atalhos', 'Shortcuts'], ['i++  i--', 'soma += x']],
     [['Ler tudo', 'Read all'], ['while (cin >> x)']],
    ]},
    exercises: [
     {id: 'cpp-laco-1', title: ['Soma de 1 a n', 'Sum from 1 to n'], prompt: ['Lê n e mostra 1 + 2 + ... + n.', 'Read n and print 1 + 2 + ... + n.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
}`, input: '100', tests: [{n: '100 → 5050', in: '100', last: '5050'}, {n: '1 → 1', in: '1', last: '1'}, {n: ['Usa um laço', 'Uses a loop'], in: '3', src: 'for'}],
      hint: ['int soma = 0; for (int i = 1; i <= n; i++) soma += i;', 'int soma = 0; for (int i = 1; i <= n; i++) soma += i;'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int soma = 0;
    for (int i = 1; i <= n; i++) soma += i;
    cout << soma << endl;
}`},
     {id: 'cpp-laco-2', title: ['Maior da lista', 'Largest in the list'], prompt: ['Lê números até acabar a entrada e mostra o maior.', 'Read numbers until the input ends and print the largest.'],
      starter: c`
#include <iostream>
using namespace std;

int main() {
    int x;
}`, input: '12 45 7 30', tests: [{n: '12 45 7 30 → 45', in: '12 45 7 30', last: '45'}, {n: '-8 -3 -20 → -3', in: '-8 -3 -20', last: '-3'}],
      hint: ['Lê o primeiro antes do laço e guarda como maior; depois compara cada novo número.', 'Read the first number before the loop as the largest; then compare each new one.'], solution: c`
#include <iostream>
using namespace std;

int main() {
    int x, maior;
    cin >> maior;
    while (cin >> x) {
        if (x > maior) maior = x;
    }
    cout << maior << endl;
}`},
    ]},
  ]},
  {id: 'cpp-m2', title: ['Organizando e memória', 'Organizing and memory'], lessons: [
   {id: 'cpp-funcoes', title: ['Funções', 'Functions'],
    lead: ['Em C++ a função declara o tipo que devolve e o tipo de cada parâmetro.', 'In C++ a function declares the type it returns and the type of each parameter.'],
    blocks: [
     {t: ['tipo nome(parâmetros) { ... return valor; }. void indica que a função não devolve nada. A função precisa ser declarada antes de ser usada no código.', 'type name(parameters) { ... return value; }. void means the function returns nothing. The function must be declared before it is used.']},
     {code: c`
#include <iostream>
using namespace std;

int quadrado(int x) {
    return x * x;
}

void saudar(string nome) {
    cout << "Oi, " << nome << "!" << endl;
}

int main() {
    cout << quadrado(7) << endl;
    saudar("Daniel");
}`},
     {t: ['Uma função pode chamar outra, inclusive ela mesma (recursão). Toda recursão precisa de um caso que pare.', 'A function can call another one, even itself (recursion). Every recursion needs a stopping case.']},
     {code: c`
#include <iostream>
using namespace std;

long long fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

int main() {
    for (int i = 1; i <= 10; i++) cout << i << "! = " << fatorial(i) << endl;
}`},
    ],
    map: {center: ['Funções', 'Functions'], branches: [
     [['Assinatura', 'Signature'], ['int f(int x)', ['tipo de volta e parâmetros', 'return type and parameters']]],
     [['Devolver', 'Return'], ['return valor;', ['void: não devolve', 'void: returns nothing']]],
     [['Ordem', 'Order'], [['declara antes de usar', 'declare before use']]],
     [['Recursão', 'Recursion'], [['chama a si mesma', 'calls itself'], ['precisa de um fim', 'needs an end']]],
    ]},
    exercises: [
     {id: 'cpp-func-1', title: ['É primo?', 'Is it prime?'], prompt: ['Completa ehPrimo(n). O main lê um número e mostra primo ou nao primo.', 'Complete ehPrimo(n). main reads a number and prints primo or nao primo.'],
      starter: c`
#include <iostream>
using namespace std;

bool ehPrimo(int n) {
    return false;
}

int main() {
    int n;
    cin >> n;
    if (ehPrimo(n)) cout << "primo" << endl;
    else cout << "nao primo" << endl;
}`, input: '17', tests: [{n: '17 → primo', in: '17', eq: 'primo'}, {n: '21 → nao primo', in: '21', eq: 'nao primo'}, {n: '1 → nao primo', in: '1', eq: 'nao primo'}, {n: '2 → primo', in: '2', eq: 'primo'}],
      hint: ['Menor que 2 não é primo. Depois testa divisores de 2 até n − 1 com n % d == 0.', 'Below 2 is not prime. Then try divisors from 2 to n − 1 with n % d == 0.'], solution: c`
#include <iostream>
using namespace std;

bool ehPrimo(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    int n;
    cin >> n;
    if (ehPrimo(n)) cout << "primo" << endl;
    else cout << "nao primo" << endl;
}`},
     {id: 'cpp-func-2', title: ['MDC de Euclides', 'Euclid’s GCD'], prompt: ['Completa mdc(a, b) usando a regra de Euclides: mdc(a, 0) = a e mdc(a, b) = mdc(b, a % b).', 'Complete mdc(a, b) using Euclid’s rule: mdc(a, 0) = a and mdc(a, b) = mdc(b, a % b).'],
      starter: c`
#include <iostream>
using namespace std;

int mdc(int a, int b) {
    return 0;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << mdc(a, b) << endl;
}`, input: '48 18', tests: [{n: 'mdc(48, 18) = 6', in: '48 18', last: '6'}, {n: 'mdc(17, 5) = 1', in: '17 5', last: '1'}, {n: 'mdc(100, 75) = 25', in: '100 75', last: '25'}],
      hint: ['if (b == 0) return a; return mdc(b, a % b);', 'if (b == 0) return a; return mdc(b, a % b);'], solution: c`
#include <iostream>
using namespace std;

int mdc(int a, int b) {
    if (b == 0) return a;
    return mdc(b, a % b);
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << mdc(a, b) << endl;
}`},
    ]},

   {id: 'cpp-vetores', title: ['Vetores', 'Vectors'],
    lead: ['vector guarda vários valores do mesmo tipo e cresce quando precisa.', 'A vector stores many values of the same type and grows when needed.'],
    blocks: [
     {t: ['vector<int> v; cria um vetor vazio de inteiros. push_back coloca no fim, v[i] acessa a posição i (começa em 0) e v.size() diz quantos itens há.', 'vector<int> v; creates an empty vector of ints. push_back adds to the end, v[i] reads position i (starting at 0) and v.size() says how many items there are.']},
     {code: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> notas = {7, 9, 4, 8};
    notas.push_back(10);
    cout << "primeira: " << notas[0] << endl;
    cout << "quantas: " << notas.size() << endl;
    for (int n : notas) cout << n << " ";
    cout << endl;
}`},
     {t: ['Acessar uma posição que não existe não dá um erro claro em C++: o programa lê lixo da memória ou trava. Sempre confere o limite: i < v.size().', 'Reading a position that does not exist gives no clear error in C++: the program reads garbage or crashes. Always check the bound: i < v.size().']},
     {code: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {5, 2, 9, 1, 7};
    sort(v.begin(), v.end());
    for (size_t i = 0; i < v.size(); i++) cout << v[i] << " ";
    cout << endl << "maior: " << *max_element(v.begin(), v.end()) << endl;
}`},
    ],
    map: {center: ['vector', 'vector'], branches: [
     [['Criar', 'Create'], ['vector<int> v;', '{1, 2, 3}']],
     [['Usar', 'Use'], ['push_back(x)', ['v[i] começa em 0', 'v[i] starts at 0']]],
     [['Percorrer', 'Loop'], ['for (int x : v)', 'i < v.size()']],
     [['Prontas', 'Built-ins'], ['sort(v.begin(), v.end())', 'max_element']],
    ]},
    exercises: [
     {id: 'cpp-vet-1', title: ['Acima da média', 'Above average'], prompt: ['Lê n e depois n números. Mostra quantos estão acima da média.', 'Read n and then n numbers. Print how many are above the average.'],
      starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<double> v(n);
}`, input: '5\n2 4 6 8 10', tests: [{n: '2 4 6 8 10 → 2', in: '5\n2 4 6 8 10', last: '2'}, {n: '7 7 7 → 0', in: '3\n7 7 7', last: '0'}, {n: '1 2 3 10 → 1', in: '4\n1 2 3 10', last: '1'}],
      hint: ['Lê todos para o vetor, calcula a média e depois conta com um segundo laço.', 'Read all into the vector, compute the average, then count with a second loop.'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<double> v(n);
    double soma = 0;
    for (int i = 0; i < n; i++) { cin >> v[i]; soma += v[i]; }
    double media = soma / n;
    int acima = 0;
    for (double x : v) if (x > media) acima++;
    cout << acima << endl;
}`},
     {id: 'cpp-vet-2', title: ['De trás para frente', 'Backwards'], prompt: ['Lê n e n números, e mostra os números em ordem inversa, separados por espaço.', 'Read n and n numbers, then print them in reverse order, separated by spaces.'],
      starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
}`, input: '4\n1 2 3 4', tests: [{n: '1 2 3 4 → 4 3 2 1', in: '4\n1 2 3 4', eq: '4 3 2 1'}, {n: '9 → 9', in: '1\n9', eq: '9'}],
      hint: ['Guarda em vector e percorre de i = n − 1 até 0.', 'Store in a vector and loop from i = n − 1 down to 0.'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    for (int i = n - 1; i >= 0; i--) {
        cout << v[i];
        if (i > 0) cout << " ";
    }
    cout << endl;
}`},
    ]},

   {id: 'cpp-strings', title: ['Textos (string)', 'Text (string)'],
    lead: ['string é um vetor de caracteres com várias funções prontas.', 'A string is a vector of characters with many ready-made functions.'],
    blocks: [
     {t: ['s.size() é o tamanho, s[i] é o caractere da posição i e + junta textos. getline(cin, s) lê a linha inteira, com espaços; cin >> s lê só até o primeiro espaço.', 's.size() is the length, s[i] is the character at position i and + joins strings. getline(cin, s) reads the whole line, spaces included; cin >> s reads only up to the first space.']},
     {code: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string nome;
    getline(cin, nome);
    cout << "Tamanho: " << nome.size() << endl;
    cout << "Primeira letra: " << nome[0] << endl;
    cout << "Sobrenome: " << nome.substr(nome.find(' ') + 1) << endl;
}`, input: 'Daniel Carvalho'},
     {t: ['Cada char é um número (o código da letra). Por isso dá para comparar letras e converter com toupper e tolower.', 'Each char is a number (the letter’s code). That is why letters can be compared and converted with toupper and tolower.']},
     {code: c`
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s = "furg 2027";
    for (char &ch : s) ch = toupper(ch);
    cout << s << endl;
    cout << (int) 'A' << " " << (char) 66 << endl;
}`},
    ],
    map: {center: ['string', 'string'], branches: [
     [['Ler', 'Read'], ['getline(cin, s)', ['cin >> s: uma palavra', 'cin >> s: one word']]],
     [['Medir e acessar', 'Size and access'], ['s.size()', 's[i]']],
     [['Pedaços', 'Pieces'], ['s.substr(i, n)', 's.find("x")']],
     [['Caracteres', 'Characters'], [['char é um número', 'char is a number'], 'toupper, tolower']],
    ]},
    exercises: [
     {id: 'cpp-str-1', title: ['Contar vogais', 'Count vowels'], prompt: ['Lê uma linha e mostra quantas vogais (a, e, i, o, u, sem acento, maiúsculas ou minúsculas) ela tem.', 'Read a line and print how many vowels (a, e, i, o, u, without accents, upper or lower case) it has.'],
      starter: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
}`, input: 'Programar em C++', tests: [{n: ['“Programar em C++” → 4', '“Programar em C++” → 4'], in: 'Programar em C++', last: '4'}, {n: ['“AEIOU xyz” → 5', '“AEIOU xyz” → 5'], in: 'AEIOU xyz', last: '5'}],
      hint: ['Percorre com for (char ch : s), converte com tolower e testa se está em "aeiou".', 'Loop with for (char ch : s), convert with tolower and check if it is in "aeiou".'], solution: c`
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int vogais = 0;
    string v = "aeiou";
    for (char ch : s) {
        if (v.find(tolower(ch)) != string::npos) vogais++;
    }
    cout << vogais << endl;
}`},
     {id: 'cpp-str-2', title: ['Palíndromo', 'Palindrome'], prompt: ['Lê uma palavra e mostra sim se ela é igual de trás para frente, ou nao.', 'Read a word and print sim if it reads the same backwards, or nao.'],
      starter: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
}`, input: 'arara', tests: [{n: 'arara → sim', in: 'arara', last: 'sim'}, {n: 'radar → sim', in: 'radar', last: 'sim'}, {n: 'furg → nao', in: 'furg', last: 'nao'}],
      hint: ['Compara s[i] com s[s.size() − 1 − i] até a metade.', 'Compare s[i] with s[s.size() − 1 − i] up to the middle.'], solution: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    bool igual = true;
    int n = s.size();
    for (int i = 0; i < n / 2; i++) {
        if (s[i] != s[n - 1 - i]) igual = false;
    }
    cout << (igual ? "sim" : "nao") << endl;
}`},
    ]},

   {id: 'cpp-ponteiros', title: ['Referências e ponteiros', 'References and pointers'],
    lead: ['Toda variável mora num endereço de memória. C++ deixa tu trabalhar com esse endereço.', 'Every variable lives at a memory address. C++ lets you work with that address.'],
    blocks: [
     {t: ['Passagem por valor: a função recebe uma cópia, e mudar a cópia não muda o original. Com & no parâmetro (referência), a função trabalha direto na variável de quem chamou.', 'Pass by value: the function gets a copy, and changing it does not change the original. With & in the parameter (a reference), the function works directly on the caller’s variable.']},
     {code: c`
#include <iostream>
using namespace std;

void dobraCopia(int x) { x = x * 2; }
void dobraOriginal(int &x) { x = x * 2; }

int main() {
    int a = 5;
    dobraCopia(a);
    cout << "depois da cópia: " << a << endl;
    dobraOriginal(a);
    cout << "depois da referência: " << a << endl;
}`},
     {t: ['Um ponteiro guarda um endereço. &a dá o endereço de a, e *p lê ou muda o valor que está nesse endereço.', 'A pointer stores an address. &a gives the address of a, and *p reads or changes the value at that address.']},
     {code: c`
#include <iostream>
using namespace std;

int main() {
    int nota = 7;
    int *p = &nota;
    cout << "valor: " << *p << endl;
    *p = 10;
    cout << "nota agora: " << nota << endl;
    cout << "p aponta para a mesma variável: " << (p == &nota) << endl;
}`},
    ],
    map: {center: ['Memória', 'Memory'], branches: [
     [['Por valor', 'By value'], [['recebe uma cópia', 'gets a copy'], ['original intacto', 'original untouched']]],
     [['Referência', 'Reference'], ['int &x', ['mexe no original', 'changes the original']]],
     [['Ponteiro', 'Pointer'], ['int *p = &a;', ['*p é o valor', '*p is the value']]],
     [['Cuidado', 'Careful'], [['ponteiro inválido trava', 'bad pointers crash'], ['prefira referência', 'prefer references']]],
    ]},
    exercises: [
     {id: 'cpp-ptr-1', title: ['Troca', 'Swap'], prompt: ['Completa troca(a, b) para trocar os valores das duas variáveis do main.', 'Complete troca(a, b) so it swaps the values of the two variables in main.'],
      starter: c`
#include <iostream>
using namespace std;

void troca(int a, int b) {
    int aux = a;
    a = b;
    b = aux;
}

int main() {
    int x, y;
    cin >> x >> y;
    troca(x, y);
    cout << x << " " << y << endl;
}`, input: '3 8', tests: [{n: '3 8 → 8 3', in: '3 8', eq: '8 3'}, {n: '-1 5 → 5 -1', in: '-1 5', eq: '5 -1'}],
      hint: ['Os parâmetros são cópias. Coloca & neles: void troca(int &a, int &b).', 'The parameters are copies. Add &: void troca(int &a, int &b).'], solution: c`
#include <iostream>
using namespace std;

void troca(int &a, int &b) {
    int aux = a;
    a = b;
    b = aux;
}

int main() {
    int x, y;
    cin >> x >> y;
    troca(x, y);
    cout << x << " " << y << endl;
}`},
     {id: 'cpp-ptr-2', title: ['Mínimo e máximo de uma vez', 'Min and max at once'], prompt: ['Completa limites(v, menor, maior): a função devolve os dois valores pelos parâmetros por referência.', 'Complete limites(v, menor, maior): the function returns both values through reference parameters.'],
      starter: c`
#include <iostream>
#include <vector>
using namespace std;

void limites(const vector<int> &v, int &menor, int &maior) {
}

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);
    int menor = 0, maior = 0;
    limites(v, menor, maior);
    cout << menor << " " << maior << endl;
}`, input: '7 3 9 1 5', tests: [{n: '7 3 9 1 5 → 1 9', in: '7 3 9 1 5', eq: '1 9'}, {n: '-4 -8 -2 → -8 -2', in: '-4 -8 -2', eq: '-8 -2'}],
      hint: ['Começa menor e maior com v[0] e percorre o vetor atualizando os dois.', 'Start menor and maior with v[0] and loop updating both.'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

void limites(const vector<int> &v, int &menor, int &maior) {
    menor = maior = v[0];
    for (int x : v) {
        if (x < menor) menor = x;
        if (x > maior) maior = x;
    }
}

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);
    int menor = 0, maior = 0;
    limites(v, menor, maior);
    cout << menor << " " << maior << endl;
}`},
    ]},
  ]},
  ],
  lab: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string nome;
    getline(cin, nome);
    cout << "Olá, " << nome << "! Bora programar em C++." << endl;
    for (int i = 1; i <= 3; i++) cout << i << " x " << i << " = " << i * i << endl;
    return 0;
}`,
  labInput: 'Daniel',
 };
 (globalThis.FURG_PROG_TRACKS ||= {}).cpp = track;
})();
