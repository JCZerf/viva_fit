# Registro de Testes de Software

Este documento registra os testes realizados nas funcionalidades implementadas em formato de interface mock no aplicativo VivaFit. Os testes foram executados no ambiente de desenvolvimento com Expo/React Native, utilizando emulador Android, com o objetivo de validar se as telas atendem aos fluxos previstos para os requisitos funcionais.

## Registros dos casos de teste

### RF-001

| **Caso de Teste** | CT-RF001-01 - Realizar cadastro de usuário |
|:---:|:---|
| Requisito Associado | RF-001 - O sistema deve permitir que o usuário realize cadastro com e-mail e senha. |
| Procedimento executado | Foi acessada a tela de cadastro e os campos obrigatórios foram deixados em branco. Em seguida foi acionado o botão "Cadastrar".|
| Resultado obtido | O cadastro foi realizado com sucesso e o usuário foi direcionado para a tela principal da aplicação. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF001-01" src="img/CT-RF001-01.jpeg" />  | 

| **Caso de Teste** | CT-RF001-02 - Validar campos obrigatórios no cadastro |
|:---:|:---|
| Requisito Associado | RF-001 - O sistema deve permitir que o usuário realize cadastro com e-mail e senha. |
| Procedimento executado | O aplicativo VivaFit foi iniciado. Na tela inicial foi selecionada a opção "Criar conta". Foram preenchidos os campos de e-mail, senha e confirmação de senha, e em seguida foi acionado o botão "Cadastrar". |
| Resultado obtido | O sistema exibiu mensagens de validação solicitando o preenchimento dos campos obrigatórios antes da conclusão do cadastro.. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF001-02" src="img/CT-RF001-02.jpeg" />  | 

---

### RF-002

| **Caso de Teste** | CT-RF002-01 - Realizar login |
|:---:|:---|
| Requisito Associado | RF-002 - O sistema deve permitir que o usuário administrador/educador físico faça login e logout da aplicação. |
| Procedimento executado | O aplicativo foi iniciado e foram informados e-mail e senha válidos. Em seguida foi acionado o botão "Entrar". |
| Resultado obtido | | Procedimento executado | O aplicativo foi iniciado e foram informados e-mail e senha válidos. Em seguida foi acionado o botão "Entrar". |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF002-01" src="img/CT-RF002-01.jpeg" /> | 

| **Caso de Teste** | CT-RF002-02 - Realizar logout |
|:---:|:---|
| Requisito Associado | RF-002 - O sistema deve permitir que o usuário administrador/educador físico faça login e logout da aplicação. |
| Procedimento executado | Com o usuário autenticado, foi acessado o card "Minha Conta" e selecionada a opção "Sair". |
| Resultado obtido | A sessão foi encerrada e o sistema retornou para a tela de login.|
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF002-02" src="img/CT-RF002-02.jpeg" /> | 

___

### RF-003

| **Caso de Teste** | **CT-RF003-01 - Acessar tela de Plano de Treino** |
|:---:|:---|
| Requisito Associado | RF-003 - O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. |
| Procedimento executado | O aplicativo foi iniciado no emulador Android. A partir da tela inicial, foi utilizada a navegação inferior para acessar a opção **Plano**. |
| Resultado obtido | A tela **Plano de Treino** foi exibida corretamente, apresentando título, resumo do plano, dados do plano e lista de exercícios cadastrados. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF003-01" src="img/CT-RF003-01.jpeg" /> | 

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

---

### RF-004

| **Caso de Teste** | **CT-RF004-01 - Acessar tela de Registro de Treino** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | O aplicativo foi iniciado no emulador Android. A partir da navegação inferior, foi selecionada a opção **Registro**. |
| Resultado obtido | A tela **Treino em execução** foi exibida corretamente, apresentando exercício atual, campo de carga, campo de repetições, botões rápidos e lista de séries registradas. |
| Status | Aprovado |
| Registro de evidência | ![CT-RF004-01](img/CT-RF004-01.jpeg) |

