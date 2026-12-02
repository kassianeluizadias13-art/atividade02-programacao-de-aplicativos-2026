# Atividade Atividade Avaliativa II - Prática

- Curso - Desenvolvimento de Sistemas
- Unidade Curricular - Programação de Aplicativos
- Docente - Gustavo Roberto de Souza

## Orientações Gerais

- A avaliação deverá ser realizada individualmente.
- Não é permitido o uso do celular durante a realização da atividade.
- Não é permitido o uso de nenhum tipo de auxílio de IA (Inteligencia Artificial);
- Frontend HTML, CSS e Javascript

## Passo-a-Passo (Clonar e Entrega)

1. Você deve fazer um fork desse repositório, na parte superior dessa página clique na botão de fork.
2. Depois disso, você deve clonar o repositório para o seu computador, usando o seguinte comando.
   1. Selecione uma pasta no computador.
   2. Abra o CMD (Terminal).
   3. Execute o seguinte comando `git clone <url_do_repositório>`
3. Abra no seu VS Code a pasta do projeto.
4. Desenvolva os exercícios.
5. Ao finalizar você precisa comittar e enviar novamente para o github suas modificações.
   1. Primeiro precisamos adicionar as alterações ao stage, usando o comando `git add .`.
   2. Depois disso, você vai de fato commitar, usando o comando `git commit -m "sua mensagem"`.
   3. Por fim, você precisa fazer push para o github, com o comando `git push origin master`.
6. Por fim, você deve copiar o link do seu repositório e fazer o envio no AVA.
   1. Você deve adicionar como comentário na entrega do AVA.

## Contexto

O SENAI oferece oficinas de curta duração, como Introdução à Impressão 3D e Prototipagem de Interfaces. Para organizar a programação, a equipe precisa de um mural digital onde possa cadastrar novas oficinas, consultar as já cadastradas, corrigir informações e remover oficinas canceladas.

A interface do mural já foi preparada em HTML e CSS. Sua tarefa é implementar, no arquivo script.js, o comportamento do formulário e dos botões, mantendo os dados em um array de objetos.
O que deve ser desenvolvido
Cada oficina deve ter um ID único e armazenar nome, categoria, data, turno, número de vagas, carga horária em horas e descrição. A descrição é opcional. Os demais campos do formulário são obrigatórios, e vagas e carga horária devem ser números inteiros maiores que zero.

## Funcionalidade Comportamento esperado

`Listar` - Ao abrir a página, exiba dois exemplos de oficinas cadastradas. Apresente cada oficina em um card com seus dados e os botões Editar e Excluir.

`Cadastrar` - Ao clicar em Cadastrar oficina, valide os campos. Se houver dados inválidos, mostre uma mensagem e impeça o cadastro. Se estiverem corretos, adicione a oficina ao array, atualize a listagem e limpe o formulário.

`Editar` - Ao clicar em Editar, carregue os dados da oficina no formulário. Ao salvar, valide os campos e atualize o registro existente, mantendo seu ID. Cancelar edição deve limpar o formulário e voltar ao modo de cadastro sem aplicar as alterações.

`Excluir` - Ao clicar em Excluir, solicite confirmação. Se a exclusão for confirmada, remova apenas a oficina selecionada e atualize os cards.
