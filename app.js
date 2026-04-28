const fs = require('fs');
const path = require('path');
const minimist = require('minimist');

const argumentos = minimist(process.argv.slice(2));

const aluno = argumentos.aluno;
const servico = argumentos.servico;

if (!aluno || !servico) {
  console.log('Erro: informe o aluno e o serviço.');
  console.log('Exemplo: node app.js --aluno Felipe --servico "Acesso AAPM"');
  process.exit();
}

const pastaRegistros = path.join(__dirname, 'registros');
const arquivoAtendimentos = path.join(pastaRegistros, 'atendimentos.txt');

if (!fs.existsSync(pastaRegistros)) {
  fs.mkdirSync(pastaRegistros);
}

const registro = `Aluno: ${aluno} | Serviço: \n${servico}\n\n`;

fs.appendFileSync(arquivoAtendimentos, registro);

const historico = fs.readFileSync(arquivoAtendimentos, 'utf-8');

console.log('Atendimento registrado com sucesso.');
console.log('--- Histórico de Atendimentos ---');
console.log(historico);






//   Evoluindo o Sistema de Atendimentos com Módulo Externo


// 01. Preparando o projeto Node.js
// - Para que você acha que serve esse arquivo?
// Para mostrar as informações do arquivo, como nome, versão, autor, licença, etc.
// - Qual é o nome do projeto?
// “sistema-atendimentos-npm”
// - Onde aparece a versão do projeto?
// Na terceira linha está escrito: "version": "1.0.0"
// - O que significa ter um projeto “gerenciado pelo npm”?
// Um projeto gerenciado pelo npm é como um projeto que tem um gerente automático cuidando de tudo pra você.


// 02. Instalando um módulo externo
// - O que apareceu de novo?
// Foi criado duas pastas novas, uma chamada “node_modules” e uma chamada “package-lock.json”.
// - O que é a pasta node_modules?
// A pasta “node_modules” é onde ficam todas as bibliotecas do seu projeto.
// - O que é o arquivo package-lock.json?
// O “package-lock.json” garante que todo mundo use exatamente as mesmas dependências, evitando problemas.
// - O package.json foi alterado?
// Sim. Foi criado uma linha nova para dizer a versão do minimist.
// - Onde aparece o nome minimist?
// Na décima terceira linha do arquivo “package.json”.




// 03. Descobrindo o que o minimist faz - Assista ao vídeo antes de prosseguir (process.argv)
// - O que apareceu dentro do objeto?
// Apareceu um objeto com um array vazio e duas propriedades: uma chamada cliente com valor Ana e outra chamada serviço com valor Teclado.
// - O que aconteceu com --cliente?
// Ele virou uma propriedade do objeto com o nome cliente e valor Ana.
// - O que aconteceu com --servico?
// Ele virou uma propriedade do objeto com o nome serviço e valor Teclado
// - Por que usamos process.argv.slice(2)?
// Para pegar apenas os argumentos que a gente digita no terminal e ignorar as informações iniciais que não são necessárias.
// - O que aconteceria se usássemos apenas process.argv?
// O resultado teria informações extras, como o caminho do Node e do arquivo, deixando os dados confusos e desorganizados.


// 04. Testando valores com espaços
// - O serviço apareceu completo?
// Sim, o valor do serviço foi exibido inteiro como Troca de teclado, sem ser dividido.
// - Por que usamos aspas?
// As aspas fazem com que o terminal interprete todo o conteúdo como um único valor, mesmo havendo espaço entre as palavras.
// - O que aconteceria se escrevêssemos sem aspas?
// Sem aspas, cada palavra seria interpretada como um argumento separado, o que faria com que o valor do serviço não fosse lido corretamente.


// 05. Usando os dados recebidos
// - De onde vieram os valores de cliente e serviço?
// Os valores vieram dos argumentos digitados no terminal ao executar o comando, ou seja, do que foi passado depois de node app.js.
// - Esses dados estavam escritos diretamente no código?
// Não, eles não estavam no código. O código apenas pega os valores que são enviados pelo terminal
// - Qual a vantagem de receber informações pelo terminal?
// A vantagem é que o programa fica mais flexível, pois permite usar valores diferentes sem precisar alterar o código, facilitando testes e reutilização.


// 06. Juntando minimist com fs e path
// - O arquivo foi criado?
// Sim, o arquivo atendimentos.txt foi criado dentro da pasta registros.
// - O atendimento foi salvo?
// Sim, o atendimento foi adicionado ao arquivo com as informações de cliente e serviço.
// - O conteúdo veio do código ou do terminal?
// O conteúdo veio do terminal, pois os valores de cliente e serviço foram passados como argumentos na execução do comando.
// - Qual método foi usado para não apagar os registros anteriores?
// Foi usado o método appendFileSync, que adiciona o novo conteúdo ao final do arquivo sem apagar o que já estava salvo.


// 07. Registrando vários atendimentos
// - Os registros anteriores foram mantidos?
// Sim, os registros anteriores permaneceram no arquivo, pois os novos dados foram apenas adicionados ao final.
// - Cada atendimento ficou em uma nova linha?
// Sim, cada registro foi salvo em uma linha separada, mantendo a organização do arquivo.
// - O sistema já funciona como um pequeno histórico?
// Sim, porque todos os atendimentos ficam registrados no mesmo arquivo, permitindo acompanhar os registros feitos ao longo do tempo.


// 08. Criando a pasta automaticamente
// - A pasta foi criada automaticamente?
// Sim, ao executar o programa sem a pasta de registros, ela foi criada automaticamente antes de salvar o arquivo.
// - Qual comando verificou se a pasta existia?
// O comando utilizado foi fs.existsSync, que verifica se o caminho da pasta já existe.
// - Qual comando criou a pasta?
// O comando utilizado foi fs.mkdirSync, que cria a pasta quando ela não existe.
// - Por que isso deixa o sistema mais seguro?
// Isso evita erros durante a execução, pois garante que a pasta necessária exista antes de tentar salvar o arquivo, tornando o programa mais confiável e funcionando corretamente em diferentes situações.


// 09. Exibindo o histórico após salvar
// - O programa salvou e leu o arquivo?
// Sim, o programa primeiro salvou o novo atendimento no arquivo e depois fez a leitura do mesmo arquivo.
// - O histórico apareceu no terminal?
// Sim, todo o conteúdo do arquivo foi exibido no terminal, mostrando o histórico completo dos atendimentos.
// - Qual parte do código salva?
// A parte que salva é o uso de fs.appendFileSync, que adiciona o novo registro no final do arquivo.
// - Qual parte do código lê?
// A parte que lê é o uso de fs.readFileSync, que pega todo o conteúdo do arquivo para exibir no terminal.


// 10. Validando dados obrigatórios
// - O que acontece quando falta o cliente?
// Quando o cliente não é informado, o programa exibe uma mensagem de erro pedindo para informar os dados corretamente e não continua a execução.
// - O que acontece quando falta o serviço?
// Acontece a mesma coisa, o programa mostra a mensagem de erro e interrompe a execução sem salvar nada.
// - Para que serve process.exit()?
// Serve para encerrar o programa imediatamente, impedindo que o restante do código seja executado após o erro.
// - Por que sistemas reais precisam validar dados?
// Porque garante que as informações estejam corretas e completas antes de serem usadas ou salvas, evitando erros, dados incompletos e problemas no funcionamento do sistema.