| **Caso de Teste** | **CT-RF004-02 - Registrar execução de série com carga e repetições** |
|:---:|:---|
| Requisito Associado | RF-004 - O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. |
| Procedimento executado | Na tela **Treino em execução**, foram preenchidos os campos **Carga (kg)** e **Repetições**. Em seguida, foi acionado o botão **Registrar série**. |
| Resultado obtido | A série foi adicionada à lista de séries registradas e a aplicação exibiu mensagem de confirmação. |
| Status | Aprovado |
| Registro de evidência | ![CT-RF004-02](img/CT-RF004-02.jpeg) |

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

---
### RF-005

| **Caso de Teste** | CT-RF005-01 - Visualizar histórico de treinos |
|:---:|:---|
| Requisito Associado | RF-005 - O sistema deve exibir o histórico completo de treinos realizados com data, exercícios e cargas utilizadas. |
| Procedimento executado | Após realizar login no sistema, foi acessada a tela "Histórico".|
| Resultado obtido | O sistema exibiu corretamente os treinos realizados contendo data, exercícios executados e cargas registradas. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF006-02" src="img/CT-RF006-02.jpg" /> | 

| **Caso de Teste** | CT-RF005-02 - Validar ordenação cronológica |
|:---:|:---|
| Requisito Associado | RF-005 - O sistema deve exibir o histórico completo de treinos realizados com data, exercícios e cargas utilizadas. |
| Procedimento executado | Foram registrados treinos em datas distintas e posteriormente acessada a tela "Histórico". |
| Resultado obtido | Os treinos foram exibidos em ordem cronológica, do mais recente para o mais antigo. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF006-02" src="img/CT-RF006-02.jpg" /> | 

---

### RF-006

| **Caso de Teste** | CT-RF006-01 - Visualizar catálogo de exercícios |
|:---:|:---|
| Requisito Associado | RF-006 - O sistema deve apresentar catálogo de exercícios com nome, grupo muscular e descrição básica.|
| Procedimento executado | Após realizar login, foi acessada a tela "Catálogo de Exercícios".|
| Resultado obtido | O sistema exibiu corretamente os exercícios contendo nome, grupo muscular e descrição básica. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF006-01" src="img/CT-RF006-01.jpeg" />  | 

### RF-007

| **Caso de Teste** | **CT-RF007-01 - Analisar a evolução do gráfico das cargas de cada exercício programado pelo Personal Trainer.** |
|:---:|:---|
| Requisito Associado | RF-007 - O Sistema deve permitir visualizar gráfico e evolução de carga por exercício ao longo do tempo. |
| Procedimento executado | Na tela **Ver Progresso**, com um tipo de exercício já selecionado, o gráfico apresenta a evolução do peso da carga e sua evolução ao longo do tempo. Por meio do opção de lista suspensa **Selecionar exercício**. |
| Resultado obtido | O campo **Exercício selecionado** foi atualizado imediatamente, juntamente com a atualização do seu gráfico em questão. Na tela apresentada abaixo, foi selecionado o exercício Supino Inclinado (Halteres). |
| Status | Aprovação Temporária |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/db20cb67-a15f-4916-9e88-35c332623859" />

---

### RF-008

| **Caso de Teste** | **CT-RF008-01 - Ter fácil acesso ao seu Histórico de Peso registrado pelo usuário ao longo dos dias.** |
|:---:|:---|
| Requisito Associado | RF-008 - O sistema deve permitir registrar peso corporal e visualizar histórico em formato de lista. |
| Procedimento executado | Na tela **Ver Progresso**, logo abaixo, no card de **Registro de Peso**, o usuário (aluno) poderá digitar o seu peso corporal atual e na sequência clicar no botão **Salvar**. |
| Resultado obtido | Na lista abaixo, aparecerá todo o seu histórico do seu Peso Corporal, sendo possível conferir a sua evolução. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/2f97b4ef-3cfe-4bd3-b28e-d37a2ad23cbf" />

