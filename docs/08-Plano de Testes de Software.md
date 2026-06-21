# Plano de Testes de Software - VivaFit

Este documento descreve os cenários de testes utilizados para validar os requisitos funcionais da aplicação VivaFit, garantindo que as funcionalidades atendam às necessidades dos usuários e administradores.

---

## RF-001 — Cadastro de Usuário
**Requisito:** O sistema deve permitir que o usuário realize cadastro com e-mail e senha.

| Caso de Teste | CT-RF001-01 – Realizar cadastro de usuário |
|:---|:---|
| **Objetivo** | Verificar se o usuário consegue criar uma conta utilizando e-mail e senha. |
| **Passos** | 1. Abrir o aplicativo VivaFit.<br>2. Selecionar a opção "Criar conta".<br>3. Preencher e-mail e senha.<br>4. Confirmar senha.<br>5. Clicar em "Cadastrar". |
| **Critério de Êxito** | O cadastro é realizado com sucesso e o usuário é redirecionado para a tela principal. |

| Caso de Teste | CT-RF001-02 – Validar campos obrigatórios no cadastro |
|:---|:---|
| **Objetivo** | Verificar se o sistema valida campos obrigatórios. |
| **Passos** | 1. Abrir a tela de cadastro.<br>2. Deixar campos vazios.<br>3. Clicar em "Cadastrar". |
| **Critério de Êxito** | O sistema exibe mensagens de validação solicitando o preenchimento dos campos obrigatórios. |

---

## RF-002 — Login e Logout
**Requisito:** O sistema deve permitir que o usuário administrador/educador físico faça login e logout da aplicação.

| Caso de Teste | CT-RF002-01 – Realizar login |
|:---|:---|
| **Objetivo** | Verificar se o usuário consegue acessar o sistema com credenciais válidas. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Informar e-mail e senha válidos.<br>3. Clicar em "Entrar". |
| **Critério de Êxito** | O usuário é autenticado e direcionado para a tela principal. |

| Caso de Teste | CT-RF002-02 – Realizar logout |
|:---|:---|
| **Objetivo** | Verificar se o usuário consegue encerrar sua sessão na aplicação. |
| **Passos** | 1. Estar autenticado.<br>2. Acessar o card "Minha conta".<br>3. Selecionar "Sair". |
| **Critério de Êxito** | O sistema encerra a sessão e retorna à tela de login. |

---

## RF-003 — Plano de Treino
**Requisito:** O sistema deve permitir que o usuário visualize e siga o plano de treino indicado pelo seu profissional de Educação Física, que define exercícios, séries e repetições

| **Caso de Teste** | **CT-RF003-01 - Acessar tela de Plano de Treino** |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue visualizar e editar os dados gerais do plano. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Plano de Treino".|
| **Critério de Êxito** | A tela de plano de treino é exibida corretamente com os exercícios cadastrados. |

| **Caso de Teste** | **CT-RF003-02 - Registrar dados gerais do plano de treino** |
|:---:|:---|
| **Objetivo** |Verificar se o usuário consegue acessar o plano de treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Plano de Treino".<br>4. Preencher ou editar os campos "Nome do Plano" e "Profissional Responsável" |
| **Critério de Êxito** | Os dados são exibidos e atualizados corretamente na interface. |

| **Caso de Teste** | **CT-RF003-03 - Adicionar e organizar exercícios no plano** |
|:---:|:---|
| **Objetivo** | Verificar se exercícios podem ser adicionados ao plano. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Plano de Treino".<br>4. Clicar em "Adicionar Exercício".<br>5. Informar exercício, séries e repetições.<br>6. Salvar. |
| **Critério de Êxito** | O exercício é adicionado corretamente à lista do plano. |

| **Caso de Teste** | **CT-RF003-04 - Remover exercício do plano** |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue remover exercícios do plano. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Plano de Treino".<br>4. Selecionar um exercício cadastrado.<br>5. Clicar em "Remover". |
| **Critério de Êxito** | O exercício é removido da lista e a interface é atualizada. |

| **Caso de Teste** | **CT-RF003-05 - Salvar plano de treino** |
|:---:|:---|
| **Objetivo** | Verificar se o plano pode ser salvo após alterações. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Plano de Treino".<br>4. Editar dados do plano.<br>5. Adicionar ou remover exercícios.<br>6. Clicar em "Salvar Plano". |
| **Critério de Êxito** | O sistema salva as alterações e exibe mensagem de confirmação. |

---

## RF-004 — Registro de Exercícios
**Requisito:** O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos

