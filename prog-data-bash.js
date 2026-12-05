'use strict';
/* Trilha Terminal (Bash) da Área 5. Roda no terminal simulado (prog-shell.js), começando sempre na pasta
   /home/daniel com os arquivos de `seed`. Testes: saída (has, last, eq, lines), código (src) e arquivos
   (file, dir, missing, content, exec). */
(() => {
 const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\n$/, '');
 const seed = {
  files: {
   'notas.txt': 'ana 8\nbia 6\ncaio 9\ndavi 5\nelis 7\n',
   'frutas.txt': 'banana\nmaçã\nbanana\nuva\nbanana\nuva\nkiwi\n',
   'log.txt': '08:00 INFO sistema iniciado\n08:01 INFO usuário daniel entrou\n08:05 ERRO disco quase cheio\n08:07 INFO backup iniciado\n08:09 ERRO falha ao copiar fotos\n08:10 INFO backup terminado\n08:15 AVISO memória alta\n08:20 ERRO conexão perdida\n',
   'projetos/site/index.html': '<h1>Olá</h1>\n',
   'projetos/site/estilo.css': 'body { color: black; }\n',
   'fotos/praia.jpg': '', 'fotos/cassino.jpg': '',
   'docs/tcc.txt': 'Mapas de calor no QGIS\n',
   '.config': 'tema=escuro\n',
  },
  dirs: [],
 };
 const track = {id: 'bash', lang: 'bash', name: 'Terminal', icon: '$_', seed,
  title: ['Terminal Linux (Bash)', 'Linux terminal (Bash)'],
  sub: ['O terminal de todo servidor e de toda máquina Linux. Aqui ele roda dentro do site, com arquivos de verdade que ficam salvos.', 'The terminal of every server and every Linux machine. Here it runs inside the site, with real files that stay saved.'],
  modules: [
  {id: 'bash-m1', title: ['Navegar e mexer em arquivos', 'Navigating and handling files'], lessons: [
   {id: 'sh-comandos', title: ['Primeiros comandos', 'First commands'],
    lead: ['No terminal tu conversa com o computador por texto: escreve um comando, aperta Enter e lê a resposta.', 'In the terminal you talk to the computer in text: type a command, press Enter and read the answer.'],
    blocks: [
     {t: ['O começo da linha, daniel@brinio:~$, é o prompt: quem tu és (daniel), em qual máquina (brinio) e em qual pasta (~ é a tua pasta pessoal). pwd mostra a pasta atual, ls lista o que tem nela e whoami diz o usuário.', 'The start of the line, daniel@brinio:~$, is the prompt: who you are (daniel), on which machine (brinio) and in which folder (~ is your home folder). pwd shows the current folder, ls lists what is in it and whoami tells the user.']},
     {code: c`
pwd
ls
whoami`},
     {t: ['echo mostra um texto. Comandos aceitam opções, que começam com hífen: ls -a mostra também os arquivos ocultos, aqueles cujo nome começa com ponto.', 'echo prints text. Commands accept options, which start with a hyphen: ls -a also shows hidden files, the ones whose names start with a dot.']},
     {code: c`
echo "Olá, terminal!"
ls -a
date`},
     {t: ['No Laboratório, as setas ↑ e ↓ trazem os comandos anteriores, Tab completa nomes de arquivos e clear limpa a tela.', 'In the Playground, the ↑ and ↓ arrows bring back earlier commands, Tab completes file names and clear wipes the screen.']},
    ],
    map: {center: ['Terminal', 'Terminal'], branches: [
     [['Prompt', 'Prompt'], ['daniel@brinio:~$', ['~ é a pasta pessoal', '~ is the home folder']]],
     [['Onde estou', 'Where am I'], ['pwd', 'ls']],
     [['Opções', 'Options'], ['ls -a', ['começam com -', 'start with -']]],
     [['Outros', 'Others'], ['echo, whoami', 'date, clear']],
    ]},
    exercises: [
     {id: 'sh-cmd-1', title: ['Quem e onde', 'Who and where'], prompt: ['Mostra o teu usuário e depois a pasta atual.', 'Print your user name and then the current folder.'],
      starter: c`
# um comando por linha
`, tests: [{n: ['Mostra o usuário', 'Prints the user'], has: 'daniel', src: 'whoami'}, {n: ['Mostra a pasta atual', 'Prints the current folder'], has: '/home/daniel', src: 'pwd'}],
      hint: ['whoami e pwd, cada um numa linha.', 'whoami and pwd, each on its own line.'], solution: c`
whoami
pwd`},
     {id: 'sh-cmd-2', title: ['Arquivo escondido', 'Hidden file'], prompt: ['Lista a pasta pessoal incluindo os arquivos ocultos.', 'List the home folder including hidden files.'],
      starter: c`
ls`, tests: [{n: ['Mostra o .config', 'Shows .config'], has: '.config'}, {n: ['Mostra notas.txt', 'Shows notas.txt'], has: 'notas.txt'}],
      hint: ['A opção -a do ls mostra tudo.', 'The -a option of ls shows everything.'], solution: c`
ls -a`},
    ]},

   {id: 'sh-navegar', title: ['Pastas e caminhos', 'Folders and paths'],
    lead: ['cd muda de pasta. O caminho diz como chegar até ela.', 'cd changes folders. The path says how to get there.'],
    blocks: [
     {t: ['Caminho absoluto começa na raiz, com / (por exemplo /home/daniel/fotos). Caminho relativo parte da pasta atual (fotos). .. é a pasta de cima, . é a própria pasta e ~ é a pasta pessoal.', 'An absolute path starts at the root, with / (for example /home/daniel/fotos). A relative path starts from the current folder (fotos). .. is the folder above, . is the folder itself and ~ is the home folder.']},
     {code: c`
cd projetos/site
pwd
ls
cd ../..
pwd`},
     {t: ['cd sozinho volta para a pasta pessoal e cd - volta para a pasta anterior. Tu também pode listar uma pasta sem entrar nela: ls fotos.', 'cd on its own returns to the home folder and cd - goes back to the previous one. You can also list a folder without entering it: ls fotos.']},
     {code: c`
ls fotos
cd /etc
pwd
ls
cd
pwd`},
    ],
    map: {center: ['Caminhos', 'Paths'], branches: [
     [['Absoluto', 'Absolute'], [['começa em /', 'starts at /'], '/home/daniel/fotos']],
     [['Relativo', 'Relative'], [['parte de onde estou', 'starts where I am'], 'fotos/praia.jpg']],
     [['Atalhos', 'Shortcuts'], [['.. sobe', '.. goes up'], ['~ pasta pessoal', '~ home folder']]],
     [['cd', 'cd'], ['cd pasta', ['cd volta para ~', 'cd returns to ~']]],
    ]},
    exercises: [
     {id: 'sh-nav-1', title: ['Entrar no site', 'Into the site'], prompt: ['Entra na pasta projetos/site e mostra o caminho completo dela.', 'Go into projetos/site and print its full path.'],
      starter: c`
# entra na pasta e mostra onde está
`, tests: [{n: ['Termina em /home/daniel/projetos/site', 'Ends at /home/daniel/projetos/site'], last: '/home/daniel/projetos/site'}],
      hint: ['cd projetos/site e depois pwd.', 'cd projetos/site and then pwd.'], solution: c`
cd projetos/site
pwd`},
     {id: 'sh-nav-2', title: ['Voltando pelas pastas', 'Back through folders'], prompt: ['O código já entra em projetos/site. Dali, lista a pasta fotos usando um caminho relativo com ..', 'The code already enters projetos/site. From there, list the fotos folder using a relative path with ..'],
      starter: c`
cd projetos/site
`, tests: [{n: ['Lista as fotos', 'Lists the photos'], has: ['praia.jpg', 'cassino.jpg']}, {n: ['Usa ..', 'Uses ..'], src: '..'}],
      hint: ['De projetos/site, a pasta fotos fica em ../../fotos.', 'From projetos/site, the fotos folder is at ../../fotos.'], solution: c`
cd projetos/site
ls ../../fotos`},
    ]},

   {id: 'sh-arquivos', title: ['Criar, copiar, mover e apagar', 'Create, copy, move and delete'],
    lead: ['Cinco comandos fazem quase tudo com arquivos e pastas.', 'Five commands do almost everything with files and folders.'],
    blocks: [
     {t: ['mkdir cria pasta (com -p cria as intermediárias), touch cria um arquivo vazio, cp copia e mv move. mv também serve para renomear: mover para outro nome na mesma pasta.', 'mkdir creates a folder (-p creates the ones in between), touch creates an empty file, cp copies and mv moves. mv also renames: moving to another name in the same folder.']},
     {code: c`
mkdir -p faculdade/semestre1
touch faculdade/semestre1/anotacoes.txt
cp notas.txt faculdade/
mv faculdade/notas.txt faculdade/notas-antigas.txt
ls faculdade
ls faculdade/semestre1`},
     {t: ['rm apaga arquivos e rm -r apaga pastas com tudo dentro. No terminal não existe lixeira: o que o rm apaga some de vez. cp -r copia uma pasta inteira.', 'rm deletes files and rm -r deletes folders with everything inside. The terminal has no trash: what rm deletes is gone for good. cp -r copies a whole folder.']},
     {code: c`
cp -r projetos projetos-backup
rm log.txt
rm -r fotos
ls`},
    ],
    map: {center: ['Arquivos', 'Files'], branches: [
     [['Criar', 'Create'], ['mkdir -p pasta', 'touch arquivo']],
     [['Copiar', 'Copy'], ['cp origem destino', ['cp -r para pastas', 'cp -r for folders']]],
     [['Mover', 'Move'], ['mv origem destino', ['também renomeia', 'also renames']]],
     [['Apagar', 'Delete'], ['rm, rm -r', ['sem lixeira', 'no trash']]],
    ]},
    exercises: [
     {id: 'sh-arq-1', title: ['Organizar a faculdade', 'Organize college'], prompt: ['Cria a pasta faculdade/calculo e, dentro dela, o arquivo vazio derivadas.txt.', 'Create the folder faculdade/calculo and, inside it, the empty file derivadas.txt.'],
      starter: c`
mkdir faculdade/calculo`, tests: [{n: ['Existe faculdade/calculo', 'faculdade/calculo exists'], dir: 'faculdade/calculo'}, {n: ['Existe derivadas.txt dentro', 'derivadas.txt exists inside'], file: 'faculdade/calculo/derivadas.txt'}],
      hint: ['Sem -p, o mkdir não cria a pasta faculdade no meio do caminho. Depois, touch faculdade/calculo/derivadas.txt.', 'Without -p, mkdir does not create the faculdade folder along the way. Then touch faculdade/calculo/derivadas.txt.'], solution: c`
mkdir -p faculdade/calculo
touch faculdade/calculo/derivadas.txt`},
     {id: 'sh-arq-2', title: ['Arrumação', 'Tidying up'], prompt: ['Renomeia notas.txt para notas-2026.txt guardando-o dentro de docs, e apaga log.txt.', 'Rename notas.txt to notas-2026.txt, keeping it inside docs, and delete log.txt.'],
      starter: c`
# move e renomeia, depois apaga
`, tests: [{n: ['docs/notas-2026.txt existe', 'docs/notas-2026.txt exists'], file: 'docs/notas-2026.txt', content: 'caio 9'}, {n: ['notas.txt saiu da pasta pessoal', 'notas.txt left the home folder'], missing: 'notas.txt'}, {n: ['log.txt foi apagado', 'log.txt was deleted'], missing: 'log.txt'}],
      hint: ['mv notas.txt docs/notas-2026.txt faz as duas coisas de uma vez. Depois, rm log.txt.', 'mv notas.txt docs/notas-2026.txt does both at once. Then rm log.txt.'], solution: c`
mv notas.txt docs/notas-2026.txt
rm log.txt`},
    ]},

   {id: 'sh-ler', title: ['Ler arquivos', 'Reading files'],
    lead: ['Para ver o que tem num arquivo de texto, não precisa abrir nenhum programa.', 'To see what is inside a text file, you do not need to open any program.'],
    blocks: [
     {t: ['cat mostra o arquivo inteiro, head mostra o começo e tail o fim (10 linhas, ou -n N). cat -n numera as linhas.', 'cat prints the whole file, head shows the beginning and tail the end (10 lines, or -n N). cat -n numbers the lines.']},
     {code: c`
cat notas.txt
head -n 2 log.txt
tail -n 1 log.txt`},
     {t: ['wc conta linhas, palavras e bytes; wc -l conta só as linhas. Com < o wc lê o arquivo pela entrada e mostra só o número, sem o nome do arquivo.', 'wc counts lines, words and bytes; wc -l counts lines only. With < wc reads the file as input and prints just the number, without the file name.']},
     {code: c`
wc notas.txt
wc -l log.txt
wc -l < log.txt`},
    ],
    map: {center: ['Ler', 'Read'], branches: [
     [['Tudo', 'Everything'], ['cat arquivo', ['cat -n numera', 'cat -n numbers']]],
     [['Pedaços', 'Pieces'], ['head -n 3', 'tail -n 3']],
     [['Contar', 'Count'], ['wc', ['wc -l: linhas', 'wc -l: lines']]],
     [['Só o número', 'Just the number'], ['wc -l < arquivo']],
    ]},
    exercises: [
     {id: 'sh-ler-1', title: ['Começo do log', 'Start of the log'], prompt: ['Mostra só as 3 primeiras linhas de log.txt.', 'Print only the first 3 lines of log.txt.'],
      starter: c`
cat log.txt`, tests: [{n: ['As 3 primeiras linhas', 'The first 3 lines'], eq: '08:00 INFO sistema iniciado\n08:01 INFO usuário daniel entrou\n08:05 ERRO disco quase cheio'}],
      hint: ['head -n 3 log.txt', 'head -n 3 log.txt'], solution: c`
head -n 3 log.txt`},
     {id: 'sh-ler-2', title: ['Quantos alunos', 'How many students'], prompt: ['Mostra só o número de linhas de notas.txt, sem o nome do arquivo.', 'Print only the number of lines in notas.txt, without the file name.'],
      starter: c`
wc -l notas.txt`, tests: [{n: ['Mostra só 5', 'Prints just 5'], eq: '5'}],
      hint: ['Com < o wc não sabe o nome do arquivo: wc -l < notas.txt.', 'With < wc does not know the file name: wc -l < notas.txt.'], solution: c`
wc -l < notas.txt`},
    ]},
  ]},
  {id: 'bash-m2', title: ['Filtrar, redirecionar e automatizar', 'Filter, redirect and automate'], lessons: [
   {id: 'sh-filtrar', title: ['Filtrar com grep, sort e pipes', 'Filter with grep, sort and pipes'],
    lead: ['O | (pipe) liga comandos: a saída de um vira a entrada do próximo.', 'The | (pipe) connects commands: one command’s output becomes the next one’s input.'],
    blocks: [
     {t: ['grep mostra só as linhas que contêm um texto. Opções úteis: -i ignora maiúsculas, -v inverte, -c conta e -n mostra o número da linha.', 'grep shows only the lines that contain some text. Useful options: -i ignores case, -v inverts, -c counts and -n shows the line number.']},
     {code: c`
grep ERRO log.txt
grep -c ERRO log.txt
grep -v INFO log.txt`},
     {t: ['sort ordena (-n por número, -r ao contrário) e uniq junta linhas repetidas vizinhas; com -c ele conta. Encadeados com |, contam o que mais aparece num arquivo.', 'sort orders lines (-n by number, -r reversed) and uniq merges repeated neighbors; with -c it counts them. Chained with |, they count what appears most in a file.']},
     {code: c`
sort frutas.txt | uniq -c
sort -k2 -n notas.txt | tail -n 1
cut -d " " -f 1 notas.txt | sort -r`},
    ],
    map: {center: ['Pipes', 'Pipes'], branches: [
     [['grep', 'grep'], ['grep texto arquivo', '-i  -v  -c  -n']],
     [['Ordenar', 'Sort'], ['sort, sort -n', 'sort -r']],
     [['Repetidos', 'Duplicates'], ['uniq -c', ['ordenar antes', 'sort first']]],
     [['Encadear', 'Chain'], ['a | b | c', ['saída vira entrada', 'output becomes input']]],
    ]},
    exercises: [
     {id: 'sh-filt-1', title: ['Contar erros', 'Count errors'], prompt: ['Mostra quantas linhas de log.txt têm a palavra ERRO.', 'Print how many lines of log.txt contain the word ERRO.'],
      starter: c`
grep ERRO log.txt`, tests: [{n: ['Mostra 3', 'Prints 3'], eq: '3'}],
      hint: ['A opção -c do grep conta em vez de mostrar.', 'The -c option of grep counts instead of printing.'], solution: c`
grep -c ERRO log.txt`},
     {id: 'sh-filt-2', title: ['A fruta campeã', 'The top fruit'], prompt: ['Mostra só a linha da fruta que mais aparece em frutas.txt, com a contagem.', 'Print only the line of the fruit that appears most in frutas.txt, with its count.'],
      starter: c`
sort frutas.txt`, tests: [{n: ['Termina em banana', 'Ends with banana'], last: 'banana'}, {n: ['Uma linha só, com 3', 'A single line, with 3'], has: '3 banana', not: 'uva'}],
      hint: ['sort | uniq -c conta; sort -nr põe a maior contagem em cima; head -n 1 pega a primeira.', 'sort | uniq -c counts; sort -nr puts the largest count on top; head -n 1 takes the first.'], solution: c`
sort frutas.txt | uniq -c | sort -nr | head -n 1`},
    ]},

   {id: 'sh-redirecionar', title: ['Redirecionar a saída', 'Redirecting output'],
    lead: ['Em vez de mostrar na tela, a saída de um comando pode ir para um arquivo.', 'Instead of the screen, a command’s output can go to a file.'],
    blocks: [
     {t: ['> manda a saída para um arquivo e apaga o que tinha nele. >> acrescenta no fim. < usa um arquivo como entrada.', '> sends the output to a file, erasing what was in it. >> appends to the end. < uses a file as input.']},
     {code: c`
echo "segunda: estudar cálculo" > agenda.txt
echo "terça: academia" >> agenda.txt
cat agenda.txt
ls *.txt > lista.txt
cat lista.txt`},
     {t: ['Erros saem por outro canal, o 2. Com 2> eles vão para um arquivo, e /dev/null é um ralo que descarta tudo. tee mostra na tela e grava no arquivo ao mesmo tempo.', 'Errors go through another channel, number 2. With 2> they go to a file, and /dev/null is a drain that discards everything. tee prints on screen and writes the file at the same time.']},
     {code: c`
ls fotos nada 2> erros.txt
cat erros.txt
ls nada 2> /dev/null
grep ERRO log.txt | tee erros-do-dia.txt | wc -l`},
    ],
    map: {center: ['Redirecionar', 'Redirect'], branches: [
     [['Gravar', 'Write'], [['> substitui', '> replaces'], ['>> acrescenta', '>> appends']]],
     [['Ler', 'Read'], ['comando < arquivo']],
     [['Erros', 'Errors'], ['2> erros.txt', ['/dev/null descarta', '/dev/null discards']]],
     [['Os dois', 'Both'], ['tee arquivo', ['tela e arquivo', 'screen and file']]],
    ]},
    exercises: [
     {id: 'sh-red-1', title: ['Inventário', 'Inventory'], prompt: ['Grava em arquivos.txt a lista dos arquivos .txt da pasta pessoal.', 'Save the list of .txt files in the home folder into arquivos.txt.'],
      starter: c`
ls *.txt`, tests: [{n: ['arquivos.txt lista os .txt', 'arquivos.txt lists the .txt files'], file: 'arquivos.txt', content: ['notas.txt', 'frutas.txt', 'log.txt']}],
      hint: ['Acrescenta > arquivos.txt no fim do comando.', 'Add > arquivos.txt at the end of the command.'], solution: c`
ls *.txt > arquivos.txt`},
     {id: 'sh-red-2', title: ['Nova aluna', 'New student'], prompt: ['Acrescenta a linha fabi 10 no fim de notas.txt sem apagar as outras.', 'Append the line fabi 10 to the end of notas.txt without erasing the others.'],
      starter: c`
echo "fabi 10" > notas.txt`, tests: [{n: ['Tem fabi 10', 'Has fabi 10'], file: 'notas.txt', content: 'fabi 10'}, {n: ['As outras continuam', 'The others remain'], file: 'notas.txt', content: ['ana 8', 'elis 7']}],
      hint: ['> apaga o arquivo antes de escrever. >> acrescenta.', '> erases the file before writing. >> appends.'], solution: c`
echo "fabi 10" >> notas.txt`},
    ]},

   {id: 'sh-variaveis', title: ['Variáveis e substituição', 'Variables and substitution'],
    lead: ['Variáveis guardam textos e números para usar nos próximos comandos.', 'Variables store text and numbers for the next commands.'],
    blocks: [
     {t: ['nome=valor cria a variável, sem espaços em volta do =. $nome usa o valor. Entre aspas duplas a variável é trocada pelo valor; entre aspas simples, não.', 'name=value creates the variable, with no spaces around =. $name uses its value. Inside double quotes the variable is replaced by its value; inside single quotes it is not.']},
     {code: c`
curso="Engenharia da Computação"
ano=2027
echo "Quero $curso em $ano"
echo 'Aspas simples não trocam: $curso'`},
     {t: ['$(comando) coloca a saída de um comando no meio do texto e $((conta)) faz contas com inteiros. read lê uma linha digitada e guarda numa variável.', '$(command) puts a command’s output into the text and $((math)) does integer math. read reads a typed line into a variable.']},
     {code: c`
total=$(wc -l < notas.txt)
echo "A turma tem $total alunos"
echo "Em dobro: $((total * 2))"
read nome
echo "Oi, $nome!"`, input: 'Daniel'},
    ],
    map: {center: ['Variáveis', 'Variables'], branches: [
     [['Criar', 'Create'], ['nome=valor', ['sem espaços no =', 'no spaces around =']]],
     [['Usar', 'Use'], ['$nome  ${nome}', ['"..." troca, \'...\' não', '"..." expands, \'...\' does not']]],
     [['Substituir', 'Substitute'], ['$(comando)', '$((a + b))']],
     [['Ler', 'Read'], ['read nome', ['uma linha digitada', 'one typed line']]],
    ]},
    exercises: [
     {id: 'sh-var-1', title: ['Cumprimento', 'Greeting'], prompt: ['Lê um nome com read e mostra Olá, NOME! (com o nome digitado).', 'Read a name with read and print Olá, NAME! (with the typed name).'],
      starter: c`
read nome
echo 'Olá, $nome!'`, input: 'Ana', tests: [{n: ['Com Ana → Olá, Ana!', 'With Ana → Olá, Ana!'], in: 'Ana', has: 'Olá, Ana!'}, {n: ['Com Daniel → Olá, Daniel!', 'With Daniel → Olá, Daniel!'], in: 'Daniel', has: 'Olá, Daniel!'}],
      hint: ['Aspas simples não trocam a variável. Usa aspas duplas.', 'Single quotes do not expand the variable. Use double quotes.'], solution: c`
read nome
echo "Olá, $nome!"`},
     {id: 'sh-var-2', title: ['Contar arquivos', 'Count files'], prompt: ['Mostra a frase Há 3 arquivos .txt, calculando o número com comandos (sem escrever 3 à mão).', 'Print the sentence Há 3 arquivos .txt, computing the number with commands (without typing 3 yourself).'],
      starter: c`
echo "Há 3 arquivos .txt"`, tests: [{n: ['Mostra Há 3 arquivos .txt', 'Prints Há 3 arquivos .txt'], has: 'Há 3 arquivos .txt'}, {n: ['Usa $( )', 'Uses $( )'], src: '$('}],
      hint: ['qtd=$(ls *.txt | wc -l) e depois echo "Há $qtd arquivos .txt".', 'qtd=$(ls *.txt | wc -l) then echo "Há $qtd arquivos .txt".'], solution: c`
qtd=$(ls *.txt | wc -l)
echo "Há $qtd arquivos .txt"`},
    ]},

   {id: 'sh-scripts', title: ['Scripts: if, for e permissões', 'Scripts: if, for and permissions'],
    lead: ['Um script é um arquivo com comandos. Com if e for, ele decide e repete sozinho.', 'A script is a file full of commands. With if and for, it decides and repeats on its own.'],
    blocks: [
     {t: ['for repete um bloco para cada item da lista; do abre o bloco e done fecha. if testa uma condição entre [ ] (com espaços dentro dos colchetes): -f arquivo existe, -d pasta existe, -gt maior que.', 'for repeats a block for each item; do opens the block and done closes it. if tests a condition inside [ ] (with spaces inside the brackets): -f file exists, -d folder exists, -gt greater than.']},
     {code: c`
for f in *.txt; do
  echo "$f tem $(wc -l < $f) linhas"
done
if [ -d fotos ]; then
  echo "a pasta fotos existe"
fi`},
     {t: ['Para virar programa, o arquivo começa com #!/bin/bash e precisa de permissão de execução: chmod +x. Depois roda com ./nome.sh. ls -l mostra as permissões: o x quer dizer executável.', 'To become a program, the file starts with #!/bin/bash and needs execute permission: chmod +x. Then it runs with ./name.sh. ls -l shows permissions: x means executable.']},
     {code: c`
echo '#!/bin/bash' > ola.sh
echo 'echo "Olá do script, $USER"' >> ola.sh
chmod +x ola.sh
ls -l ola.sh
./ola.sh`},
    ],
    map: {center: ['Scripts', 'Scripts'], branches: [
     [['for', 'for'], ['for x in lista; do ... done']],
     [['if', 'if'], ['if [ -f a ]; then ... fi', '-f  -d  -gt  =']],
     [['Arquivo', 'File'], ['#!/bin/bash', 'chmod +x script.sh']],
     [['Rodar', 'Run'], ['./script.sh', 'bash script.sh']],
    ]},
    exercises: [
     {id: 'sh-scr-1', title: ['Pastas da semana', 'Weekly folders'], prompt: ['Usa um for para criar as pastas semana1, semana2, semana3 e semana4.', 'Use a for loop to create the folders semana1, semana2, semana3 and semana4.'],
      starter: c`
mkdir semana1`, tests: [{n: 'semana1', dir: 'semana1'}, {n: 'semana4', dir: 'semana4'}, {n: ['Usa for', 'Uses for'], src: 'for'}],
      hint: ['for n in 1 2 3 4; do mkdir semana$n; done', 'for n in 1 2 3 4; do mkdir semana$n; done'], solution: c`
for n in 1 2 3 4; do
  mkdir semana$n
done`},
     {id: 'sh-scr-2', title: ['Script de backup', 'Backup script'], prompt: ['Cria o script backup.sh que cria a pasta backup e copia os .txt para ela. Dá permissão de execução e roda o script.', 'Create the script backup.sh that creates the backup folder and copies the .txt files into it. Make it executable and run it.'],
      starter: c`
echo '#!/bin/bash' > backup.sh
echo 'mkdir -p backup' >> backup.sh
./backup.sh`, tests: [{n: ['backup.sh é executável', 'backup.sh is executable'], file: 'backup.sh', exec: true}, {n: ['backup/notas.txt existe', 'backup/notas.txt exists'], file: 'backup/notas.txt', content: 'ana 8'}, {n: ['backup/log.txt existe', 'backup/log.txt exists'], file: 'backup/log.txt'}],
      hint: ["Falta a linha que copia (echo 'cp *.txt backup/' >> backup.sh) e o chmod +x backup.sh antes de rodar.", "The copy line is missing (echo 'cp *.txt backup/' >> backup.sh), and so is chmod +x backup.sh before running."], solution: c`
echo '#!/bin/bash' > backup.sh
echo 'mkdir -p backup' >> backup.sh
echo 'cp *.txt backup/' >> backup.sh
chmod +x backup.sh
./backup.sh`},
    ]},
  ]},
  ],
 };
 (globalThis.FURG_PROG_TRACKS ||= {}).bash = track;
})();
