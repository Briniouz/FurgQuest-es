'use strict';
/* Trilha C++, parte 2: o terceiro exercício e mais dois blocos de cada aula da parte 1, e os módulos 3 e 4.
   Com isso a trilha fica com 16 aulas e 48 exercícios, como a de Python. */
(() => {
 const T = globalThis.FURG_PROG_TRACKS?.cpp;
 if (!T) return;
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 const H = c`
#include <iostream>
using namespace std;`;

 const more = {
  'cpp-ola': {blocks: [
   {t: ['Dentro das aspas, a barra invertida cria caracteres especiais: \\n quebra a linha, \\t dá um espaço de tabulação, \\" coloca aspas no texto e \\\\ mostra a própria barra.', 'Inside quotes, the backslash creates special characters: \\n ends the line, \\t inserts a tab, \\" puts quotes in the text and \\\\ prints the backslash itself.']},
   {code: c`
${H}

int main() {
    cout << "Nome\tCurso\n";
    cout << "Daniel\tEC\n";
    cout << "Ele disse \"bora\" e saiu.\n";
    cout << "Pasta: C:\\Users\\daniel" << endl;
}`}],
   exercises: [{id: 'cpp-ola-3', title: ['Caminho no Windows', 'Windows path'], prompt: ['Mostra exatamente C:\\Users\\daniel\\Desktop na tela.', 'Print exactly C:\\Users\\daniel\\Desktop on the screen.'],
    starter: c`
${H}

int main() {
    cout << "C:\Users\daniel\Desktop" << endl;
}`, tests: [{n: ['Mostra o caminho com as barras', 'Prints the path with the backslashes'], has: 'C:\\Users\\daniel\\Desktop'}],
    hint: ['Uma barra sozinha começa um caractere especial. Para mostrar a barra, escreve duas: \\\\.', 'A single backslash starts a special character. To print a backslash, write two: \\\\.'], solution: c`
${H}

int main() {
    cout << "C:\\Users\\daniel\\Desktop" << endl;
}`}]},

  'cpp-variaveis': {blocks: [
   {t: ['Com inteiros, / dá o quociente e % dá o resto: juntos convertem minutos em horas. Para dividir com casas decimais, converte um dos lados com static_cast<double>.', 'With integers, / gives the quotient and % the remainder: together they turn minutes into hours. To divide with decimals, convert one side with static_cast<double>.']},
   {code: c`
${H}

int main() {
    int minutos = 135;
    int horas = minutos / 60;
    int resto = minutos % 60;
    cout << minutos << " min = " << horas << "h" << resto << "min" << endl;
    int a = 7, b = 2;
    cout << a / b << " e " << static_cast<double>(a) / b << endl;
}`}],
   exercises: [{id: 'cpp-var-3', title: ['Horas e minutos', 'Hours and minutes'], prompt: ['Lê um total de minutos e mostra no formato XhYmin (135 vira 2h15min).', 'Read a number of minutes and print it as XhYmin (135 becomes 2h15min).'],
    starter: c`
${H}

int main() {
    int total;
    cin >> total;
    cout << total << endl;
}`, input: '135', tests: [{n: '135 → 2h15min', in: '135', last: '2h15min'}, {n: '59 → 0h59min', in: '59', last: '0h59min'}, {n: '600 → 10h0min', in: '600', last: '10h0min'}],
    hint: ['total / 60 são as horas e total % 60 os minutos que sobram.', 'total / 60 is the hours and total % 60 the leftover minutes.'], solution: c`
${H}

int main() {
    int total;
    cin >> total;
    cout << total / 60 << "h" << total % 60 << "min" << endl;
}`}]},

  'cpp-condicoes': {blocks: [
   {t: ['Numa escada de else if, o C++ testa de cima para baixo e para no primeiro teste verdadeiro. Por isso a ordem importa: começa pela condição mais exigente.', 'In an else if ladder, C++ tests from top to bottom and stops at the first true test. That is why order matters: start with the strictest condition.']},
   {code: c`
${H}

int main() {
    double nota;
    cin >> nota;
    if (nota >= 9) cout << "A" << endl;
    else if (nota >= 7) cout << "B" << endl;
    else if (nota >= 5) cout << "C" << endl;
    else cout << "D" << endl;
}`, input: '7.5'}],
   exercises: [{id: 'cpp-cond-3', title: ['Tipo de triângulo', 'Kind of triangle'], prompt: ['Lê os 3 lados de um triângulo e mostra equilatero (3 iguais), isosceles (só 2 iguais) ou escaleno (todos diferentes).', 'Read the 3 sides of a triangle and print equilatero (3 equal), isosceles (only 2 equal) or escaleno (all different).'],
    starter: c`
${H}

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a == b == c) cout << "equilatero" << endl;
    else cout << "escaleno" << endl;
}`, input: '3 3 3', tests: [{n: '3 3 3 → equilatero', in: '3 3 3', last: 'equilatero'}, {n: '3 3 5 → isosceles', in: '3 3 5', last: 'isosceles'}, {n: '5 3 3 → isosceles', in: '5 3 3', last: 'isosceles'}, {n: '3 4 5 → escaleno', in: '3 4 5', last: 'escaleno'}],
    hint: ['a == b == c não testa os três lados: compara (a == b), que vale 0 ou 1, com c. Usa a == b && b == c. Para isósceles: a == b || b == c || a == c.', 'a == b == c does not test all three: it compares (a == b), which is 0 or 1, with c. Use a == b && b == c. For isosceles: a == b || b == c || a == c.'], solution: c`
${H}

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a == b && b == c) cout << "equilatero" << endl;
    else if (a == b || b == c || a == c) cout << "isosceles" << endl;
    else cout << "escaleno" << endl;
}`}]},

  'cpp-lacos': {blocks: [
   {t: ['Um laço dentro do outro: para cada volta do laço de fora, o de dentro roda inteiro. É assim que se desenha uma grade, uma tabela ou um triângulo.', 'A loop inside another: for each round of the outer loop, the inner one runs completely. That is how you draw a grid, a table or a triangle.']},
   {code: c`
${H}

int main() {
    for (int linha = 1; linha <= 4; linha++) {
        for (int col = 1; col <= linha; col++) {
            cout << "*";
        }
        cout << endl;
    }
}`}],
   exercises: [{id: 'cpp-laco-3', title: ['Escada de números', 'Number staircase'], prompt: ['Lê n e mostra n linhas: a primeira com 1, a segunda com 12, a terceira com 123, e assim por diante.', 'Read n and print n lines: the first with 1, the second with 12, the third with 123, and so on.'],
    starter: c`
${H}

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        cout << i << endl;
    }
}`, input: '4', tests: [{n: ['n = 4', 'n = 4'], in: '4', lines: ['1', '12', '123', '1234']}, {n: ['n = 1', 'n = 1'], in: '1', lines: ['1']}],
    hint: ['Dentro do for de i, outro for de j indo de 1 até i mostra os números da linha; o endl fica depois do laço de dentro.', 'Inside the i loop, another loop with j from 1 to i prints the line; endl goes after the inner loop.'], solution: c`
${H}

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << j;
        }
        cout << endl;
    }
}`}]},

  'cpp-funcoes': {blocks: [
   {t: ['Uma função pode usar outra. Funções curtas, com nome que diz o que fazem, deixam o main fácil de ler: aqui ehPrimo responde sim ou não, e o main só decide o que mostrar.', 'A function can use another. Short functions whose names say what they do keep main easy to read: here ehPrimo answers yes or no, and main only decides what to print.']},
   {code: c`
${H}

bool ehPrimo(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    for (int n = 1; n <= 20; n++) {
        if (ehPrimo(n)) cout << n << " ";
    }
    cout << endl;
}`}],
   exercises: [{id: 'cpp-func-3', title: ['MDC', 'GCD'], prompt: ['Completa mdc(a, b), que devolve o maior divisor comum. Pelo algoritmo de Euclides: enquanto b não for 0, troca (a, b) por (b, a % b); no fim, a é o MDC.', 'Complete mdc(a, b), which returns the greatest common divisor. With Euclid’s algorithm: while b is not 0, replace (a, b) with (b, a % b); at the end, a is the GCD.'],
    starter: c`
${H}

int mdc(int a, int b) {
    return 1;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << mdc(a, b) << endl;
}`, input: '12 18', tests: [{n: '12 18 → 6', in: '12 18', last: '6'}, {n: '7 5 → 1', in: '7 5', last: '1'}, {n: '100 75 → 25', in: '100 75', last: '25'}],
    hint: ['while (b != 0) { int r = a % b; a = b; b = r; } return a;', 'while (b != 0) { int r = a % b; a = b; b = r; } return a;'], solution: c`
${H}

int mdc(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << mdc(a, b) << endl;
}`}]},

  'cpp-vetores': {blocks: [
   {t: ['A biblioteca <algorithm> traz funções prontas para vector: sort ordena, reverse inverte e max_element acha o maior. Todas recebem o começo e o fim do vector: v.begin() e v.end().', 'The <algorithm> library brings ready-made functions for vectors: sort orders, reverse flips and max_element finds the largest. They all take the start and end of the vector: v.begin() and v.end().']},
   {code: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {5, 2, 9, 1, 7};
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    reverse(v.begin(), v.end());
    cout << "maior: " << v[0] << ", menor: " << v.back() << endl;
    cout << "maior de novo: " << *max_element(v.begin(), v.end()) << endl;
}`}],
   exercises: [{id: 'cpp-vet-3', title: ['Ao contrário', 'Backwards'], prompt: ['Lê n e depois n números, e mostra os números na ordem inversa, separados por espaço.', 'Read n and then n numbers, and print them in reverse order, separated by spaces.'],
    starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
}`, input: '5\n1 2 3 4 5', tests: [{n: '1 2 3 4 5 → 5 4 3 2 1', in: '5\n1 2 3 4 5', eq: '5 4 3 2 1'}, {n: '10 -1 7 → 7 -1 10', in: '3\n10 -1 7', eq: '7 -1 10'}],
    hint: ['Percorre de trás para frente: for (int i = n - 1; i >= 0; i--).', 'Walk backwards: for (int i = n - 1; i >= 0; i--).'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    for (int i = n - 1; i >= 0; i--) cout << v[i] << " ";
    cout << endl;
}`}]},

  'cpp-strings': {blocks: [
   {t: ['A biblioteca <cctype> examina letras: isalpha (é letra?), isdigit (é algarismo?), isupper (é maiúscula?). toupper e tolower trocam a caixa. Com for (char c : s) tu passa por cada letra.', 'The <cctype> library inspects characters: isalpha (letter?), isdigit (digit?), isupper (uppercase?). toupper and tolower change case. With for (char c : s) you visit each character.']},
   {code: c`
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s = "Rio Grande 2027";
    int letras = 0, digitos = 0;
    for (char c : s) {
        if (isalpha(c)) letras++;
        else if (isdigit(c)) digitos++;
    }
    cout << letras << " letras e " << digitos << " algarismos" << endl;
    for (char& c : s) c = toupper(c);
    cout << s << endl;
}`}],
   exercises: [{id: 'cpp-str-3', title: ['Palíndromo', 'Palindrome'], prompt: ['Lê uma palavra em minúsculas e mostra sim se ela é igual de trás para frente (como arara) ou nao se não for.', 'Read a lowercase word and print sim if it reads the same backwards (like arara) or nao otherwise.'],
    starter: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string p;
    cin >> p;
    cout << "nao" << endl;
}`, input: 'arara', tests: [{n: 'arara → sim', in: 'arara', last: 'sim'}, {n: 'furg → nao', in: 'furg', last: 'nao'}, {n: 'a → sim', in: 'a', last: 'sim'}],
    hint: ['Monta a palavra invertida: string inv(p.rbegin(), p.rend()); e compara com p.', 'Build the reversed word: string inv(p.rbegin(), p.rend()); and compare it with p.'], solution: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string p;
    cin >> p;
    string inv(p.rbegin(), p.rend());
    cout << (p == inv ? "sim" : "nao") << endl;
}`}]},

  'cpp-ponteiros': {blocks: [
   {t: ['Num for (int& x : v), o & faz x ser o próprio item do vector, e não uma cópia: mudar x muda o vector. Sem o &, as mudanças ficam só na cópia e se perdem.', 'In for (int& x : v), the & makes x the vector item itself, not a copy: changing x changes the vector. Without &, the changes stay in the copy and are lost.']},
   {code: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3};
    for (int x : v) x *= 10;
    for (int x : v) cout << x << " ";
    cout << endl;
    for (int& x : v) x *= 10;
    for (int x : v) cout << x << " ";
    cout << endl;
}`}],
   exercises: [{id: 'cpp-ptr-3', title: ['Zerar negativos', 'Zero the negatives'], prompt: ['A função zerarNegativos deveria trocar os números negativos do vector por 0, mas não muda nada. Conserta.', 'The function zerarNegativos should replace negative numbers in the vector with 0, but it changes nothing. Fix it.'],
    starter: c`
#include <iostream>
#include <vector>
using namespace std;

void zerarNegativos(vector<int> v) {
    for (int x : v) {
        if (x < 0) x = 0;
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    zerarNegativos(v);
    for (int x : v) cout << x << " ";
    cout << endl;
}`, input: '5\n3 -1 4 -5 9', tests: [{n: '3 -1 4 -5 9 → 3 0 4 0 9', in: '5\n3 -1 4 -5 9', eq: '3 0 4 0 9'}, {n: '-2 -3 → 0 0', in: '2\n-2 -3', eq: '0 0'}],
    hint: ['Faltam dois &: no parâmetro (vector<int>& v), para a função mexer no vector original, e no for (int& x : v).', 'Two & are missing: in the parameter (vector<int>& v), so the function changes the original vector, and in for (int& x : v).'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

void zerarNegativos(vector<int>& v) {
    for (int& x : v) {
        if (x < 0) x = 0;
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    zerarNegativos(v);
    for (int x : v) cout << x << " ";
    cout << endl;
}`}]},
 };
 for (const m of T.modules) for (const l of m.lessons) { const x = more[l.id]; if (x) { l.blocks.push(...x.blocks); l.exercises.push(...x.exercises); } }

 const m3 = {id: 'cpp-m3', title: ['Estruturas e coleções', 'Structures and collections'], lessons: [
  {id: 'cpp-structs', title: ['Structs', 'Structs'],
   lead: ['struct junta vários dados que andam juntos num tipo só, como o nome e a nota de um aluno.', 'A struct bundles data that belongs together into a single type, like a student’s name and grade.'],
   blocks: [
    {t: ['Depois de declarar struct Aluno { ... };, Aluno vira um tipo como int ou string. Cada campo é acessado com ponto: a.nome, a.nota.', 'After declaring struct Aluno { ... };, Aluno becomes a type like int or string. Each field is accessed with a dot: a.nome, a.nota.']},
    {code: c`
#include <iostream>
#include <string>
using namespace std;

struct Aluno {
    string nome;
    double nota;
};

int main() {
    Aluno a = {"Ana", 8.5};
    Aluno b;
    b.nome = "Bia";
    b.nota = 6;
    cout << a.nome << " tirou " << a.nota << endl;
    cout << b.nome << " tirou " << b.nota << endl;
}`},
    {t: ['Um vector<Aluno> guarda a turma inteira. Para ordenar por nota, o sort recebe uma função curta (lambda) que diz quem vem antes.', 'A vector<Aluno> holds the whole class. To sort by grade, sort receives a short function (lambda) that says who comes first.']},
    {code: c`
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    double nota;
};

int main() {
    vector<Aluno> turma = {{"Ana", 8.5}, {"Bia", 6}, {"Caio", 9.5}};
    sort(turma.begin(), turma.end(), [](const Aluno& x, const Aluno& y) {
        return x.nota > y.nota;
    });
    for (const Aluno& a : turma) cout << a.nome << " " << a.nota << endl;
}`},
    {t: ['Para passar uma struct para uma função sem copiar tudo, usa const Aluno& (ou const vector<Aluno>&): a função lê o original e não pode alterar.', 'To pass a struct to a function without copying it, use const Aluno& (or const vector<Aluno>&): the function reads the original and cannot change it.']},
    {code: c`
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Aluno {
    string nome;
    double nota;
};

double media(const vector<Aluno>& turma) {
    double soma = 0;
    for (const Aluno& a : turma) soma += a.nota;
    return soma / turma.size();
}

int main() {
    vector<Aluno> turma = {{"Ana", 8}, {"Bia", 6}, {"Caio", 10}};
    cout << "média: " << media(turma) << endl;
}`},
   ],
   map: {center: ['Structs', 'Structs'], branches: [
    [['Declarar', 'Declare'], ['struct Aluno { ... };', [';', ';']]],
    [['Usar', 'Use'], ['a.nome  a.nota', ['ponto acessa o campo', 'dot reaches the field']]],
    [['Coleção', 'Collection'], ['vector<Aluno>', ['sort com lambda', 'sort with a lambda']]],
    [['Passar', 'Pass'], ['const Aluno&', ['sem copiar', 'without copying']]],
   ]},
   exercises: [
    {id: 'cpp-struct-1', title: ['Distância entre pontos', 'Distance between points'], prompt: ['Completa a struct Ponto e mostra a distância "de táxi" entre dois pontos lidos: |x1 − x2| + |y1 − y2|.', 'Complete the struct Ponto and print the "taxicab" distance between two points read: |x1 − x2| + |y1 − y2|.'],
     starter: c`
#include <iostream>
#include <cstdlib>
using namespace std;

struct Ponto {
};

int main() {
    Ponto a, b;
    cin >> a.x >> a.y >> b.x >> b.y;
    cout << abs(a.x - b.x) + abs(a.y - b.y) << endl;
}`, input: '0 0 3 4', tests: [{n: '(0,0) e (3,4) → 7', in: '0 0 3 4', last: '7'}, {n: '(1,5) e (4,1) → 7', in: '1 5 4 1', last: '7'}, {n: '(2,2) e (2,2) → 0', in: '2 2 2 2', last: '0'}],
     hint: ['A struct precisa dos campos: int x; int y;', 'The struct needs the fields: int x; int y;'], solution: c`
#include <iostream>
#include <cstdlib>
using namespace std;

struct Ponto {
    int x;
    int y;
};

int main() {
    Ponto a, b;
    cin >> a.x >> a.y >> b.x >> b.y;
    cout << abs(a.x - b.x) + abs(a.y - b.y) << endl;
}`},
    {id: 'cpp-struct-2', title: ['Melhor aluno', 'Top student'], prompt: ['Lê n e depois n linhas "nome nota". Mostra o nome de quem tirou a maior nota.', 'Read n and then n lines "name grade". Print the name of whoever got the highest grade.'],
     starter: c`
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Aluno {
    string nome;
    int nota;
};

int main() {
    int n;
    cin >> n;
    vector<Aluno> turma(n);
    for (Aluno& a : turma) cin >> a.nome >> a.nota;
}`, input: '3\nana 8\ncaio 9\nbia 6', tests: [{n: ['caio tem 9', 'caio has 9'], in: '3\nana 8\ncaio 9\nbia 6', last: 'caio'}, {n: ['o primeiro é o melhor', 'the first is best'], in: '2\nelis 10\ndavi 7', last: 'elis'}],
     hint: ['Guarda o índice do melhor até agora e compara turma[i].nota com turma[melhor].nota.', 'Keep the index of the best so far and compare turma[i].nota with turma[melhor].nota.'], solution: c`
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Aluno {
    string nome;
    int nota;
};

int main() {
    int n;
    cin >> n;
    vector<Aluno> turma(n);
    for (Aluno& a : turma) cin >> a.nome >> a.nota;
    int melhor = 0;
    for (int i = 1; i < n; i++) {
        if (turma[i].nota > turma[melhor].nota) melhor = i;
    }
    cout << turma[melhor].nome << endl;
}`},
    {id: 'cpp-struct-3', title: ['Ranking', 'Ranking'], prompt: ['Lê n e n linhas "nome nota" e mostra os nomes da maior para a menor nota, um por linha.', 'Read n and n lines "name grade" and print the names from highest to lowest grade, one per line.'],
     starter: c`
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    int nota;
};

int main() {
    int n;
    cin >> n;
    vector<Aluno> turma(n);
    for (Aluno& a : turma) cin >> a.nome >> a.nota;
    for (const Aluno& a : turma) cout << a.nome << endl;
}`, input: '4\nana 8\nbia 6\ncaio 9\ndavi 5', tests: [{n: ['4 alunos', '4 students'], in: '4\nana 8\nbia 6\ncaio 9\ndavi 5', lines: ['caio', 'ana', 'bia', 'davi']}, {n: ['já ordenado ao contrário', 'reverse order input'], in: '3\nx 1\ny 2\nz 3', lines: ['z', 'y', 'x']}],
     hint: ['Antes de mostrar: sort(turma.begin(), turma.end(), [](const Aluno& a, const Aluno& b) { return a.nota > b.nota; });', 'Before printing: sort(turma.begin(), turma.end(), [](const Aluno& a, const Aluno& b) { return a.nota > b.nota; });'], solution: c`
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    int nota;
};

int main() {
    int n;
    cin >> n;
    vector<Aluno> turma(n);
    for (Aluno& a : turma) cin >> a.nome >> a.nota;
    sort(turma.begin(), turma.end(), [](const Aluno& a, const Aluno& b) {
        return a.nota > b.nota;
    });
    for (const Aluno& a : turma) cout << a.nome << endl;
}`},
   ]},

  {id: 'cpp-classes', title: ['Classes', 'Classes'],
   lead: ['class junta dados e as funções que mexem neles, e escolhe o que fica escondido.', 'A class bundles data with the functions that work on it, and chooses what stays hidden.'],
   blocks: [
    {t: ['O que está em private só os métodos da própria classe enxergam; o que está em public o resto do programa usa. Assim ninguém deixa um saldo negativo por engano.', 'What is private only the class’s own methods can see; what is public the rest of the program uses. That way nobody leaves a negative balance by mistake.']},
    {code: c`
${H}

class Conta {
private:
    double saldo = 0;
public:
    void depositar(double v) {
        if (v > 0) saldo += v;
    }
    double getSaldo() const {
        return saldo;
    }
};

int main() {
    Conta c;
    c.depositar(100);
    c.depositar(-50);
    cout << c.getSaldo() << endl;
}`},
    {t: ['O construtor tem o nome da classe e roda quando o objeto nasce. É onde os atributos recebem os primeiros valores.', 'The constructor has the class name and runs when the object is born. That is where the fields get their first values.']},
    {code: c`
#include <iostream>
#include <string>
using namespace std;

class Jogador {
private:
    string nome;
    int vidas;
public:
    Jogador(string n) {
        nome = n;
        vidas = 3;
    }
    void levarDano() {
        if (vidas > 0) vidas--;
    }
    void status() const {
        cout << nome << ": " << vidas << " vidas" << endl;
    }
};

int main() {
    Jogador j("Daniel");
    j.levarDano();
    j.status();
}`},
    {t: ['O const depois dos parênteses (status() const) promete que o método só lê o objeto. Vários objetos da mesma classe vivem juntos sem se misturar.', 'The const after the parentheses (status() const) promises the method only reads the object. Several objects of the same class live together without mixing.']},
    {code: c`
#include <iostream>
using namespace std;

class Contador {
private:
    int n = 0;
public:
    void mais() { n++; }
    int valor() const { return n; }
};

int main() {
    Contador a, b;
    a.mais();
    a.mais();
    b.mais();
    cout << a.valor() << " " << b.valor() << endl;
}`},
   ],
   map: {center: ['Classes', 'Classes'], branches: [
    [['Partes', 'Parts'], [['atributos', 'fields'], ['métodos', 'methods']]],
    [['Acesso', 'Access'], ['private:', 'public:']],
    [['Nascer', 'Birth'], [['construtor', 'constructor'], 'Jogador j("Daniel");']],
    [['Só leitura', 'Read-only'], ['int valor() const']],
   ]},
   exercises: [
    {id: 'cpp-class-1', title: ['Contador', 'Counter'], prompt: ['Completa a classe Contador com os métodos mais() (soma 1) e valor() (devolve o total). O main lê n e chama mais() n vezes.', 'Complete the Contador class with mais() (adds 1) and valor() (returns the total). main reads n and calls mais() n times.'],
     starter: c`
${H}

class Contador {
private:
    int n = 0;
public:
};

int main() {
    int vezes;
    cin >> vezes;
    Contador c;
    for (int i = 0; i < vezes; i++) c.mais();
    cout << c.valor() << endl;
}`, input: '5', tests: [{n: '5 → 5', in: '5', last: '5'}, {n: '0 → 0', in: '0', last: '0'}],
     hint: ['Em public: void mais() { n++; } e int valor() const { return n; }', 'Under public: void mais() { n++; } and int valor() const { return n; }'], solution: c`
${H}

class Contador {
private:
    int n = 0;
public:
    void mais() { n++; }
    int valor() const { return n; }
};

int main() {
    int vezes;
    cin >> vezes;
    Contador c;
    for (int i = 0; i < vezes; i++) c.mais();
    cout << c.valor() << endl;
}`},
    {id: 'cpp-class-2', title: ['Retângulo', 'Rectangle'], prompt: ['Completa a classe Retangulo: o construtor recebe base e altura, area() e perimetro() devolvem os valores. Saída: area X e perimetro Y.', 'Complete the Retangulo class: the constructor takes width and height, area() and perimetro() return the values. Output: area X and perimetro Y.'],
     starter: c`
${H}

class Retangulo {
private:
    int base, altura;
public:
    Retangulo(int b, int h) {
    }
};

int main() {
    int b, h;
    cin >> b >> h;
    Retangulo r(b, h);
    cout << "area " << r.area() << endl;
    cout << "perimetro " << r.perimetro() << endl;
}`, input: '3 4', tests: [{n: ['3 por 4', '3 by 4'], in: '3 4', lines: ['area 12', 'perimetro 14']}, {n: ['5 por 5', '5 by 5'], in: '5 5', lines: ['area 25', 'perimetro 20']}],
     hint: ['No construtor: base = b; altura = h;. Depois, int area() const { return base * altura; } e int perimetro() const { return 2 * (base + altura); }', 'In the constructor: base = b; altura = h;. Then int area() const { return base * altura; } and int perimetro() const { return 2 * (base + altura); }'], solution: c`
${H}

class Retangulo {
private:
    int base, altura;
public:
    Retangulo(int b, int h) {
        base = b;
        altura = h;
    }
    int area() const { return base * altura; }
    int perimetro() const { return 2 * (base + altura); }
};

int main() {
    int b, h;
    cin >> b >> h;
    Retangulo r(b, h);
    cout << "area " << r.area() << endl;
    cout << "perimetro " << r.perimetro() << endl;
}`},
    {id: 'cpp-class-3', title: ['Conta bancária', 'Bank account'], prompt: ['A entrada tem operações "d valor" (depósito) e "s valor" (saque). Completa sacar(): se houver saldo, saca e devolve true; senão devolve false. Para cada saque o programa mostra ok ou negado, e no fim o saldo.', 'The input has operations "d value" (deposit) and "s value" (withdraw). Complete sacar(): if the balance allows, withdraw and return true; otherwise return false. For each withdrawal the program prints ok or negado, and at the end the balance.'],
     starter: c`
${H}

class Conta {
private:
    int saldo = 0;
public:
    void depositar(int v) { saldo += v; }
    bool sacar(int v) {
        saldo -= v;
        return true;
    }
    int getSaldo() const { return saldo; }
};

int main() {
    Conta c;
    char op;
    int v;
    while (cin >> op >> v) {
        if (op == 'd') c.depositar(v);
        else cout << (c.sacar(v) ? "ok" : "negado") << endl;
    }
    cout << "saldo " << c.getSaldo() << endl;
}`, input: 'd 100\ns 30\ns 500\nd 5', tests: [{n: ['saque maior que o saldo', 'withdrawal above balance'], in: 'd 100\ns 30\ns 500\nd 5', lines: ['ok', 'negado', 'saldo 75']}, {n: ['saque exato', 'exact withdrawal'], in: 'd 50\ns 50\ns 1', lines: ['ok', 'negado', 'saldo 0']}],
     hint: ['if (v > saldo) return false; antes de tirar o valor.', 'if (v > saldo) return false; before taking the money.'], solution: c`
${H}

class Conta {
private:
    int saldo = 0;
public:
    void depositar(int v) { saldo += v; }
    bool sacar(int v) {
        if (v > saldo) return false;
        saldo -= v;
        return true;
    }
    int getSaldo() const { return saldo; }
};

int main() {
    Conta c;
    char op;
    int v;
    while (cin >> op >> v) {
        if (op == 'd') c.depositar(v);
        else cout << (c.sacar(v) ? "ok" : "negado") << endl;
    }
    cout << "saldo " << c.getSaldo() << endl;
}`},
   ]},

  {id: 'cpp-map', title: ['Map: dicionário', 'Map: dictionary'],
   lead: ['map guarda pares chave → valor e mantém as chaves em ordem.', 'map stores key → value pairs and keeps the keys in order.'],
   blocks: [
    {t: ['map<string, int> idade; cria um dicionário de texto para inteiro. idade["Ana"] = 19 grava; se a chave não existir, o map cria com valor 0.', 'map<string, int> idade; creates a dictionary from text to integer. idade["Ana"] = 19 writes; if the key does not exist, the map creates it with value 0.']},
    {code: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    map<string, int> idade;
    idade["Daniel"] = 19;
    idade["Ana"] = 21;
    cout << idade["Ana"] << endl;
    for (auto [nome, anos] : idade) {
        cout << nome << " tem " << anos << endl;
    }
}`},
    {t: ['Como uma chave nova começa em 0, contar fica fácil: conta[palavra]++ soma 1 na palavra certa. O for percorre em ordem alfabética.', 'Since a new key starts at 0, counting is easy: conta[palavra]++ adds 1 to the right word. The for loop visits them in alphabetical order.']},
    {code: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    map<string, int> conta;
    string p;
    while (cin >> p) conta[p]++;
    for (auto [palavra, n] : conta) cout << palavra << ": " << n << endl;
}`, input: 'uva banana uva kiwi uva'},
    {t: ['Para saber se uma chave existe sem criá-la, usa count(chave): dá 1 se existe e 0 se não.', 'To check whether a key exists without creating it, use count(key): it gives 1 if it exists and 0 otherwise.']},
    {code: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    map<string, string> capital = {{"RS", "Porto Alegre"}, {"SC", "Florianópolis"}};
    for (string uf : {"RS", "SP"}) {
        if (capital.count(uf)) cout << uf << ": " << capital[uf] << endl;
        else cout << uf << ": não cadastrado" << endl;
    }
}`},
   ],
   map: {center: ['map', 'map'], branches: [
    [['Criar', 'Create'], ['map<string, int> m;', ['chaves em ordem', 'keys in order']]],
    [['Gravar e ler', 'Write and read'], ['m["chave"] = 5', ['chave nova vale 0', 'new key is 0']]],
    [['Contar', 'Count'], ['m[p]++']],
    [['Existe?', 'Exists?'], ['m.count(chave)', 'for (auto [k, v] : m)']],
   ]},
   exercises: [
    {id: 'cpp-map-1', title: ['Frequência de palavras', 'Word frequency'], prompt: ['Lê palavras até acabar a entrada e mostra cada palavra com quantas vezes apareceu, no formato "palavra n", em ordem alfabética.', 'Read words until the input ends and print each word with how many times it appeared, as "word n", in alphabetical order.'],
     starter: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    string p;
    while (cin >> p) {
    }
}`, input: 'pao leite pao cafe pao', tests: [{n: ['pão 3 vezes', 'bread 3 times'], in: 'pao leite pao cafe pao', lines: ['cafe 1', 'leite 1', 'pao 3']}, {n: ['uma palavra', 'one word'], in: 'oi', lines: ['oi 1']}],
     hint: ['map<string, int> conta; no laço, conta[p]++; no fim, for (auto [k, v] : conta) cout << k << " " << v << endl;', 'map<string, int> conta; in the loop, conta[p]++; at the end, for (auto [k, v] : conta) cout << k << " " << v << endl;'], solution: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    map<string, int> conta;
    string p;
    while (cin >> p) {
        conta[p]++;
    }
    for (auto [palavra, n] : conta) cout << palavra << " " << n << endl;
}`},
    {id: 'cpp-map-2', title: ['Agenda', 'Phone book'], prompt: ['Lê n, depois n pares "nome telefone" e por fim um nome. Mostra o telefone desse nome ou nao encontrado.', 'Read n, then n pairs "name phone" and finally a name. Print that name’s phone or nao encontrado.'],
     starter: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<string, string> agenda;
    for (int i = 0; i < n; i++) {
        string nome, tel;
        cin >> nome >> tel;
    }
    string busca;
    cin >> busca;
    cout << agenda[busca] << endl;
}`, input: '2\nana 5399\nbia 5311\nbia', tests: [{n: ['acha a Bia', 'finds Bia'], in: '2\nana 5399\nbia 5311\nbia', last: '5311'}, {n: ['nome que não existe', 'missing name'], in: '1\nana 5399\ncaio', has: 'nao encontrado'}],
     hint: ['Grava com agenda[nome] = tel; e, antes de mostrar, testa agenda.count(busca).', 'Store with agenda[nome] = tel; and before printing, test agenda.count(busca).'], solution: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<string, string> agenda;
    for (int i = 0; i < n; i++) {
        string nome, tel;
        cin >> nome >> tel;
        agenda[nome] = tel;
    }
    string busca;
    cin >> busca;
    if (agenda.count(busca)) cout << agenda[busca] << endl;
    else cout << "nao encontrado" << endl;
}`},
    {id: 'cpp-map-3', title: ['Letra mais comum', 'Most common letter'], prompt: ['Lê uma palavra e mostra a letra que mais aparece e quantas vezes, como "a 3". Em empate, vale a que vem primeiro no alfabeto.', 'Read a word and print the letter that appears most and how many times, like "a 3". On a tie, the one first in the alphabet wins.'],
     starter: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    string p;
    cin >> p;
    map<char, int> conta;
}`, input: 'banana', tests: [{n: 'banana → a 3', in: 'banana', last: '3', has: 'a 3'}, {n: ['empate: abab → a 2', 'tie: abab → a 2'], in: 'abab', has: 'a 2'}, {n: 'furg → f 1', in: 'furg', has: 'f 1'}],
     hint: ['Conta com conta[ch]++. Como o map já está em ordem, percorre e troca o campeão só quando achar um número maior (não maior ou igual).', 'Count with conta[ch]++. Since the map is ordered, walk it and replace the champion only when the count is greater (not greater or equal).'], solution: c`