| **Caso de Teste** | CT-RF004-01 – Acessar tela de Registro de Treino |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue acessar a tela de registro de treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3.Utilizar a navegação inferior.<br>4. Selecionar a opção "Registro".|
| **Critério de Êxito** | A tela "Treino em Execução" é exibida corretamente com os componentes necessários para registro. |

| **Caso de Teste** | CT-RF004-02 – Registrar execução de série com carga e repetições |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue registrar uma série realizada. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Informar carga e repetições.<br>5. Clicar em "Registrar Série".|
| **Critério de Êxito** | A série é adicionada à lista de registros e o sistema exibe confirmação.|

| **Caso de Teste** | CT-RF004-03 – Utilizar botões rápidos de ajuste de carga e repetições |
|:---:|:---|
| **Objetivo** | Verificar o funcionamento dos botões rápidos de ajuste. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Utilizar os botões de incremento e decremento de carga e repetições.<br>5. Observar a atualização dos valores. |
| **Critério de Êxito** | Os valores são atualizados imediatamente após cada acionamento. |

| **Caso de Teste** | CT-RF004-04 – Validar campos obrigatórios antes do registro |
|:---:|:---|
| **Objetivo** | Verificar se o sistema impede registros incompletos. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Deixar carga ou repetições em branco.<br>5. Clicar em "Registrar Série". |
| **Critério de Êxito** | O sistema exibe mensagem de validação solicitando preenchimento dos campos obrigatórios. |

| **Caso de Teste** | CT-RF004-05 – Alternar exercício atual durante o treino |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue trocar o exercício atual durante o treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Selecionar outro exercício da lista.<br>5. Confirmar a alteração. |
| **Critério de Êxito** | O exercício atual é atualizado corretamente na interface. |

---

## RF-005 — Histórico de Treinos
**Requisito:** O sistema deve exibir o histórico completo de treinos realizados com data, exercícios e cargas utilizadas.

| **Caso de Teste** | CT-RF005-01 – Visualizar histórico de treinos |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue acessar o histórico de treinos realizados. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Histórico".|
| **Critério de Êxito** | O sistema exibe os treinos realizados com data, exercícios e cargas. |

| **Caso de Teste** | CT-RF005-02 – Validar ordenação cronológica |
|:---:|:---|
| **Objetivo** | Verificar se os treinos são exibidos em ordem cronológica. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Registrar treinos em datas diferentes.<br>4. Acessar a tela "Histórico".|
| **Critério de Êxito** | Os treinos aparecem ordenados do mais recente para o mais antigo. |

---

## RF-006 — Catálogo de Exercícios
**Requisito:** O sistema deve apresentar catálogo de exercícios com nome, grupo muscular e descrição básica.

| **Caso de Teste** | CT-RF006-01 – Visualizar catálogo de exercícios |
|:---:|:---|
| **Objetivo** | Verificar se o catálogo é exibido corretamente. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Catálogo de Exercícios".|
| **Critério de Êxito** | O sistema apresenta exercícios com nome, grupo muscular e descrição. |

---

## RF-007 — Evolução de Carga
**Requisito:** O sistema deve permitir visualizar gráfico de evolução de carga por exercício ao longo do tempo.

| Caso de Teste | CT-RF007-01 – Analisar a evolução do gráfico das cargas de cada exercício |
|:---|:---|
| **Objetivo** | Verificar se o gráfico de evolução é exibido e atualizado corretamente. |
| **Passos** | 1. Acessar a tela "Ver Progresso".<br>2. Selecionar um exercício.<br>3. Observar a atualização do gráfico. |
| **Critério de Êxito** | O gráfico é atualizado corretamente conforme o exercício selecionado. |

---

## RF-008 — Registro de Peso Corporal
**Requisito:** O sistema deve permitir registrar peso corporal e visualizar histórico em formato de lista.

| Caso de Teste | CT-RF008-01 – Registrar peso corporal |
|:---|:---|
| **Objetivo** | Verificar se o usuário consegue registrar o peso corporal. |
| **Passos** | 1. Acessar a tela "Ver Progresso".<br>2. Informar o peso corporal no campo correspondente.<br>3. Clicar em "Salvar". |
| **Critério de Êxito** | O peso é salvo e exibido corretamente no histórico de pesos em formato de lista. |

| Caso de Teste | CT-RF008-02 – Visualizar histórico de peso |
|:---|:---|
| **Objetivo** | Verificar se o histórico de peso é exibido corretamente. |
| **Passos** | 1. Registrar diferentes pesos ao longo do tempo.<br>2. Visualizar a lista de histórico na tela de progresso. |
| **Critério de Êxito** | O sistema exibe todos os registros realizados em uma lista cronológica. |

