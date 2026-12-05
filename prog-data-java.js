'use strict';
/* Trilha Java da Área 5. Textos em [português, inglês]; código igual nos dois idiomas.
   A classe principal se chama Main. Testes no mesmo formato da trilha C++. */
(() => {
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 const track = {id: 'java', lang: 'java', name: 'Java', icon: 'J',
  title: ['Java do zero', 'Java from scratch'],
  sub: ['Orientação a objetos, Android e sistemas grandes. O código é compilado e roda numa JVM de verdade.', 'Object orientation, Android and large systems. Your code is compiled and runs on a real JVM.'],
  modules: [
  {id: 'java-m1', title: ['Fundamentos', 'Fundamentals'], lessons: [
   {id: 'java-ola', title: ['Olá, Java', 'Hello, Java'],
    lead: ['Em Java todo código mora dentro de uma classe, e o programa começa pelo método main.', 'In Java all code lives inside a class, and the program starts at the main method.'],
    blocks: [
     {t: ['System.out.println mostra um texto e quebra a linha; System.out.print mostra sem quebrar. Cada instrução termina com ponto e vírgula e as chaves { } delimitam a classe e o método.', 'System.out.println prints text and ends the line; System.out.print prints without ending it. Every statement ends with a semicolon and braces { } delimit the class and the method.']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
        System.out.println("2 + 3 = " + (2 + 3));
        System.out.print("sem quebra... ");
        System.out.println("continua aqui");
    }
}`},
     {t: ['O compilador javac transforma o código em bytecode, e a máquina virtual Java (JVM) executa esse bytecode. É por isso que o mesmo programa roda em Windows, Linux ou Android.', 'The javac compiler turns the code into bytecode, and the Java Virtual Machine (JVM) runs that bytecode. That is why the same program runs on Windows, Linux or Android.']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        String linguagem = "Java";
        int ano = 1995;
        System.out.println(linguagem + " nasceu em " + ano);
        System.out.println("Isso foi há " + (2026 - ano) + " anos");
    }
}`},
    ],
    map: {center: ['Olá, Java', 'Hello, Java'], branches: [
     [['Estrutura', 'Structure'], ['class Main', 'public static void main']],
     [['Mostrar', 'Print'], ['System.out.println', ['print não quebra', 'print keeps the line']]],
     [['Regras', 'Rules'], [['; no fim', '; at the end'], ['maiúsculas contam', 'case matters']]],
     [['Execução', 'Running'], [['javac gera bytecode', 'javac makes bytecode'], ['a JVM executa', 'the JVM runs it']]],
    ]},
    exercises: [
     {id: 'java-ola-1', title: ['Primeiro programa', 'First program'], prompt: ['Mostra a frase Olá, Java! na tela.', 'Print the sentence Olá, Java! on the screen.'],
      starter: c`
public class Main {
    public static void main(String[] args) {
        // escreve aqui
    }
}`, tests: [{n: ['Mostra “Olá, Java!”', 'Prints “Olá, Java!”'], has: 'Olá, Java!'}],
      hint: ['System.out.println("Olá, Java!");', 'System.out.println("Olá, Java!");'], solution: c`
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}`},
     {id: 'java-ola-2', title: ['Conserta o erro', 'Fix the error'], prompt: ['Este código não compila. Roda, lê o erro e corrige.', 'This code does not compile. Run it, read the error and fix it.'],
      starter: c`
public class Main {
    public static void main(String[] args) {
        system.out.println("Compilou!");
        System.out.println("Agora roda.")
    }
}`, tests: [{n: ['Mostra as duas linhas', 'Prints both lines'], has: ['Compilou!', 'Agora roda.']}],
      hint: ['Dois erros: System começa com maiúscula e falta ; na segunda linha.', 'Two errors: System starts with a capital letter and the second line is missing ;.'], solution: c`
public class Main {
    public static void main(String[] args) {
        System.out.println("Compilou!");
        System.out.println("Agora roda.");
    }
}`},
    ]},

   {id: 'java-variaveis', title: ['Variáveis e Scanner', 'Variables and Scanner'],
    lead: ['Java exige o tipo de cada variável, e o Scanner lê o que a pessoa digita.', 'Java requires each variable’s type, and Scanner reads what the person types.'],
    blocks: [
     {t: ['int para inteiros, double para decimais, String para texto (com S maiúsculo) e boolean para verdadeiro ou falso. Divisão entre dois int descarta os decimais.', 'int for whole numbers, double for decimals, String for text (capital S) and boolean for true or false. Dividing two ints drops the decimals.']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        int ano = 2026;
        double nota = 8.5;
        String curso = "Eng. Computação";
        boolean aprovado = nota >= 7;
        System.out.println(curso + " " + ano + " " + nota + " " + aprovado);
        System.out.println(7 / 2 + " e " + 7 / 2.0);
    }
}`},
     {t: ['Scanner sc = new Scanner(System.in) prepara a leitura. nextInt lê um inteiro, nextDouble um decimal, next uma palavra e nextLine a linha inteira. Precisa de import java.util.Scanner no topo.', 'Scanner sc = new Scanner(System.in) prepares to read. nextInt reads an int, nextDouble a decimal, next a word and nextLine the whole line. It needs import java.util.Scanner at the top.']},
     {code: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String nome = sc.next();
        int idade = sc.nextInt();
        System.out.println(nome + " tem " + idade + " anos, ou uns " + idade * 12 + " meses.");
    }
}`, input: 'Daniel 19'},
    ],
    map: {center: ['Tipos e entrada', 'Types and input'], branches: [
     [['Números', 'Numbers'], ['int, double', ['7 / 2 dá 3', '7 / 2 gives 3']]],
     [['Texto e lógica', 'Text and logic'], ['String', 'boolean']],
     [['Scanner', 'Scanner'], ['new Scanner(System.in)', 'import java.util.Scanner']],
     [['Ler', 'Read'], ['nextInt, nextDouble', 'next, nextLine']],
    ]},
    exercises: [
     {id: 'java-var-1', title: ['Soma de dois números', 'Sum of two numbers'], prompt: ['Lê dois inteiros e mostra a soma.', 'Read two integers and print their sum.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
    }
}`, input: '4 9', tests: [{n: '4 9 → 13', in: '4 9', last: '13'}, {n: '-5 20 → 15', in: '-5 20', last: '15'}],
      hint: ['int a = sc.nextInt(); int b = sc.nextInt();', 'int a = sc.nextInt(); int b = sc.nextInt();'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(a + b);
    }
}`},
     {id: 'java-var-2', title: ['Média real', 'Real average'], prompt: ['Lê duas notas inteiras e mostra a média com decimais (7 e 8 dão 7.5).', 'Read two integer grades and print the average with decimals (7 and 8 give 7.5).'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n1 = sc.nextInt(), n2 = sc.nextInt();
        System.out.println((n1 + n2) / 2);
    }
}`, input: '7 8', tests: [{n: '7 8 → 7.5', in: '7 8', last: '7.5'}, {n: '9 10 → 9.5', in: '9 10', last: '9.5'}],
      hint: ['(n1 + n2) / 2 é divisão inteira. Divide por 2.0.', '(n1 + n2) / 2 is integer division. Divide by 2.0.'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n1 = sc.nextInt(), n2 = sc.nextInt();
        System.out.println((n1 + n2) / 2.0);
    }
}`},
    ]},

   {id: 'java-condicoes', title: ['Condições', 'Conditions'],
    lead: ['if, else if e else escolhem o caminho, igual ao C++.', 'if, else if and else choose the path, just like C++.'],
    blocks: [
     {t: ['Comparações: == != < > <= >=, e &&, || e ! para combinar. O bloco de cada caminho fica entre chaves.', 'Comparisons: == != < > <= >=, with &&, || and ! to combine them. Each path’s block goes inside braces.']},
     {code: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        double media = new Scanner(System.in).nextDouble();
        if (media >= 7) {
            System.out.println("Aprovado");
        } else if (media >= 4) {
            System.out.println("Exame");
        } else {
            System.out.println("Reprovado");
        }
    }
}`, input: '5.5'},
     {t: ['Para comparar textos, usa equals, não ==. O == compara se são o mesmo objeto na memória e pode dar false mesmo com o mesmo texto.', 'To compare strings, use equals, not ==. == checks whether they are the same object in memory and can be false even with the same text.']},
     {code: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String senha = new Scanner(System.in).next();
        if (senha.equals("furg2027")) System.out.println("Entrou");
        else System.out.println("Senha errada");
        System.out.println("FURG".equalsIgnoreCase("furg"));
    }
}`, input: 'furg2027'},
    ],
    map: {center: ['Condições', 'Conditions'], branches: [
     [['Estrutura', 'Structure'], ['if (cond) { }', 'else if, else']],
     [['Comparar', 'Compare'], ['== != < >', '&& || !']],
     [['Textos', 'Strings'], ['a.equals(b)', ['nunca == para texto', 'never == for text']]],
     [['Atalho', 'Shortcut'], ['cond ? a : b']],
    ]},
    exercises: [
     {id: 'java-cond-1', title: ['Par ou ímpar', 'Even or odd'], prompt: ['Lê um inteiro e mostra par ou impar.', 'Read an integer and print par or impar.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
    }
}`, input: '7', tests: [{n: '7 → impar', in: '7', last: 'impar'}, {n: '10 → par', in: '10', last: 'par'}],
      hint: ['if (n % 2 == 0)', 'if (n % 2 == 0)'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        System.out.println(n % 2 == 0 ? "par" : "impar");
    }
}`},
     {id: 'java-cond-2', title: ['Login', 'Login'], prompt: ['Lê usuário e senha. Se forem daniel e furg2027, mostra Bem-vindo, daniel; senão, Acesso negado.', 'Read a username and password. If they are daniel and furg2027, print Bem-vindo, daniel; otherwise Acesso negado.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String usuario = sc.next();
        String senha = sc.next();
        if (usuario == "daniel" && senha == "furg2027") {
            System.out.println("Bem-vindo, " + usuario);
        } else {
            System.out.println("Acesso negado");
        }
    }
}`, input: 'daniel furg2027', tests: [{n: ['Usuário e senha certos', 'Right user and password'], in: 'daniel furg2027', has: 'Bem-vindo, daniel'}, {n: ['Senha errada', 'Wrong password'], in: 'daniel 1234', has: 'Acesso negado'}, {n: ['Usa equals', 'Uses equals'], in: 'a b', src: '.equals('}],
      hint: ['Texto lido do Scanner é outro objeto: == dá false. Usa usuario.equals("daniel").', 'Text read by Scanner is a new object: == gives false. Use usuario.equals("daniel").'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String usuario = sc.next();
        String senha = sc.next();
        if (usuario.equals("daniel") && senha.equals("furg2027")) {
            System.out.println("Bem-vindo, " + usuario);
        } else {
            System.out.println("Acesso negado");
        }
    }
}`},
    ]},

   {id: 'java-lacos', title: ['Laços', 'Loops'],
    lead: ['for, while e for-each repetem blocos de código.', 'for, while and for-each repeat blocks of code.'],
    blocks: [
     {t: ['for (int i = 1; i <= 5; i++) repete com contador. while repete enquanto a condição for verdadeira; hasNextInt() avisa se ainda há números na entrada.', 'for (int i = 1; i <= 5; i++) repeats with a counter. while repeats as long as the condition holds; hasNextInt() tells whether more numbers remain in the input.']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println(i + " x 7 = " + i * 7);
        }
        int n = 1;
        while (n < 100) n *= 3;
        System.out.println("primeira potência de 3 acima de 100: " + n);
    }
}`},
     {t: ['break sai do laço na hora e continue pula para a próxima volta.', 'break leaves the loop at once and continue jumps to the next round.']},
     {code: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int soma = 0;
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            if (x < 0) continue;
            if (x == 0) break;
            soma += x;
        }
        System.out.println("soma dos positivos até o zero: " + soma);
    }
}`, input: '5 -2 10 0 99'},
    ],
    map: {center: ['Laços', 'Loops'], branches: [
     [['for', 'for'], ['for (int i = 0; i < n; i++)', ['sabe quantas voltas', 'known count']]],
     [['while', 'while'], ['while (cond)', 'sc.hasNextInt()']],
     [['Controle', 'Control'], [['break sai', 'break exits'], ['continue pula', 'continue skips']]],
     [['Atalhos', 'Shortcuts'], ['i++  soma += x', 'n *= 3']],
    ]},
    exercises: [
     {id: 'java-laco-1', title: ['Tabuada', 'Times table'], prompt: ['Lê um número e mostra a tabuada de 1 a 10 no formato 8 x 1 = 8.', 'Read a number and print its times table from 1 to 10 in the format 8 x 1 = 8.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
    }
}`, input: '8', tests: [{n: '8 x 7 = 56', in: '8', has: '8 x 7 = 56'}, {n: '3 x 10 = 30', in: '3', has: ['3 x 1 = 3', '3 x 10 = 30'], not: '3 x 11'}],
      hint: ['for (int i = 1; i <= 10; i++) System.out.println(n + " x " + i + " = " + n * i);', 'for (int i = 1; i <= 10; i++) System.out.println(n + " x " + i + " = " + n * i);'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + n * i);
        }
    }
}`},
     {id: 'java-laco-2', title: ['Dígitos', 'Digits'], prompt: ['Lê um número inteiro positivo e mostra a soma dos dígitos dele (2026 dá 10).', 'Read a positive integer and print the sum of its digits (2026 gives 10).'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
    }
}`, input: '2026', tests: [{n: '2026 → 10', in: '2026', last: '10'}, {n: '99999 → 45', in: '99999', last: '45'}, {n: '7 → 7', in: '7', last: '7'}],
      hint: ['n % 10 é o último dígito e n / 10 tira o último dígito. Repete enquanto n > 0.', 'n % 10 is the last digit and n / 10 removes it. Repeat while n > 0.'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        int soma = 0;
        while (n > 0) {
            soma += n % 10;
            n /= 10;
        }
        System.out.println(soma);
    }
}`},
    ]},
  ]},
  {id: 'java-m2', title: ['Métodos, coleções e objetos', 'Methods, collections and objects'], lessons: [
   {id: 'java-metodos', title: ['Métodos', 'Methods'],
    lead: ['Método é a função do Java: um bloco com nome, parâmetros e tipo de retorno.', 'A method is Java’s function: a named block with parameters and a return type.'],
    blocks: [
     {t: ['static tipo nome(parâmetros) { return ...; }. Chamados de dentro do main, os métodos precisam ser static. void indica que não devolvem nada.', 'static type name(parameters) { return ...; }. Called from main, methods must be static. void means they return nothing.']},
     {code: c`
public class Main {
    static double media(double a, double b) {
        return (a + b) / 2;
    }

    static void linha(int tamanho) {
        System.out.println("-".repeat(tamanho));
    }

    public static void main(String[] args) {
        linha(20);
        System.out.println("média: " + media(7, 9));
        linha(20);
    }
}`},
     {t: ['Dois métodos podem ter o mesmo nome com parâmetros diferentes (sobrecarga): o Java escolhe qual usar pelos argumentos.', 'Two methods can share a name with different parameters (overloading): Java picks one by the arguments.']},
     {code: c`
public class Main {
    static int maior(int a, int b) { return a > b ? a : b; }
    static int maior(int a, int b, int c) { return maior(maior(a, b), c); }

    public static void main(String[] args) {
        System.out.println(maior(3, 8));
        System.out.println(maior(3, 8, 5));
    }
}`},
    ],
    map: {center: ['Métodos', 'Methods'], branches: [
     [['Assinatura', 'Signature'], ['static int f(int x)', ['tipo de volta e parâmetros', 'return type and parameters']]],
     [['Devolver', 'Return'], ['return valor;', ['void: nada', 'void: nothing']]],
     [['static', 'static'], [['chamado do main', 'called from main'], ['sem criar objeto', 'no object needed']]],
     [['Sobrecarga', 'Overloading'], [['mesmo nome', 'same name'], ['parâmetros diferentes', 'different parameters']]],
    ]},
    exercises: [
     {id: 'java-met-1', title: ['Fatorial', 'Factorial'], prompt: ['Completa fatorial(n), que devolve n! (com long). O main lê n e mostra o resultado.', 'Complete fatorial(n), which returns n! (as a long). main reads n and prints the result.'],
      starter: c`
import java.util.Scanner;

public class Main {
    static long fatorial(int n) {
        return 0;
    }

    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        System.out.println(fatorial(n));
    }
}`, input: '5', tests: [{n: '5! = 120', in: '5', last: '120'}, {n: '0! = 1', in: '0', last: '1'}, {n: '15! = 1307674368000', in: '15', last: '1307674368000'}],
      hint: ['long r = 1; for (int i = 2; i <= n; i++) r *= i; return r;', 'long r = 1; for (int i = 2; i <= n; i++) r *= i; return r;'], solution: c`
import java.util.Scanner;

public class Main {
    static long fatorial(int n) {
        long r = 1;
        for (int i = 2; i <= n; i++) r *= i;
        return r;
    }

    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        System.out.println(fatorial(n));
    }
}`},
     {id: 'java-met-2', title: ['Converter temperatura', 'Convert temperature'], prompt: ['Completa paraFahrenheit(c) com F = C × 9/5 + 32. O main lê °C e mostra °F.', 'Complete paraFahrenheit(c) with F = C × 9/5 + 32. main reads °C and prints °F.'],
      starter: c`
import java.util.Scanner;

public class Main {
    static double paraFahrenheit(double c) {
        return c * 9 / 5 + 32;
    }

    public static void main(String[] args) {
        double c = new Scanner(System.in).nextDouble();
        System.out.println(c);
    }
}`, input: '25', tests: [{n: '25 °C → 77.0', in: '25', last: '77.0'}, {n: '-40 °C → -40.0', in: '-40', last: '-40.0'}],
      hint: ['O método já está pronto: o main precisa chamá-lo, System.out.println(paraFahrenheit(c)).', 'The method is ready: main must call it, System.out.println(paraFahrenheit(c)).'], solution: c`
import java.util.Scanner;

public class Main {
    static double paraFahrenheit(double c) {
        return c * 9 / 5 + 32;
    }

    public static void main(String[] args) {
        double c = new Scanner(System.in).nextDouble();
        System.out.println(paraFahrenheit(c));
    }
}`},
    ]},

   {id: 'java-colecoes', title: ['Arrays e ArrayList', 'Arrays and ArrayList'],
    lead: ['Array tem tamanho fixo; ArrayList cresce quando tu adiciona itens.', 'An array has a fixed size; an ArrayList grows as you add items.'],
    blocks: [
     {t: ['int[] v = new int[5] cria 5 posições, de v[0] a v[4]; v.length é o tamanho. O for-each (for (int x : v)) percorre sem índice.', 'int[] v = new int[5] creates 5 slots, v[0] to v[4]; v.length is the size. The for-each loop (for (int x : v)) walks without an index.']},
     {code: c`
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 9, 4, 8};
        int soma = 0;
        for (int n : notas) soma += n;
        System.out.println("média: " + (double) soma / notas.length);
        Arrays.sort(notas);
        System.out.println(Arrays.toString(notas));
    }
}`},
     {t: ['ArrayList<String> lista = new ArrayList<>() cria uma lista que cresce. add coloca, get(i) lê, size() conta e remove tira.', 'ArrayList<String> lista = new ArrayList<>() creates a growing list. add inserts, get(i) reads, size() counts and remove deletes.']},
     {code: c`
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> materias = new ArrayList<>();
        materias.add("Cálculo");
        materias.add("Física");
        materias.add("Algoritmos");
        materias.remove("Física");
        System.out.println(materias + " → " + materias.size() + " matérias");
        System.out.println("primeira: " + materias.get(0));
    }
}`},
    ],
    map: {center: ['Coleções', 'Collections'], branches: [
     [['Array', 'Array'], ['int[] v = new int[n]', ['tamanho fixo: v.length', 'fixed size: v.length']]],
     [['ArrayList', 'ArrayList'], ['new ArrayList<>()', ['cresce: add, remove', 'grows: add, remove']]],
     [['Acessar', 'Access'], ['v[i]  lista.get(i)', ['começa em 0', 'starts at 0']]],
     [['Prontas', 'Built-ins'], ['Arrays.sort', 'Arrays.toString']],
    ]},
    exercises: [
     {id: 'java-col-1', title: ['Quantos pares', 'How many even'], prompt: ['Lê n e depois n números; mostra quantos são pares.', 'Read n and then n numbers; print how many are even.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] v = new int[n];
    }
}`, input: '6\n1 2 3 4 5 6', tests: [{n: '1..6 → 3', in: '6\n1 2 3 4 5 6', last: '3'}, {n: '7 9 → 0', in: '2\n7 9', last: '0'}],
      hint: ['Lê para o array com for e conta os v[i] % 2 == 0.', 'Read into the array with for and count v[i] % 2 == 0.'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] v = new int[n];
        int pares = 0;
        for (int i = 0; i < n; i++) {
            v[i] = sc.nextInt();
            if (v[i] % 2 == 0) pares++;
        }
        System.out.println(pares);
    }
}`},
     {id: 'java-col-2', title: ['Lista de compras', 'Shopping list'], prompt: ['Lê palavras até acabar a entrada, guarda numa ArrayList sem repetir e mostra a lista em ordem alfabética, uma por linha.', 'Read words until the input ends, store them in an ArrayList without repeats and print the list in alphabetical order, one per line.'],
      starter: c`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> lista = new ArrayList<>();
    }
}`, input: 'pao leite cafe pao arroz leite', tests: [{n: ['Sem repetir e em ordem', 'No repeats, sorted'], in: 'pao leite cafe pao arroz leite', eq: 'arroz\ncafe\nleite\npao'}, {n: ['Uma palavra só', 'A single word'], in: 'uva', eq: 'uva'}],
      hint: ['while (sc.hasNext()) { String p = sc.next(); if (!lista.contains(p)) lista.add(p); } e depois Collections.sort(lista).', 'while (sc.hasNext()) { String p = sc.next(); if (!lista.contains(p)) lista.add(p); } then Collections.sort(lista).'], solution: c`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> lista = new ArrayList<>();
        while (sc.hasNext()) {
            String p = sc.next();
            if (!lista.contains(p)) lista.add(p);
        }
        Collections.sort(lista);
        for (String p : lista) System.out.println(p);
    }
}`},
    ]},

   {id: 'java-strings', title: ['Textos (String)', 'Text (String)'],
    lead: ['String tem dezenas de métodos prontos para medir, cortar e transformar texto.', 'String has dozens of ready-made methods to measure, cut and transform text.'],
    blocks: [
     {t: ['length() é o tamanho, charAt(i) é a letra da posição i, substring(a, b) corta do a até antes do b, toUpperCase e toLowerCase mudam as letras e split separa em partes.', 'length() is the size, charAt(i) is the letter at i, substring(a, b) cuts from a to before b, toUpperCase and toLowerCase change case, and split breaks it into parts.']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        String s = "Rio Grande do Sul";
        System.out.println(s.length());
        System.out.println(s.charAt(0) + " " + s.toUpperCase());
        System.out.println(s.substring(4, 10));
        String[] partes = s.split(" ");
        System.out.println(partes.length + " palavras, a última é " + partes[partes.length - 1]);
    }
}`},
     {t: ['String não muda depois de criada. Para montar um texto aos poucos, StringBuilder é mais eficiente, e ele inverte um texto com reverse().', 'A String never changes once created. To build text piece by piece, StringBuilder is more efficient, and it reverses text with reverse().']},
     {code: c`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) sb.append(i).append(i < 5 ? "-" : "");
        System.out.println(sb);
        System.out.println(new StringBuilder("furg").reverse());
    }
}`},
    ],
    map: {center: ['String', 'String'], branches: [
     [['Medir', 'Measure'], ['length()', 'charAt(i)']],
     [['Cortar', 'Cut'], ['substring(a, b)', 'split(" ")']],
     [['Transformar', 'Transform'], ['toUpperCase()', 'replace(a, b)']],
     [['Montar', 'Build'], ['StringBuilder', 'append, reverse']],
    ]},
    exercises: [
     {id: 'java-str-1', title: ['Iniciais', 'Initials'], prompt: ['Lê um nome completo (uma linha) e mostra as iniciais em maiúsculas, juntas.', 'Read a full name (one line) and print the initials in capital letters, together.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String nome = new Scanner(System.in).nextLine();
    }
}`, input: 'daniel brinio carvalho', tests: [{n: 'daniel brinio carvalho → DBC', in: 'daniel brinio carvalho', last: 'DBC'}, {n: 'ana souza → AS', in: 'ana souza', last: 'AS'}],
      hint: ['for (String p : nome.split(" ")) junta p.charAt(0), e no fim toUpperCase().', 'for (String p : nome.split(" ")) collect p.charAt(0), then toUpperCase().'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String nome = new Scanner(System.in).nextLine();
        StringBuilder sb = new StringBuilder();
        for (String p : nome.trim().split("\\s+")) sb.append(p.charAt(0));
        System.out.println(sb.toString().toUpperCase());
    }
}`},
     {id: 'java-str-2', title: ['Contar uma letra', 'Count a letter'], prompt: ['Lê uma palavra e uma letra, e mostra quantas vezes a letra aparece na palavra.', 'Read a word and a letter, and print how many times the letter appears in the word.'],
      starter: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String palavra = sc.next();
        char letra = sc.next().charAt(0);
    }
}`, input: 'banana a', tests: [{n: 'banana a → 3', in: 'banana a', last: '3'}, {n: 'java x → 0', in: 'java x', last: '0'}],
      hint: ['Percorre com for e compara palavra.charAt(i) == letra.', 'Loop and compare palavra.charAt(i) == letra.'], solution: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String palavra = sc.next();
        char letra = sc.next().charAt(0);
        int total = 0;
        for (int i = 0; i < palavra.length(); i++) {
            if (palavra.charAt(i) == letra) total++;
        }
        System.out.println(total);
    }
}`},
    ]},

   {id: 'java-objetos', title: ['Classes e objetos', 'Classes and objects'],
    lead: ['Uma classe é o molde; cada objeto criado com new é uma peça feita com ele.', 'A class is the mold; each object created with new is a piece made from it.'],
    blocks: [
     {t: ['A classe junta dados (atributos) e ações (métodos). O construtor, que tem o mesmo nome da classe, prepara o objeto quando ele é criado com new.', 'A class bundles data (fields) and actions (methods). The constructor, named like the class, prepares the object when it is created with new.']},
     {code: c`