#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    string p;
    cin >> p;
    map<char, int> conta;
    for (char ch : p) conta[ch]++;
    char melhor = ' ';
    int maior = 0;
    for (auto [ch, n] : conta) {
        if (n > maior) {
            maior = n;
            melhor = ch;
        }
    }
    cout << melhor << " " << maior << endl;
}`},
   ]},

  {id: 'cpp-algoritmos', title: ['Algoritmos prontos', 'Ready-made algorithms'],
   lead: ['<algorithm> e <numeric> resolvem em uma linha o que levaria um laço inteiro.', '<algorithm> and <numeric> solve in one line what would take a whole loop.'],
   blocks: [
    {t: ['accumulate (de <numeric>) soma tudo; count conta quantas vezes um valor aparece; min_element e max_element apontam para o menor e o maior, e o * pega o valor.', 'accumulate (from <numeric>) adds everything up; count counts how many times a value appears; min_element and max_element point at the smallest and largest, and * takes the value.']},
    {code: c`
#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    vector<int> v = {7, 3, 9, 3, 5};
    cout << "soma: " << accumulate(v.begin(), v.end(), 0) << endl;
    cout << "quantos 3: " << count(v.begin(), v.end(), 3) << endl;
    cout << "menor: " << *min_element(v.begin(), v.end()) << endl;
    cout << "maior: " << *max_element(v.begin(), v.end()) << endl;
}`},
    {t: ['Depois de ordenar, unique junta os repetidos no começo e devolve onde termina a parte boa; o erase apaga o resto. binary_search procura muito rápido num vector ordenado.', 'After sorting, unique moves the distinct values to the front and returns where the good part ends; erase deletes the rest. binary_search finds things very fast in a sorted vector.']},
    {code: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {4, 1, 4, 2, 1, 4};
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    cout << binary_search(v.begin(), v.end(), 2) << " " << binary_search(v.begin(), v.end(), 3) << endl;
}`},
    {t: ['Para mostrar decimais com casas fixas, <iomanip> tem fixed e setprecision. A média com duas casas fica sempre no mesmo formato.', 'To print decimals with a fixed number of places, <iomanip> has fixed and setprecision. An average with two places always looks the same.']},
    {code: c`
#include <iostream>
#include <iomanip>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    vector<int> notas = {7, 8, 10};
    double media = accumulate(notas.begin(), notas.end(), 0.0) / notas.size();
    cout << fixed << setprecision(2) << media << endl;
}`},
   ],
   map: {center: ['Algoritmos', 'Algorithms'], branches: [
    [['Somar e contar', 'Sum and count'], ['accumulate', 'count']],
    [['Extremos', 'Extremes'], ['*min_element', '*max_element']],
    [['Ordenados', 'Sorted'], ['sort + unique + erase', 'binary_search']],
    [['Formatar', 'Format'], ['fixed', 'setprecision(2)']],
   ]},
   exercises: [
    {id: 'cpp-alg-1', title: ['Soma e média', 'Sum and average'], prompt: ['Lê n e n números inteiros. Mostra soma S na primeira linha e media M com 2 casas na segunda.', 'Read n and n integers. Print soma S on the first line and media M with 2 decimals on the second.'],
     starter: c`
#include <iostream>
#include <iomanip>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
}`, input: '3\n7 8 10', tests: [{n: '7 8 10', in: '3\n7 8 10', lines: ['soma 25', 'media 8.33']}, {n: '1 2', in: '2\n1 2', lines: ['soma 3', 'media 1.50']}],
     hint: ['int s = accumulate(v.begin(), v.end(), 0); e a média é (double) s / n, mostrada com fixed << setprecision(2).', 'int s = accumulate(v.begin(), v.end(), 0); and the average is (double) s / n, printed with fixed << setprecision(2).'], solution: c`
#include <iostream>
#include <iomanip>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    int s = accumulate(v.begin(), v.end(), 0);
    cout << "soma " << s << endl;
    cout << "media " << fixed << setprecision(2) << (double) s / n << endl;
}`},
    {id: 'cpp-alg-2', title: ['Sem repetidos', 'No repeats'], prompt: ['Lê n e n números e mostra os valores diferentes em ordem crescente, separados por espaço.', 'Read n and n numbers and print the distinct values in increasing order, separated by spaces.'],
     starter: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    for (int x : v) cout << x << " ";
    cout << endl;
}`, input: '6\n4 1 4 2 1 4', tests: [{n: '4 1 4 2 1 4 → 1 2 4', in: '6\n4 1 4 2 1 4', eq: '1 2 4'}, {n: '5 5 5 → 5', in: '3\n5 5 5', eq: '5'}],
     hint: ['sort, depois v.erase(unique(v.begin(), v.end()), v.end());', 'sort, then v.erase(unique(v.begin(), v.end()), v.end());'], solution: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
}`},
    {id: 'cpp-alg-3', title: ['Mediana', 'Median'], prompt: ['Lê n (ímpar) e n números e mostra a mediana: o valor do meio depois de ordenar.', 'Read n (odd) and n numbers and print the median: the middle value after sorting.'],
     starter: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << v[n / 2] << endl;
}`, input: '5\n9 1 7 3 5', tests: [{n: '9 1 7 3 5 → 5', in: '5\n9 1 7 3 5', last: '5'}, {n: '10 2 6 → 6', in: '3\n10 2 6', last: '6'}],
     hint: ['O meio só é a mediana depois do sort(v.begin(), v.end()).', 'The middle is only the median after sort(v.begin(), v.end()).'], solution: c`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    sort(v.begin(), v.end());
    cout << v[n / 2] << endl;
}`},
   ]},
 ]};

 const m4 = {id: 'cpp-m4', title: ['Resolvendo problemas', 'Solving problems'], lessons: [
  {id: 'cpp-matrizes', title: ['Matrizes', 'Matrices'],
   lead: ['Uma matriz é um vector de vectors: linhas e colunas, como uma planilha.', 'A matrix is a vector of vectors: rows and columns, like a spreadsheet.'],
   blocks: [
    {t: ['vector<vector<int>> m(3, vector<int>(4, 0)) cria 3 linhas com 4 colunas, tudo 0. m[i][j] é a linha i, coluna j.', 'vector<vector<int>> m(3, vector<int>(4, 0)) creates 3 rows with 4 columns, all 0. m[i][j] is row i, column j.']},
    {code: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> m(3, vector<int>(4, 0));
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            m[i][j] = i * 10 + j;
        }
    }
    for (const auto& linha : m) {
        for (int x : linha) cout << x << "\t";
        cout << endl;
    }
}`},
    {t: ['Para ler uma matriz, primeiro vêm as dimensões e depois os números linha por linha. Somar uma linha é um laço; somar uma coluna é fixar j e variar i.', 'To read a matrix, the dimensions come first and then the numbers row by row. Adding a row is one loop; adding a column means fixing j and varying i.']},
    {code: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> m(r, vector<int>(c));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    for (int j = 0; j < c; j++) {
        int soma = 0;
        for (int i = 0; i < r; i++) soma += m[i][j];
        cout << "coluna " << j << ": " << soma << endl;
    }
}`, input: '2 3\n1 2 3\n4 5 6'},
    {t: ['Num mapa de pixels ou numa imagem de satélite, cada célula é m[i][j]. Os 4 vizinhos de uma célula ficam em (i−1, j), (i+1, j), (i, j−1) e (i, j+1).', 'In a pixel map or a satellite image, each cell is m[i][j]. A cell’s 4 neighbours are at (i−1, j), (i+1, j), (i, j−1) and (i, j+1).']},
    {code: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> alt = {{1, 2, 1}, {2, 9, 3}, {1, 3, 2}};
    int i = 1, j = 1;
    int soma = alt[i - 1][j] + alt[i + 1][j] + alt[i][j - 1] + alt[i][j + 1];
    cout << "centro " << alt[i][j] << ", vizinhos somam " << soma << endl;
}`},
   ],
   map: {center: ['Matrizes', 'Matrices'], branches: [
    [['Criar', 'Create'], ['vector<vector<int>>', 'm(r, vector<int>(c))']],
    [['Acessar', 'Access'], ['m[i][j]', ['linha, coluna', 'row, column']]],
    [['Percorrer', 'Walk'], [['for dentro de for', 'for inside for'], ['linhas ou colunas', 'rows or columns']]],
    [['Vizinhos', 'Neighbours'], ['(i±1, j)  (i, j±1)']],
   ]},
   exercises: [
    {id: 'cpp-mat-1', title: ['Soma de cada linha', 'Sum of each row'], prompt: ['Lê r c e a matriz, e mostra a soma de cada linha, uma por linha.', 'Read r c and the matrix, and print the sum of each row, one per line.'],
     starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> m(r, vector<int>(c));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
}`, input: '2 3\n1 2 3\n4 5 6', tests: [{n: '2×3', in: '2 3\n1 2 3\n4 5 6', lines: ['6', '15']}, {n: '3×1', in: '3 1\n7\n-2\n0', lines: ['7', '-2', '0']}],
     hint: ['Para cada linha, soma os x com um for (int x : linha) e mostra a soma.', 'For each row, add the x values with for (int x : linha) and print the sum.'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> m(r, vector<int>(c));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    for (const auto& linha : m) {
        int soma = 0;
        for (int x : linha) soma += x;
        cout << soma << endl;
    }
}`},
    {id: 'cpp-mat-2', title: ['Transposta', 'Transpose'], prompt: ['Lê r c e a matriz, e mostra a transposta: as colunas viram linhas. Números separados por espaço.', 'Read r c and the matrix, and print the transpose: columns become rows. Numbers separated by spaces.'],
     starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> m(r, vector<int>(c));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) cout << m[i][j] << " ";
        cout << endl;
    }
}`, input: '2 3\n1 2 3\n4 5 6', tests: [{n: '2×3 vira 3×2', in: '2 3\n1 2 3\n4 5 6', lines: ['1 4', '2 5', '3 6']}, {n: '1×2 vira 2×1', in: '1 2\n7 8', lines: ['7', '8']}],
     hint: ['Troca a ordem dos laços: por fora j de 0 a c − 1, por dentro i de 0 a r − 1, mostrando m[i][j].', 'Swap the loops: outer j from 0 to c − 1, inner i from 0 to r − 1, printing m[i][j].'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> m(r, vector<int>(c));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    for (int j = 0; j < c; j++) {
        for (int i = 0; i < r; i++) cout << m[i][j] << " ";
        cout << endl;
    }
}`},
    {id: 'cpp-mat-3', title: ['Diagonal', 'Diagonal'], prompt: ['Lê n e uma matriz n×n e mostra a soma da diagonal principal (m[0][0] + m[1][1] + …).', 'Read n and an n×n matrix and print the sum of the main diagonal (m[0][0] + m[1][1] + …).'],
     starter: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    int soma = 0;
    cout << soma << endl;
}`, input: '3\n1 2 3\n4 5 6\n7 8 9', tests: [{n: '3×3 → 15', in: '3\n1 2 3\n4 5 6\n7 8 9', last: '15'}, {n: '1×1 → 4', in: '1\n4', last: '4'}],
     hint: ['Na diagonal, a linha e a coluna são iguais: soma += m[i][i].', 'On the diagonal, row and column are equal: soma += m[i][i].'], solution: c`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (auto& linha : m)
        for (int& x : linha) cin >> x;
    int soma = 0;
    for (int i = 0; i < n; i++) soma += m[i][i];
    cout << soma << endl;
}`},
   ]},

  {id: 'cpp-recursao', title: ['Recursão', 'Recursion'],
   lead: ['Uma função recursiva resolve um problema chamando a si mesma com um problema menor.', 'A recursive function solves a problem by calling itself with a smaller problem.'],
   blocks: [
    {t: ['Toda recursão tem duas partes: o caso base, que responde direto e para a recursão, e o passo, que chama a função com um valor menor. Sem caso base, ela nunca termina.', 'Every recursion has two parts: the base case, which answers directly and stops, and the step, which calls the function with a smaller value. Without a base case, it never ends.']},
    {code: c`