---

## RF-009 — Editar ou Substituir Exercícios
**Requisito:** O sistema deve permitir editar ou substituir exercícios.

| **Caso de Teste** | CT-RF009-01 – Substituir exercício durante treino |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue trocar exercícios durante o treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar o treino em execução.<br>4. Selecionar outro exercício.<br>5. Confirmar a alteração. |
| **Critério de Êxito** | O exercício é alterado corretamente no treino. |

| **Caso de Teste** | CT-RF009-02 – Registrar série após substituição |
|:---:|:---|
| **Objetivo** | Verificar se o sistema registra séries após alteração de exercício. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Substituir um exercício.<br>4. Registrar uma série. |
| **Critério de Êxito** | A série é registrada corretamente para o novo exercício. |

| **Caso de Teste** | CT-RF009-03 – Tentar registrar série sem exercício selecionado |
|:---|:---|
| **Objetivo** | Verificar se o sistema impede o registro de série quando nenhum exercício está selecionado. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Sem selecionar nenhum exercício, clicar em "Registrar Série". |
| **Critério de Êxito** | O sistema exibe mensagem de alerta "Selecione um exercício do plano acima", impedindo o registro. |

---

## RF-010 — Cronômetro de Descanso
**Requisito:** O sistema deve incluir cronômetro de descanso entre séries com notificação sonora.

| **Caso de Teste** | CT-RF010-01 – Visualizar seção de cronômetro de descanso na tela de registro |
|:---:|:---|
| **Objetivo** | Verificar se a seção de descanso entre séries é exibida corretamente na tela de registro de treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Treino em Execução".<br>4. Localizar a seção "Descanso entre séries". |
| **Critério de Êxito** | A seção é exibida logo abaixo do botão "Registrar Série", apresentando as opções de duração (30s, 1min, 1,5min, 2min) e o botão "Iniciar descanso". |

| **Caso de Teste** | CT-RF010-02 – Selecionar duração do descanso |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue selecionar a duração desejada para o descanso. |
| **Passos** | 1. Acessar a tela "Treino em Execução".<br>2. Tocar alternadamente nos botões de duração: 30s, 1min, 1,5min e 2min. |
| **Critério de Êxito** | O botão selecionado é destacado visualmente, e apenas uma opção de duração permanece ativa por vez. |

| **Caso de Teste** | CT-RF010-03 – Iniciar cronômetro de descanso manualmente |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue iniciar o cronômetro manualmente após selecionar uma duração. |
| **Passos** | 1. Acessar a tela "Treino em Execução".<br>2. Selecionar uma duração de descanso.<br>3. Clicar em "Iniciar descanso". |
| **Critério de Êxito** | É exibido um modal de descanso com contagem regressiva a partir da duração selecionada, barra de progresso e botões "Pausar" e "Pular descanso". |

| **Caso de Teste** | CT-RF010-04 – Iniciar cronômetro automaticamente ao registrar série |
|:---:|:---|
| **Objetivo** | Verificar se o cronômetro de descanso é iniciado automaticamente após o registro de uma série. |
| **Passos** | 1. Acessar a tela "Treino em Execução".<br>2. Selecionar exercício e preencher carga e repetições.<br>3. Clicar em "Registrar Série". |
| **Critério de Êxito** | O modal de descanso é aberto automaticamente com a contagem regressiva, conforme a duração previamente selecionada, sem necessidade de ação adicional do usuário. |

| **Caso de Teste** | CT-RF010-05 – Pausar e retomar o cronômetro de descanso |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue pausar e retomar a contagem do cronômetro de descanso. |
| **Passos** | 1. Iniciar o cronômetro de descanso.<br>2. Clicar em "⏸ Pausar".<br>3. Aguardar alguns segundos.<br>4. Clicar em "▶ Retomar". |
| **Critério de Êxito** | A contagem é interrompida ao pausar e continua do ponto em que parou ao retomar, sem reiniciar o tempo. O rótulo do botão alterna corretamente entre "⏸ Pausar" e "▶ Retomar". |

| **Caso de Teste** | CT-RF010-06 – Pular o cronômetro de descanso |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue encerrar o descanso antes do término da contagem. |
| **Passos** | 1. Iniciar o cronômetro de descanso.<br>2. Clicar em "Pular descanso". |
| **Critério de Êxito** | O modal é fechado imediatamente, retornando o usuário à tela de registro de treino, sem necessidade de aguardar o fim do descanso. |