---

### RF-009

| **Caso de Teste** | **CT-RF009-01 - Selecionar exercício diferente durante a execução do treino** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Na tela **Treino em execução**, com um exercício já selecionado, foi expandido um plano de treino e selecionado um exercício diferente por meio do botão **Selecionar**. |
| Resultado obtido | O campo **Exercício selecionado** foi atualizado imediatamente com o novo exercício. Os campos de carga e repetições foram limpos, e uma mensagem de confirmação com o nome do exercício escolhido foi exibida. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="RF009_CT1_1" src="img/RF009_CT1_1.png" /><img width="300" height="666" alt="RF009_CT1_2" src="img/RF009_CT1_2.png" />|
 
| **Caso de Teste** | **CT-RF009-02 - Registrar série após substituir exercício** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Após substituir o exercício selecionado, foram preenchidos os campos **Carga (kg)** e **Repetições** e acionado o botão **Registrar série**. |
| Resultado obtido | A série foi registrada corretamente com o novo exercício, aparecendo na lista de séries do treino com os dados informados. |
| Status | Aprovado |
| Registro de evidência | ![RF09CT2](img/RF009_CT2.png) |
 
| **Caso de Teste** | **CT-RF009-03 - Tentar registrar série sem exercício selecionado** |
|:---:|:---|
| Requisito Associado | RF-009 - O sistema deve permitir editar ou substituir exercícios durante a execução do treino. |
| Procedimento executado | Na tela **Treino em execução**, sem nenhum exercício selecionado, foi acionado o botão **Registrar série**. |
| Resultado obtido | A aplicação exibiu a mensagem de alerta "Selecione um exercício do plano acima", impedindo o registro sem exercício definido. |
| Status | Aprovado |
| Registro de evidência | ![RF09CT3](img/RF009_CT3.png) |

---

### RF-010

| **Caso de Teste** | **CT-RF010-01 - Visualizar seção de cronômetro de descanso na tela de registro** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Na tela **Treino em execução**, foi verificada a presença da seção **Descanso entre séries**, com as opções de duração e o botão de iniciar. |
| Resultado obtido | A seção foi exibida corretamente logo abaixo do botão **Registrar série**, apresentando os botões de seleção de tempo (30s, 1min, 1,5min, 2min) e o botão **Iniciar descanso**. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT1](img/RF010_CT1.png) |
 
| **Caso de Teste** | **CT-RF010-02 - Selecionar duração do descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Na seção **Descanso entre séries**, foram tocados alternadamente os botões de duração disponíveis: **30s**, **1min**, **1,5min** e **2min**. |
| Resultado obtido | O botão selecionado foi destacado visualmente com alteração de cor de fundo, indicando a duração ativa. Apenas uma opção permaneceu ativa por vez. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT2_1](img/RF010_CT2_1.png) ![RF10CT2_2](img/RF010_CT2_2.png) |
 
| **Caso de Teste** | **CT-RF010-03 - Iniciar cronômetro de descanso manualmente** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com uma duração selecionada, foi acionado o botão **Iniciar descanso** na seção correspondente. |
| Resultado obtido | Um modal de descanso foi exibido com a contagem regressiva iniciando a partir da duração selecionada, barra de progresso e botões **⏸ Pausar** e **Pular descanso**. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT3](img/RF010_CT3.png) |
 
| **Caso de Teste** | **CT-RF010-04 - Iniciar cronômetro automaticamente ao registrar série** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com exercício selecionado e campos preenchidos, foi acionado o botão **Registrar série**. |
| Resultado obtido | Após o registro da série, o modal de descanso foi aberto automaticamente com a contagem regressiva conforme a duração previamente selecionada, sem necessidade de ação adicional do usuário. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT4](img/RF010_CT4.gif) |
 