class Aluno {
    String nome;
    double nota;

    Aluno(String nome, double nota) {
        this.nome = nome;
        this.nota = nota;
    }

    boolean aprovado() {
        return nota >= 7;
    }
}

public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("Ana", 8.5);
        Aluno b = new Aluno("Bia", 5.0);
        System.out.println(a.nome + " aprovada? " + a.aprovado());
        System.out.println(b.nome + " aprovada? " + b.aprovado());
    }
}`},
     {t: ['Com private, só a própria classe mexe no atributo; o resto do programa usa métodos. Isso se chama encapsulamento e impede, por exemplo, um saldo negativo.', 'With private, only the class itself touches the field; the rest of the program uses methods. That is encapsulation, and it prevents, say, a negative balance.']},
     {code: c`
class Conta {
    private double saldo;

    void depositar(double valor) { if (valor > 0) saldo += valor; }
    boolean sacar(double valor) {
        if (valor > saldo) return false;
        saldo -= valor;
        return true;
    }
    double getSaldo() { return saldo; }
}

public class Main {
    public static void main(String[] args) {
        Conta c = new Conta();
        c.depositar(100);
        System.out.println("sacou 30? " + c.sacar(30));
        System.out.println("sacou 500? " + c.sacar(500));
        System.out.println("saldo: " + c.getSaldo());
    }
}`},
    ],
    map: {center: ['Objetos', 'Objects'], branches: [
     [['Classe', 'Class'], [['o molde', 'the mold'], ['atributos e métodos', 'fields and methods']]],
     [['Objeto', 'Object'], ['new Aluno(...)', ['cada um com seus dados', 'each has its own data']]],
     [['Construtor', 'Constructor'], [['mesmo nome da classe', 'same name as the class'], 'this.nome = nome']],
     [['Encapsular', 'Encapsulate'], ['private', ['acesso por métodos', 'access through methods']]],
    ]},
    exercises: [
     {id: 'java-obj-1', title: ['Retângulo', 'Rectangle'], prompt: ['Completa a classe Retangulo com os métodos area() e perimetro(). O main lê base e altura e mostra os dois.', 'Complete the Retangulo class with area() and perimetro(). main reads width and height and prints both.'],
      starter: c`