| **Caso de Teste** | CT-RF010-07 – Notificação ao fim do descanso |
|:---:|:---|
| **Objetivo** | Verificar se o sistema emite alertas sonoro, visual e tátil ao término do tempo de descanso. |
| **Passos** | 1. Iniciar o cronômetro com duração de 30s.<br>2. Aguardar a finalização do tempo. |
| **Critério de Êxito** | Ao chegar a zero, o sistema exibe o texto "VAI!" em destaque e a mensagem "Descanso concluído! Pronto para a próxima série?", emite vibração e alerta sonoro de notificação, e o botão passa a exibir "Continuar" para fechar o modal. |

| **Caso de Teste** | CT-RF010-08 – Feedback visual de alerta nos últimos segundos |
|:---:|:---|
| **Objetivo** | Verificar se o sistema apresenta destaque visual à medida que o descanso se aproxima do fim. |
| **Passos** | 1. Iniciar o cronômetro de descanso.<br>2. Observar a contagem regressiva nos últimos 10 segundos. |
| **Critério de Êxito** | A cor do temporizador muda para vermelho ao atingir 10 segundos restantes, e uma animação de pulso é ativada nos últimos 3 segundos, reforçando o alerta visual de proximidade do fim do descanso. |

---

## RF-011 — Tutorial de Exercícios
**Requisito:** O sistema deve permitir visualizar tutorial de cada exercício com instruções em texto.

| **Caso de Teste** | CT-RF011-01 – Visualizar tutorial de exercício |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue trocar exercícios durante o treino. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Guia de Exercícios".<br>4. Selecionar um exercício. |
| **Critério de Êxito** | O tutorial é exibido corretamente com instruções legíveis. |

| **Caso de Teste** | CT-RF011-02 – Navegar entre tutoriais |
|:---:|:---|
| **Objetivo** | Verificar navegação entre diferentes exercícios. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Acessar a tela "Guia de Exercícios".<br>4. Selecionar um exercício.<br>5. Retornar à lista. <br> 6. Selecionar outro exercício. |
| **Critério de Êxito** | O sistema exibe corretamente o tutorial correspondente ao exercício selecionado. |

| **Caso de Teste** | CT-RF011-03 – Verificar legibilidade das instruções |
|:---:|:---|
| **Objetivo** | Verificar se as instruções apresentadas para os exercícios possuem boa legibilidade e organização visual. |
| **Passos** | 1. Abrir o aplicativo VivaFit.<br>2. Realizar login no sistema.<br>3. Acessar a tela "Guia de Exercícios".<br>4. Selecionar um plano de treino disponível.<br>5. Ler as instruções exibidas nos exercícios apresentados. |
| **Critério de Êxito** | As instruções são exibidas de forma clara, organizada e legível para o usuário. |

---
## RF-012 — Duplicar Plano de Treino
**Requisito:** O sistema deve permitir duplicar um plano de treino existente para criar variações.

| **Caso de Teste** | CT-RF012-01 – Duplicar plano de treino |
|:---:|:---|
| **Objetivo** | Verificar navegação entre diferentes exercícios. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Selecionar um plano existente.<br>4. Clicar em "Duplicar Plano". |
| **Critério de Êxito** | O sistema cria uma cópia do plano selecionado. |

| **Caso de Teste** | CT-RF012-02 – Editar plano duplicado |
|:---:|:---|
| **Objetivo** | Verificar independência entre plano original e cópia. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login.<br>3. Selecionar um plano existente.<br>4. Clicar em "Duplicar Plano".<br>5. Editar a cópia.<br>6. Salvar alterações.  |
| **Critério de Êxito** | O plano original permanece inalterado. |

---

## RF-013 — Cadastro de Exercícios pelo Administrador
**Requisito:** O sistema deve permitir ao administrador/educador físico adicionar novos exercícios ao catálogo.

| **Caso de Teste** | CT-RF013-01 – Adicionar exercício ao catálogo |
|:---:|:---|
| **Objetivo** | Verificar cadastro de novos exercícios. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login como administrador.<br>3. Acessar gerenciamento de exercícios.<br>4. Adicionar novo exercício.<br>5. Salvar. |
| **Critério de Êxito** | O exercício é salvo e exibido no catálogo. |