${H}

long long fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

int main() {
    for (int n = 0; n <= 5; n++) cout << n << "! = " << fatorial(n) << endl;
}`},
    {t: ['Fibonacci: cada número é a soma dos dois anteriores. A versão recursiva é a mais parecida com a definição, mas recalcula muita coisa; para n grande, um laço é bem mais rápido.', 'Fibonacci: each number is the sum of the two before it. The recursive version mirrors the definition, but recomputes a lot; for large n, a loop is much faster.']},
    {code: c`
${H}

int fib(int n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    for (int i = 0; i < 10; i++) cout << fib(i) << " ";
    cout << endl;
}`},
    {t: ['Recursão também serve para textos: o inverso de uma palavra é o inverso do resto seguido da primeira letra.', 'Recursion also works on text: the reverse of a word is the reverse of the rest followed by the first letter.']},
    {code: c`
#include <iostream>
#include <string>
using namespace std;

string inverter(const string& s) {
    if (s.size() <= 1) return s;
    return inverter(s.substr(1)) + s[0];
}

int main() {
    cout << inverter("furg") << endl;
}`},
   ],
   map: {center: ['Recursão', 'Recursion'], branches: [
    [['Caso base', 'Base case'], [['responde direto', 'answers directly'], 'if (n <= 1) return 1;']],
    [['Passo', 'Step'], [['problema menor', 'smaller problem'], 'n * fatorial(n - 1)']],
    [['Cuidado', 'Careful'], [['sem base, não para', 'no base, no end'], ['pode repetir contas', 'may repeat work']]],
    [['Exemplos', 'Examples'], ['fatorial, fib', 'inverter texto']],
   ]},
   exercises: [
    {id: 'cpp-rec-1', title: ['Potência', 'Power'], prompt: ['Completa pot(b, e) de forma recursiva: b⁰ = 1 e bᵉ = b × bᵉ⁻¹.', 'Complete pot(b, e) recursively: b⁰ = 1 and bᵉ = b × bᵉ⁻¹.'],
     starter: c`