import java.util.Scanner;

class Retangulo {
    double base, altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Retangulo r = new Retangulo(sc.nextDouble(), sc.nextDouble());
        System.out.println("area " + r.area());
        System.out.println("perimetro " + r.perimetro());
    }
}`, input: '3 4', tests: [{n: ['3 por 4: área 12.0', '3 by 4: area 12.0'], in: '3 4', has: 'area 12.0'}, {n: ['3 por 4: perímetro 14.0', '3 by 4: perimeter 14.0'], in: '3 4', has: 'perimetro 14.0'}, {n: ['2.5 por 2: área 5.0', '2.5 by 2: area 5.0'], in: '2.5 2', has: 'area 5.0'}],
      hint: ['double area() { return base * altura; } e double perimetro() { return 2 * (base + altura); }', 'double area() { return base * altura; } and double perimetro() { return 2 * (base + altura); }'], solution: c`
import java.util.Scanner;

class Retangulo {
    double base, altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    double area() { return base * altura; }
    double perimetro() { return 2 * (base + altura); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Retangulo r = new Retangulo(sc.nextDouble(), sc.nextDouble());
        System.out.println("area " + r.area());
        System.out.println("perimetro " + r.perimetro());
    }
}`},
     {id: 'java-obj-2', title: ['Cofrinho', 'Piggy bank'], prompt: ['Completa a classe Cofrinho: guardar(valor) soma ao total e quebrar() devolve o total e zera o cofrinho. O main lê valores até acabar a entrada.', 'Complete the Cofrinho class: guardar(valor) adds to the total and quebrar() returns the total and empties it. main reads values until the input ends.'],
      starter: c`
