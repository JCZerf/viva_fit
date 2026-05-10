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

| **Caso de Teste** | **CT-RF009-01 - Selecionar exercício diferente durante a execução do treino** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Na tela **Treino em execução**, com um exercício já selecionado, foi expandido um plano de treino e selecionado um exercício diferente por meio do botão **Selecionar**. |
| Resultado obtido | O campo **Exercício selecionado** foi atualizado imediatamente com o novo exercício. Os campos de carga e repetições foram limpos, e uma mensagem de confirmação com o nome do exercício escolhido foi exibida. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast demonstrando a substituição do exercício durante o treino. |
 
| **Caso de Teste** | **CT-RF009-02 - Registrar série após substituir exercício** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Após substituir o exercício selecionado, foram preenchidos os campos **Carga (kg)** e **Repetições** e acionado o botão **Registrar série**. |
| Resultado obtido | A série foi registrada corretamente com o novo exercício, aparecendo na lista de séries do treino com os dados informados. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast registrando série com exercício substituído. |
 
| **Caso de Teste** | **CT-RF009-03 - Tentar registrar série sem exercício selecionado** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Na tela **Treino em execução**, sem nenhum exercício selecionado, foi acionado o botão **Registrar série**. |
| Resultado obtido | A aplicação exibiu a mensagem de alerta "Selecione um exercício do plano acima", impedindo o registro sem exercício definido. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da validação de exercício não selecionado. |

| **Caso de Teste** | **CT-RF010-01 - Visualizar seção de cronômetro de descanso na tela de registro** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Na tela **Treino em execução**, foi verificada a presença da seção **Descanso entre séries**, com as opções de duração e o botão de iniciar. |
| Resultado obtido | A seção foi exibida corretamente logo abaixo do botão **Registrar série**, apresentando os botões de seleção de tempo (30s, 1min, 1,5min, 2min) e o botão **Iniciar descanso**. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da seção de descanso na tela de registro. |
 
| **Caso de Teste** | **CT-RF010-02 - Selecionar duração do descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Na seção **Descanso entre séries**, foram tocados alternadamente os botões de duração disponíveis: **30s**, **1min**, **1,5min** e **2min**. |
| Resultado obtido | O botão selecionado foi destacado visualmente com alteração de cor de fundo, indicando a duração ativa. Apenas uma opção permaneceu ativa por vez. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast demonstrando a seleção das durações. |
 
| **Caso de Teste** | **CT-RF010-03 - Iniciar cronômetro de descanso manualmente** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com uma duração selecionada, foi acionado o botão **Iniciar descanso** na seção correspondente. |
| Resultado obtido | Um modal de descanso foi exibido com a contagem regressiva iniciando a partir da duração selecionada, barra de progresso e botões **⏸ Pausar** e **Pular descanso**. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast do modal de cronômetro em execução. |
 
| **Caso de Teste** | **CT-RF010-04 - Iniciar cronômetro automaticamente ao registrar série** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com exercício selecionado e campos preenchidos, foi acionado o botão **Registrar série**. |
| Resultado obtido | Após o registro da série, o modal de descanso foi aberto automaticamente com a contagem regressiva conforme a duração previamente selecionada, sem necessidade de ação adicional do usuário. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast do modal abrindo automaticamente após registro. |
 
| **Caso de Teste** | **CT-RF010-05 - Pausar e retomar o cronômetro de descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com o cronômetro em execução, foi acionado o botão **⏸ Pausar**. Após alguns segundos, foi acionado o botão **▶ Retomar**. |
| Resultado obtido | A contagem parou ao pausar e continuou do ponto onde estava ao retomar, sem reiniciar o tempo. O rótulo do botão alternou corretamente entre **⏸ Pausar** e **▶ Retomar**. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast demonstrando pausa e retomada do cronômetro. |
 
| **Caso de Teste** | **CT-RF010-06 - Pular o cronômetro de descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com o cronômetro em execução, foi acionado o botão **Pular descanso**. |
| Resultado obtido | O modal foi fechado imediatamente e o usuário retornou à tela de registro de treino, podendo registrar a próxima série sem aguardar o fim do descanso. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast do botão de pular descanso. |
 
| **Caso de Teste** | **CT-RF010-07 - Notificação ao fim do descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | O cronômetro foi iniciado com a duração de **30s** e aguardado até o término da contagem. |
| Resultado obtido | Ao atingir zero, o cronômetro exibiu o texto **"VAI!"** em destaque e a mensagem "Descanso concluído! Pronto para a próxima série?". O dispositivo emitiu vibração de notificação. Em dispositivos com o arquivo de som configurado (`assets/alarme.mp3`), o alarme sonoro também foi disparado. O botão passou a exibir **Continuar** para fechar o modal. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da notificação ao fim do descanso. |
 
| **Caso de Teste** | **CT-RF010-08 - Feedback visual de alerta nos últimos segundos** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | O cronômetro foi iniciado e observado nos últimos 10 segundos da contagem regressiva. |
| Resultado obtido | A cor do temporizador alterou para vermelho ao atingir 10 segundos restantes, e a animação de pulso foi ativada nos últimos 3 segundos, reforçando o alerta visual de proximidade do fim do descanso. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast do alerta visual nos últimos segundos. |

## Relatório de testes de software

Os testes realizados nas funcionalidades RF-003 e RF-004 indicaram que as interfaces mock atendem aos fluxos principais previstos para a versão inicial do VivaFit. A funcionalidade de plano de treino permite representar a organização de um plano indicado por profissional, incluindo dados gerais, exercícios, séries e repetições. Já a funcionalidade de registro de treino permite simular o lançamento rápido de carga e repetições durante a execução dos exercícios.

Como pontos fortes, as telas apresentam navegação simples pela barra inferior, campos objetivos e organização visual coerente com a proposta do aplicativo. A tela de **Plano de Treino** deixa claro quais informações compõem a ficha de treino. A tela de **Treino em execução** prioriza interação rápida, com botões de ajuste para carga e repetições, o que contribui para o objetivo de reduzir o tempo de registro durante o treino.

As principais limitações identificadas estão relacionadas ao fato de as funcionalidades ainda estarem em modo mock. Os dados são mantidos apenas em estado local da tela e não há persistência real em banco de dados, armazenamento local ou backend. Também não há integração completa entre o plano criado na RF-003 e os exercícios disponíveis na tela de execução da RF-004; atualmente, a tela de registro utiliza uma lista fixa de exercícios para simulação.

Para as próximas iterações, o grupo pretende implementar persistência dos planos de treino, integrar a tela de registro com o plano ativo do usuário e aprimorar as validações de entrada. Também será necessário anexar as evidências formais dos testes, preferencialmente por meio de prints ou screencasts executados no emulador Android, conforme solicitado no template de registro de testes.

> **Links úteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