${H}

long long pot(int b, int e) {
    return b;
}

int main() {
    int b, e;
    cin >> b >> e;
    cout << pot(b, e) << endl;
}`, input: '2 10', tests: [{n: '2¹⁰ = 1024', in: '2 10', last: '1024'}, {n: '5⁰ = 1', in: '5 0', last: '1'}, {n: '3³ = 27', in: '3 3', last: '27'}],
     hint: ['if (e == 0) return 1; return b * pot(b, e - 1);', 'if (e == 0) return 1; return b * pot(b, e - 1);'], solution: c`
${H}

long long pot(int b, int e) {
    if (e == 0) return 1;
    return b * pot(b, e - 1);
}

int main() {
    int b, e;
    cin >> b >> e;
    cout << pot(b, e) << endl;
}`},
    {id: 'cpp-rec-2', title: ['Soma dos dígitos', 'Digit sum'], prompt: ['Completa somaDigitos(n) de forma recursiva: o último dígito (n % 10) mais a soma dos dígitos de n / 10.', 'Complete somaDigitos(n) recursively: the last digit (n % 10) plus the digit sum of n / 10.'],
     starter: c`
${H}

int somaDigitos(int n) {
    return 0;
}

int main() {
    int n;
    cin >> n;
    cout << somaDigitos(n) << endl;
}`, input: '2026', tests: [{n: '2026 → 10', in: '2026', last: '10'}, {n: '7 → 7', in: '7', last: '7'}, {n: '99999 → 45', in: '99999', last: '45'}],
     hint: ['Caso base: if (n < 10) return n;', 'Base case: if (n < 10) return n;'], solution: c`
