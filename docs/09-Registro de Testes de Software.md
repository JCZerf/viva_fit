# Registro de Testes de Software

<span style="color:red">Pré-requisitos: <a href="03-Metodologia.md"> Metodologia</a></span>, <a href="08-Plano de Testes de Software.md"> Plano de Testes de Software</a>

Este documento registra os testes realizados nas funcionalidades implementadas em formato de interface mock no aplicativo VivaFit. Os testes foram executados no ambiente de desenvolvimento com Expo/React Native, utilizando emulador Android, com o objetivo de validar se as telas atendem aos fluxos previstos para os requisitos funcionais RF-003 e RF-004.

## Registros dos casos de teste

| **Caso de Teste** | **CT-RF003-01 - Acessar tela de Plano de Treino** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | O aplicativo foi iniciado no emulador Android. A partir da tela inicial, foi utilizada a navegação inferior para acessar a opção **Plano**. |
| Resultado obtido | A tela **Plano de Treino** foi exibida corretamente, apresentando título, resumo do plano, dados do plano e lista de exercícios cadastrados. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da tela **Plano de Treino** no emulador. |

| **Caso de Teste** | **CT-RF003-02 - Registrar dados gerais do plano de treino** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | Na tela **Plano de Treino**, foram preenchidos/editados os campos **Nome do plano** e **Profissional responsável**. |
| Resultado obtido | Os campos aceitaram edição normalmente e permaneceram visíveis na interface, permitindo representar o plano indicado por profissional de Educação Física. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast com os campos preenchidos. |

| **Caso de Teste** | **CT-RF003-03 - Adicionar e organizar exercícios no plano** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | Na tela **Plano de Treino**, foi acionado o botão **Adicionar exercício**. Em seguida, foram preenchidos os campos de nome do exercício, séries e repetições. |
| Resultado obtido | Um novo card de exercício foi adicionado à lista. Os campos de exercício, séries e repetições aceitaram preenchimento e a interface atualizou o resumo do exercício com os dados informados. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast adicionando um exercício ao plano. |

| **Caso de Teste** | **CT-RF003-04 - Remover exercício do plano** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | Na tela **Plano de Treino**, foi selecionada a opção **Remover** em um card de exercício já existente. |
| Resultado obtido | O exercício foi removido da lista e o contador de exercícios cadastrados foi atualizado na interface. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast removendo um exercício. |

| **Caso de Teste** | **CT-RF003-05 - Salvar plano de treino em modo mock** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | Após editar os dados do plano e os exercícios, foi acionado o botão **Salvar plano**. |
| Resultado obtido | O sistema exibiu uma mensagem de confirmação informando que o plano foi salvo no mock visual. |
| Status | Aprovado com observação |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da mensagem de confirmação. |

| **Caso de Teste** | **CT-RF004-01 - Acessar tela de Registro de Treino** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | O aplicativo foi iniciado no emulador Android. A partir da navegação inferior, foi selecionada a opção **Registro**. |
| Resultado obtido | A tela **Treino em execução** foi exibida corretamente, apresentando exercício atual, campo de carga, campo de repetições, botões rápidos e lista de séries registradas. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da tela **Registro**. |

| **Caso de Teste** | **CT-RF004-02 - Registrar execução de série com carga e repetições** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | Na tela **Treino em execução**, foram preenchidos os campos **Carga (kg)** e **Repetições**. Em seguida, foi acionado o botão **Registrar série**. |
| Resultado obtido | A série foi adicionada à lista de séries registradas e a aplicação exibiu mensagem de confirmação. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast registrando uma série. |

| **Caso de Teste** | **CT-RF004-03 - Utilizar botões rápidos de ajuste de carga e repetições** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | Na tela **Treino em execução**, foram utilizados os botões rápidos **-5**, **+5**, **-1** e **+1** para alterar carga e repetições antes do registro da série. |
| Resultado obtido | Os valores de carga e repetições foram atualizados imediatamente, reduzindo a quantidade de digitação necessária durante o treino. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast usando os botões rápidos. |