| **Caso de Teste** | **CT-RF010-05 - Pausar e retomar o cronômetro de descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com o cronômetro em execução, foi acionado o botão **⏸ Pausar**. Após alguns segundos, foi acionado o botão **▶ Retomar**. |
| Resultado obtido | A contagem parou ao pausar e continuou do ponto onde estava ao retomar, sem reiniciar o tempo. O rótulo do botão alternou corretamente entre **⏸ Pausar** e **▶ Retomar**. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT5_1](img/RF010_CT5_1.png) ![RF10CT5_2](img/RF010_CT5_2.png) |
 
| **Caso de Teste** | **CT-RF010-06 - Pular o cronômetro de descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | Com o cronômetro em execução, foi acionado o botão **Pular descanso**. |
| Resultado obtido | O modal foi fechado imediatamente e o usuário retornou à tela de registro de treino, podendo registrar a próxima série sem aguardar o fim do descanso. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT6](img/RF010_CT6.gif) |
 
| **Caso de Teste** | **CT-RF010-07 - Notificação ao fim do descanso** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | O cronômetro foi iniciado com a duração de **30s** e aguardado até o término da contagem. |
| Resultado obtido | Ao atingir zero, o cronômetro exibiu o texto **"VAI!"** em destaque e a mensagem "Descanso concluído! Pronto para a próxima série?". O dispositivo emitiu vibração de notificação. Em dispositivos com o arquivo de som configurado (`assets/alarme.mp3`), o alarme sonoro também foi disparado. O botão passou a exibir **Continuar** para fechar o modal. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT7](img/RF010_CT7.png) |
 
| **Caso de Teste** | **CT-RF010-08 - Feedback visual de alerta nos últimos segundos** |
|:---:|:---|
| Requisito Associado | RF-010 - O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. |
| Procedimento executado | O cronômetro foi iniciado e observado nos últimos 10 segundos da contagem regressiva. |
| Resultado obtido | A cor do temporizador alterou para vermelho ao atingir 10 segundos restantes, e a animação de pulso foi ativada nos últimos 3 segundos, reforçando o alerta visual de proximidade do fim do descanso. |
| Status | Aprovado |
| Registro de evidência | ![RF10CT8](img/RF010_CT8_1.png) |

---

## RF-011 — Visualizar Tutorial de Exercícios

| **Caso de Teste** | CT-RF011-01 - Visualizar exercícios e instruções |
|:---:|:---|
| **Requisito Associado** | RF-011 — O sistema deve permitir visualizar tutorial de cada exercício com instruções em texto. |
| **Objetivo do Teste** | Verificar se o usuário consegue visualizar corretamente os exercícios, seus tutoriais visuais e instruções textuais. |
| **Passos** | 1. Abrir o aplicativo VivaFit.<br>2. Realizar login no sistema.<br>3. Acessar a tela **Guia de Exercícios**.<br>4. Selecionar um plano de treino disponível.<br>5. Visualizar os exercícios exibidos na tela juntamente com seus tutoriais e instruções. |
| **Critério de Êxito** | Os exercícios são exibidos corretamente contendo tutorial visual e instruções textuais, sem falhas de carregamento. |

| **Caso de Teste** | CT-RF011-02 - Navegar pela lista de exercícios |
|:---:|:---|
| **Requisito Associado** | RF-011 — O sistema deve permitir visualizar tutorial de cada exercício com instruções em texto. |
| **Objetivo do Teste** | Verificar se o usuário consegue navegar pela lista e visualizar diferentes exercícios disponíveis no plano selecionado. |
| **Passos** | 1. Abrir o aplicativo VivaFit.<br>2. Realizar login no sistema.<br>3. Acessar a tela **Guia de Exercícios**.<br>4. Selecionar um plano de treino disponível.<br>5. Rolar a tela para visualizar diferentes exercícios da lista. |
| **Critério de Êxito** | Os exercícios são exibidos corretamente durante a navegação pela lista, sem erros de carregamento ou exibição. |