| **Caso de Teste** | CT-RF013-02 – Validar campos obrigatórios no cadastro de exercício |
|:---:|:---|
| **Objetivo** | Verificar validação de campos obrigatórios. |
| **Passos** | 1. Abrir o aplicativo.<br>2. Realizar login como administrador.<br>3. cessar gerenciamento de exercícios.<br>4. Deixar campos obrigatórios vazios.<br>5. Tentar salvar o exercício. |
| **Critério de Êxito** | O sistema impede o cadastro e apresenta mensagens de validação. |

---

## RF-014 — Relatórios Administrativos
**Requisito:** O sistema deve permitir visualizar relatório básico com total de usuários e treinos registrados.

| Caso de Teste | CT-RF014-01 – Visualizar relatório administrativo |
|:---|:---|
| **Objetivo** | Verificar se o usuário consegue acessar o tutorial do exercício. |
| **Passos** | 1. Realizar login como administrador.<br>2. Acessar a tela "Relatórios". |
| **Critério de Êxito** | O sistema exibe corretamente o total de usuários e treinos cadastrados no sistema. |

---

## RF-015 — Lembrete de Registro de Peso
**Requisito:** O sistema deve permitir que o usuário/aluno adicione um lembrete para o registro do seu peso corporal nos dias e horários desejados por ele.

| **Caso de Teste** | CT-RF015-01 – Acessar tela de Lembretes de Peso |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue acessar corretamente a tela de lembretes de peso. |
| **Passos** | 1. A partir da tela de progresso, acionar o fluxo de configuração de alarmes de peso. |
| **Critério de Êxito** | A tela "Lembretes de Peso" é exibida corretamente, apresentando título, texto de instrução, listagem de cards de lembretes existentes e o botão flutuante para adicionar novos registros. |

| **Caso de Teste** | CT-RF015-02 – Criar lembrete com frequência e horário específicos |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue configurar um lembrete de peso escolhendo o horário e o modo de repetição. |
| **Passos** | 1. Na tela "Lembretes de Peso", acionar o botão "ADICIONAR LEMBRETE".<br>2. Selecionar um horário no seletor nativo.<br>3. No modal inferior, escolher a frequência (ex: "Dias da semana"). |
| **Critério de Êxito** | O lembrete é salvo com sucesso, gerando um novo card visual na lista com o horário e a frequência configurados, exibindo mensagem de confirmação em tela. |

| **Caso de Teste** | CT-RF015-03 – Disparo de notificação nativa com alerta sonoro e vibração |
|:---:|:---|
| **Objetivo** | Verificar se o sistema dispara a notificação nativa no horário agendado, com alerta sonoro e vibração. |
| **Passos** | 1. Agendar um lembrete para 1 minuto à frente do horário atual do dispositivo.<br>2. Colocar o aplicativo em segundo plano.<br>3. Bloquear a tela do smartphone. |
| **Critério de Êxito** | Ao atingir o horário configurado, o smartphone Android emite com sucesso a notificação flutuante com o texto do VivaFit, acompanhada do alerta sonoro padrão e da vibração intermitente do motor da bateria. |

| **Caso de Teste** | CT-RF015-04 – Alternar ativação do lembrete via componente Switch |
|:---:|:---|
| **Objetivo** | Verificar se o componente Switch ativa ou desativa corretamente o agendamento de notificações do lembrete. |
| **Passos** | 1. Na listagem de alarmes, acionar o componente Switch de um lembrete configurado para alternar entre os estados ativo (ligado) e inativo (desligado). |
| **Critério de Êxito** | O componente altera sua cor e posição na interface imediatamente, desativando ou reativando o respectivo agendamento de segundo plano no sistema operacional. |

| **Caso de Teste** | CT-RF015-05 – Modificar horário e tipo de repetição do alarme |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue editar o horário e a frequência de um lembrete já existente. |
| **Passos** | 1. No card de um alarme existente, acionar o botão de edição (ícone de lápis verde).<br>2. Definir um novo horário no relógio.<br>3. Selecionar uma nova frequência no menu deslizante. |
| **Critério de Êxito** | O card existente é atualizado com sucesso na interface substituindo as informações anteriores, cancelando a regra nativa antiga no Android e agendando o novo horário corrigido. |

| **Caso de Teste** | CT-RF015-06 – Remover lembrete de peso cadastrado |
|:---:|:---|
| **Objetivo** | Verificar se o usuário consegue excluir um lembrete cadastrado. |
| **Passos** | 1. Em um card de alarme ativo na lista, acionar diretamente o botão de exclusão representado pelo ícone de lixeira vermelha. |
| **Critério de Êxito** | O card correspondente é removido instantaneamente da listagem visual e a rotina do sistema cancela em segundo plano todas as notificações agendadas vinculadas àquele registro. |