${H}

int somaDigitos(int n) {
    if (n < 10) return n;
    return n % 10 + somaDigitos(n / 10);
}

int main() {
    int n;
    cin >> n;
    cout << somaDigitos(n) << endl;
}`},
    {id: 'cpp-rec-3', title: ['Contagem regressiva', 'Countdown'], prompt: ['Completa contar(n), recursiva, que mostra n, n − 1, … até 1, um por linha, e depois Fogo!.', 'Complete contar(n), recursive, which prints n, n − 1, … down to 1, one per line, and then Fogo!.'],
     starter: c`
${H}

void contar(int n) {
    cout << "Fogo!" << endl;
}

int main() {
    int n;
    cin >> n;
    contar(n);
}`, input: '3', tests: [{n: '3', in: '3', lines: ['3', '2', '1', 'Fogo!']}, {n: '1', in: '1', lines: ['1', 'Fogo!']}],
     hint: ['if (n == 0) { cout << "Fogo!" << endl; return; } senão mostra n e chama contar(n - 1).', 'if (n == 0) { cout << "Fogo!" << endl; return; } otherwise print n and call contar(n - 1).'], solution: c`
${H}

void contar(int n) {
    if (n == 0) {
        cout << "Fogo!" << endl;
        return;
    }
    cout << n << endl;
    contar(n - 1);
}