| **Caso de Teste** | CT-RF011-03 - Verificar legibilidade das instruções |
|:---:|:---|
| **Requisito Associado** | RF-011 — O sistema deve permitir visualizar tutorial de cada exercício com instruções em texto. |
| **Objetivo do Teste** | Verificar se as instruções apresentadas para os exercícios possuem boa legibilidade e organização visual. |
| **Passos** | 1. Abrir o aplicativo VivaFit.<br>2. Realizar login no sistema.<br>3. Acessar a tela **Guia de Exercícios**.<br>4. Selecionar um plano de treino disponível.<br>5. Ler as instruções exibidas nos exercícios apresentados. |
| **Critério de Êxito** | As instruções são exibidas de forma clara, organizada e legível para o usuário. |

### Registro de Evidência (RF-011)

https://github.com/user-attachments/assets/96d21fea-f43d-441d-8616-9b2604e093da

---

### RF-012

| **Caso de Teste** | CT-RF012-01 - Duplicar plano de treino |
|:---:|:---|
| Requisito Associado | RF-012 - O sistema deve permitir duplicar um plano de treino existente para criar variações. |
| Procedimento executado | Foi acessada a listagem de planos de treino. Foi selecionado um plano existente e acionada a opção "Duplicar Plano". |
| Resultado obtido | O sistema criou uma cópia do plano selecionado, exibindo-a corretamente na listagem de planos. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast da duplicação do plano. |

| **Caso de Teste** | CT-RF012-02 - Editar plano duplicado |
|:---:|:---|
| Requisito Associado | RF-012 - O sistema deve permitir duplicar um plano de treino existente para criar variações. |
| Procedimento executado | Após duplicar um plano existente, a cópia gerada foi editada (alteração de exercícios e/ou dados gerais) e as alterações foram salvas. Em seguida, o plano original foi conferido. |
| Resultado obtido | As alterações foram salvas corretamente na cópia, enquanto o plano original permaneceu inalterado, confirmando a independência entre os dois planos. |
| Status | Aprovado |
| Registro de evidência | Pendente de anexação: inserir link para print ou screencast confirmando que o plano original permaneceu inalterado. |

---

### RF-013

| **Caso de Teste** | CT-RF013-01 - Adicionar exercício ao catálogo |
|:---:|:---|
| Requisito Associado | RF-013 - O sistema deve permitir ao administrador/educador físico adicionar novos exercícios ao catálogo. |
| Procedimento executado | Foi realizado login como administrador. Em seguida foi acessada a área de gerenciamento de exercícios, preenchidos os dados de um novo exercício e acionada a opção de salvar. |
| Resultado obtido | O exercício foi cadastrado com sucesso e passou a ser exibido no catálogo. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF013-01" src="img/CT-RF013-01.jpg" />   | 

| **Caso de Teste** | CT-RF013-02 - Validar campos obrigatórios no cadastro de exercício |
|:---:|:---|
| Requisito Associado | RF-013 - O sistema deve permitir ao administrador/educador físico adicionar novos exercícios ao catálogo. |
| Procedimento executado | Foi acessada a área de gerenciamento de exercícios e os campos obrigatórios foram deixados em branco antes de tentar salvar o cadastro. |
| Resultado obtido | O sistema impediu o cadastro e apresentou mensagens de validação para os campos obrigatórios. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF013-02" src="img/CT-RF013-02.jpeg" />   | 

___

### RF-014
| **Caso de Teste** | CT-RF014-01 - Visualizar relatório administrativo |
|:---:|:---|
| Requisito Associado | RF-014 - O sistema deve permitir ao administrador/educador físico visualizar relatório básico com número total de usuários cadastrados e treinos registrados |
| Procedimento executado | Foi realizado login com perfil de administrador e acessada a tela "Relatórios". |
| Resultado obtido | O sistema exibiu corretamente as informações consolidadas contendo o total de usuários cadastrados e o total de treinos registrados. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="CT-RF014-01" src="img/CT-RF014-01.jpeg" />  | 

