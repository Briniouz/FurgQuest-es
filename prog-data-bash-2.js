'use strict';
/* Trilha Terminal, parte 2: o terceiro exercício e mais dois blocos de cada aula da parte 1, e os módulos 3 e 4.
   Com isso a trilha fica com 16 aulas e 48 exercícios, como a de Python. Tudo roda no terminal simulado
   (prog-shell.js), com os mesmos arquivos iniciais da parte 1. */
(() => {
 const T = globalThis.FURG_PROG_TRACKS?.bash;
 if (!T) return;
 // Nos exemplos, ${...} do bash vem escrito como \${...} para o JavaScript não interpretar.
 const c = (s, ...v) => String.raw(s, ...v).replace(/\\\$\{/g, '${').replace(/^\n/, '').replace(/\n$/, '');

 const more = {
  'sh-comandos': {blocks: [
   {t: ['O terminal guarda informações em variáveis de ambiente: $USER é o teu usuário, $HOME a pasta pessoal e $PWD a pasta atual. Elas funcionam em qualquer comando.', 'The terminal keeps information in environment variables: $USER is your user, $HOME the home folder and $PWD the current folder. They work in any command.']},
   {code: c`
echo "Usuário: $USER"
echo "Pasta pessoal: $HOME"
cd docs
echo "Estou em: $PWD"`}],
   exercises: [{id: 'sh-cmd-3', title: ['Onde estou', 'Where am I'], prompt: ['Mostra a frase Estou em /home/daniel usando uma variável ou $(pwd), sem escrever o caminho à mão.', 'Print the sentence Estou em /home/daniel using a variable or $(pwd), without typing the path yourself.'],
    starter: c`
echo "Estou em"`, tests: [{n: ['Mostra o caminho', 'Prints the path'], has: 'Estou em /home/daniel'}, {n: ['Usa $', 'Uses $'], src: '$', nosrc: '/home/daniel'}],
    hint: ['echo "Estou em $PWD" ou echo "Estou em $(pwd)".', 'echo "Estou em $PWD" or echo "Estou em $(pwd)".'], solution: c`
echo "Estou em $PWD"`}]},

  'sh-navegar': {blocks: [
   {t: ['cd - volta para a pasta anterior (e mostra qual é). ~ funciona dentro de caminhos: cd ~/fotos vai direto para a pasta fotos da pasta pessoal, de onde tu estiver.', 'cd - goes back to the previous folder (and prints it). ~ works inside paths: cd ~/fotos goes straight to the fotos folder in your home, from wherever you are.']},
   {code: c`
cd /etc
cd -
cd ~/fotos
pwd
ls`}],
   exercises: [{id: 'sh-nav-3', title: ['Ida e volta', 'There and back'], prompt: ['O código entra em projetos/site. Volta para a pasta anterior usando cd - e mostra onde está com pwd.', 'The code goes into projetos/site. Go back to the previous folder with cd - and show where you are with pwd.'],
    starter: c`
cd projetos/site
pwd`, tests: [{n: ['Termina em /home/daniel', 'Ends at /home/daniel'], last: '/home/daniel'}, {n: ['Usa cd -', 'Uses cd -'], src: 'cd -'}],
    hint: ['Depois do cd projetos/site: cd - e depois pwd.', 'After cd projetos/site: cd - and then pwd.'], solution: c`
cd projetos/site
cd -
pwd`}]},

  'sh-arquivos': {blocks: [
   {t: ['Coringas valem em cp, mv e rm: * casa com qualquer texto e ? com uma letra só. *.txt são todos os arquivos que terminam em .txt.', 'Wildcards work with cp, mv and rm: * matches any text and ? a single character. *.txt means every file ending in .txt.']},
   {code: c`
mkdir textos
cp *.txt textos/
ls textos
rm textos/f*.txt
ls textos`}],
   exercises: [{id: 'sh-arq-3', title: ['Separar por tipo', 'Sort by type'], prompt: ['Cria a pasta textos e move para ela todos os arquivos .txt da pasta pessoal.', 'Create the folder textos and move every .txt file in the home folder into it.'],
    starter: c`
mkdir textos`, tests: [{n: ['notas.txt foi para textos', 'notas.txt went to textos'], file: 'textos/notas.txt'}, {n: ['log.txt foi para textos', 'log.txt went to textos'], file: 'textos/log.txt'}, {n: ['não ficou .txt solto', 'no loose .txt left'], missing: 'frutas.txt'}],
    hint: ['mv *.txt textos/', 'mv *.txt textos/'], solution: c`
mkdir textos
mv *.txt textos/`}]},

  'sh-ler': {blocks: [
   {t: ['head e tail juntos pegam um pedaço do meio: head -n 5 | tail -n 1 é a quinta linha. tail -n +7 mostra da sétima linha até o fim.', 'head and tail together take a piece from the middle: head -n 5 | tail -n 1 is the fifth line. tail -n +7 prints from line seven to the end.']},
   {code: c`
head -n 5 log.txt | tail -n 1
tail -n +7 log.txt`}],
   exercises: [{id: 'sh-ler-3', title: ['Só a quinta linha', 'Only the fifth line'], prompt: ['Mostra só a quinta linha de log.txt.', 'Print only the fifth line of log.txt.'],
    starter: c`
head -n 5 log.txt`, tests: [{n: ['A quinta linha', 'The fifth line'], eq: '08:09 ERRO falha ao copiar fotos'}],
    hint: ['Liga o head a um tail -n 1 com o pipe.', 'Pipe the head into tail -n 1.'], solution: c`
head -n 5 log.txt | tail -n 1`}]},

  'sh-filtrar': {blocks: [
   {t: ['cut pega uma coluna, sort -n ordena como número e tail -n 1 fica com a última linha: juntos, acham o maior valor de uma coluna.', 'cut takes one column, sort -n orders as numbers and tail -n 1 keeps the last line: together they find the largest value in a column.']},
   {code: c`
cut -d " " -f 2 notas.txt | sort -n | tail -n 1
sort -k2 -nr notas.txt | head -n 3`}],
   exercises: [{id: 'sh-filt-3', title: ['Os dois melhores', 'The top two'], prompt: ['Mostra só os nomes das duas maiores notas de notas.txt, um por linha, a maior primeiro.', 'Print only the names with the two highest grades in notas.txt, one per line, the highest first.'],
    starter: c`
sort notas.txt | head -n 2`, tests: [{n: ['caio e ana', 'caio and ana'], lines: ['caio', 'ana']}],
    hint: ['sort -k2 -nr ordena pela nota, do maior para o menor; head -n 2 pega dois; cut -d " " -f 1 fica com o nome.', 'sort -k2 -nr orders by grade, largest first; head -n 2 takes two; cut -d " " -f 1 keeps the name.'], solution: c`
sort -k2 -nr notas.txt | head -n 2 | cut -d " " -f 1`}]},

  'sh-redirecionar': {blocks: [
   {t: ['2>&1 manda os erros para o mesmo lugar da saída normal. Assim um arquivo guarda tudo o que o comando mostrou, com os erros junto.', '2>&1 sends errors to the same place as normal output. That way one file keeps everything the command printed, errors included.']},
   {code: c`
ls notas.txt nada > tudo.txt 2>&1
cat tudo.txt`}],
   exercises: [{id: 'sh-red-3', title: ['Tudo num arquivo só', 'Everything in one file'], prompt: ['Roda ls notas.txt nada mandando a saída e os erros para relatorio.txt.', 'Run ls notas.txt nada sending both output and errors to relatorio.txt.'],
    starter: c`
ls notas.txt nada > relatorio.txt`, tests: [{n: ['tem a saída', 'has the output'], file: 'relatorio.txt', content: 'notas.txt'}, {n: ['tem o erro', 'has the error'], file: 'relatorio.txt', content: "cannot access 'nada'"}],
    hint: ['Acrescenta 2>&1 no fim do comando.', 'Add 2>&1 at the end of the command.'], solution: c`
ls notas.txt nada > relatorio.txt 2>&1`}]},

  'sh-variaveis': {blocks: [
   {t: ['O bash mexe em textos sem outro programa: ${#v} é o tamanho, ${v^^} põe em maiúsculas, ${v%.txt} tira o .txt do fim e ${v/a/b} troca a primeira ocorrência.', 'Bash edits text without another program: ${#v} is the length, ${v^^} makes it uppercase, ${v%.txt} removes .txt from the end and ${v/a/b} replaces the first match.']},
   {code: c`
arq="relatorio.txt"
echo \${#arq}
echo \${arq^^}
echo \${arq%.txt}
echo \${arq/relatorio/notas}`}],
   exercises: [{id: 'sh-var-3', title: ['Trocar a extensão', 'Change the extension'], prompt: ['A variável arq vale relatorio.txt. Mostra relatorio.md tirando o .txt com ${arq%.txt}.', 'The variable arq is relatorio.txt. Print relatorio.md by removing .txt with ${arq%.txt}.'],
    starter: c`
arq=relatorio.txt
echo "$arq"`, tests: [{n: ['Mostra relatorio.md', 'Prints relatorio.md'], last: 'relatorio.md'}, {n: ['Usa %', 'Uses %'], src: '%.txt'}],
    hint: ['echo "${arq%.txt}.md"', 'echo "${arq%.txt}.md"'], solution: c`
arq=relatorio.txt
echo "\${arq%.txt}.md"`}]},

  'sh-scripts': {blocks: [
   {t: ['Um script recebe argumentos como qualquer comando: $1 é o primeiro, $2 o segundo e $# conta quantos vieram. Com cat > arquivo <<\'FIM\' tu escreve várias linhas de uma vez, até a linha FIM.', 'A script receives arguments like any command: $1 is the first, $2 the second and $# counts how many came. With cat > file <<\'FIM\' you write several lines at once, up to the line FIM.']},
   {code: c`
cat > ola.sh <<'FIM'
#!/bin/bash
echo "Recebi $# argumentos"
echo "Olá, $1!"
FIM
chmod +x ola.sh
./ola.sh Ana Bia`}],
   exercises: [{id: 'sh-scr-3', title: ['Script com argumento', 'Script with an argument'], prompt: ['Cria saudar.sh, que mostra Olá, NOME! com o nome que vier no primeiro argumento. Dá permissão e roda ./saudar.sh Ana.', 'Create saudar.sh, which prints Olá, NAME! with the name given as the first argument. Make it executable and run ./saudar.sh Ana.'],
    starter: c`
cat > saudar.sh <<'FIM'
#!/bin/bash
echo "Olá!"
FIM
chmod +x saudar.sh
./saudar.sh Ana`, tests: [{n: ['Mostra Olá, Ana!', 'Prints Olá, Ana!'], has: 'Olá, Ana!'}, {n: ['saudar.sh é executável', 'saudar.sh is executable'], file: 'saudar.sh', exec: true}],
    hint: ['Dentro do script: echo "Olá, $1!"', 'Inside the script: echo "Olá, $1!"'], solution: c`
cat > saudar.sh <<'FIM'
#!/bin/bash
echo "Olá, $1!"
FIM
chmod +x saudar.sh
./saudar.sh Ana`}]},
 };
 for (const m of T.modules) for (const l of m.lessons) { const x = more[l.id]; if (x) { l.blocks.push(...x.blocks); l.exercises.push(...x.exercises); } }

 const m3 = {id: 'bash-m3', title: ['Scripts de verdade', 'Real scripts'], lessons: [
  {id: 'sh-funcoes', title: ['Funções', 'Functions'],
   lead: ['Uma função dá nome a um bloco de comandos, e depois tu chama ela como se fosse um comando novo.', 'A function names a block of commands, and then you call it as if it were a new command.'],
   blocks: [
    {t: ['nome() { comandos; } cria a função. Ela recebe argumentos como um script: $1, $2 e $# valem só dentro dela.', 'name() { commands; } creates the function. It takes arguments like a script: $1, $2 and $# are valid only inside it.']},
    {code: c`
saudar() {
  echo "Oi, $1! Tu passou $# argumento(s)."
}
saudar Ana
saudar "Daniel Brinio" extra`},
    {t: ['Para uma função "devolver" um valor, ela mostra com echo e quem chama captura com $(...). local cria uma variável que só existe dentro da função.', 'For a function to "return" a value, it prints it with echo and the caller captures it with $(...). local creates a variable that exists only inside the function.']},
    {code: c`
dobro() {
  local r=$(( $1 * 2 ))
  echo $r
}
x=$(dobro 21)
echo "o dobro de 21 é $x"
echo "r fora da função: '$r'"`},
    {t: ['O return de uma função é um código de sucesso (0) ou falha (outro número), não um valor. Isso deixa a função ser usada direto num if.', 'A function’s return is a success code (0) or failure (any other number), not a value. That lets you use the function directly in an if.']},
    {code: c`
eh_par() {
  (( $1 % 2 == 0 ))
}
for n in 3 4 10; do
  if eh_par $n; then echo "$n é par"; else echo "$n é ímpar"; fi
done`},
   ],
   map: {center: ['Funções', 'Functions'], branches: [
    [['Criar', 'Create'], ['nome() { ...; }', 'function nome { ...; }']],
    [['Argumentos', 'Arguments'], ['$1 $2', '$#  "$@"']],
    [['Devolver', 'Return'], ['echo + $(nome)', ['return é só sucesso/falha', 'return is only success/failure']]],
    [['Isolar', 'Isolate'], ['local x=...']],
   ]},
   exercises: [
    {id: 'sh-fun-1', title: ['Área do retângulo', 'Rectangle area'], prompt: ['Completa a função area, que mostra o produto dos seus dois argumentos.', 'Complete the function area, which prints the product of its two arguments.'],
     starter: c`
area() {
  echo 0
}
area 3 4
area 5 5`, tests: [{n: ['3×4 e 5×5', '3×4 and 5×5'], lines: ['12', '25']}],
     hint: ['echo $(( $1 * $2 ))', 'echo $(( $1 * $2 ))'], solution: c`
area() {
  echo $(( $1 * $2 ))
}
area 3 4
area 5 5`},
    {id: 'sh-fun-2', title: ['Maior de dois', 'Larger of two'], prompt: ['Completa maior, que mostra o maior entre $1 e $2.', 'Complete maior, which prints the larger of $1 and $2.'],
     starter: c`
maior() {
  echo $1
}
maior 3 8
maior 10 2
maior 7 7`, tests: [{n: ['três pares', 'three pairs'], lines: ['8', '10', '7']}],
     hint: ['if [ $1 -gt $2 ]; then echo $1; else echo $2; fi', 'if [ $1 -gt $2 ]; then echo $1; else echo $2; fi'], solution: c`
maior() {
  if [ $1 -gt $2 ]; then
    echo $1
  else
    echo $2
  fi
}
maior 3 8
maior 10 2
maior 7 7`},
    {id: 'sh-fun-3', title: ['Linhas de um arquivo', 'Lines in a file'], prompt: ['Completa linhas, que mostra "arquivo: N linhas" para o arquivo que receber.', 'Complete linhas, which prints "file: N linhas" for the file it receives.'],
     starter: c`
linhas() {
  echo "$1"
}
linhas notas.txt
linhas log.txt`, tests: [{n: ['notas e log', 'notas and log'], lines: ['notas.txt: 5 linhas', 'log.txt: 8 linhas']}],
     hint: ['echo "$1: $(wc -l < $1) linhas"', 'echo "$1: $(wc -l < $1) linhas"'], solution: c`
linhas() {
  echo "$1: $(wc -l < $1) linhas"
}
linhas notas.txt
linhas log.txt`},
   ]},

  {id: 'sh-case', title: ['case: escolher pelo padrão', 'case: choose by pattern'],
   lead: ['case compara um texto com vários padrões e roda o bloco do primeiro que combinar.', 'case compares a text with several patterns and runs the block of the first one that matches.'],
   blocks: [
    {t: ['Cada opção termina em ;; e o case termina em esac (case ao contrário). Os padrões aceitam coringas: *.jpg, [0-9], e | para várias opções.', 'Each option ends with ;; and the case ends with esac (case backwards). Patterns accept wildcards: *.jpg, [0-9], and | for several options.']},
    {code: c`
for f in praia.jpg tcc.pdf notas.txt; do
  case $f in
    *.jpg|*.png) echo "$f: imagem" ;;
    *.pdf) echo "$f: PDF" ;;
    *) echo "$f: outro tipo" ;;
  esac
done`},
    {t: ['O *) no fim pega tudo que não combinou antes: é o "senão" do case. Sem ele, um valor inesperado passa sem fazer nada.', 'The final *) catches everything that did not match before: it is the "else" of case. Without it, an unexpected value passes without doing anything.']},
    {code: c`
read resposta
case $resposta in
  s|S|sim) echo "Bora!" ;;
  n|N|nao) echo "Fica para a próxima." ;;
  *) echo "Não entendi: $resposta" ;;
esac`, input: 'sim'},
    {t: ['Com intervalos entre colchetes, o case também classifica números pequenos, como horas do dia.', 'With ranges in brackets, case can also classify small numbers, like hours of the day.']},
    {code: c`
for h in 3 9 15 21; do
  case $h in
    [0-5]) echo "$h h: madrugada" ;;
    [6-9]|1[01]) echo "$h h: manhã" ;;
    1[2-7]) echo "$h h: tarde" ;;
    *) echo "$h h: noite" ;;
  esac
done`},
   ],
   map: {center: ['case', 'case'], branches: [
    [['Forma', 'Shape'], ['case $x in', ['padrão) ... ;;', 'pattern) ... ;;'], 'esac']],
    [['Padrões', 'Patterns'], ['*.jpg', 'a|b', '[0-9]']],
    [['Senão', 'Else'], ['*)']],
    [['Usos', 'Uses'], [['menus', 'menus'], ['tipos de arquivo', 'file types']]],
   ]},
   exercises: [
    {id: 'sh-case-1', title: ['Tipo de arquivo', 'File type'], prompt: ['Para cada arquivo da lista, mostra "arquivo: imagem" (jpg ou png), "arquivo: documento" (pdf ou txt) ou "arquivo: outro".', 'For each file in the list, print "file: imagem" (jpg or png), "file: documento" (pdf or txt) or "file: outro".'],
     starter: c`
for f in praia.jpg tcc.pdf notas.txt musica.mp3 logo.png; do
  echo "$f: ?"
done`, tests: [{n: ['cinco arquivos', 'five files'], lines: ['praia.jpg: imagem', 'tcc.pdf: documento', 'notas.txt: documento', 'musica.mp3: outro', 'logo.png: imagem']}, {n: ['usa case', 'uses case'], src: 'case'}],
     hint: ['Dentro do for: case $f in *.jpg|*.png) echo "$f: imagem" ;; *.pdf|*.txt) echo "$f: documento" ;; *) echo "$f: outro" ;; esac', 'Inside the for: case $f in *.jpg|*.png) echo "$f: imagem" ;; *.pdf|*.txt) echo "$f: documento" ;; *) echo "$f: outro" ;; esac'], solution: c`
for f in praia.jpg tcc.pdf notas.txt musica.mp3 logo.png; do
  case $f in
    *.jpg|*.png) echo "$f: imagem" ;;
    *.pdf|*.txt) echo "$f: documento" ;;
    *) echo "$f: outro" ;;
  esac
done`},
    {id: 'sh-case-2', title: ['Calculadora', 'Calculator'], prompt: ['Lê a op b (como 8 x 3) e mostra o resultado. Operadores: + - x e /. Outro operador: operador invalido.', 'Read a op b (like 8 x 3) and print the result. Operators: + - x and /. Any other: operador invalido.'],
     starter: c`
read a op b
echo $((a + b))`, input: '8 x 3', tests: [{n: '8 x 3 → 24', in: '8 x 3', last: '24'}, {n: '8 / 3 → 2', in: '8 / 3', last: '2'}, {n: '8 - 3 → 5', in: '8 - 3', last: '5'}, {n: ['8 % 3 → operador invalido', '8 % 3 → operador invalido'], in: '8 % 3', has: 'operador invalido'}],
     hint: ['case $op in +) echo $((a + b)) ;; -) ... ;; x) echo $((a * b)) ;; /) ... ;; *) echo "operador invalido" ;; esac', 'case $op in +) echo $((a + b)) ;; -) ... ;; x) echo $((a * b)) ;; /) ... ;; *) echo "operador invalido" ;; esac'], solution: c`
read a op b
case $op in
  +) echo $((a + b)) ;;
  -) echo $((a - b)) ;;
  x) echo $((a * b)) ;;
  /) echo $((a / b)) ;;
  *) echo "operador invalido" ;;
esac`},
    {id: 'sh-case-3', title: ['Turno do dia', 'Time of day'], prompt: ['Lê uma hora de 0 a 23 e mostra madrugada (0 a 5), manha (6 a 11), tarde (12 a 17) ou noite (18 a 23).', 'Read an hour from 0 to 23 and print madrugada (0–5), manha (6–11), tarde (12–17) or noite (18–23).'],
     starter: c`
read h
case $h in
  *) echo "noite" ;;
esac`, input: '14', tests: [{n: '14 → tarde', in: '14', last: 'tarde'}, {n: '7 → manha', in: '7', last: 'manha'}, {n: '23 → noite', in: '23', last: 'noite'}, {n: '3 → madrugada', in: '3', last: 'madrugada'}],
     hint: ['[0-5]) madrugada ;; [6-9]|1[01]) manha ;; 1[2-7]) tarde ;; e *) noite por último.', '[0-5]) madrugada ;; [6-9]|1[01]) manha ;; 1[2-7]) tarde ;; and *) noite last.'], solution: c`
read h
case $h in
  [0-5]) echo "madrugada" ;;
  [6-9]|1[01]) echo "manha" ;;
  1[2-7]) echo "tarde" ;;
  *) echo "noite" ;;
esac`},
   ]},

  {id: 'sh-testes', title: ['Testes e condições', 'Tests and conditions'],
   lead: ['[[ ]] testa textos e arquivos, (( )) testa contas, e && e || ligam os testes.', '[[ ]] tests text and files, (( )) tests arithmetic, and && and || chain the tests.'],
   blocks: [
    {t: ['[[ ]] é a versão melhorada do [ ]: aceita && e || dentro, compara com coringas (== *.txt) e com expressões regulares (=~).', '[[ ]] is the improved [ ]: it accepts && and || inside, compares with wildcards (== *.txt) and with regular expressions (=~).']},
    {code: c`
f=relatorio.txt
[[ $f == *.txt ]] && echo "$f é texto"
[[ -f notas.txt && -d fotos ]] && echo "tem notas e fotos"
[[ "abc123" =~ [0-9]+ ]] && echo "tem número"`},
    {t: ['(( )) faz contas e testes numéricos com < > == e sem $ nas variáveis. Também muda variáveis: (( x++ )), (( total += 5 )).', '(( )) does arithmetic and numeric tests with < > == and without $ on variables. It also changes variables: (( x++ )), (( total += 5 )).']},
    {code: c`
x=7
(( x > 5 && x < 10 )) && echo "$x está entre 5 e 10"
(( x++ ))
echo "agora x vale $x"`},
    {t: ['Todo comando termina com um código: 0 é sucesso. $? mostra o código do último comando, e é ele que o if, o && e o || olham.', 'Every command ends with a status: 0 is success. $? shows the last command’s status, and that is what if, && and || look at.']},
    {code: c`
grep -q ERRO log.txt
echo "grep achou ERRO? código $?"
grep -q BANANA log.txt
echo "grep achou BANANA? código $?"
cd nada 2> /dev/null || echo "a pasta não existe"`},
   ],
   map: {center: ['Testes', 'Tests'], branches: [
    [['Textos e arquivos', 'Text and files'], ['[[ -f a && -d b ]]', '== *.txt  =~']],
    [['Números', 'Numbers'], ['(( x > 5 ))', '(( x++ ))']],
    [['Encadear', 'Chain'], ['&&  ||']],
    [['Código', 'Status'], ['$?', ['0 é sucesso', '0 is success']]],
   ]},
   exercises: [
    {id: 'sh-test-1', title: ['Situação pela nota', 'Status by grade'], prompt: ['Lê uma nota inteira e mostra aprovado (7 ou mais), exame (4 a 6) ou reprovado (abaixo de 4).', 'Read a whole-number grade and print aprovado (7 or more), exame (4 to 6) or reprovado (below 4).'],
     starter: c`
read n
echo "aprovado"`, input: '8', tests: [{n: '8 → aprovado', in: '8', last: 'aprovado'}, {n: '5 → exame', in: '5', last: 'exame'}, {n: '2 → reprovado', in: '2', last: 'reprovado'}, {n: ['7 é aprovado', '7 passes'], in: '7', last: 'aprovado'}],
     hint: ['if (( n >= 7 )); then ... elif (( n >= 4 )); then ... else ... fi', 'if (( n >= 7 )); then ... elif (( n >= 4 )); then ... else ... fi'], solution: c`
read n
if (( n >= 7 )); then
  echo "aprovado"
elif (( n >= 4 )); then
  echo "exame"
else
  echo "reprovado"
fi`},
    {id: 'sh-test-2', title: ['O que é isso?', 'What is this?'], prompt: ['Para cada nome da lista, mostra "nome: arquivo", "nome: pasta" ou "nome: nao existe".', 'For each name in the list, print "name: arquivo", "name: pasta" or "name: nao existe".'],
     starter: c`
for x in notas.txt nada.txt docs; do
  echo "$x: arquivo"
done`, tests: [{n: ['três casos', 'three cases'], lines: ['notas.txt: arquivo', 'nada.txt: nao existe', 'docs: pasta']}],
     hint: ['if [[ -f $x ]]; then ... elif [[ -d $x ]]; then ... else ... fi', 'if [[ -f $x ]]; then ... elif [[ -d $x ]]; then ... else ... fi'], solution: c`
for x in notas.txt nada.txt docs; do
  if [[ -f $x ]]; then
    echo "$x: arquivo"
  elif [[ -d $x ]]; then
    echo "$x: pasta"
  else
    echo "$x: nao existe"
  fi
done`},
    {id: 'sh-test-3', title: ['Senha forte', 'Strong password'], prompt: ['Lê uma senha e mostra forte se ela tiver pelo menos 8 caracteres e algum algarismo; senão, fraca.', 'Read a password and print forte if it has at least 8 characters and some digit; otherwise fraca.'],
     starter: c`
read s
if [[ \${#s} -ge 8 ]]; then
  echo "forte"
else
  echo "fraca"
fi`, input: 'furg2027x', tests: [{n: 'furg2027x → forte', in: 'furg2027x', last: 'forte'}, {n: 'abc1 → fraca', in: 'abc1', last: 'fraca'}, {n: ['abcdefghij → fraca (sem número)', 'abcdefghij → fraca (no digit)'], in: 'abcdefghij', last: 'fraca'}],
     hint: ['Junta os dois testes: [[ ${#s} -ge 8 && $s =~ [0-9] ]]', 'Combine both tests: [[ ${#s} -ge 8 && $s =~ [0-9] ]]'], solution: c`
read s
if [[ \${#s} -ge 8 && $s =~ [0-9] ]]; then
  echo "forte"
else
  echo "fraca"
fi`},
   ]},

  {id: 'sh-lacos', title: ['Laços de verdade', 'Loops in practice'],
   lead: ['for com contador, while read para arquivos e until: os laços que mais aparecem em scripts.', 'for with a counter, while read for files and until: the loops that show up most in scripts.'],
   blocks: [
    {t: ['for (( i = 1; i <= 5; i++ )) é o for com contador, igual ao do C e do Java: começo, condição e passo.', 'for (( i = 1; i <= 5; i++ )) is the counting for loop, just like C and Java: start, condition and step.']},
    {code: c`
for (( i = 1; i <= 5; i++ )); do
  echo "$i x 3 = $(( i * 3 ))"
done`},
    {t: ['while read lê um arquivo linha por linha, separando as colunas nas variáveis: while read nome nota; do ...; done < notas.txt.', 'while read reads a file line by line, splitting the columns into variables: while read nome nota; do ...; done < notas.txt.']},
    {code: c`
while read nome nota; do
  echo "$nome tirou $nota"
done < notas.txt`},
    {t: ['until repete até a condição dar certo (o contrário do while). break sai do laço e continue pula para a próxima volta.', 'until repeats until the condition succeeds (the opposite of while). break leaves the loop and continue skips to the next round.']},
    {code: c`
n=1
until (( n > 100 )); do
  n=$(( n * 3 ))
done
echo "passou de 100: $n"
for x in 1 2 3 4 5 6; do
  (( x % 2 == 0 )) && continue
  (( x > 4 )) && break
  echo "ímpar: $x"
done`},
   ],
   map: {center: ['Laços', 'Loops'], branches: [
    [['Contador', 'Counter'], ['for (( i=1; i<=n; i++ ))']],
    [['Arquivo', 'File'], ['while read a b; do ... done < arq']],
    [['Até', 'Until'], ['until (( cond ))']],
    [['Controle', 'Control'], ['break', 'continue']],
   ]},
   exercises: [
    {id: 'sh-laco-1', title: ['Tabuada', 'Times table'], prompt: ['Lê n e mostra a tabuada de 1 a 10 no formato 7 x 3 = 21, usando for (( )).', 'Read n and print the times table from 1 to 10 as 7 x 3 = 21, using for (( )).'],
     starter: c`
read n
echo "$n x 1 = $n"`, input: '7', tests: [{n: '7 x 3 = 21', in: '7', has: ['7 x 3 = 21', '7 x 10 = 70'], not: '7 x 11'}, {n: ['usa for (( ))', 'uses for (( ))'], in: '2', src: 'for (('}],
     hint: ['for (( i = 1; i <= 10; i++ )); do echo "$n x $i = $(( n * i ))"; done', 'for (( i = 1; i <= 10; i++ )); do echo "$n x $i = $(( n * i ))"; done'], solution: c`
read n
for (( i = 1; i <= 10; i++ )); do
  echo "$n x $i = $(( n * i ))"
done`},
    {id: 'sh-laco-2', title: ['Aprovados do arquivo', 'Passed, from the file'], prompt: ['Lê notas.txt com while read e mostra o nome de quem tirou 7 ou mais.', 'Read notas.txt with while read and print the names of those with 7 or more.'],
     starter: c`
while read nome nota; do
  echo "$nome"
done < notas.txt`, tests: [{n: ['ana, caio e elis', 'ana, caio and elis'], lines: ['ana', 'caio', 'elis']}],
     hint: ['Dentro do laço: (( nota >= 7 )) && echo "$nome"', 'Inside the loop: (( nota >= 7 )) && echo "$nome"'], solution: c`
while read nome nota; do
  (( nota >= 7 )) && echo "$nome"
done < notas.txt`},
    {id: 'sh-laco-3', title: ['Soma das notas', 'Sum of grades'], prompt: ['Soma as notas de notas.txt com um while read e mostra soma N.', 'Add up the grades in notas.txt with while read and print soma N.'],
     starter: c`
total=0
while read nome nota; do
  total=$nota
done < notas.txt
echo "soma $total"`, tests: [{n: ['soma 35', 'sum 35'], eq: 'soma 35'}],
     hint: ['A cada linha, acumula: (( total += nota ))', 'On each line, accumulate: (( total += nota ))'], solution: c`
total=0
while read nome nota; do
  (( total += nota ))
done < notas.txt
echo "soma $total"`},
   ]},
 ]};

 const m4 = {id: 'bash-m4', title: ['Texto e dados', 'Text and data'], lessons: [
  {id: 'sh-sed', title: ['sed: editar texto', 'sed: editing text'],
   lead: ['sed edita texto linha por linha: troca palavras, apaga linhas e mostra só o que interessa.', 'sed edits text line by line: it replaces words, deletes lines and prints only what matters.'],
   blocks: [
    {t: ["sed 's/velho/novo/' troca a primeira ocorrência de cada linha; com g no fim (s/velho/novo/g) troca todas. O arquivo original não muda: o resultado vai para a tela.", "sed 's/old/new/' replaces the first match on each line; with g at the end (s/old/new/g) it replaces all. The original file does not change: the result goes to the screen."]},
    {code: c`
echo "banana banana" | sed 's/an/AN/'
echo "banana banana" | sed 's/an/AN/g'
sed 's/ERRO/FALHA/' log.txt | head -n 5`},
    {t: ["sed '/padrão/d' apaga as linhas que têm o padrão; sed '2,4d' apaga da 2ª à 4ª. Com -n, só aparece o que tu mandar imprimir com p: sed -n '3p'.", "sed '/pattern/d' deletes lines containing the pattern; sed '2,4d' deletes lines 2 to 4. With -n, only what you print with p shows up: sed -n '3p'."]},
    {code: c`
sed '/INFO/d' log.txt
sed -n '3p' notas.txt
sed '2,4d' notas.txt`},
    {t: ['sed -i edita o próprio arquivo. Antes de usar -i, roda sem ele para conferir o resultado na tela.', 'sed -i edits the file itself. Before using -i, run without it to check the result on screen.']},
    {code: c`
sed 's/bia 6/bia 7/' notas.txt
sed -i 's/bia 6/bia 7/' notas.txt
cat notas.txt`},
   ],
   map: {center: ['sed', 'sed'], branches: [
    [['Trocar', 'Replace'], ["s/a/b/", ["s/a/b/g todas", "s/a/b/g all"]]],
    [['Apagar', 'Delete'], ["/padrão/d", "2,4d"]],
    [['Mostrar', 'Print'], ["-n '3p'", "-n '/re/p'"]],
    [['No arquivo', 'In place'], ['-i', ['confere antes', 'check first']]],
   ]},
   exercises: [
    {id: 'sh-sed-1', title: ['Trocar a palavra', 'Replace the word'], prompt: ['Mostra log.txt com ERRO trocado por FALHA.', 'Print log.txt with ERRO replaced by FALHA.'],
     starter: c`
cat log.txt`, tests: [{n: ['FALHA no lugar de ERRO', 'FALHA instead of ERRO'], has: '08:05 FALHA disco quase cheio', not: 'ERRO'}, {n: ['usa sed', 'uses sed'], src: 'sed'}],
     hint: ["sed 's/ERRO/FALHA/' log.txt", "sed 's/ERRO/FALHA/' log.txt"], solution: c`
sed 's/ERRO/FALHA/' log.txt`},
    {id: 'sh-sed-2', title: ['Sem as linhas INFO', 'Without the INFO lines'], prompt: ['Mostra log.txt sem as linhas que têm INFO, usando sed.', 'Print log.txt without the lines containing INFO, using sed.'],
     starter: c`
sed 's/INFO//' log.txt`, tests: [{n: ['sobram 4 linhas', '4 lines remain'], lines: ['08:05 ERRO disco quase cheio', '08:09 ERRO falha ao copiar fotos', '08:15 AVISO memória alta', '08:20 ERRO conexão perdida']}],
     hint: ["sed '/INFO/d' log.txt", "sed '/INFO/d' log.txt"], solution: c`
sed '/INFO/d' log.txt`},
    {id: 'sh-sed-3', title: ['Corrigir no arquivo', 'Fix it in the file'], prompt: ['A nota da bia foi revisada: troca bia 6 por bia 10 dentro do próprio notas.txt.', 'Bia’s grade was reviewed: replace bia 6 with bia 10 inside notas.txt itself.'],
     starter: c`
sed 's/bia 6/bia 10/' notas.txt`, tests: [{n: ['notas.txt tem bia 10', 'notas.txt has bia 10'], file: 'notas.txt', content: ['bia 10', 'ana 8']}],
     hint: ['Sem -i o sed só mostra na tela. Usa sed -i.', 'Without -i sed only prints. Use sed -i.'], solution: c`
sed -i 's/bia 6/bia 10/' notas.txt`},
   ]},

  {id: 'sh-awk', title: ['awk: colunas e contas', 'awk: columns and math'],
   lead: ['awk lê cada linha separando as colunas em $1, $2, … e deixa filtrar e fazer contas com elas.', 'awk reads each line splitting the columns into $1, $2, … and lets you filter and compute with them.'],
   blocks: [
    {t: ["awk '{print $1}' mostra a primeira coluna de cada linha. $0 é a linha inteira, NF é o número de colunas e $NF a última.", "awk '{print $1}' prints the first column of each line. $0 is the whole line, NF is the number of columns and $NF the last one."]},
    {code: c`
awk '{print $1}' notas.txt
awk '{print $2, $1}' notas.txt
awk '{print $NF}' log.txt | head -n 3`},
    {t: ["Antes das chaves vai um filtro: awk '$2 >= 7 {print $1}'. O bloco END roda depois da última linha, bom para totais; NR é o número de linhas lidas.", "A filter goes before the braces: awk '$2 >= 7 {print $1}'. The END block runs after the last line, good for totals; NR is the number of lines read."]},
    {code: c`
awk '$2 >= 7 {print $1, "aprovado"}' notas.txt
awk '{soma += $2} END {print "média:", soma / NR}' notas.txt
awk '/ERRO/ {n++} END {print n, "erros"}' log.txt`},
    {t: ["-F troca o separador de colunas. Com -F, o awk lê arquivos CSV: awk -F, '{print $2}'.", "-F changes the column separator. With -F, awk reads CSV files: awk -F, '{print $2}'."]},
    {code: c`
echo "ana,EC,8.5" > turma.csv
echo "bia,GEO,6" >> turma.csv
awk -F, '{print $1 " estuda " $2}' turma.csv`},
   ],
   map: {center: ['awk', 'awk'], branches: [
    [['Colunas', 'Columns'], ['$1 $2 $NF', '$0']],
    [['Filtrar', 'Filter'], ["'$2 >= 7 {...}'", "'/ERRO/'"]],
    [['Totais', 'Totals'], ['soma += $2', 'END {...}  NR']],
    [['Separador', 'Separator'], ['-F,', '-F:']],
   ]},
   exercises: [
    {id: 'sh-awk-1', title: ['Só os nomes', 'Names only'], prompt: ['Mostra só a primeira coluna de notas.txt usando awk.', 'Print only the first column of notas.txt using awk.'],
     starter: c`
cat notas.txt`, tests: [{n: ['cinco nomes', 'five names'], lines: ['ana', 'bia', 'caio', 'davi', 'elis']}, {n: ['usa awk', 'uses awk'], src: 'awk'}],
     hint: ["awk '{print $1}' notas.txt", "awk '{print $1}' notas.txt"], solution: c`
awk '{print $1}' notas.txt`},
    {id: 'sh-awk-2', title: ['Média da turma', 'Class average'], prompt: ['Com awk, soma a segunda coluna de notas.txt e mostra media M (a soma dividida pelo número de linhas).', 'With awk, add the second column of notas.txt and print media M (the sum divided by the number of lines).'],
     starter: c`
awk '{soma += $2} END {print "media", soma}' notas.txt`, tests: [{n: ['média 7', 'average 7'], eq: 'media 7'}],
     hint: ['No END, divide por NR: print "media", soma / NR', 'In END, divide by NR: print "media", soma / NR'], solution: c`
awk '{soma += $2} END {print "media", soma / NR}' notas.txt`},
    {id: 'sh-awk-3', title: ['Horário dos erros', 'Time of the errors'], prompt: ['Mostra só o horário (primeira coluna) das linhas de log.txt que têm ERRO.', 'Print only the time (first column) of the lines in log.txt containing ERRO.'],
     starter: c`
awk '{print $1}' log.txt`, tests: [{n: ['três horários', 'three times'], lines: ['08:05', '08:09', '08:20']}],
     hint: ["Coloca o filtro /ERRO/ antes das chaves.", "Put the /ERRO/ filter before the braces."], solution: c`
awk '/ERRO/ {print $1}' log.txt`},
   ]},

  {id: 'sh-buscar', title: ['Procurar arquivos', 'Finding files'],
   lead: ['find acha arquivos pelo nome e pelo tipo; grep -r acha arquivos pelo conteúdo.', 'find locates files by name and type; grep -r locates files by content.'],
   blocks: [
    {t: ['find pasta -name "padrão" procura em todas as subpastas. -type f fica só com arquivos e -type d só com pastas.', 'find folder -name "pattern" searches every subfolder. -type f keeps only files and -type d only folders.']},
    {code: c`
find . -name "*.txt"
find projetos -type f
find . -type d`},
    {t: ['grep -r procura um texto dentro de todos os arquivos das pastas. -n mostra o número da linha e -l mostra só o nome dos arquivos que têm o texto.', 'grep -r searches for text inside every file in the folders. -n shows the line number and -l shows only the names of files containing the text.']},
    {code: c`
grep -r QGIS .
grep -rn ERRO .
grep -rl body projetos`},
    {t: ['Com o pipe, dá para contar o que foi achado: find . -name "*.jpg" | wc -l conta as fotos de todas as pastas.', 'With a pipe, you can count what was found: find . -name "*.jpg" | wc -l counts the photos in every folder.']},
    {code: c`
echo "fotos: $(find . -name "*.jpg" | wc -l)"
echo "textos: $(find . -name "*.txt" | wc -l)"`},
   ],
   map: {center: ['Procurar', 'Find'], branches: [
    [['Pelo nome', 'By name'], ['find . -name "*.txt"']],
    [['Pelo tipo', 'By type'], ['-type f', '-type d']],
    [['Pelo conteúdo', 'By content'], ['grep -r texto .', '-n  -l']],
    [['Contar', 'Count'], ['| wc -l']],
   ]},
   exercises: [
    {id: 'sh-busca-1', title: ['Quantos .txt', 'How many .txt'], prompt: ['Mostra quantos arquivos .txt existem na pasta pessoal e em todas as subpastas.', 'Print how many .txt files there are in the home folder and every subfolder.'],
     starter: c`
ls *.txt | wc -l`, tests: [{n: ['4 arquivos', '4 files'], eq: '4'}],
     hint: ['ls só olha a pasta atual. find . -name "*.txt" olha todas; depois, | wc -l.', 'ls only looks at the current folder. find . -name "*.txt" looks everywhere; then | wc -l.'], solution: c`
find . -name "*.txt" | wc -l`},
    {id: 'sh-busca-2', title: ['Onde está o TCC?', 'Where is the thesis?'], prompt: ['Descobre em qual arquivo está escrito QGIS, mostrando só o nome do arquivo.', 'Find which file contains QGIS, printing only the file name.'],
     starter: c`
grep QGIS *.txt`, tests: [{n: ['acha docs/tcc.txt', 'finds docs/tcc.txt'], has: 'docs/tcc.txt', not: 'Mapas'}],
     hint: ['grep -rl QGIS . procura em todas as pastas e mostra só os nomes.', 'grep -rl QGIS . searches every folder and prints only the names.'], solution: c`
grep -rl QGIS .`},
    {id: 'sh-busca-3', title: ['Pastas do projeto', 'Project folders'], prompt: ['Mostra só as pastas que existem dentro de projetos (incluindo ela mesma).', 'Print only the folders inside projetos (including itself).'],
     starter: c`
find projetos`, tests: [{n: ['projetos e site', 'projetos and site'], lines: ['projetos', 'projetos/site']}],
     hint: ['find projetos -type d', 'find projetos -type d'], solution: c`
find projetos -type d`},
   ]},

  {id: 'sh-projeto', title: ['Projeto: relatório do log', 'Project: log report'],
   lead: ['Um script de verdade que resume um arquivo de log: contagens, erros e um relatório salvo.', 'A real script that summarizes a log file: counts, errors and a saved report.'],
   blocks: [
    {t: ['O plano: contar quantas linhas de cada tipo (INFO, ERRO, AVISO) o log tem, listar os horários dos erros e salvar tudo num arquivo. Cada parte é um comando que tu já conhece.', 'The plan: count how many lines of each kind (INFO, ERRO, AVISO) the log has, list the error times and save everything to a file. Each part is a command you already know.']},
    {code: c`
for tipo in INFO ERRO AVISO; do
  echo "$tipo $(grep -c $tipo log.txt)"
done
echo "erros às: $(awk '/ERRO/ {print $1}' log.txt | tr '\n' ' ')"`},
    {t: ['Num script, a primeira linha é o shebang, $1 é o arquivo recebido e um teste no começo avisa como usar quando falta o argumento. exit 1 termina com código de erro.', 'In a script, the first line is the shebang, $1 is the file received and a test at the start explains usage when the argument is missing. exit 1 ends with an error status.']},
    {code: c`
cat > resumo.sh <<'FIM'
#!/bin/bash
if [ $# -lt 1 ]; then
  echo "uso: ./resumo.sh arquivo"
  exit 1
fi
echo "$1: $(wc -l < $1) linhas"
FIM
chmod +x resumo.sh
./resumo.sh log.txt
./resumo.sh
echo "código de saída: $?"`},
    {t: ['Os três exercícios montam o relatório em etapas: primeiro as contagens, depois um script que salva o relatório e por fim um script que recebe o arquivo como argumento.', 'The three exercises build the report in steps: first the counts, then a script that saves the report and finally a script that takes the file as an argument.']},
    {code: c`
echo "relatório gerado" > relatorio.txt
echo "linhas: $(wc -l < log.txt)" >> relatorio.txt
cat relatorio.txt`},
   ],
   map: {center: ['Relatório', 'Report'], branches: [
    [['Contar', 'Count'], ['grep -c', 'for tipo in ...']],
    [['Extrair', 'Extract'], ["awk '/ERRO/ {print $1}'"]],
    [['Salvar', 'Save'], ['> relatorio.txt', '>>']],
    [['Script', 'Script'], ['#!/bin/bash  $1', ['uso + exit 1', 'usage + exit 1']]],
   ]},
   exercises: [
    {id: 'sh-proj-1', title: ['Etapa 1: contagem por tipo', 'Step 1: count by type'], prompt: ['Mostra INFO, ERRO e AVISO, cada um seguido de quantas linhas de log.txt têm aquela palavra.', 'Print INFO, ERRO and AVISO, each followed by how many lines of log.txt contain that word.'],
     starter: c`
for tipo in INFO ERRO AVISO; do
  echo "$tipo"
done`, tests: [{n: ['as três contagens', 'the three counts'], lines: ['INFO 4', 'ERRO 3', 'AVISO 1']}],
     hint: ['echo "$tipo $(grep -c $tipo log.txt)"', 'echo "$tipo $(grep -c $tipo log.txt)"'], solution: c`
for tipo in INFO ERRO AVISO; do
  echo "$tipo $(grep -c $tipo log.txt)"
done`},
    {id: 'sh-proj-2', title: ['Etapa 2: salvar o relatório', 'Step 2: save the report'], prompt: ['Cria o script relatorio.sh, que grava as três contagens em relatorio.txt. Dá permissão e roda.', 'Create the script relatorio.sh, which writes the three counts to relatorio.txt. Make it executable and run it.'],
     starter: c`
cat > relatorio.sh <<'FIM'
#!/bin/bash
for tipo in INFO ERRO AVISO; do
  echo "$tipo $(grep -c $tipo log.txt)"
done
FIM
chmod +x relatorio.sh
./relatorio.sh`, tests: [{n: ['relatorio.txt com as contagens', 'relatorio.txt with the counts'], file: 'relatorio.txt', content: ['INFO 4', 'ERRO 3', 'AVISO 1']}, {n: ['relatorio.sh é executável', 'relatorio.sh is executable'], file: 'relatorio.sh', exec: true}],
     hint: ['Redireciona a saída do laço inteiro: done > relatorio.txt', 'Redirect the whole loop: done > relatorio.txt'], solution: c`
cat > relatorio.sh <<'FIM'
#!/bin/bash
for tipo in INFO ERRO AVISO; do
  echo "$tipo $(grep -c $tipo log.txt)"
done > relatorio.txt
FIM
chmod +x relatorio.sh
./relatorio.sh`},
    {id: 'sh-proj-3', title: ['Etapa 3: script com argumento', 'Step 3: script with an argument'], prompt: ['Cria resumo.sh, que recebe um arquivo e mostra "arquivo: N linhas, E erros". Sem argumento, mostra uso: ./resumo.sh arquivo e sai com código 1. Roda das duas formas.', 'Create resumo.sh, which takes a file and prints "file: N linhas, E erros". With no argument, it prints uso: ./resumo.sh arquivo and exits with status 1. Run it both ways.'],
     starter: c`
cat > resumo.sh <<'FIM'
#!/bin/bash
echo "$1: $(wc -l < $1) linhas"
FIM
chmod +x resumo.sh
./resumo.sh log.txt
./resumo.sh`, tests: [{n: ['com o log', 'with the log'], has: 'log.txt: 8 linhas, 3 erros'}, {n: ['sem argumento', 'without an argument'], has: 'uso: ./resumo.sh arquivo'}],
     hint: ['No começo do script: if [ $# -lt 1 ]; then echo "uso: ./resumo.sh arquivo"; exit 1; fi. E acrescenta $(grep -c ERRO $1) erros na frase.', 'At the start of the script: if [ $# -lt 1 ]; then echo "uso: ./resumo.sh arquivo"; exit 1; fi. And add $(grep -c ERRO $1) erros to the sentence.'], solution: c`
cat > resumo.sh <<'FIM'
#!/bin/bash
if [ $# -lt 1 ]; then
  echo "uso: ./resumo.sh arquivo"
  exit 1
fi
echo "$1: $(wc -l < $1) linhas, $(grep -c ERRO $1) erros"
FIM
chmod +x resumo.sh
./resumo.sh log.txt
./resumo.sh`},
   ]},
 ]};
 T.modules.push(m3, m4);
})();