int main() {
    int n;
    cin >> n;
    contar(n);
}`},
   ]},

  {id: 'cpp-texto', title: ['Processando texto', 'Processing text'],
   lead: ['getline lê linhas inteiras e stringstream quebra uma linha em pedaços.', 'getline reads whole lines and stringstream breaks a line into pieces.'],
   blocks: [
    {t: ['while (getline(cin, linha)) lê a entrada linha por linha até acabar. É o jeito de ler arquivos de texto, relatórios e listas.', 'while (getline(cin, linha)) reads the input line by line until it ends. That is how you read text files, reports and lists.']},
    {code: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string linha;
    int n = 0;
    while (getline(cin, linha)) {
        n++;
        cout << n << ": " << linha << endl;
    }
}`, input: 'primeira linha\nsegunda linha\nterceira'},
    {t: ['Com <sstream>, stringstream ss(linha) transforma a linha numa entrada própria: ss >> palavra lê palavra por palavra, como o cin.', 'With <sstream>, stringstream ss(linha) turns the line into its own input: ss >> palavra reads word by word, like cin.']},
    {code: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha = "Rio Grande fica no RS";
    stringstream ss(linha);
    string p;
    int n = 0;
    while (ss >> p) n++;
    cout << n << " palavras" << endl;
}`},
    {t: ['Para dados separados por ; ou vírgula (como um CSV), getline(ss, campo, \';\') lê até o separador.', 'For data separated by ; or commas (like a CSV), getline(ss, campo, \';\') reads up to the separator.']},
    {code: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha;
    while (getline(cin, linha)) {
        stringstream ss(linha);
        string nome, cidade;
        getline(ss, nome, ';');
        getline(ss, cidade, ';');
        cout << nome << " mora em " << cidade << endl;
    }
}`, input: 'Daniel;Rio Grande\nAna;Pelotas'},
   ],
   map: {center: ['Texto', 'Text'], branches: [
    [['Linhas', 'Lines'], ['while (getline(cin, l))']],
    [['Palavras', 'Words'], ['stringstream ss(l);', 'ss >> p']],
    [['Campos', 'Fields'], ["getline(ss, campo, ';')", ['CSV', 'CSV']]],
    [['Converter', 'Convert'], ['stoi, stod']],
   ]},
   exercises: [
    {id: 'cpp-txt-1', title: ['Contar palavras', 'Count words'], prompt: ['Lê linhas até acabar a entrada e mostra o total de palavras.', 'Read lines until the input ends and print the total number of words.'],
     starter: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha;
    int total = 0;
    while (getline(cin, linha)) {
        total++;
    }
    cout << total << endl;
}`, input: 'o rato roeu\na roupa do rei\nde Roma', tests: [{n: ['3 linhas, 9 palavras', '3 lines, 9 words'], in: 'o rato roeu\na roupa do rei\nde Roma', last: '9'}, {n: ['espaços extras', 'extra spaces'], in: '  um   dois  ', last: '2'}],
     hint: ['Dentro do while: stringstream ss(linha); string p; while (ss >> p) total++;', 'Inside the while: stringstream ss(linha); string p; while (ss >> p) total++;'], solution: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha;
    int total = 0;
    while (getline(cin, linha)) {
        stringstream ss(linha);
        string p;
        while (ss >> p) total++;
    }
    cout << total << endl;
}`},
    {id: 'cpp-txt-2', title: ['Lendo um CSV', 'Reading a CSV'], prompt: ['Cada linha tem nome;nota. Mostra o nome de quem tirou 7 ou mais, um por linha.', 'Each line has name;grade. Print the names of those with 7 or more, one per line.'],
     starter: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha;
    while (getline(cin, linha)) {
        stringstream ss(linha);
        string nome, nota;
        getline(ss, nome, ';');
        getline(ss, nota, ';');
    }
}`, input: 'ana;8\nbia;6\ncaio;9.5', tests: [{n: ['ana e caio', 'ana and caio'], in: 'ana;8\nbia;6\ncaio;9.5', lines: ['ana', 'caio']}, {n: ['nota 7 exata', 'grade exactly 7'], in: 'davi;7\nelis;6.9', lines: ['davi']}],
     hint: ['A nota chega como texto: if (stod(nota) >= 7) cout << nome << endl;', 'The grade arrives as text: if (stod(nota) >= 7) cout << nome << endl;'], solution: c`