---

### RF-015

| **Caso de Teste** | **CT-RF015-01 - Acessar tela de Lembretes de Peso** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | O aplicativo foi iniciado via Expo Go no smartphone Android. A partir da tela de progresso, foi acionado o fluxo de configuração de alarmes de peso. |
| Resultado obtido | A tela **Lembretes de Peso** foi exibida corretamente, apresentando o título, texto de instrução, listagem de cards de lembretes existentes e o botão flutuante para adicionar novos registros. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/62cd3081-2c3c-489d-a50d-3b3f6294bd2c" /> |

| **Caso de Teste** | **CT-RF015-02 - Criar lembrete com frequência e horário específicos** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | Na tela **Lembretes de Peso**, foi acionado o botão **ADICIONAR LEMBRETE**, selecionado um horário no seletor nativo e, no modal inferior, escolhida a frequência (ex: "Dias da semana"). |
| Resultado obtido | O lembrete foi salvo com sucesso, gerando um novo card visual na lista com o horário e a frequência configurados, exibindo mensagem de confirmação em tela. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/a671309a-8fad-4eb6-aaf9-53d54270a81d" /> |

| **Caso de Teste** | **CT-RF015-03 - Disparo de notificação nativa com alerta sonoro e vibração** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | Foi agendado um lembrete para 1 minuto à frente do horário atual do dispositivo. O aplicativo foi colocado em segundo plano e a tela do smartphone foi bloqueada. |
| Resultado obtido | Ao atingir o horário configurado, o smartphone Android emitiu com sucesso a notificação flutuante com o texto do VivaFit, acompanhada do alerta sonoro padrão e da vibração intermitente do motor da bateria. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/03757e9d-f528-420f-8880-bc9dca4aa046" /> |

| **Caso de Teste** | **CT-RF015-04 - Alternar ativação do lembrete via componente Switch** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | Na listagem de alarmes, o componente Switch de um lembrete configurado foi acionado para alternar entre os estados ativo (ligado) e inativo (desligado). |
| Resultado obtido | O componente alterou sua cor e posição na interface imediatamente, desativando ou reativando o respectivo agendamento de segundo plano no sistema operacional. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/a0b5445d-f93c-47e0-84f0-a78eaaee9139" /> |

| **Caso de Teste** | **CT-RF015-05 - Modificar horário e tipo de repetição do alarme** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | No card de um alarme existente, foi acionado o botão de edição (ícone de lápis verde). Um novo horário foi definido no relógio e uma nova frequência foi selecionada no menu deslizante. |
| Resultado obtido | O card existente foi atualizado com sucesso na interface substituindo as informações anteriores, cancelando a regra nativa antiga no Android e agendando o novo horário corrigido. |
| Status | Aprovado |
| Registro de evidência 1| <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/797c2f8d-727b-41d9-a072-1ec2ac14211a" /> |
| Registro de evidência 2| <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/e5bb1c42-5c98-40e7-9c8b-1557f86135d9" /> |

| **Caso de Teste** | **CT-RF015-06 - Remover lembrete de peso cadastrado** |
|:---:|:---|
| Requisito Associado | RF-015 - O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele. |
| Procedimento executado | Em um card de alarme ativo na lista, foi acionado diretamente o botão de exclusão representado pelo ícone de lixeira vermelha. |
| Resultado obtido | O card correspondente foi removido instantaneamente da listagem visual e a rotina do sistema cancelou em segundo plano todas as notificações agendadas vinculadas àquele registro. |
| Status | Aprovado |
| Registro de evidência | <img width="300" height="666" alt="image" src="https://github.com/user-attachments/assets/9eb45825-7517-4471-bac1-423ae7c7e3dc" /> |