| **Caso de Teste** | **CT-RF004-04 - Validar campos obrigatórios antes do registro** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | Na tela **Treino em execução**, foi removido o valor de carga ou repetições e acionado o botão **Registrar série**. |
| Resultado obtido | A aplicação exibiu uma mensagem de alerta solicitando o preenchimento dos campos obrigatórios antes de registrar. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da validação dos campos obrigatórios. |

| **Caso de Teste** | **CT-RF004-05 - Alternar exercício atual durante o treino** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | Na tela **Treino em execução**, foi selecionado outro exercício na lista de exercícios planejados. |
| Resultado obtido | O exercício atual foi alterado na interface, permitindo registrar carga e repetições para outro exercício do treino. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast alternando o exercício atual. |

| **Caso de Teste** | **CT-RF007-01 - Analisar a evolução do gráfico das cargas de cada exercício programado pelo Personal Trainer.** |
|:---:|:---|
| Requisito Associado | RF-007 - O Sistema deve permitir visualizar gráfico e evolução de carga por exercício ao longo do tempo. |
| Procedimento executado | Na tela **Ver Progresso**, com um tipo de exercício já selecionado, o gráfico apresenta a evolução do peso da carga e sua evolução ao longo do tempo. Por meio do opção de lista suspensa **Selecionar exercício**. |
| Resultado obtido | O campo **Exercício selecionado** foi atualizado imediatamente, juntamente com a atualização do seu gráfico em questão. Na tela apresentada abaixo, foi selecionado o exercício Supino Inclinado (Halteres). |
| Status | Aprovação Temporária |
| Registro de evidência | <img width="721" height="1600" alt="image" src="https://github.com/user-attachments/assets/db20cb67-a15f-4916-9e88-35c332623859" />
 |

| **Caso de Teste** | **CT-RF008-01 - Ter fácil acesso ao seu Histórico de Peso registrado pelo usuário ao longo dos dias.** |
|:---:|:---|
| Requisito Associado | RF-008 - O sistema deve permitir registrar peso corporal e visualizar histórico em formato de lista. |
| Procedimento executado | Na tela **Ver Progresso**, logo abaixo, no card de **Registro de Peso**, o usuário (aluno) poderá digitar o seu peso corporal atual e na sequência clicar no botão **Salvar**. |
| Resultado obtido | Na lista abaixo, aparecerá todo o seu histórico do seu Peso Corporal, sendo possível conferir a sua evolução. |
| Status | Aprovado |
| Registro de evidência | <img width="720" height="1808" alt="image" src="https://github.com/user-attachments/assets/2f97b4ef-3cfe-4bd3-b28e-d37a2ad23cbf" />
 |

## Relatório de testes de software

Os testes realizados nas funcionalidades RF-003 e RF-004 indicaram que as interfaces mock atendem aos fluxos principais previstos para a versão inicial do VivaFit. A funcionalidade de plano de treino permite representar a organização de um plano indicado por profissional, incluindo dados gerais, exercícios, séries e repetições. Já a funcionalidade de registro de treino permite simular o lançamento rápido de carga e repetições durante a execução dos exercícios.

Como pontos fortes, as telas apresentam navegação simples pela barra inferior, campos objetivos e organização visual coerente com a proposta do aplicativo. A tela de **Plano de Treino** deixa claro quais informações compõem a ficha de treino. A tela de **Treino em execução** prioriza interação rápida, com botões de ajuste para carga e repetições, o que contribui para o objetivo de reduzir o tempo de registro durante o treino.

As principais limitações identificadas estão relacionadas ao fato de as funcionalidades ainda estarem em modo mock. Os dados são mantidos apenas em estado local da tela e não há persistência real em banco de dados, armazenamento local ou backend. Também não há integração completa entre o plano criado na RF-003 e os exercícios disponíveis na tela de execução da RF-004; atualmente, a tela de registro utiliza uma lista fixa de exercícios para simulação.

Para as próximas iterações, o grupo pretende implementar persistência dos planos de treino, integrar a tela de registro com o plano ativo do usuário e aprimorar as validações de entrada. Também será necessário anexar as evidências formais dos testes, preferencialmente por meio de prints ou screencasts executados no emulador Android, conforme solicitado no template de registro de testes.

> **Links úteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