#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string linha;
    while (getline(cin, linha)) {
        stringstream ss(linha);
        string nome, nota;
        getline(ss, nome, ';');
        getline(ss, nota, ';');
        if (stod(nota) >= 7) cout << nome << endl;
    }
}`},
    {id: 'cpp-txt-3', title: ['Maior linha', 'Longest line'], prompt: ['Lê linhas até acabar a entrada e mostra a linha mais comprida (a primeira, se houver empate).', 'Read lines until the input ends and print the longest one (the first, on a tie).'],
     starter: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string linha, maior;
    while (getline(cin, linha)) {
        maior = linha;
    }
    cout << maior << endl;
}`, input: 'curta\na linha mais comprida\nmédia aqui', tests: [{n: ['a do meio é a maior', 'the middle one is longest'], in: 'curta\na linha mais comprida\nmédia aqui', last: 'comprida', has: 'a linha mais comprida'}, {n: ['empate fica a primeira', 'tie keeps the first'], in: 'abc\nxyz', eq: 'abc'}],
     hint: ['Só troca quando linha.size() > maior.size().', 'Only replace when linha.size() > maior.size().'], solution: c`
#include <iostream>
#include <string>
using namespace std;

int main() {
    string linha, maior;
    while (getline(cin, linha)) {
        if (linha.size() > maior.size()) maior = linha;
    }
    cout << maior << endl;
}`},
   ]},

  {id: 'cpp-projeto', title: ['Projeto: boletim da turma', 'Project: class report card'],
   lead: ['Um programa completo juntando struct, vector, funções, sort e formatação.', 'A complete program combining struct, vector, functions, sort and formatting.'],
   blocks: [
    {t: ['O plano: cada linha da entrada tem nome e duas notas. Uma struct guarda isso, uma função calcula a média, outra decide a situação, e o main lê, ordena e mostra.', 'The plan: each input line has a name and two grades. A struct holds them, one function computes the average, another decides the status, and main reads, sorts and prints.']},
    {code: c`
#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    double n1, n2;
};

double media(const Aluno& a) {
    return (a.n1 + a.n2) / 2;
}

string situacao(double m) {
    if (m >= 7) return "aprovado";
    if (m >= 4) return "exame";
    return "reprovado";
}

int main() {
    vector<Aluno> turma;
    Aluno a;
    while (cin >> a.nome >> a.n1 >> a.n2) turma.push_back(a);
    sort(turma.begin(), turma.end(), [](const Aluno& x, const Aluno& y) {
        return media(x) > media(y);
    });
    cout << fixed << setprecision(1);
    for (const Aluno& x : turma) {
        cout << x.nome << " " << media(x) << " " << situacao(media(x)) << endl;
    }
}`, input: 'ana 8 9\nbia 5 4\ncaio 10 9\ndavi 2 3'},
    {t: ['Repara como cada função faz uma coisa só. Se a regra de aprovação mudar, só a função situacao muda; o resto do programa continua igual.', 'Notice how each function does one thing. If the passing rule changes, only situacao changes; the rest of the program stays the same.']},
    {code: c`
#include <iostream>
#include <string>
using namespace std;

string situacao(double m) {
    if (m >= 6) return "aprovado";
    if (m >= 3) return "exame";
    return "reprovado";
}

int main() {
    for (double m : {7.5, 5.0, 2.0}) cout << m << " -> " << situacao(m) << endl;
}`},
    {t: ['Os três exercícios constroem o boletim em etapas: primeiro as médias, depois a situação de cada um e por fim o ranking com a média da turma.', 'The three exercises build the report card in steps: first the averages, then each student’s status and finally the ranking with the class average.']},
    {code: c`
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double soma = 8.5 + 4.5 + 9.5;
    cout << fixed << setprecision(1) << "média da turma: " << soma / 3 << endl;
}`},
   ],
   map: {center: ['Boletim', 'Report card'], branches: [
    [['Dados', 'Data'], ['struct Aluno', 'vector<Aluno>']],
    [['Regras', 'Rules'], ['media()', 'situacao()']],
    [['Ordem', 'Order'], [['sort com lambda', 'sort with lambda']]],
    [['Saída', 'Output'], ['fixed << setprecision(1)']],
   ]},
   exercises: [
    {id: 'cpp-proj-1', title: ['Etapa 1: médias', 'Step 1: averages'], prompt: ['Cada linha tem "nome n1 n2". Mostra "nome média" com 1 casa decimal, na ordem da entrada.', 'Each line has "name g1 g2". Print "name average" with 1 decimal place, in input order.'],
     starter: c`
#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
    string nome;
    double n1, n2;
    while (cin >> nome >> n1 >> n2) {
    }
}`, input: 'ana 8 9\nbia 5 4', tests: [{n: ['duas pessoas', 'two people'], in: 'ana 8 9\nbia 5 4', lines: ['ana 8.5', 'bia 4.5']}, {n: ['média inteira', 'whole average'], in: 'caio 10 10', lines: ['caio 10.0']}],
     hint: ['Dentro do while: cout << fixed << setprecision(1) << nome << " " << (n1 + n2) / 2 << endl;', 'Inside the while: cout << fixed << setprecision(1) << nome << " " << (n1 + n2) / 2 << endl;'], solution: c`
#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
    string nome;
    double n1, n2;
    cout << fixed << setprecision(1);
    while (cin >> nome >> n1 >> n2) {
        cout << nome << " " << (n1 + n2) / 2 << endl;
    }
}`},
    {id: 'cpp-proj-2', title: ['Etapa 2: situação', 'Step 2: status'], prompt: ['Mesma entrada. Agora mostra "nome situação": aprovado com média 7 ou mais, exame com 4 ou mais, reprovado abaixo disso.', 'Same input. Now print "name status": aprovado with an average of 7 or more, exame with 4 or more, reprovado below that.'],
     starter: c`
#include <iostream>
#include <string>
using namespace std;

string situacao(double m) {
    return "aprovado";
}

int main() {
    string nome;
    double n1, n2;
    while (cin >> nome >> n1 >> n2) {
        cout << nome << " " << situacao((n1 + n2) / 2) << endl;
    }
}`, input: 'ana 8 9\nbia 5 4\ndavi 2 3', tests: [{n: ['as três situações', 'all three statuses'], in: 'ana 8 9\nbia 5 4\ndavi 2 3', lines: ['ana aprovado', 'bia exame', 'davi reprovado']}, {n: ['limites 7 e 4', 'limits 7 and 4'], in: 'x 7 7\ny 4 4\nz 3 4', lines: ['x aprovado', 'y exame', 'z reprovado']}],
     hint: ['if (m >= 7) return "aprovado"; if (m >= 4) return "exame"; return "reprovado";', 'if (m >= 7) return "aprovado"; if (m >= 4) return "exame"; return "reprovado";'], solution: c`
#include <iostream>
#include <string>
using namespace std;

string situacao(double m) {
    if (m >= 7) return "aprovado";
    if (m >= 4) return "exame";
    return "reprovado";
}

int main() {
    string nome;
    double n1, n2;
    while (cin >> nome >> n1 >> n2) {
        cout << nome << " " << situacao((n1 + n2) / 2) << endl;
    }
}`},
    {id: 'cpp-proj-3', title: ['Etapa 3: ranking', 'Step 3: ranking'], prompt: ['Mostra os nomes da maior para a menor média, um por linha, e no fim turma X com a média da turma (1 casa).', 'Print the names from highest to lowest average, one per line, and at the end turma X with the class average (1 decimal).'],
     starter: c`
#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    double media;
};

int main() {
    vector<Aluno> turma;
    string nome;
    double n1, n2;
    while (cin >> nome >> n1 >> n2) turma.push_back({nome, (n1 + n2) / 2});
}`, input: 'ana 8 9\nbia 5 4\ncaio 10 9', tests: [{n: ['três alunos', 'three students'], in: 'ana 8 9\nbia 5 4\ncaio 10 9', lines: ['caio', 'ana', 'bia', 'turma 7.5']}, {n: ['um aluno', 'one student'], in: 'davi 6 7', lines: ['davi', 'turma 6.5']}],
     hint: ['sort com lambda comparando a.media > b.media; mostra os nomes; some as médias e divida por turma.size().', 'sort with a lambda comparing a.media > b.media; print the names; add up the averages and divide by turma.size().'], solution: c`
#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Aluno {
    string nome;
    double media;
};

int main() {
    vector<Aluno> turma;
    string nome;
    double n1, n2;
    while (cin >> nome >> n1 >> n2) turma.push_back({nome, (n1 + n2) / 2});
    sort(turma.begin(), turma.end(), [](const Aluno& a, const Aluno& b) {
        return a.media > b.media;
    });
    double soma = 0;
    for (const Aluno& a : turma) {
        cout << a.nome << endl;
        soma += a.media;
    }
    cout << fixed << setprecision(1) << "turma " << soma / turma.size() << endl;
}`},
   ]},
 ]};
 T.modules.push(m3, m4);
})();