## Relatório de testes de software

# Relatório de testes de software

Os testes realizados nas funcionalidades indicaram que as interfaces atendem aos fluxos principais previstos para a versão atual do VivaFit. Ao contrário da iteração anterior, em que os dados eram mantidos apenas em estado local da tela, as funcionalidades agora contam com persistência real por meio do Firebase Cloud Firestore.

## RF-001 — Cadastro de usuário

A funcionalidade de cadastro foi validada em dois cenários complementares. No primeiro, foi verificado que o sistema impede a realização do cadastro quando os campos obrigatórios são deixados em branco, exibindo mensagens de validação apropriadas ao usuário. No segundo cenário, foi confirmado que o cadastro é realizado com sucesso quando os dados são preenchidos corretamente, redirecionando o usuário para a tela principal da aplicação. Os dois casos de teste foram aprovados.

## RF-002 — Login e logout

O fluxo de autenticação foi testado em ambas as direções. O login com credenciais válidas foi realizado com sucesso, permitindo o acesso à área principal do aplicativo. O logout, acessado a partir do card "Minha Conta", encerrou a sessão corretamente e retornou o usuário à tela de login. Os dois casos de teste foram aprovados.

## RF-003 — Plano de treino

A funcionalidade permite ao usuário registrar e organizar o plano indicado pelo profissional de Educação Física, definindo exercícios, séries e repetições. Os dados do plano são persistidos no banco de dados e permanecem disponíveis após o recarregamento da aplicação. Durante os testes foi possível acessar a tela de plano de treino, editar informações gerais, adicionar exercícios, remover exercícios existentes e salvar o plano. Todos os cinco casos de teste foram aprovados.

## RF-004 — Registro de treino

A tela de Treino em Execução carrega automaticamente os planos cadastrados no banco de dados, integrando diretamente o plano de treino com o fluxo de execução dos exercícios. Os testes validaram o registro de séries com carga e repetições, o funcionamento dos botões rápidos de ajuste, a validação dos campos obrigatórios e a troca do exercício atual durante a execução do treino. Ao finalizar o registro, as informações são persistidas no histórico por meio do Firestore. Todos os cinco casos de teste foram aprovados.

## RF-005 — Histórico de Treinos

A funcionalidade de histórico de treinos foi validada quanto à exibição e organização dos registros realizados pelo usuário. Os testes confirmaram que o sistema apresenta corretamente os treinos executados, incluindo data, exercícios registrados e cargas utilizadas. Também foi verificada a ordenação cronológica dos registros, garantindo que os treinos mais recentes sejam exibidos primeiro. Os dois casos de teste foram aprovados, demonstrando que a funcionalidade atende aos requisitos de acompanhamento e consulta do histórico de treinos.

## RF-006 — Catálogo de exercícios

O catálogo exibiu corretamente os exercícios cadastrados, apresentando nome, grupo muscular e descrição básica. A navegação pela funcionalidade ocorreu sem falhas e as informações foram exibidas conforme esperado. O caso de teste executado foi aprovado, confirmando que a funcionalidade atende aos requisitos definidos.

## RF-007 — Evolução de carga por exercício

A tela Ver Progresso oferece ao usuário a capacidade de monitorar a evolução das cargas utilizadas em cada exercício ao longo do tempo. Durante os testes, o componente de seleção de exercícios respondeu de forma imediata, atualizando o gráfico correspondente sempre que um novo exercício era selecionado. O comportamento dinâmico foi validado sem falhas de renderização, permitindo uma análise visual eficiente da progressão de desempenho. O caso de teste foi aprovado.

## RF-008 — Histórico de peso corporal

