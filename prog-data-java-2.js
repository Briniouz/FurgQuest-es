'use strict';
/* Trilha Java, parte 2: o terceiro exercício e mais dois blocos de cada aula da parte 1, e os módulos 3 e 4.
   Com isso a trilha fica com 16 aulas e 48 exercícios, como a de Python. */
(() => {
 const T = globalThis.FURG_PROG_TRACKS?.java;
 if (!T) return;
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 // Programa com main: imports + corpo indentado.
 const main = (body, imports = 'import java.util.*;') => `${imports ? imports + '\n\n' : ''}public class Main {\n    public static void main(String[] args) {\n${body.split('\n').map(l => l ? '        ' + l : l).join('\n')}\n    }\n}`;

 const more = {
  'java-ola': {blocks: [
   {t: ['Dentro das aspas, a barra invertida cria caracteres especiais: \\n quebra a linha, \\t dá um espaço de tabulação, \\" coloca aspas no texto e \\\\ mostra a própria barra.', 'Inside quotes, the backslash creates special characters: \\n ends the line, \\t inserts a tab, \\" puts quotes in the text and \\\\ prints the backslash itself.']},
   {code: main(c`
System.out.println("Nome\tCurso");
System.out.println("Daniel\tEC");
System.out.println("Ele disse \"bora\" e saiu.");
System.out.println("Pasta: C:\\Users\\daniel");`, '')}],
   exercises: [{id: 'java-ola-3', title: ['Caminho no Windows', 'Windows path'], prompt: ['Mostra exatamente C:\\Users\\daniel\\Desktop na tela.', 'Print exactly C:\\Users\\daniel\\Desktop on the screen.'],
    starter: main(c`
System.out.println("C:\Users\daniel\Desktop");`, ''), tests: [{n: ['Mostra o caminho com as barras', 'Prints the path with the backslashes'], has: 'C:\\Users\\daniel\\Desktop'}],
    hint: ['Uma barra sozinha começa um caractere especial. Para mostrar a barra, escreve duas: \\\\.', 'A single backslash starts a special character. To print one, write two: \\\\.'], solution: main(c`
System.out.println("C:\\Users\\daniel\\Desktop");`, '')}]},

  'java-variaveis': {blocks: [
   {t: ['Com int, / dá o quociente e % dá o resto. String.format monta textos com números: %d é um inteiro e %02d um inteiro com pelo menos 2 algarismos (completa com zero).', 'With int, / gives the quotient and % the remainder. String.format builds text with numbers: %d is an integer and %02d an integer with at least 2 digits (padded with zero).']},
   {code: main(c`
int segundos = 3725;
int h = segundos / 3600;
int m = segundos % 3600 / 60;
int s = segundos % 60;
System.out.println(h + "h " + m + "min " + s + "s");
System.out.println(String.format("%02d:%02d:%02d", h, m, s));`, '')}],
   exercises: [{id: 'java-var-3', title: ['Relógio digital', 'Digital clock'], prompt: ['Lê um total de segundos e mostra no formato HH:MM:SS (3661 vira 01:01:01).', 'Read a number of seconds and print it as HH:MM:SS (3661 becomes 01:01:01).'],
    starter: main(c`
Scanner sc = new Scanner(System.in);
int t = sc.nextInt();
System.out.println(t);`), input: '3661', tests: [{n: '3661 → 01:01:01', in: '3661', last: '01:01:01'}, {n: '59 → 00:00:59', in: '59', last: '00:00:59'}, {n: '86399 → 23:59:59', in: '86399', last: '23:59:59'}],
    hint: ['Horas: t / 3600; minutos: t % 3600 / 60; segundos: t % 60. Depois, String.format("%02d:%02d:%02d", h, m, s).', 'Hours: t / 3600; minutes: t % 3600 / 60; seconds: t % 60. Then String.format("%02d:%02d:%02d", h, m, s).'], solution: main(c`
Scanner sc = new Scanner(System.in);
int t = sc.nextInt();
System.out.println(String.format("%02d:%02d:%02d", t / 3600, t % 3600 / 60, t % 60));`)}]},

  'java-condicoes': {blocks: [
   {t: ['Quando a decisão depende de um único valor, o switch fica mais limpo que vários if. No Java moderno, case 1 -> "domingo" já devolve o valor, sem precisar de break.', 'When the decision depends on a single value, switch is cleaner than many ifs. In modern Java, case 1 -> "domingo" returns the value directly, without break.']},
   {code: main(c`
Scanner sc = new Scanner(System.in);
String op = sc.next();
int a = 12, b = 4;
int r = switch (op) {
    case "+" -> a + b;
    case "-" -> a - b;
    case "*" -> a * b;
    default -> a / b;
};
System.out.println(a + " " + op + " " + b + " = " + r);`), input: '*'}],
   exercises: [{id: 'java-cond-3', title: ['Dia da semana', 'Day of the week'], prompt: ['Lê um número de 1 a 7 e mostra o dia: 1 domingo, 2 segunda, 3 terca, 4 quarta, 5 quinta, 6 sexta, 7 sabado. Qualquer outro número: invalido.', 'Read a number from 1 to 7 and print the day: 1 domingo, 2 segunda, 3 terca, 4 quarta, 5 quinta, 6 sexta, 7 sabado. Any other number: invalido.'],
    starter: main(c`
Scanner sc = new Scanner(System.in);
int d = sc.nextInt();
String nome = switch (d) {
    case 1 -> "domingo";
    default -> "invalido";
};
System.out.println(nome);`), input: '1', tests: [{n: '1 → domingo', in: '1', last: 'domingo'}, {n: '4 → quarta', in: '4', last: 'quarta'}, {n: '7 → sabado', in: '7', last: 'sabado'}, {n: '9 → invalido', in: '9', last: 'invalido'}],
    hint: ['Um case para cada dia: case 2 -> "segunda"; e assim por diante.', 'One case per day: case 2 -> "segunda"; and so on.'], solution: main(c`
Scanner sc = new Scanner(System.in);
int d = sc.nextInt();
String nome = switch (d) {
    case 1 -> "domingo";
    case 2 -> "segunda";
    case 3 -> "terca";
    case 4 -> "quarta";
    case 5 -> "quinta";
    case 6 -> "sexta";
    case 7 -> "sabado";
    default -> "invalido";
};
System.out.println(nome);`)}]},

  'java-lacos': {blocks: [
   {t: ['Um laço dentro do outro: para cada volta do laço de fora, o de dentro roda inteiro. Assim se monta uma tabela, uma grade ou um desenho com caracteres.', 'A loop inside another: for each round of the outer loop, the inner one runs completely. That is how you build a table, a grid or a drawing with characters.']},
   {code: main(c`
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        System.out.print(i * j + "\t");
    }
    System.out.println();
}`, '')}],
   exercises: [{id: 'java-laco-3', title: ['Quadrado de asteriscos', 'Square of asterisks'], prompt: ['Lê n e desenha um quadrado n×n de asteriscos: n linhas com n * cada.', 'Read n and draw an n×n square of asterisks: n lines with n * each.'],
    starter: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
for (int i = 0; i < n; i++) {
    System.out.print("*");
}`), input: '3', tests: [{n: 'n = 3', in: '3', lines: ['***', '***', '***']}, {n: 'n = 1', in: '1', lines: ['*']}],
    hint: ['Precisa de dois for: o de dentro mostra n asteriscos com print, e depois dele um println() quebra a linha.', 'You need two loops: the inner one prints n asterisks with print, and after it println() ends the line.'], solution: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        System.out.print("*");
    }
    System.out.println();
}`)}]},

  'java-metodos': {blocks: [
   {t: ['Métodos que devolvem boolean respondem perguntas: ehPrimo(7) é true ou false. Com eles, o main fica parecendo uma frase.', 'Methods that return boolean answer questions: ehPrimo(7) is true or false. With them, main reads almost like a sentence.']},
   {code: c`
public class Main {
    static boolean ehPrimo(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 20; n++) {
            if (ehPrimo(n)) System.out.print(n + " ");
        }
        System.out.println();
    }
}`}],
   exercises: [{id: 'java-met-3', title: ['Quantos primos', 'How many primes'], prompt: ['Completa contarPrimos(n), que devolve quantos números primos existem de 2 até n. O método ehPrimo já está pronto.', 'Complete contarPrimos(n), which returns how many primes there are from 2 to n. The method ehPrimo is ready.'],
    starter: c`
import java.util.Scanner;

public class Main {
    static boolean ehPrimo(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    static int contarPrimos(int n) {
        return 0;
    }

    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        System.out.println(contarPrimos(n));
    }
}`, input: '10', tests: [{n: '10 → 4', in: '10', last: '4'}, {n: '20 → 8', in: '20', last: '8'}, {n: '1 → 0', in: '1', last: '0'}],
    hint: ['int total = 0; for (int k = 2; k <= n; k++) if (ehPrimo(k)) total++; return total;', 'int total = 0; for (int k = 2; k <= n; k++) if (ehPrimo(k)) total++; return total;'], solution: c`
import java.util.Scanner;

public class Main {
    static boolean ehPrimo(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    static int contarPrimos(int n) {
        int total = 0;
        for (int k = 2; k <= n; k++) {
            if (ehPrimo(k)) total++;
        }
        return total;
    }

    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        System.out.println(contarPrimos(n));
    }
}`}]},

  'java-colecoes': {blocks: [
   {t: ['A classe Collections tem ferramentas prontas para listas: sort, max, min, reverse. E removeIf(x -> condição) apaga todos os itens que cumprem a condição de uma vez.', 'The Collections class has ready-made tools for lists: sort, max, min, reverse. And removeIf(x -> condition) deletes every item matching the condition at once.']},
   {code: main(c`
ArrayList<Integer> v = new ArrayList<>(List.of(5, 2, 9, 1, 8));
Collections.sort(v);
System.out.println(v);
System.out.println("maior: " + Collections.max(v));
v.removeIf(x -> x % 2 == 0);
System.out.println("sem pares: " + v);`)}],
   exercises: [{id: 'java-col-3', title: ['Sem negativos', 'No negatives'], prompt: ['Lê números até acabar a entrada, tira os negativos e mostra a lista no formato do ArrayList, como [3, 4, 9].', 'Read numbers until the input ends, remove the negatives and print the list in ArrayList format, like [3, 4, 9].'],
    starter: main(c`
Scanner sc = new Scanner(System.in);
ArrayList<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
System.out.println(v);`), input: '3 -1 4 -5 9', tests: [{n: '3 -1 4 -5 9 → [3, 4, 9]', in: '3 -1 4 -5 9', eq: '[3, 4, 9]'}, {n: ['só negativos', 'only negatives'], in: '-1 -2', eq: '[]'}],
    hint: ['Antes de mostrar: v.removeIf(x -> x < 0);', 'Before printing: v.removeIf(x -> x < 0);'], solution: main(c`
Scanner sc = new Scanner(System.in);
ArrayList<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
v.removeIf(x -> x < 0);
System.out.println(v);`)}]},

  'java-strings': {blocks: [
   {t: ['A classe Character examina letras: Character.isLetter, isDigit, isUpperCase. toCharArray() transforma a String num array de char para percorrer com for.', 'The Character class inspects characters: Character.isLetter, isDigit, isUpperCase. toCharArray() turns the String into a char array to loop over.']},
   {code: main(c`
String s = "Rio Grande 2027";
int letras = 0, digitos = 0;
for (char ch : s.toCharArray()) {
    if (Character.isLetter(ch)) letras++;
    else if (Character.isDigit(ch)) digitos++;
}
System.out.println(letras + " letras e " + digitos + " algarismos");`, '')}],
   exercises: [{id: 'java-str-3', title: ['Palíndromo', 'Palindrome'], prompt: ['Lê uma palavra e mostra sim se ela é igual de trás para frente, sem ligar para maiúsculas (Arara conta), ou nao se não for.', 'Read a word and print sim if it reads the same backwards, ignoring case (Arara counts), or nao otherwise.'],
    starter: main(c`
Scanner sc = new Scanner(System.in);
String p = sc.next();
String inv = new StringBuilder(p).reverse().toString();
System.out.println(p.equals(inv) ? "sim" : "nao");`), input: 'Arara', tests: [{n: 'Arara → sim', in: 'Arara', last: 'sim'}, {n: 'furg → nao', in: 'furg', last: 'nao'}, {n: 'ovo → sim', in: 'ovo', last: 'sim'}],
    hint: ['Troca equals por equalsIgnoreCase.', 'Replace equals with equalsIgnoreCase.'], solution: main(c`
Scanner sc = new Scanner(System.in);
String p = sc.next();
String inv = new StringBuilder(p).reverse().toString();
System.out.println(p.equalsIgnoreCase(inv) ? "sim" : "nao");`)}]},

  'java-objetos': {blocks: [
   {t: ['Todo objeto tem um método toString(), usado quando ele é impresso ou somado a um texto. Se tu não escrever o teu, aparece algo como Produto@1b6d3586.', 'Every object has a toString() method, used when it is printed or joined to text. If you do not write yours, you get something like Produto@1b6d3586.']},
   {code: c`
class Produto {
    String nome;
    int qtd;

    Produto(String nome, int qtd) {
        this.nome = nome;
        this.qtd = qtd;
    }

    @Override
    public String toString() {
        return nome + " (" + qtd + " un.)";
    }
}

public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("café", 3);
        System.out.println(p);
        System.out.println("No carrinho: " + p);
    }
}`}],
   exercises: [{id: 'java-obj-3', title: ['Placar', 'Scoreboard'], prompt: ['A entrada tem uma sequência de c (gol da casa) e f (gol de fora). Completa a classe Placar com golCasa(), golFora() e toString() no formato Casa 2 x 1 Fora.', 'The input is a sequence of c (home goal) and f (away goal). Complete the Placar class with golCasa(), golFora() and toString() as Casa 2 x 1 Fora.'],
    starter: c`
import java.util.Scanner;

class Placar {
    private int casa, fora;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Placar p = new Placar();
        while (sc.hasNext()) {
            if (sc.next().equals("c")) p.golCasa();
            else p.golFora();
        }
        System.out.println(p);
    }
}`, input: 'c f c', tests: [{n: 'c f c → Casa 2 x 1 Fora', in: 'c f c', eq: 'Casa 2 x 1 Fora'}, {n: ['sem gols', 'no goals'], in: '', eq: 'Casa 0 x 0 Fora'}],
    hint: ['void golCasa() { casa++; } void golFora() { fora++; } e public String toString() { return "Casa " + casa + " x " + fora + " Fora"; }', 'void golCasa() { casa++; } void golFora() { fora++; } and public String toString() { return "Casa " + casa + " x " + fora + " Fora"; }'], solution: c`
import java.util.Scanner;

class Placar {
    private int casa, fora;

    void golCasa() { casa++; }
    void golFora() { fora++; }

    @Override
    public String toString() {
        return "Casa " + casa + " x " + fora + " Fora";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Placar p = new Placar();
        while (sc.hasNext()) {
            if (sc.next().equals("c")) p.golCasa();
            else p.golFora();
        }
        System.out.println(p);
    }
}`}]},
 };
 for (const m of T.modules) for (const l of m.lessons) { const x = more[l.id]; if (x) { l.blocks.push(...x.blocks); l.exercises.push(...x.exercises); } }

 const m3 = {id: 'java-m3', title: ['Orientação a objetos de verdade', 'Object orientation in depth'], lessons: [
  {id: 'java-heranca', title: ['Herança', 'Inheritance'],
   lead: ['Com extends, uma classe aproveita tudo de outra e muda só o que precisa.', 'With extends, a class reuses everything from another and changes only what it needs.'],
   blocks: [
    {t: ['class Cachorro extends Animal: o Cachorro herda os atributos e métodos do Animal. Com @Override, ele troca o comportamento de um método herdado.', 'class Cachorro extends Animal: Cachorro inherits Animal’s fields and methods. With @Override, it replaces the behaviour of an inherited method.']},
    {code: c`
class Animal {
    String nome;

    Animal(String nome) { this.nome = nome; }

    String som() { return "..."; }

    void falar() { System.out.println(nome + " faz " + som()); }
}

class Cachorro extends Animal {
    Cachorro(String nome) { super(nome); }

    @Override
    String som() { return "au au"; }
}

public class Main {
    public static void main(String[] args) {
        new Animal("Bicho").falar();
        new Cachorro("Rex").falar();
    }
}`},
    {t: ['super(nome) chama o construtor da classe mãe, e super.metodo() usa a versão dela de um método. Assim a filha acrescenta sem repetir código.', 'super(nome) calls the parent constructor, and super.metodo() uses the parent’s version of a method. That way the child adds without repeating code.']},
    {code: c`
class Pessoa {
    String nome;
    Pessoa(String nome) { this.nome = nome; }
    String apresentar() { return "Oi, eu sou " + nome; }
}

class Estudante extends Pessoa {
    String curso;
    Estudante(String nome, String curso) {
        super(nome);
        this.curso = curso;
    }
    @Override
    String apresentar() { return super.apresentar() + " e estudo " + curso; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Estudante("Daniel", "EC").apresentar());
    }
}`},
    {t: ['Polimorfismo: uma variável do tipo Animal pode guardar um Cachorro, e o método chamado é o do objeto de verdade. Uma lista de Animal mistura vários tipos.', 'Polymorphism: a variable of type Animal can hold a Cachorro, and the method that runs is the real object’s. A list of Animal mixes several kinds.']},
    {code: c`
import java.util.*;

class Animal {
    String som() { return "..."; }
}
class Vaca extends Animal {
    @Override String som() { return "muu"; }
}
class Pato extends Animal {
    @Override String som() { return "quack"; }
}

public class Main {
    public static void main(String[] args) {
        List<Animal> fazenda = List.of(new Vaca(), new Pato(), new Vaca());
        for (Animal a : fazenda) System.out.println(a.som());
    }
}`},
   ],
   map: {center: ['Herança', 'Inheritance'], branches: [
    [['Herdar', 'Inherit'], ['class B extends A', ['ganha atributos e métodos', 'gets fields and methods']]],
    [['Trocar', 'Override'], ['@Override', ['mesmo nome, outro comportamento', 'same name, new behaviour']]],
    [['Pai', 'Parent'], ['super(...)', 'super.metodo()']],
    [['Polimorfismo', 'Polymorphism'], ['Animal a = new Vaca();', ['roda o método do objeto', 'runs the object’s method']]],
   ]},
   exercises: [
    {id: 'java-her-1', title: ['Gato', 'Cat'], prompt: ['O main usa uma classe Gato que ainda não existe. Cria Gato extends Animal, com som() devolvendo miau.', 'main uses a Gato class that does not exist yet. Create Gato extends Animal, with som() returning miau.'],
     starter: c`
class Animal {
    String nome;
    Animal(String nome) { this.nome = nome; }
    String som() { return "..."; }
    void falar() { System.out.println(nome + " faz " + som()); }
}

public class Main {
    public static void main(String[] args) {
        new Gato("Mimi").falar();
    }
}`, tests: [{n: ['Mimi faz miau', 'Mimi says miau'], has: 'Mimi faz miau'}],
     hint: ['class Gato extends Animal { Gato(String nome) { super(nome); } @Override String som() { return "miau"; } }', 'class Gato extends Animal { Gato(String nome) { super(nome); } @Override String som() { return "miau"; } }'], solution: c`
class Animal {
    String nome;
    Animal(String nome) { this.nome = nome; }
    String som() { return "..."; }
    void falar() { System.out.println(nome + " faz " + som()); }
}

class Gato extends Animal {
    Gato(String nome) { super(nome); }

    @Override
    String som() { return "miau"; }
}

public class Main {
    public static void main(String[] args) {
        new Gato("Mimi").falar();
    }
}`},
    {id: 'java-her-2', title: ['Funcionário e gerente', 'Employee and manager'], prompt: ['Cada linha tem f salário (funcionário) ou g salário (gerente). O gerente recebe 1000 a mais. Completa Gerente com @Override em salarioFinal().', 'Each line has f salary (employee) or g salary (manager). The manager gets 1000 more. Complete Gerente with @Override on salarioFinal().'],
     starter: c`
import java.util.Scanner;

class Funcionario {
    int salario;
    Funcionario(int salario) { this.salario = salario; }
    int salarioFinal() { return salario; }
}

class Gerente extends Funcionario {
    Gerente(int salario) { super(salario); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String tipo = sc.next();
            int s = sc.nextInt();
            Funcionario f = tipo.equals("g") ? new Gerente(s) : new Funcionario(s);
            System.out.println(f.salarioFinal());
        }
    }
}`, input: 'f 2000\ng 3000', tests: [{n: ['funcionário e gerente', 'employee and manager'], in: 'f 2000\ng 3000', lines: ['2000', '4000']}, {n: ['só gerente', 'manager only'], in: 'g 1500', lines: ['2500']}],
     hint: ['Dentro de Gerente: @Override int salarioFinal() { return salario + 1000; }', 'Inside Gerente: @Override int salarioFinal() { return salario + 1000; }'], solution: c`
import java.util.Scanner;

class Funcionario {
    int salario;
    Funcionario(int salario) { this.salario = salario; }
    int salarioFinal() { return salario; }
}

class Gerente extends Funcionario {
    Gerente(int salario) { super(salario); }

    @Override
    int salarioFinal() { return salario + 1000; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String tipo = sc.next();
            int s = sc.nextInt();
            Funcionario f = tipo.equals("g") ? new Gerente(s) : new Funcionario(s);
            System.out.println(f.salarioFinal());
        }
    }
}`},
    {id: 'java-her-3', title: ['Usando o super', 'Using super'], prompt: ['Completa apresentar() do Estudante para devolver a frase do pai seguida de " e estudo " e o curso: Oi, eu sou Ana e estudo GEO.', 'Complete Estudante’s apresentar() to return the parent’s sentence followed by " e estudo " and the course: Oi, eu sou Ana e estudo GEO.'],
     starter: c`
import java.util.Scanner;

class Pessoa {
    String nome;
    Pessoa(String nome) { this.nome = nome; }
    String apresentar() { return "Oi, eu sou " + nome; }
}

class Estudante extends Pessoa {
    String curso;
    Estudante(String nome, String curso) {
        super(nome);
        this.curso = curso;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(new Estudante(sc.next(), sc.next()).apresentar());
    }
}`, input: 'Ana GEO', tests: [{n: 'Ana GEO', in: 'Ana GEO', eq: 'Oi, eu sou Ana e estudo GEO'}, {n: 'Daniel EC', in: 'Daniel EC', eq: 'Oi, eu sou Daniel e estudo EC'}, {n: ['usa super', 'uses super'], in: 'a b', src: 'super.apresentar'}],
     hint: ['@Override String apresentar() { return super.apresentar() + " e estudo " + curso; }', '@Override String apresentar() { return super.apresentar() + " e estudo " + curso; }'], solution: c`
import java.util.Scanner;

class Pessoa {
    String nome;
    Pessoa(String nome) { this.nome = nome; }
    String apresentar() { return "Oi, eu sou " + nome; }
}

class Estudante extends Pessoa {
    String curso;
    Estudante(String nome, String curso) {
        super(nome);
        this.curso = curso;
    }

    @Override
    String apresentar() { return super.apresentar() + " e estudo " + curso; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(new Estudante(sc.next(), sc.next()).apresentar());
    }
}`},
   ]},

  {id: 'java-interfaces', title: ['Interfaces', 'Interfaces'],
   lead: ['Uma interface é um contrato: diz quais métodos uma classe precisa ter, sem dizer como.', 'An interface is a contract: it says which methods a class must have, without saying how.'],
   blocks: [
    {t: ['interface Forma { int area(); } — quem escreve implements Forma se compromete a ter o método area(). Classes bem diferentes podem cumprir o mesmo contrato.', 'interface Forma { int area(); } — whoever writes implements Forma promises to have the area() method. Very different classes can fulfil the same contract.']},
    {code: c`
import java.util.*;

interface Forma {
    int area();
}

class Quadrado implements Forma {
    int lado;
    Quadrado(int lado) { this.lado = lado; }
    public int area() { return lado * lado; }
}

class Triangulo implements Forma {
    int base, altura;
    Triangulo(int b, int h) { base = b; altura = h; }
    public int area() { return base * altura / 2; }
}

public class Main {
    public static void main(String[] args) {
        List<Forma> formas = List.of(new Quadrado(3), new Triangulo(4, 5));
        int total = 0;
        for (Forma f : formas) total += f.area();
        System.out.println("área total: " + total);
    }
}`},
    {t: ['A interface Comparable<T> é o contrato de "sei me comparar". Com compareTo, Collections.sort ordena os teus objetos: negativo vem antes, positivo vem depois.', 'The Comparable<T> interface is the "I know how to compare myself" contract. With compareTo, Collections.sort orders your objects: negative comes first, positive comes after.']},
    {code: c`
import java.util.*;

class Aluno implements Comparable<Aluno> {
    String nome;
    int nota;
    Aluno(String nome, int nota) { this.nome = nome; this.nota = nota; }
    public int compareTo(Aluno outro) { return outro.nota - this.nota; }
}

public class Main {
    public static void main(String[] args) {
        List<Aluno> turma = new ArrayList<>(List.of(new Aluno("Ana", 8), new Aluno("Caio", 10), new Aluno("Bia", 6)));
        Collections.sort(turma);
        for (Aluno a : turma) System.out.println(a.nome + " " + a.nota);
    }
}`},
    {t: ['Se uma classe diz implements e esquece um método do contrato, o código nem compila. A interface protege contra esquecimentos.', 'If a class says implements and forgets a method of the contract, the code does not even compile. The interface guards against forgetting.']},
    {code: c`
interface Falante {
    String falar();
}

class Pessoa implements Falante {
    public String falar() { return "Olá!"; }
}

public class Main {
    public static void main(String[] args) {
        Falante f = new Pessoa();
        System.out.println(f.falar());
    }
}`},
   ],
   map: {center: ['Interfaces', 'Interfaces'], branches: [
    [['Contrato', 'Contract'], ['interface Forma { int area(); }']],
    [['Cumprir', 'Fulfil'], ['implements Forma', 'public int area()']],
    [['Usar', 'Use'], ['List<Forma>', ['um tipo para várias classes', 'one type, many classes']]],
    [['Ordenar', 'Sort'], ['Comparable<T>', 'compareTo']],
   ]},
   exercises: [
    {id: 'java-int-1', title: ['Retângulo também é forma', 'Rectangle is a shape too'], prompt: ['O main usa Retangulo(base, altura), que ainda não existe. Cria a classe implementando Forma.', 'main uses Retangulo(base, height), which does not exist yet. Create the class implementing Forma.'],
     starter: c`
import java.util.*;

interface Forma {
    int area();
}

class Quadrado implements Forma {
    int lado;
    Quadrado(int lado) { this.lado = lado; }
    public int area() { return lado * lado; }
}

public class Main {
    public static void main(String[] args) {
        List<Forma> formas = List.of(new Quadrado(3), new Retangulo(2, 5));
        int total = 0;
        for (Forma f : formas) total += f.area();
        System.out.println(total);
    }
}`, tests: [{n: ['9 + 10 = 19', '9 + 10 = 19'], last: '19'}],
     hint: ['class Retangulo implements Forma { int b, h; Retangulo(int b, int h) { this.b = b; this.h = h; } public int area() { return b * h; } }', 'class Retangulo implements Forma { int b, h; Retangulo(int b, int h) { this.b = b; this.h = h; } public int area() { return b * h; } }'], solution: c`
import java.util.*;

interface Forma {
    int area();
}

class Quadrado implements Forma {
    int lado;
    Quadrado(int lado) { this.lado = lado; }
    public int area() { return lado * lado; }
}

class Retangulo implements Forma {
    int b, h;
    Retangulo(int b, int h) { this.b = b; this.h = h; }
    public int area() { return b * h; }
}

public class Main {
    public static void main(String[] args) {
        List<Forma> formas = List.of(new Quadrado(3), new Retangulo(2, 5));
        int total = 0;
        for (Forma f : formas) total += f.area();
        System.out.println(total);
    }
}`},
    {id: 'java-int-2', title: ['Ranking com Comparable', 'Ranking with Comparable'], prompt: ['Lê linhas "nome nota" até acabar a entrada e mostra os nomes da maior para a menor nota. Falta o compareTo.', 'Read lines "name grade" until the input ends and print the names from highest to lowest grade. compareTo is missing.'],
     starter: c`
import java.util.*;

class Aluno implements Comparable<Aluno> {
    String nome;
    int nota;
    Aluno(String nome, int nota) { this.nome = nome; this.nota = nota; }
    public int compareTo(Aluno outro) { return 0; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Aluno> turma = new ArrayList<>();
        while (sc.hasNext()) turma.add(new Aluno(sc.next(), sc.nextInt()));
        Collections.sort(turma);
        for (Aluno a : turma) System.out.println(a.nome);
    }
}`, input: 'ana 8\nbia 6\ncaio 9', tests: [{n: ['três alunos', 'three students'], in: 'ana 8\nbia 6\ncaio 9', lines: ['caio', 'ana', 'bia']}, {n: ['ordem invertida', 'reversed input'], in: 'x 1\ny 2', lines: ['y', 'x']}],
     hint: ['Para a maior nota vir primeiro: return outro.nota - this.nota;', 'For the highest grade to come first: return outro.nota - this.nota;'], solution: c`
import java.util.*;

class Aluno implements Comparable<Aluno> {
    String nome;
    int nota;
    Aluno(String nome, int nota) { this.nome = nome; this.nota = nota; }
    public int compareTo(Aluno outro) { return outro.nota - this.nota; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Aluno> turma = new ArrayList<>();
        while (sc.hasNext()) turma.add(new Aluno(sc.next(), sc.nextInt()));
        Collections.sort(turma);
        for (Aluno a : turma) System.out.println(a.nome);
    }
}`},
    {id: 'java-int-3', title: ['Cumprindo o contrato', 'Keeping the contract'], prompt: ['O Robo diz que implementa Falante, mas não compila. Roda, lê o erro e completa o Robo para ele dizer Bip bop.', 'Robo says it implements Falante, but it does not compile. Run it, read the error and complete Robo so it says Bip bop.'],
     starter: c`
import java.util.*;

interface Falante {
    String falar();
}

class Pessoa implements Falante {
    public String falar() { return "Olá!"; }
}

class Robo implements Falante {
}

public class Main {
    public static void main(String[] args) {
        for (Falante f : List.of(new Pessoa(), new Robo())) System.out.println(f.falar());
    }
}`, tests: [{n: ['os dois falam', 'both speak'], lines: ['Olá!', 'Bip bop']}],
     hint: ['O erro diz que Robo não implementa falar(). Dentro do Robo: public String falar() { return "Bip bop"; }', 'The error says Robo does not implement falar(). Inside Robo: public String falar() { return "Bip bop"; }'], solution: c`
import java.util.*;

interface Falante {
    String falar();
}

class Pessoa implements Falante {
    public String falar() { return "Olá!"; }
}

class Robo implements Falante {
    public String falar() { return "Bip bop"; }
}

public class Main {
    public static void main(String[] args) {
        for (Falante f : List.of(new Pessoa(), new Robo())) System.out.println(f.falar());
    }
}`},
   ]},

  {id: 'java-mapas', title: ['HashMap e TreeMap', 'HashMap and TreeMap'],
   lead: ['Map guarda pares chave → valor: o nome leva ao telefone, a palavra leva à contagem.', 'A Map stores key → value pairs: the name leads to the phone, the word leads to its count.'],
   blocks: [
    {t: ['HashMap é o mais rápido, mas não guarda ordem; TreeMap mantém as chaves em ordem alfabética. Os dois usam put para gravar e get para ler.', 'HashMap is the fastest but keeps no order; TreeMap keeps the keys in alphabetical order. Both use put to write and get to read.']},
    {code: main(c`
Map<String, Integer> idade = new TreeMap<>();
idade.put("Daniel", 19);
idade.put("Ana", 21);
System.out.println(idade.get("Ana"));
for (Map.Entry<String, Integer> e : idade.entrySet()) {
    System.out.println(e.getKey() + " tem " + e.getValue());
}`)},
    {t: ['Para contar, getOrDefault(chave, 0) lê o valor atual ou 0 se a chave não existir: conta.put(p, conta.getOrDefault(p, 0) + 1).', 'To count, getOrDefault(key, 0) reads the current value, or 0 if the key does not exist: conta.put(p, conta.getOrDefault(p, 0) + 1).']},
    {code: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> conta = new TreeMap<>();
while (sc.hasNext()) {
    String p = sc.next();
    conta.put(p, conta.getOrDefault(p, 0) + 1);
}
System.out.println(conta);`), input: 'uva banana uva kiwi uva'},
    {t: ['containsKey testa se a chave existe. Antes de ler um valor que pode faltar, testa: assim tu evita o null.', 'containsKey tests whether a key exists. Before reading a value that may be missing, test it: that way you avoid null.']},
    {code: main(c`
Map<String, String> capital = new HashMap<>();
capital.put("RS", "Porto Alegre");
capital.put("SC", "Florianópolis");
for (String uf : List.of("RS", "SP")) {
    if (capital.containsKey(uf)) System.out.println(uf + ": " + capital.get(uf));
    else System.out.println(uf + ": não cadastrado");
}`)},
   ],
   map: {center: ['Map', 'Map'], branches: [
    [['Tipos', 'Kinds'], [['HashMap: rápido', 'HashMap: fast'], ['TreeMap: em ordem', 'TreeMap: ordered']]],
    [['Gravar e ler', 'Write and read'], ['put(k, v)', 'get(k)']],
    [['Contar', 'Count'], ['getOrDefault(k, 0) + 1']],
    [['Percorrer', 'Walk'], ['entrySet()', 'containsKey(k)']],
   ]},
   exercises: [
    {id: 'java-map-1', title: ['Frequência de palavras', 'Word frequency'], prompt: ['Lê palavras até acabar a entrada e mostra cada palavra com sua contagem, "palavra n", em ordem alfabética.', 'Read words until the input ends and print each word with its count, "word n", in alphabetical order.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> conta = new TreeMap<>();
while (sc.hasNext()) {
    String p = sc.next();
}`), input: 'pao leite pao cafe pao', tests: [{n: ['pão 3 vezes', 'bread 3 times'], in: 'pao leite pao cafe pao', lines: ['cafe 1', 'leite 1', 'pao 3']}, {n: ['uma palavra', 'one word'], in: 'oi', lines: ['oi 1']}],
     hint: ['No laço: conta.put(p, conta.getOrDefault(p, 0) + 1); no fim, percorre o entrySet mostrando chave e valor.', 'In the loop: conta.put(p, conta.getOrDefault(p, 0) + 1); at the end, walk entrySet printing key and value.'], solution: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> conta = new TreeMap<>();
while (sc.hasNext()) {
    String p = sc.next();
    conta.put(p, conta.getOrDefault(p, 0) + 1);
}
for (Map.Entry<String, Integer> e : conta.entrySet()) {
    System.out.println(e.getKey() + " " + e.getValue());
}`)},
    {id: 'java-map-2', title: ['Agenda', 'Phone book'], prompt: ['Lê n, depois n pares "nome telefone" e por fim um nome. Mostra o telefone desse nome ou nao encontrado.', 'Read n, then n pairs "name phone" and finally a name. Print that name’s phone or nao encontrado.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
Map<String, String> agenda = new HashMap<>();
for (int i = 0; i < n; i++) {
    String nome = sc.next(), tel = sc.next();
}
String busca = sc.next();
System.out.println(agenda.get(busca));`), input: '2\nana 5399\nbia 5311\nbia', tests: [{n: ['acha a Bia', 'finds Bia'], in: '2\nana 5399\nbia 5311\nbia', last: '5311'}, {n: ['nome que não existe', 'missing name'], in: '1\nana 5399\ncaio', has: 'nao encontrado'}],
     hint: ['Grava com agenda.put(nome, tel); e mostra agenda.getOrDefault(busca, "nao encontrado").', 'Store with agenda.put(nome, tel); and print agenda.getOrDefault(busca, "nao encontrado").'], solution: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
Map<String, String> agenda = new HashMap<>();
for (int i = 0; i < n; i++) {
    String nome = sc.next(), tel = sc.next();
    agenda.put(nome, tel);
}
String busca = sc.next();
System.out.println(agenda.getOrDefault(busca, "nao encontrado"));`)},
    {id: 'java-map-3', title: ['Letra mais comum', 'Most common letter'], prompt: ['Lê uma palavra e mostra a letra que mais aparece e quantas vezes, como "a 3". Em empate, vale a que vem primeiro no alfabeto.', 'Read a word and print the letter that appears most and how many times, like "a 3". On a tie, the one first in the alphabet wins.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
String p = sc.next();
Map<Character, Integer> conta = new TreeMap<>();`), input: 'banana', tests: [{n: 'banana → a 3', in: 'banana', has: 'a 3'}, {n: ['empate: abab → a 2', 'tie: abab → a 2'], in: 'abab', has: 'a 2'}, {n: 'furg → f 1', in: 'furg', has: 'f 1'}],
     hint: ['Conta cada char com getOrDefault. O TreeMap já está em ordem: troca o campeão só quando a contagem for maior.', 'Count each char with getOrDefault. The TreeMap is already ordered: replace the champion only when the count is greater.'], solution: main(c`
Scanner sc = new Scanner(System.in);
String p = sc.next();
Map<Character, Integer> conta = new TreeMap<>();
for (char ch : p.toCharArray()) conta.put(ch, conta.getOrDefault(ch, 0) + 1);
char melhor = ' ';
int maior = 0;
for (Map.Entry<Character, Integer> e : conta.entrySet()) {
    if (e.getValue() > maior) {
        maior = e.getValue();
        melhor = e.getKey();
    }
}
System.out.println(melhor + " " + maior);`)},
   ]},

  {id: 'java-excecoes', title: ['Exceções', 'Exceptions'],
   lead: ['Exceções são os erros que acontecem com o programa rodando. Com try e catch, ele trata o problema e segue em frente.', 'Exceptions are errors that happen while the program runs. With try and catch, it handles the problem and keeps going.'],
   blocks: [
    {t: ['Integer.parseInt("abc") dispara NumberFormatException. Dentro de um try, o erro pula para o catch em vez de derrubar o programa.', 'Integer.parseInt("abc") throws NumberFormatException. Inside a try, the error jumps to catch instead of crashing the program.']},
    {code: main(c`
for (String t : List.of("10", "dez", "7")) {
    try {
        System.out.println(Integer.parseInt(t) * 2);
    } catch (NumberFormatException e) {
        System.out.println("\"" + t + "\" não é número");
    }
}`)},
    {t: ['Tu também pode disparar uma exceção quando algo não faz sentido: throw new IllegalArgumentException("mensagem"). Quem chamou decide o que fazer no catch, e e.getMessage() devolve a mensagem.', 'You can also throw an exception when something makes no sense: throw new IllegalArgumentException("message"). The caller decides what to do in catch, and e.getMessage() returns the message.']},
    {code: c`
public class Main {
    static double raiz(double x) {
        if (x < 0) throw new IllegalArgumentException("negativo não tem raiz real");
        return Math.sqrt(x);
    }

    public static void main(String[] args) {
        for (double x : new double[]{16, -4}) {
            try {
                System.out.println(raiz(x));
            } catch (IllegalArgumentException e) {
                System.out.println("erro: " + e.getMessage());
            }
        }
    }
}`},
    {t: ['Divisão inteira por zero dispara ArithmeticException. O bloco finally roda sempre, com erro ou sem: bom lugar para fechar arquivos e conexões.', 'Integer division by zero throws ArithmeticException. The finally block always runs, error or not: a good place to close files and connections.']},
    {code: main(c`
int[] divisores = {2, 0};
for (int d : divisores) {
    try {
        System.out.println(10 / d);
    } catch (ArithmeticException e) {
        System.out.println("não dá para dividir por zero");
    } finally {
        System.out.println("tentou com " + d);
    }
}`, '')},
   ],
   map: {center: ['Exceções', 'Exceptions'], branches: [
    [['Tratar', 'Handle'], ['try { } catch (Tipo e) { }']],
    [['Comuns', 'Common'], ['NumberFormatException', 'ArithmeticException']],
    [['Disparar', 'Throw'], ['throw new IllegalArgumentException(...)', 'e.getMessage()']],
    [['Sempre', 'Always'], ['finally { }']],
   ]},
   exercises: [
    {id: 'java-exc-1', title: ['Somar só os números', 'Add only the numbers'], prompt: ['Lê palavras até acabar a entrada e soma as que forem números inteiros, ignorando as outras.', 'Read words until the input ends and add up the ones that are integers, ignoring the rest.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int soma = 0;
while (sc.hasNext()) {
    soma += Integer.parseInt(sc.next());
}
System.out.println(soma);`), input: '10 abc 5 x7 -3', tests: [{n: ['10 + 5 − 3 = 12', '10 + 5 − 3 = 12'], in: '10 abc 5 x7 -3', last: '12'}, {n: ['nenhum número', 'no numbers'], in: 'oi tchau', last: '0'}],
     hint: ['Coloca a soma dentro de try { ... } catch (NumberFormatException e) { } — o catch pode ficar vazio, só para ignorar.', 'Put the addition inside try { ... } catch (NumberFormatException e) { } — the catch can stay empty, just to ignore.'], solution: main(c`
Scanner sc = new Scanner(System.in);
int soma = 0;
while (sc.hasNext()) {
    String t = sc.next();
    try {
        soma += Integer.parseInt(t);
    } catch (NumberFormatException e) {
    }
}
System.out.println(soma);`)},
    {id: 'java-exc-2', title: ['Idade válida', 'Valid age'], prompt: ['Completa validar(idade): se for menor que 0 ou maior que 130, dispara IllegalArgumentException com a mensagem idade invalida. O main mostra ok X ou a mensagem.', 'Complete validar(idade): if it is below 0 or above 130, throw IllegalArgumentException with the message idade invalida. main prints ok X or the message.'],
     starter: c`
import java.util.Scanner;

public class Main {
    static void validar(int idade) {
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextInt()) {
            int i = sc.nextInt();
            try {
                validar(i);
                System.out.println("ok " + i);
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}`, input: '19 -2 200 130', tests: [{n: ['mistura', 'mixed'], in: '19 -2 200 130', lines: ['ok 19', 'idade invalida', 'idade invalida', 'ok 130']}, {n: ['zero vale', 'zero is valid'], in: '0', lines: ['ok 0']}],
     hint: ['if (idade < 0 || idade > 130) throw new IllegalArgumentException("idade invalida");', 'if (idade < 0 || idade > 130) throw new IllegalArgumentException("idade invalida");'], solution: c`
import java.util.Scanner;

public class Main {
    static void validar(int idade) {
        if (idade < 0 || idade > 130) throw new IllegalArgumentException("idade invalida");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextInt()) {
            int i = sc.nextInt();
            try {
                validar(i);
                System.out.println("ok " + i);
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}`},
    {id: 'java-exc-3', title: ['Divisão segura', 'Safe division'], prompt: ['Lê pares a b até acabar a entrada e mostra a / b (divisão inteira). Se b for 0, mostra erro: divisao por zero e continua.', 'Read pairs a b until the input ends and print a / b (integer division). If b is 0, print erro: divisao por zero and keep going.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
while (sc.hasNextInt()) {
    int a = sc.nextInt(), b = sc.nextInt();
    System.out.println(a / b);
}`), input: '10 2\n7 0\n9 3', tests: [{n: ['um zero no meio', 'a zero in the middle'], in: '10 2\n7 0\n9 3', lines: ['5', 'erro: divisao por zero', '3']}, {n: ['só zero', 'zero only'], in: '1 0', lines: ['erro: divisao por zero']}],
     hint: ['try { System.out.println(a / b); } catch (ArithmeticException e) { System.out.println("erro: divisao por zero"); }', 'try { System.out.println(a / b); } catch (ArithmeticException e) { System.out.println("erro: divisao por zero"); }'], solution: main(c`
Scanner sc = new Scanner(System.in);
while (sc.hasNextInt()) {
    int a = sc.nextInt(), b = sc.nextInt();
    try {
        System.out.println(a / b);
    } catch (ArithmeticException e) {
        System.out.println("erro: divisao por zero");
    }
}`)},
   ]},
 ]};

 const m4 = {id: 'java-m4', title: ['Resolvendo problemas', 'Solving problems'], lessons: [
  {id: 'java-matrizes', title: ['Matrizes', 'Matrices'],
   lead: ['int[][] é um array de arrays: linhas e colunas, como uma planilha.', 'int[][] is an array of arrays: rows and columns, like a spreadsheet.'],
   blocks: [
    {t: ['new int[3][4] cria 3 linhas com 4 colunas, tudo 0. m[i][j] é a linha i, coluna j; m.length é o número de linhas e m[0].length o de colunas.', 'new int[3][4] creates 3 rows with 4 columns, all 0. m[i][j] is row i, column j; m.length is the number of rows and m[0].length the number of columns.']},
    {code: main(c`
int[][] m = new int[3][4];
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[0].length; j++) {
        m[i][j] = i * 10 + j;
    }
}
for (int[] linha : m) System.out.println(Arrays.toString(linha));`)},
    {t: ['Para ler uma matriz, primeiro vêm as dimensões e depois os números linha por linha. Somar uma coluna é fixar j e variar i.', 'To read a matrix, the dimensions come first and then the numbers row by row. Adding a column means fixing j and varying i.']},
    {code: main(c`
Scanner sc = new Scanner(System.in);
int r = sc.nextInt(), c = sc.nextInt();
int[][] m = new int[r][c];
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++) m[i][j] = sc.nextInt();
for (int j = 0; j < c; j++) {
    int soma = 0;
    for (int i = 0; i < r; i++) soma += m[i][j];
    System.out.println("coluna " + j + ": " + soma);
}`), input: '2 3\n1 2 3\n4 5 6'},
    {t: ['Num mapa de pixels ou numa imagem de satélite, cada célula é m[i][j], e os 4 vizinhos ficam em (i−1, j), (i+1, j), (i, j−1) e (i, j+1).', 'In a pixel map or a satellite image, each cell is m[i][j], and its 4 neighbours are at (i−1, j), (i+1, j), (i, j−1) and (i, j+1).']},
    {code: main(c`
int[][] alt = {{1, 2, 1}, {2, 9, 3}, {1, 3, 2}};
int i = 1, j = 1;
int soma = alt[i - 1][j] + alt[i + 1][j] + alt[i][j - 1] + alt[i][j + 1];
System.out.println("centro " + alt[i][j] + ", vizinhos somam " + soma);`, '')},
   ],
   map: {center: ['Matrizes', 'Matrices'], branches: [
    [['Criar', 'Create'], ['new int[r][c]', '{{1, 2}, {3, 4}}']],
    [['Acessar', 'Access'], ['m[i][j]', 'm.length  m[0].length']],
    [['Percorrer', 'Walk'], [['for dentro de for', 'for inside for'], 'for (int[] linha : m)']],
    [['Mostrar', 'Print'], ['Arrays.toString(linha)']],
   ]},
   exercises: [
    {id: 'java-mat-1', title: ['Soma de cada linha', 'Sum of each row'], prompt: ['Lê r c e a matriz, e mostra a soma de cada linha, uma por linha.', 'Read r c and the matrix, and print the sum of each row, one per line.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int r = sc.nextInt(), c = sc.nextInt();
int[][] m = new int[r][c];
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++) m[i][j] = sc.nextInt();`), input: '2 3\n1 2 3\n4 5 6', tests: [{n: '2×3', in: '2 3\n1 2 3\n4 5 6', lines: ['6', '15']}, {n: '3×1', in: '3 1\n7\n-2\n0', lines: ['7', '-2', '0']}],
     hint: ['for (int[] linha : m) { int s = 0; for (int x : linha) s += x; System.out.println(s); }', 'for (int[] linha : m) { int s = 0; for (int x : linha) s += x; System.out.println(s); }'], solution: main(c`
Scanner sc = new Scanner(System.in);
int r = sc.nextInt(), c = sc.nextInt();
int[][] m = new int[r][c];
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++) m[i][j] = sc.nextInt();
for (int[] linha : m) {
    int s = 0;
    for (int x : linha) s += x;
    System.out.println(s);
}`)},
    {id: 'java-mat-2', title: ['Transposta', 'Transpose'], prompt: ['Lê r c e a matriz, e mostra a transposta: as colunas viram linhas, com números separados por espaço.', 'Read r c and the matrix, and print the transpose: columns become rows, numbers separated by spaces.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int r = sc.nextInt(), c = sc.nextInt();
int[][] m = new int[r][c];
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++) m[i][j] = sc.nextInt();
for (int i = 0; i < r; i++) {
    for (int j = 0; j < c; j++) System.out.print(m[i][j] + " ");
    System.out.println();
}`), input: '2 3\n1 2 3\n4 5 6', tests: [{n: ['2×3 vira 3×2', '2×3 becomes 3×2'], in: '2 3\n1 2 3\n4 5 6', lines: ['1 4', '2 5', '3 6']}, {n: ['1×2 vira 2×1', '1×2 becomes 2×1'], in: '1 2\n7 8', lines: ['7', '8']}],
     hint: ['Troca a ordem dos laços: por fora j, por dentro i, mostrando m[i][j].', 'Swap the loops: outer j, inner i, printing m[i][j].'], solution: main(c`
Scanner sc = new Scanner(System.in);
int r = sc.nextInt(), c = sc.nextInt();
int[][] m = new int[r][c];
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++) m[i][j] = sc.nextInt();
for (int j = 0; j < c; j++) {
    for (int i = 0; i < r; i++) System.out.print(m[i][j] + " ");
    System.out.println();
}`)},
    {id: 'java-mat-3', title: ['Diagonal', 'Diagonal'], prompt: ['Lê n e uma matriz n×n e mostra a soma da diagonal principal.', 'Read n and an n×n matrix and print the sum of the main diagonal.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int[][] m = new int[n][n];
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) m[i][j] = sc.nextInt();
int soma = 0;
System.out.println(soma);`), input: '3\n1 2 3\n4 5 6\n7 8 9', tests: [{n: '3×3 → 15', in: '3\n1 2 3\n4 5 6\n7 8 9', last: '15'}, {n: '1×1 → 4', in: '1\n4', last: '4'}],
     hint: ['Na diagonal, linha e coluna são iguais: soma += m[i][i].', 'On the diagonal, row and column are equal: soma += m[i][i].'], solution: main(c`
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int[][] m = new int[n][n];
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) m[i][j] = sc.nextInt();
int soma = 0;
for (int i = 0; i < n; i++) soma += m[i][i];
System.out.println(soma);`)},
   ]},

  {id: 'java-recursao', title: ['Recursão', 'Recursion'],
   lead: ['Um método recursivo resolve um problema chamando a si mesmo com um problema menor.', 'A recursive method solves a problem by calling itself with a smaller problem.'],
   blocks: [
    {t: ['Toda recursão tem um caso base, que responde direto e para, e um passo, que chama o método com um valor menor. Sem caso base, dá StackOverflowError.', 'Every recursion has a base case, which answers directly and stops, and a step, which calls the method with a smaller value. Without a base case, you get StackOverflowError.']},
    {code: c`
public class Main {
    static long fatorial(int n) {
        if (n <= 1) return 1;
        return n * fatorial(n - 1);
    }

    public static void main(String[] args) {
        for (int n = 0; n <= 5; n++) System.out.println(n + "! = " + fatorial(n));
    }
}`},
    {t: ['Fibonacci: cada número é a soma dos dois anteriores. A versão recursiva é a mais parecida com a definição, mas recalcula muita coisa; para n grande, um laço é bem mais rápido.', 'Fibonacci: each number is the sum of the two before it. The recursive version mirrors the definition, but recomputes a lot; for large n, a loop is much faster.']},
    {code: c`
public class Main {
    static int fib(int n) {
        if (n < 2) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        for (int i = 0; i < 10; i++) System.out.print(fib(i) + " ");
        System.out.println();
    }
}`},
    {t: ['Recursão também serve para textos: o inverso de uma palavra é o inverso do resto (substring(1)) seguido da primeira letra.', 'Recursion also works on text: the reverse of a word is the reverse of the rest (substring(1)) followed by the first letter.']},
    {code: c`
public class Main {
    static String inverter(String s) {
        if (s.length() <= 1) return s;
        return inverter(s.substring(1)) + s.charAt(0);
    }

    public static void main(String[] args) {
        System.out.println(inverter("furg"));
    }
}`},
   ],
   map: {center: ['Recursão', 'Recursion'], branches: [
    [['Caso base', 'Base case'], ['if (n <= 1) return 1;']],
    [['Passo', 'Step'], ['n * fatorial(n - 1)']],
    [['Cuidado', 'Careful'], ['StackOverflowError', ['pode repetir contas', 'may repeat work']]],
    [['Exemplos', 'Examples'], ['fatorial, fib', 'inverter texto']],
   ]},
   exercises: [
    {id: 'java-rec-1', title: ['Potência', 'Power'], prompt: ['Completa pot(b, e) de forma recursiva: b⁰ = 1 e bᵉ = b × bᵉ⁻¹.', 'Complete pot(b, e) recursively: b⁰ = 1 and bᵉ = b × bᵉ⁻¹.'],
     starter: c`
import java.util.Scanner;

public class Main {
    static long pot(int b, int e) {
        return b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(pot(sc.nextInt(), sc.nextInt()));
    }
}`, input: '2 10', tests: [{n: '2¹⁰ = 1024', in: '2 10', last: '1024'}, {n: '5⁰ = 1', in: '5 0', last: '1'}, {n: '3³ = 27', in: '3 3', last: '27'}],
     hint: ['if (e == 0) return 1; return b * pot(b, e - 1);', 'if (e == 0) return 1; return b * pot(b, e - 1);'], solution: c`
import java.util.Scanner;

public class Main {
    static long pot(int b, int e) {
        if (e == 0) return 1;
        return b * pot(b, e - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(pot(sc.nextInt(), sc.nextInt()));
    }
}`},
    {id: 'java-rec-2', title: ['Soma dos dígitos', 'Digit sum'], prompt: ['Completa somaDigitos(n) de forma recursiva: o último dígito (n % 10) mais a soma dos dígitos de n / 10.', 'Complete somaDigitos(n) recursively: the last digit (n % 10) plus the digit sum of n / 10.'],
     starter: c`
import java.util.Scanner;

public class Main {
    static int somaDigitos(int n) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(somaDigitos(new Scanner(System.in).nextInt()));
    }
}`, input: '2026', tests: [{n: '2026 → 10', in: '2026', last: '10'}, {n: '7 → 7', in: '7', last: '7'}, {n: '99999 → 45', in: '99999', last: '45'}],
     hint: ['Caso base: if (n < 10) return n;', 'Base case: if (n < 10) return n;'], solution: c`
import java.util.Scanner;

public class Main {
    static int somaDigitos(int n) {
        if (n < 10) return n;
        return n % 10 + somaDigitos(n / 10);
    }

    public static void main(String[] args) {
        System.out.println(somaDigitos(new Scanner(System.in).nextInt()));
    }
}`},
    {id: 'java-rec-3', title: ['Contar uma letra', 'Count a letter'], prompt: ['Completa conta(s, ch) de forma recursiva: se s estiver vazio é 0; senão é (1 se a primeira letra for ch, 0 se não) + conta do resto.', 'Complete conta(s, ch) recursively: if s is empty it is 0; otherwise it is (1 if the first letter is ch, else 0) + the count of the rest.'],
     starter: c`
import java.util.Scanner;

public class Main {
    static int conta(String s, char ch) {
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        char ch = sc.next().charAt(0);
        System.out.println(conta(s, ch));
    }
}`, input: 'banana a', tests: [{n: 'banana a → 3', in: 'banana a', last: '3'}, {n: 'java x → 0', in: 'java x', last: '0'}, {n: 'aaaa a → 4', in: 'aaaa a', last: '4'}],
     hint: ['if (s.isEmpty()) return 0; return (s.charAt(0) == ch ? 1 : 0) + conta(s.substring(1), ch);', 'if (s.isEmpty()) return 0; return (s.charAt(0) == ch ? 1 : 0) + conta(s.substring(1), ch);'], solution: c`
import java.util.Scanner;

public class Main {
    static int conta(String s, char ch) {
        if (s.isEmpty()) return 0;
        return (s.charAt(0) == ch ? 1 : 0) + conta(s.substring(1), ch);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        char ch = sc.next().charAt(0);
        System.out.println(conta(s, ch));
    }
}`},
   ]},

  {id: 'java-ordenacao', title: ['Ordenar e buscar', 'Sorting and searching'],
   lead: ['Comparator diz como ordenar; binarySearch acha um valor rápido numa lista ordenada.', 'A Comparator says how to sort; binarySearch finds a value fast in a sorted list.'],
   blocks: [
    {t: ['lista.sort(Comparator.comparing(...)) ordena por qualquer critério. thenComparing desempata, e reversed() inverte a ordem.', 'list.sort(Comparator.comparing(...)) sorts by any criterion. thenComparing breaks ties, and reversed() flips the order.']},
    {code: main(c`
List<String> nomes = new ArrayList<>(List.of("caio", "ana", "beatriz", "davi", "bia"));
nomes.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));
System.out.println(nomes);
nomes.sort(Comparator.reverseOrder());
System.out.println(nomes);`)},
    {t: ['Num ranking, ordena do maior para o menor e pega os primeiros com subList. Lembra: subList(0, 3) vai até antes do 3.', 'For a ranking, sort from largest to smallest and take the first ones with subList. Remember: subList(0, 3) goes up to before 3.']},
    {code: main(c`
List<Integer> pontos = new ArrayList<>(List.of(40, 95, 70, 88, 15));
pontos.sort(Comparator.reverseOrder());
System.out.println("pódio: " + pontos.subList(0, 3));`)},
    {t: ['Collections.binarySearch procura numa lista já ordenada, dividindo ao meio a cada passo. Se acha, devolve a posição; se não acha, devolve um número negativo.', 'Collections.binarySearch searches an already sorted list, halving it at each step. If it finds the value, it returns the position; otherwise a negative number.']},
    {code: main(c`
List<Integer> v = List.of(2, 5, 8, 13, 21, 34);
System.out.println(Collections.binarySearch(v, 13));
System.out.println(Collections.binarySearch(v, 7) < 0 ? "7 não está" : "achou");`)},
   ],
   map: {center: ['Ordenar e buscar', 'Sort and search'], branches: [
    [['Critério', 'Criterion'], ['Comparator.comparing(...)', 'thenComparing']],
    [['Inverter', 'Reverse'], ['reversed()', 'Comparator.reverseOrder()']],
    [['Pedaço', 'Slice'], ['subList(0, 3)']],
    [['Buscar', 'Search'], ['Collections.binarySearch', ['lista ordenada', 'sorted list']]],
   ]},
   exercises: [
    {id: 'java-ord-1', title: ['Por tamanho', 'By length'], prompt: ['Lê palavras até acabar a entrada e mostra uma por linha, da mais curta para a mais longa; palavras do mesmo tamanho em ordem alfabética.', 'Read words until the input ends and print one per line, from shortest to longest; words of the same length in alphabetical order.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
List<String> v = new ArrayList<>();
while (sc.hasNext()) v.add(sc.next());
Collections.sort(v);
for (String s : v) System.out.println(s);`), input: 'uva banana kiwi abacaxi pera', tests: [{n: ['cinco frutas', 'five fruits'], in: 'uva banana kiwi abacaxi pera', lines: ['uva', 'kiwi', 'pera', 'banana', 'abacaxi']}, {n: ['empate no tamanho', 'tie in length'], in: 'bb aa c', lines: ['c', 'aa', 'bb']}],
     hint: ['v.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));', 'v.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));'], solution: main(c`
Scanner sc = new Scanner(System.in);
List<String> v = new ArrayList<>();
while (sc.hasNext()) v.add(sc.next());
v.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));
for (String s : v) System.out.println(s);`)},
    {id: 'java-ord-2', title: ['Pódio', 'Podium'], prompt: ['Lê números até acabar a entrada (pelo menos 3) e mostra os três maiores, do maior para o menor, separados por espaço.', 'Read numbers until the input ends (at least 3) and print the three largest, from largest to smallest, separated by spaces.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
List<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
for (int i = 0; i < 3; i++) System.out.print(v.get(i) + " ");
System.out.println();`), input: '40 95 70 88 15', tests: [{n: '40 95 70 88 15 → 95 88 70', in: '40 95 70 88 15', eq: '95 88 70'}, {n: ['só três', 'exactly three'], in: '1 3 2', eq: '3 2 1'}],
     hint: ['Antes do laço: v.sort(Comparator.reverseOrder());', 'Before the loop: v.sort(Comparator.reverseOrder());'], solution: main(c`
Scanner sc = new Scanner(System.in);
List<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
v.sort(Comparator.reverseOrder());
for (int i = 0; i < 3; i++) System.out.print(v.get(i) + " ");
System.out.println();`)},
    {id: 'java-ord-3', title: ['Busca binária', 'Binary search'], prompt: ['A primeira linha tem o número procurado; o resto, números em qualquer ordem. Ordena e mostra posicao X (na lista ordenada) ou nao achou.', 'The first line has the number to find; the rest, numbers in any order. Sort them and print posicao X (in the sorted list) or nao achou.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
int alvo = sc.nextInt();
List<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
int pos = v.indexOf(alvo);
System.out.println("posicao " + pos);`), input: '13\n34 2 13 8 21 5', tests: [{n: ['13 está na posição 3', '13 is at position 3'], in: '13\n34 2 13 8 21 5', eq: 'posicao 3'}, {n: ['7 não está', '7 is missing'], in: '7\n1 2 3', eq: 'nao achou'}, {n: ['usa binarySearch', 'uses binarySearch'], in: '1\n1', src: 'binarySearch'}],
     hint: ['Collections.sort(v); int pos = Collections.binarySearch(v, alvo); se pos < 0, nao achou.', 'Collections.sort(v); int pos = Collections.binarySearch(v, alvo); if pos < 0, nao achou.'], solution: main(c`
Scanner sc = new Scanner(System.in);
int alvo = sc.nextInt();
List<Integer> v = new ArrayList<>();
while (sc.hasNextInt()) v.add(sc.nextInt());
Collections.sort(v);
int pos = Collections.binarySearch(v, alvo);
System.out.println(pos >= 0 ? "posicao " + pos : "nao achou");`)},
   ]},

  {id: 'java-projeto', title: ['Projeto: controle de estoque', 'Project: stock control'],
   lead: ['Um programa completo com classe, Map, comandos de entrada e relatório.', 'A complete program with a class, a Map, input commands and a report.'],
   blocks: [
    {t: ['O plano: cada linha da entrada é um comando, como entrada pao 10 ou saida pao 3. Um TreeMap guarda a quantidade de cada produto em ordem alfabética, e cada comando vira um método.', 'The plan: each input line is a command, like entrada pao 10 or saida pao 3. A TreeMap stores each product’s quantity in alphabetical order, and each command becomes a method.']},
    {code: c`
import java.util.*;

class Estoque {
    private final Map<String, Integer> qtd = new TreeMap<>();

    void entrada(String produto, int n) {
        qtd.put(produto, qtd.getOrDefault(produto, 0) + n);
    }

    boolean saida(String produto, int n) {
        int tem = qtd.getOrDefault(produto, 0);
        if (n > tem) return false;
        qtd.put(produto, tem - n);
        return true;
    }

    void relatorio() {
        for (Map.Entry<String, Integer> e : qtd.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Estoque est = new Estoque();
        while (sc.hasNext()) {
            String cmd = sc.next(), produto = sc.next();
            int n = sc.nextInt();
            if (cmd.equals("entrada")) est.entrada(produto, n);
            else if (!est.saida(produto, n)) System.out.println("sem estoque de " + produto);
        }
        est.relatorio();
    }
}`, input: 'entrada pao 10\nentrada cafe 2\nsaida pao 3\nsaida cafe 5'},
    {t: ['Com private e métodos, ninguém de fora deixa um produto com quantidade negativa: a regra mora num lugar só, dentro de saida().', 'With private and methods, nobody outside can leave a product with a negative quantity: the rule lives in one place, inside saida().']},
    {code: main(c`
Map<String, Integer> qtd = new TreeMap<>(Map.of("pao", 7, "cafe", 0, "leite", 3));
for (Map.Entry<String, Integer> e : qtd.entrySet()) {
    if (e.getValue() < 5) System.out.println("repor " + e.getKey());
}`)},
    {t: ['Os três exercícios constroem o sistema em etapas: primeiro as entradas e o relatório, depois as saídas com verificação, e por fim a lista do que repor.', 'The three exercises build the system in steps: first the deliveries and the report, then the checked withdrawals, and finally the restock list.']},
    {code: main(c`
String linha = "saida pao 3";
String[] p = linha.split(" ");
System.out.println("comando=" + p[0] + " produto=" + p[1] + " qtd=" + Integer.parseInt(p[2]));`, '')},
   ],
   map: {center: ['Estoque', 'Stock'], branches: [
    [['Dados', 'Data'], ['TreeMap<String, Integer>', ['em ordem', 'ordered']]],
    [['Regras', 'Rules'], ['entrada()', 'saida() devolve boolean']],
    [['Comandos', 'Commands'], ['sc.next() / nextInt()']],
    [['Relatório', 'Report'], ['entrySet()', ['repor abaixo de 5', 'restock below 5']]],
   ]},
   exercises: [
    {id: 'java-proj-1', title: ['Etapa 1: entradas', 'Step 1: deliveries'], prompt: ['Cada linha tem "produto quantidade" de uma entrada. Soma por produto e mostra "produto: total" em ordem alfabética.', 'Each line has "product quantity" of a delivery. Add up per product and print "product: total" in alphabetical order.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> qtd = new TreeMap<>();
while (sc.hasNext()) {
    String produto = sc.next();
    int n = sc.nextInt();
}`), input: 'pao 10\ncafe 2\npao 5', tests: [{n: ['pão chega duas vezes', 'bread arrives twice'], in: 'pao 10\ncafe 2\npao 5', lines: ['cafe: 2', 'pao: 15']}, {n: ['um produto', 'one product'], in: 'leite 1', lines: ['leite: 1']}],
     hint: ['No laço: qtd.put(produto, qtd.getOrDefault(produto, 0) + n); depois, percorre o entrySet.', 'In the loop: qtd.put(produto, qtd.getOrDefault(produto, 0) + n); then walk the entrySet.'], solution: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> qtd = new TreeMap<>();
while (sc.hasNext()) {
    String produto = sc.next();
    int n = sc.nextInt();
    qtd.put(produto, qtd.getOrDefault(produto, 0) + n);
}
for (Map.Entry<String, Integer> e : qtd.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}`)},
    {id: 'java-proj-2', title: ['Etapa 2: saídas', 'Step 2: withdrawals'], prompt: ['Agora os comandos são "entrada produto n" ou "saida produto n". Uma saída maior que o estoque mostra sem estoque de produto e não muda nada. No fim, o relatório.', 'Now the commands are "entrada product n" or "saida product n". A withdrawal above the stock prints sem estoque de product and changes nothing. At the end, the report.'],
     starter: c`
import java.util.*;

class Estoque {
    private final Map<String, Integer> qtd = new TreeMap<>();

    void entrada(String produto, int n) {
        qtd.put(produto, qtd.getOrDefault(produto, 0) + n);
    }

    boolean saida(String produto, int n) {
        qtd.put(produto, qtd.getOrDefault(produto, 0) - n);
        return true;
    }

    void relatorio() {
        for (Map.Entry<String, Integer> e : qtd.entrySet()) System.out.println(e.getKey() + ": " + e.getValue());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Estoque est = new Estoque();
        while (sc.hasNext()) {
            String cmd = sc.next(), produto = sc.next();
            int n = sc.nextInt();
            if (cmd.equals("entrada")) est.entrada(produto, n);
            else if (!est.saida(produto, n)) System.out.println("sem estoque de " + produto);
        }
        est.relatorio();
    }
}`, input: 'entrada pao 10\nsaida pao 3\nsaida cafe 1', tests: [{n: ['café não existe', 'no coffee'], in: 'entrada pao 10\nsaida pao 3\nsaida cafe 1', lines: ['sem estoque de cafe', 'pao: 7']}, {n: ['saída maior que o estoque', 'withdrawal above stock'], in: 'entrada leite 2\nsaida leite 5\nsaida leite 2', lines: ['sem estoque de leite', 'leite: 0']}],
     hint: ['Em saida: int tem = qtd.getOrDefault(produto, 0); if (n > tem) return false; e só então tira.', 'In saida: int tem = qtd.getOrDefault(produto, 0); if (n > tem) return false; and only then subtract.'], solution: c`
import java.util.*;

class Estoque {
    private final Map<String, Integer> qtd = new TreeMap<>();

    void entrada(String produto, int n) {
        qtd.put(produto, qtd.getOrDefault(produto, 0) + n);
    }

    boolean saida(String produto, int n) {
        int tem = qtd.getOrDefault(produto, 0);
        if (n > tem) return false;
        qtd.put(produto, tem - n);
        return true;
    }

    void relatorio() {
        for (Map.Entry<String, Integer> e : qtd.entrySet()) System.out.println(e.getKey() + ": " + e.getValue());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Estoque est = new Estoque();
        while (sc.hasNext()) {
            String cmd = sc.next(), produto = sc.next();
            int n = sc.nextInt();
            if (cmd.equals("entrada")) est.entrada(produto, n);
            else if (!est.saida(produto, n)) System.out.println("sem estoque de " + produto);
        }
        est.relatorio();
    }
}`},
    {id: 'java-proj-3', title: ['Etapa 3: o que repor', 'Step 3: what to restock'], prompt: ['Mesma entrada de entradas e saídas. No fim, em vez do relatório completo, mostra repor produto para cada produto com menos de 5 unidades, em ordem alfabética, ou tudo ok se nenhum.', 'Same input of deliveries and withdrawals. At the end, instead of the full report, print repor product for each product with fewer than 5 units, in alphabetical order, or tudo ok if none.'],
     starter: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> qtd = new TreeMap<>();
while (sc.hasNext()) {
    String cmd = sc.next(), produto = sc.next();
    int n = sc.nextInt();
    int tem = qtd.getOrDefault(produto, 0);
    if (cmd.equals("entrada")) qtd.put(produto, tem + n);
    else if (n <= tem) qtd.put(produto, tem - n);
}
System.out.println("tudo ok");`), input: 'entrada pao 10\nentrada cafe 3\nentrada leite 8\nsaida leite 6', tests: [{n: ['café e leite acabando', 'coffee and milk running low'], in: 'entrada pao 10\nentrada cafe 3\nentrada leite 8\nsaida leite 6', lines: ['repor cafe', 'repor leite']}, {n: ['nada a repor', 'nothing to restock'], in: 'entrada pao 10', lines: ['tudo ok']}],
     hint: ['Percorre o entrySet mostrando repor para os valores < 5 e conta quantos mostrou; se foram 0, mostra tudo ok.', 'Walk entrySet printing repor for values < 5 and count how many; if 0, print tudo ok.'], solution: main(c`
Scanner sc = new Scanner(System.in);
Map<String, Integer> qtd = new TreeMap<>();
while (sc.hasNext()) {
    String cmd = sc.next(), produto = sc.next();
    int n = sc.nextInt();
    int tem = qtd.getOrDefault(produto, 0);
    if (cmd.equals("entrada")) qtd.put(produto, tem + n);
    else if (n <= tem) qtd.put(produto, tem - n);
}
int repor = 0;
for (Map.Entry<String, Integer> e : qtd.entrySet()) {
    if (e.getValue() < 5) {
        System.out.println("repor " + e.getKey());
        repor++;
    }
}
if (repor == 0) System.out.println("tudo ok");`)},
   ]},
 ]};
 T.modules.push(m3, m4);
})();