import java.util.Scanner;

class Cofrinho {
    private int total;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cofrinho c = new Cofrinho();
        while (sc.hasNextInt()) c.guardar(sc.nextInt());
        System.out.println("quebrou: " + c.quebrar());
        System.out.println("depois: " + c.quebrar());
    }
}`, input: '5 10 25 50', tests: [{n: ['5 10 25 50 → quebrou 90', '5 10 25 50 → 90'], in: '5 10 25 50', has: 'quebrou: 90'}, {n: ['Depois de quebrar fica 0', 'After breaking it is 0'], in: '5 10 25 50', has: 'depois: 0'}],
      hint: ['void guardar(int v) { total += v; } e int quebrar() { int t = total; total = 0; return t; }', 'void guardar(int v) { total += v; } and int quebrar() { int t = total; total = 0; return t; }'], solution: c`
import java.util.Scanner;

class Cofrinho {
    private int total;

    void guardar(int valor) { total += valor; }

    int quebrar() {
        int t = total;
        total = 0;
        return t;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cofrinho c = new Cofrinho();
        while (sc.hasNextInt()) c.guardar(sc.nextInt());
        System.out.println("quebrou: " + c.quebrar());
        System.out.println("depois: " + c.quebrar());
    }
}`},
    ]},
  ]},
  ],
  lab: c`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String nome = sc.nextLine();
        System.out.println("Olá, " + nome + "! Bora programar em Java.");
        for (int i = 1; i <= 3; i++) System.out.println(i + " x " + i + " = " + i * i);
    }
}`,
  labInput: 'Daniel',
 };
 (globalThis.FURG_PROG_TRACKS ||= {}).java = track;
})();