A funcionalidade permite registrar o peso corporal do usuário e acompanhar sua evolução por meio de uma lista histórica. Os testes demonstraram que os valores inseridos são armazenados corretamente e exibidos de forma organizada na interface. A atualização da lista ocorreu imediatamente após cada registro, permitindo o acompanhamento contínuo da evolução física do usuário. O caso de teste foi aprovado.

## RF-009 — Substituição de exercícios durante o treino

A funcionalidade foi implementada diretamente no fluxo da tela de registro de treino. Os testes confirmaram que o usuário pode selecionar um exercício diferente durante a execução do treino sem interromper a sessão em andamento. A alteração atualiza imediatamente o exercício ativo, limpa os campos de carga e repetições e exibe uma confirmação visual da mudança realizada. Também foi validado o bloqueio de registros quando nenhum exercício está selecionado. Os três casos de teste foram aprovados.

## RF-010 — Cronômetro de descanso com notificação

O cronômetro de descanso foi integrado ao fluxo de registro de séries, sendo iniciado automaticamente após o registro de uma nova série ou manualmente pelo usuário. Foram validados os recursos de seleção de duração, abertura do modal de descanso, pausa, retomada, encerramento antecipado e alertas visuais nos segundos finais da contagem. Também foi confirmado o funcionamento da vibração e das notificações ao término do descanso. Todos os oito casos de teste foram aprovados. O caso CT-RF010-07 apresentou apenas uma observação relacionada à limitação da reprodução sonora em ambiente de emulação, sem impacto na validação da funcionalidade.

## RF-011 — Tutorial de exercícios

Os testes confirmaram que a funcionalidade de guia de exercícios opera conforme o esperado. Os exercícios são exibidos corretamente com seus respectivos tutoriais visuais e instruções textuais. A navegação pela lista ocorreu sem falhas de carregamento, e as instruções apresentaram boa legibilidade e organização visual, permitindo a compreensão adequada da execução dos exercícios. Os três casos de teste foram aprovados.

## RF-013 — Gerenciamento do catálogo pelo administrador

A funcionalidade de adição de exercícios ao catálogo pelo perfil de administrador foi validada com sucesso. O cadastro com preenchimento correto incluiu o novo exercício na listagem do catálogo, enquanto as tentativas de cadastro com campos obrigatórios não preenchidos geraram as mensagens de validação esperadas, impedindo o salvamento das informações incompletas. Os dois casos de teste foram aprovados.

## RF-014 — Relatório administrativo

A tela de relatórios foi acessada utilizando um perfil de administrador. O sistema apresentou corretamente as informações consolidadas referentes ao total de usuários cadastrados e ao total de treinos registrados na aplicação. O caso de teste foi aprovado, demonstrando que a funcionalidade atende aos requisitos estabelecidos.

## RF-015 — Lembretes de registro de peso

A funcionalidade foi implementada utilizando os recursos nativos de agendamento de notificações do dispositivo. Os testes demonstraram que o usuário consegue criar lembretes personalizados, definir horários específicos, selecionar frequências de repetição, ativar ou desativar alarmes, editar configurações existentes e remover lembretes cadastrados. Também foi validado o recebimento de notificações em segundo plano, acompanhadas de vibração e alerta sonoro conforme configurado pelo sistema operacional. Todos os seis casos de teste foram aprovados com sucesso.

Como pontos fortes do conjunto, as telas apresentam navegação simples por meio da barra inferior, organização visual consistente e integração adequada entre as funcionalidades. A persistência dos dados por meio do Firebase Cloud Firestore garante que as informações permaneçam disponíveis entre diferentes sessões de uso. Destacam-se ainda a integração entre plano de treino e registro de execução, o cronômetro automático de descanso, o monitoramento de evolução física e o sistema de lembretes personalizados.

As principais pendências para as próximas iterações concentram-se na ampliação da cobertura dos testes, na inclusão das evidências formais pendentes e na realização de validações adicionais em dispositivos físicos distintos, garantindo maior confiabilidade e abrangência dos resultados obtidos.
