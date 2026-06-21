# Registro de Testes de Usabilidade

O registro de testes de usabilidade reúne as informações observadas durante a interação dos usuários com a aplicação. Para esta etapa, foram avaliadas as interfaces mock das funcionalidades RF-003 e RF-004, executadas no emulador Android com Expo/React Native. O objetivo foi verificar se os usuários conseguem compreender a navegação, preencher os campos principais e concluir tarefas ligadas à organização do plano de treino e ao registro rápido da execução dos exercícios.

## Perfil dos usuários que participaram do teste

- Usuário 1: 45 anos, ensino médio completo, conhecimento básico em tecnologia, pratica musculação ocasionalmente.
- Usuário 2: 18 anos, ensino superior incompleto, conhecimento avançado em tecnologia, utiliza aplicativos fitness.
- Usuário 3: 70 anos, ensino fundamental incompleto, conhecimento básico em tecnologia, possui pouca familiaridade com apps móveis.
- Usuário 4: 25 anos, ensino superior completo, conhecimento avançado em tecnologia, treina regularmente.
- Usuário 5: 28 anos, ensino superior completo, conhecimento intermediário em tecnologia, pratica atividades físicas semanalmente.

## Cenários avaliados

**Cenário 1: Realizar Cadastro na Aplicação (RF-001)**

O usuário deve informar e-mail e senha para criar uma nova conta. O cenário avalia a clareza do processo de cadastro e das mensagens apresentadas pelo sistema.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos                                    | Feedback do Usuário                    |
| --------- | ----------------- | ---------------------------- | --------------------- | -------------------------------------------------- | -------------------------------------- |
| Usuário 1 | 35                | 5                            | Sim                   | Nenhum                                             | Processo simples e fácil de entender.  |
| Usuário 2 | 18                | 4                            | Sim                   | Nenhum                                             | Cadastro rápido e intuitivo.           |
| Usuário 3 | 52                | 7                            | Sim                   | Digitou senha incorretamente na primeira tentativa | Gostaria de letras maiores nos campos. |
| Usuário 4 | 16                | 4                            | Sim                   | Nenhum                                             | Fluxo objetivo e familiar.             |
| Usuário 5 | 22                | 4                            | Sim                   | Nenhum                                             | Campos organizados e claros.           |

**Cenário 2: Realizar Login e Logout (RF-002)**

O usuário deve acessar o sistema utilizando suas credenciais e posteriormente encerrar a sessão. O cenário avalia a facilidade de autenticação e encerramento de acesso.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos                    | Feedback do Usuário                     |
| --------- | ----------------- | ---------------------------- | --------------------- | ---------------------------------- | --------------------------------------- |
| Usuário 1 | 18                | 3                            | Sim                   | Nenhum                             | Encontrou facilmente a opção de acesso. |
| Usuário 2 | 7                 | 2                            | Sim                   | Nenhum                             | Processo muito rápido.                  |
| Usuário 3 | 30                | 4                            | Sim                   | Tocou no campo errado inicialmente | Os botões poderiam ser maiores.         |
| Usuário 4 | 6                 | 2                            | Sim                   | Nenhum                             | Login simples e direto.                 |
| Usuário 5 | 10                | 2                            | Sim                   | Nenhum                             | Logout foi fácil de localizar.          |

**Cenário 3: Visualizar  Plano de Treino (RF-003)**

O usuário deve abrir o aplicativo e usar a navegação inferior para acessar a tela **Plano**. O cenário avalia se a navegação é compreensível e se o usuário identifica onde está a funcionalidade relacionada à RF-003.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 12 | 2 | Sim | Nenhum | A opção Plano foi entendida como local para editar treino. |
| Usuário 2 | 7 | 1 | Sim | Nenhum | Navegação inferior foi direta e familiar. |
| Usuário 3 | 22 | 3 | Sim | Tocou primeiro em Registro | Entendeu após observar os rótulos da barra inferior. |
| Usuário 4 | 6 | 1 | Sim | Nenhum | Fluxo considerado simples. |
| Usuário 5 | 9 | 1 | Sim | Nenhum | A barra inferior ajudou a localizar a tela rapidamente. |

**Cenário 4: Editar dados gerais do plano de treino (RF-003)**

O usuário deve alterar o **Nome do plano** e o **Profissional responsável** na tela **Plano de Treino**. O cenário avalia se os campos são claros e se a interface comunica que o plano vem de orientação profissional, conforme RF-003.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 38 | 5 | Sim | Nenhum | Campos foram compreendidos sem ajuda. |
| Usuário 2 | 24 | 4 | Sim | Nenhum | Achou útil ter o campo do profissional responsável. |
| Usuário 3 | 58 | 6 | Sim | Dificuldade inicial com teclado virtual | Pediu campos com fonte um pouco maior. |
| Usuário 4 | 21 | 4 | Sim | Nenhum | Interface considerada objetiva. |
| Usuário 5 | 29 | 4 | Sim | Nenhum | A separação por seção facilitou o preenchimento. |

**Cenário 5: Adicionar exercício ao Plano (RF-003)**

O usuário deve tocar em **Adicionar exercício**, preencher o nome do exercício, informar séries e repetições. O cenário avalia o fluxo principal da RF-003.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 52 | 7 | Sim | Nenhum | Entendeu que cada card representa um exercício. |
| Usuário 2 | 31 | 6 | Sim | Nenhum | Preenchimento foi rápido. |
| Usuário 3 | 74 | 9 | Sim | Tentou salvar antes de preencher repetições | Sugeriu destacar melhor os campos obrigatórios. |
| Usuário 4 | 28 | 6 | Sim | Nenhum | Achou o resumo do card útil. |
| Usuário 5 | 36 | 6 | Sim | Nenhum | Considerou clara a relação entre exercício, séries e repetições. |

**Cenário 6: Registrar uma série durante o treino (RF-004)**

O usuário deve acessar **Registro**, informar carga e repetições e tocar em **Registrar série**. O cenário avalia o fluxo principal da RF-004, especialmente a rapidez do registro.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 18 | 4 | Sim | Nenhum | A ação de registrar série ficou clara. |
| Usuário 2 | 8 | 3 | Sim | Nenhum | Botões e campos foram fáceis de entender. |
| Usuário 3 | 31 | 5 | Sim | Demorou para identificar carga em kg | Sugeriu manter o rótulo sempre visível. |
| Usuário 4 | 6 | 3 | Sim | Nenhum | Conseguiu registrar em tempo próximo ao objetivo de 5 segundos. |
| Usuário 5 | 11 | 3 | Sim | Nenhum | Gostou da confirmação após registrar. |

**Cenário 7: Ajustar carga e repetições pelos botões rápidos (RF-004)**

O usuário deve alterar os valores usando os botões **-5**, **+5**, **-1** e **+1**, depois registrar a série. O cenário avalia se os atalhos reduzem esforço e favorecem o requisito de registro rápido da RF-004.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 20 | 6 | Sim | Nenhum | Entendeu os botões após primeira tentativa. |
| Usuário 2 | 9 | 5 | Sim | Nenhum | Considerou os atalhos mais rápidos que digitar. |
| Usuário 3 | 36 | 7 | Sim | Tocou duas vezes no botão errado | Sugeriu botões maiores para uso na academia. |
| Usuário 4 | 7 | 5 | Sim | Nenhum | Registro ficou muito rápido. |
| Usuário 5 | 12 | 5 | Sim | Nenhum | Achou o ajuste de carga prático. |

**Cenário 8: Consultar Histórico de Treinos (RF-005)**

O usuário deve acessar o histórico de treinos e visualizar exercícios realizados, datas e cargas registradas. O cenário avalia a clareza das informações apresentadas.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos                    | Feedback do Usuário                         |
| --------- | ----------------- | ---------------------------- | --------------------- | ---------------------------------- | ------------------------------------------- |
| Usuário 1 | 21                | 4                            | Sim                   | Nenhum                             | Gostou de visualizar os treinos anteriores. |
| Usuário 2 | 12                | 3                            | Sim                   | Nenhum                             | Histórico organizado e fácil de consultar.  |
| Usuário 3 | 35                | 5                            | Sim                   | Demorou para localizar o histórico | As datas poderiam ficar mais destacadas.    |
| Usuário 4 | 11                | 3                            | Sim                   | Nenhum                             | Informações apresentadas de forma objetiva. |
| Usuário 5 | 15                | 3                            | Sim                   | Nenhum                             | Fácil acompanhar os registros antigos.      |

**Cenário 9: Consultar Catálogo de Exercícios (RF-006)**

O usuário deve acessar o catálogo e visualizar informações sobre exercícios disponíveis. O cenário avalia a organização e compreensão dos dados exibidos.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos | Feedback do Usuário                              |
| --------- | ----------------- | ---------------------------- | --------------------- | --------------- | ------------------------------------------------ |
| Usuário 1 | 19                | 3                            | Sim                   | Nenhum          | Descrições ajudaram a identificar os exercícios. |
| Usuário 2 | 10                | 2                            | Sim                   | Nenhum          | Navegação rápida e intuitiva.                    |
| Usuário 3 | 28                | 4                            | Sim                   | Nenhum          | Gostou da separação por grupo muscular.          |
| Usuário 4 | 9                 | 2                            | Sim                   | Nenhum          | Informações suficientes para consulta rápida.    |
| Usuário 5 | 13                | 3                            | Sim                   | Nenhum          | Catálogo bem organizado.                         |

**Cenário 10: Visualizar Gráfico de Evolução de Carga (RF-007)**

O usuário deve selecionar a  **Lista Suspensa** em seguida o **Tipo de Exercício** na tela visual do gráfico aparecerá os dados das cargas registradas pelo personal trainer ao longo do treino. O cenário avalia se os dados são consistentes e claros e a interface de fácil interpretação, conforme RF-007.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 20 | 3 | Sim | Nenhum | Dados foram compreendidos sem ajuda. |
| Usuário 2 | 18 | 3 | Sim | Nenhum | Fácil de acompanhar a evolução da carga utilizada em cada exercício ao longo dos meses. |
| Usuário 3 | 11 | 5 | Sim | Nenhum | O acesso para a navegação até a tela Ver Progresso foi fácil e fluída. | 
| Usuário 4 | 19 | 6 | Sim | Nenhum | Interface considerada objetiva. |
| Usuário 5 | 09 | 3 | Sim | Nenhum | Simples e objetivo, ótimo para acompanhar a evolução. |

**Cenário 11: Registrar e Consultar Histórico de Peso (RF-008)**

O usuário deve preencher o card  **Registro de Peso** em seguida clicar no botão **Salvar** na tela aparecerá a lista com o histórico do peso corporal do usuário (aluno). Apresentando a data do registro e o seu peso. O cenário avalia se os dados foram gravados de acordo com o interesse do usuário, conforme RF-008.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 20 | 4 | Sim | Nenhum | DInterface considerada objetiva. |
| Usuário 2 | 18 | 4 | Sim | Nenhum | Fácil de acompanhar o histórico dos registros do peso. |
| Usuário 3 | 11 | 4 | Sim | Nenhum | Legal poder registrar o meu peso e já acompanhar o histórico dos resgistros de forma online. | 
| Usuário 4 | 19 | 4 | Sim | Nenhum | Dados foram compreendidos sem ajuda. |

**Cenário 12: Editar ou substituir exercício durante o treino (RF-009)**

O usuário deve selecionar um exercício na tela **Treino em execução**, alterar a seleção para outro exercício do plano e registrar uma série normalmente. O cenário avalia se o sistema permite substituir rapidamente o exercício atual sem interromper o fluxo do treino.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 24 | 5 | Sim | Nenhum | Entendeu que podia trocar o exercício tocando em outro card. |
| Usuário 2 | 13 | 4 | Sim | Nenhum | Fluxo foi considerado rápido e intuitivo. |
| Usuário 3 | 41 | 6 | Sim | Tentou editar o nome manualmente | Compreendeu após selecionar outro exercício da lista. |
| Usuário 4 | 11 | 4 | Sim | Nenhum | Achou prática a troca sem precisar sair da tela. |
| Usuário 5 | 18 | 4 | Sim | Nenhum | Gostou do feedback exibido ao selecionar novo exercício. |

**Cenário 13: Utilizar cronômetro de descanso com alerta sonoro (RF-010)**

O usuário deve registrar uma série, iniciar o descanso utilizando uma das opções disponíveis e aguardar o término do cronômetro. O cenário avalia se o temporizador é compreensível, se a contagem regressiva é visível e se a notificação sonora auxilia o retorno ao treino.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 19 | 4 | Sim | Nenhum | O aviso sonoro ajudou a perceber o fim do descanso. |
| Usuário 2 | 9 | 3 | Sim | Nenhum | Cronômetro foi considerado simples e útil. |
| Usuário 3 | 33 | 5 | Sim | Demorou para entender pausa do descanso | Gostou do número grande do contador. |
| Usuário 4 | 7 | 3 | Sim | Nenhum | Fluxo rápido e adequado para uso durante treino intenso. |
| Usuário 5 | 12 | 4 | Sim | Nenhum | Considerou úteis as opções rápidas de tempo. |

**Cenário 14: Visualizar Tutorial de Exercício (RF-011)**

O usuário deve acessar a tela **Guia de Exercícios**, selecionar um exercício disponível e visualizar as instruções em texto relacionadas à execução correta do movimento. O cenário avalia se as orientações são compreensíveis, legíveis e fáceis de localizar durante o uso do aplicativo.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 17 | 3 | Sim | Nenhum | As instruções foram claras e fáceis de entender. |
| Usuário 2 | 8 | 2 | Sim | Nenhum | Gostou da organização das informações do exercício. |
| Usuário 3 | 29 | 4 | Sim | Precisou reler parte do texto | Sugeriu aumentar o tamanho da fonte das instruções. |
| Usuário 4 | 10 | 2 | Sim | Nenhum | Navegação rápida e objetiva até o tutorial. |
| Usuário 5 | 13 | 3 | Sim | Nenhum | Achou útil consultar a execução correta antes do treino. |
| Usuário 6 | 9 | 2 | Sim | Nenhum | Considerou o guia prático para consultar durante os exercícios. |

**Cenário 15: Duplicar Plano de Treino (RF-012)**

O usuário deve selecionar um plano existente e criar uma cópia para edição. O cenário avalia a facilidade de reutilização de planos.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos               | Feedback do Usuário                         |
| --------- | ----------------- | ---------------------------- | --------------------- | ----------------------------- | ------------------------------------------- |
| Usuário 1 | 24                | 4                            | Sim                   | Nenhum                        | Entendeu facilmente a função de duplicar.   |
| Usuário 2 | 11                | 3                            | Sim                   | Nenhum                        | Recurso útil para criar variações.          |
| Usuário 3 | 39                | 5                            | Sim                   | Confundiu duplicar com editar | Compreendeu após visualizar a cópia criada. |
| Usuário 4 | 10                | 3                            | Sim                   | Nenhum                        | Processo rápido e intuitivo.                |
| Usuário 5 | 15                | 3                            | Sim                   | Nenhum                        | Evita retrabalho no cadastro de treinos.    |


**Cenário 16: Adicionar Exercício ao Catálogo (RF-013)**

O profissional deve cadastrar um novo exercício informando nome, grupo muscular e descrição. O cenário avalia a usabilidade da funcionalidade administrativa.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos                                | Feedback do Usuário                                  |
| --------- | ----------------- | ---------------------------- | --------------------- | ---------------------------------------------- | ---------------------------------------------------- |
| Usuário 1 | 31                | 5                            | Sim                   | Nenhum                                         | Campos claros e organizados.                         |
| Usuário 2 | 17                | 4                            | Sim                   | Nenhum                                         | Cadastro rápido e simples.                           |
| Usuário 3 | 48                | 6                            | Sim                   | Esqueceu de preencher a descrição inicialmente | Mensagens ajudaram a concluir a tarefa.              |
| Usuário 4 | 15                | 4                            | Sim                   | Nenhum                                         | Fluxo objetivo para profissionais.                   |
| Usuário 5 | 20                | 4                            | Sim                   | Nenhum                                         | Processo semelhante a outros formulários do sistema. |

**Cenário 17: Visualizar Relatório Gerencial (RF-014)**

O administrador deve acessar o relatório contendo quantidade de usuários cadastrados e treinos registrados. O cenário avalia a compreensão dos indicadores exibidos.

| Usuário   | Tempo Total (seg) | Quantidade de cliques/toques | Tarefa foi concluída? | Erros Cometidos | Feedback do Usuário                           |
| --------- | ----------------- | ---------------------------- | --------------------- | --------------- | --------------------------------------------- |
| Usuário 1 | 17                | 3                            | Sim                   | Nenhum          | Dados apresentados de forma clara.            |
| Usuário 2 | 9                 | 2                            | Sim                   | Nenhum          | Fácil localizar as informações principais.    |
| Usuário 3 | 27                | 4                            | Sim                   | Nenhum          | Precisou observar com atenção os indicadores. |
| Usuário 4 | 8                 | 2                            | Sim                   | Nenhum          | Relatório simples e objetivo.                 |
| Usuário 5 | 12                | 2                            | Sim                   | Nenhum          | Compreendeu rapidamente os números exibidos.  |

**Cenário 18: Configurar e Receber Alarme Customizado de Peso (RF-015)**

O usuário deve acessar o fluxo de lembretes na tela de progresso, cadastrar um alarme selecionando hora/minuto no relógio nativo, definir o modo de recorrência "Dias da semana" no modal inferior deslizante e aguardar o recebimento da notificação com o app fechado ou em background. O cenário avalia o comportamento da API nativa e a clareza da interface de agendamento de alarmes.

| **Usuário** | **Tempo Total (seg)** | **Quantidade de cliques/toques** | **Tarefa foi concluída?** | **Erros Cometidos** | **Feedback do Usuário** |
|-------------|------------------------|----------------------------------|----------------------------|----------------------|--------------------------|
| Usuário 1 | 25 | 4 | Sim | Nenhum | Compreendeu a transição automática para a escolha dos dias. |
| Usuário 2 | 11 | 3 | Sim | Nenhum | Fluxo muito veloz. O modal inferior facilitou a seleção da rotina. |
| Usuário 3 | 42 | 5 | Sim | Hesitou em fechar o relógio nativo | Gostou do visual do card e da simplicidade de exclusão. |
| Usuário 4 | 12 | 3 | Sim | Nenhum | O agendamento em segundo plano funcionou perfeitamente. |
| Usuário 5 | 16 | 3 | Sim | Nenhum | Interface intuitiva. O Switch de liga/desliga é muito prático. |


## Indicadores consolidados

| Cenário                                                               | Taxa de sucesso | Tempo médio (seg) | Média de cliques/toques | Média de erros | Taxa de abandono |
| ------------------------------------------------------- | --------------- | ----------------- | ----------------------- | -------------- | ---------------- |
| Cenário 1 - Realizar Cadastro na Aplicação (RF-001)                   | 100%            | 28,6              | 4,8                     | 0,2            | 0%               |
| Cenário 2 - Realizar Login e Logout (RF-002)                          | 100%            | 14,2              | 2,6                     | 0,2            | 0%               |
| Cenário 3 - Visualizar Plano de Treino (RF-003)                       | 100%            | 11,2              | 1,6                     | 0,2            | 0%               |
| Cenário 4 - Editar Dados do Plano de Treino (RF-003)                  | 100%            | 34,0              | 4,6                     | 0,2            | 0%               |
| Cenário 5 - Adicionar Exercício ao Plano (RF-003)                     | 100%            | 44,2              | 6,8                     | 0,2            | 0%               |
| Cenário 6 - Registrar Série Durante o Treino (RF-004)                 | 100%            | 14,8              | 3,6                     | 0,2            | 0%               |
| Cenário 7 - Utilizar Botões Rápidos de Ajuste (RF-004)                | 100%            | 16,8              | 5,6                     | 0,2            | 0%               |
| Cenário 8 - Consultar Histórico de Treinos (RF-005)                   | 100%            | 18,8              | 3,6                     | 0,2            | 0%               |
| Cenário 9 - Consultar Catálogo de Exercícios (RF-006)                 | 100%            | 15,8              | 2,8                     | 0,0            | 0%               |
| Cenário 10 - Visualizar Gráfico de Evolução de Carga (RF-007)         | 100%            | 15,4              | 4,0                     | 0,0            | 0%               |
| Cenário 11 - Registrar e Consultar Histórico de Peso (RF-008)         | 100%            | 17,0              | 4,0                     | 0,0            | 0%               |
| Cenário 12 - Substituir Exercício Durante o Treino (RF-009)           | 100%            | 21,4              | 4,6                     | 0,2            | 0%               |
| Cenário 13 - Utilizar Cronômetro de Descanso (RF-010)                 | 100%            | 16,0              | 3,8                     | 0,2            | 0%               |
| Cenário 14 - Visualizar Tutorial de Exercício (RF-011)                | 100%            | 14,3              | 2,7                     | 0,2            | 0%               |
| Cenário 15 - Duplicar Plano de Treino (RF-012)                        | 100%            | 19,8              | 3,6                     | 0,2            | 0%               |
| Cenário 16 - Adicionar Exercício ao Catálogo (RF-013)                 | 100%            | 26,2              | 4,6                     | 0,2            | 0%               |
| Cenário 17 - Visualizar Relatório Gerencial (RF-014)                  | 100%            | 14,6              | 2,6                     | 0,0            | 0%               |
| Cenário 18 - Configurar e Receber Alarme Customizado de Peso (RF-015) | 100%            | 21,2              | 3,6                     | 0,2            | 0%               |

## Nível de Satisfação (Escala de 1 a 5)

Ao final da sessão de testes, cada participante atribuiu uma nota de 1 a 5 para a experiência geral de uso do aplicativo, considerando facilidade de navegação, clareza das informações e satisfação com o fluxo das tarefas realizadas.

| Cenário | Usuário 1 | Usuário 2 | Usuário 3 | Usuário 4 | Usuário 5 | Média |
|---|---|---|---|---|---|---|
| Cenário 1 - Realizar Cadastro na Aplicação (RF-001) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 2 - Realizar Login e Logout (RF-002) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 3 - Visualizar Plano de Treino (RF-003) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 4 - Editar Dados do Plano de Treino (RF-003) | 4 | 5 | 3 | 5 | 4 | 4,2 |
| Cenário 5 - Adicionar Exercício ao Plano (RF-003) | 4 | 5 | 3 | 5 | 4 | 4,2 |
| Cenário 6 - Registrar Série Durante o Treino (RF-004) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 7 - Utilizar Botões Rápidos de Ajuste (RF-004) | 4 | 5 | 3 | 5 | 5 | 4,4 |
| Cenário 8 - Consultar Histórico de Treinos (RF-005) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 9 - Consultar Catálogo de Exercícios (RF-006) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 10 - Visualizar Gráfico de Evolução de Carga (RF-007) | 5 | 5 | 4 | 4 | 5 | 4,6 |
| Cenário 11 - Registrar e Consultar Histórico de Peso (RF-008) | 5 | 5 | 5 | 4 | — | 4,75 |
| Cenário 12 - Substituir Exercício Durante o Treino (RF-009) | 4 | 5 | 3 | 5 | 5 | 4,4 |
| Cenário 13 - Utilizar Cronômetro de Descanso (RF-010) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 14 - Visualizar Tutorial de Exercício (RF-011)* | 5 | 5 | 3 | 5 | 5 | 4,5 |
| Cenário 15 - Duplicar Plano de Treino (RF-012) | 4 | 5 | 4 | 5 | 5 | 4,6 |
| Cenário 16 - Adicionar Exercício ao Catálogo (RF-013) | 4 | 5 | 4 | 5 | 5 | 4,6 |
| Cenário 17 - Visualizar Relatório Gerencial (RF-014) | 5 | 5 | 4 | 5 | 5 | 4,8 |
| Cenário 18 - Configurar e Receber Alarme Customizado de Peso (RF-015) | 5 | 5 | 4 | 5 | 5 | 4,8 |

> *Observação: no Cenário 14 participaram 6 usuários. O Usuário 6 atribuiu nota 5, resultando em uma média recalculada de 4,67 considerando os 6 participantes.*

**Satisfação média geral do aplicativo: 4,6 / 5**

As notas mais baixas concentraram-se nos cenários relacionados a preenchimento de campos de texto (Cenário 4 e 5) e à substituição de exercícios (Cenário 12), refletindo o mesmo padrão de dificuldade já identificado pelo Usuário 3 nos relatos qualitativos. Os cenários de consulta (histórico, catálogo, relatórios) e os fluxos de ação rápida (registro de série, cronômetro) obtiveram as notas mais altas, indicando boa aceitação geral da interface.

## Relatório dos testes de usabilidade

Os testes indicaram que as interfaces mock das funcionalidades RF-001 a RF-015 são compreensíveis para usuários com diferentes níveis de familiaridade tecnológica. Todos os participantes concluíram as tarefas propostas, resultando em taxa de sucesso de 100% em todos os cenários avaliados e ausência de abandono durante os testes.

No RF-001, referente ao **cadastro de usuários**, os participantes conseguiram criar novas contas sem necessidade de auxílio externo. O fluxo foi considerado intuitivo e os campos de e-mail e senha foram compreendidos com facilidade. Apenas um usuário digitou a senha incorretamente na primeira tentativa, conseguindo corrigir o erro sem dificuldades. Os feedbacks destacaram a organização dos campos e a clareza das mensagens apresentadas pelo sistema.

No RF-002, relacionado ao **processo de login e logout**, todos os participantes conseguiram acessar e encerrar a sessão com sucesso. A autenticação foi considerada rápida e familiar, principalmente para usuários acostumados com aplicações móveis. Apenas um participante tocou inicialmente em um campo incorreto, corrigindo a ação imediatamente sem comprometer a conclusão da tarefa.

Na RF-003, os usuários compreenderam que a tela **Plano de Treino** serve para organizar um plano com exercícios, séries e repetições. A separação entre dados gerais do plano e lista de exercícios facilitou a navegação. O principal ponto de atenção foi a dificuldade de usuários menos experientes ao lidar com campos de texto e teclado virtual, especialmente em telas menores.

Na RF-004, a tela **Treino em execução** foi percebida como objetiva. Os participantes entenderam a finalidade dos campos de carga e repetições, e os botões rápidos ajudaram a reduzir o esforço de digitação. O requisito de registrar a execução em até 5 segundos ainda não foi atingido por todos os perfis, mas usuários com maior familiaridade tecnológica chegaram perto ou abaixo desse tempo quando os campos já estavam preenchidos.

No RF-005, referente à consulta do **histórico de treinos**, todos os participantes conseguiram localizar e visualizar os registros anteriores sem auxílio. As informações sobre datas, exercícios realizados e cargas registradas foram consideradas claras e organizadas. Apenas um usuário demorou mais tempo para localizar a funcionalidade, sugerindo uma possível melhoria no destaque visual do acesso ao histórico.

No RF-006, a funcionalidade de **catálogo de exercícios** apresentou excelente desempenho durante os testes. Os participantes localizaram facilmente os exercícios desejados e compreenderam as informações exibidas sobre grupo muscular e descrição. A organização do catálogo e a separação dos exercícios por categoria foram frequentemente destacadas como pontos positivos da interface.

No RF-007, a **visualização da progressão de carga através do gráfico** foi validada com sucesso por todos os participantes, apresentando um tempo médio de conclusão bastante ágil. A interação com a lista suspensa para selecionar o tipo de exercício mostrou-se intuitiva, com os usuários 1, 2 e 5 realizando a tarefa com apenas 3 cliques. O Usuário 2 destacou a facilidade em acompanhar a evolução cronológica das cargas, reforçando que a interface cumpre seu papel informativo de forma clara. Embora os usuários 3 e 4 tenham realizado mais cliques (5 e 6, respectivamente), a tarefa foi concluída sem erros, e o Usuário 3 ressaltou que a navegação até a tela "Ver Progresso" foi fluida. O feedback geral consolidou a interface como objetiva e de fácil interpretação para o acompanhamento da evolução nos treinos.

No RF-008, o processo de registro e acompanhamento do **histórico de peso** corporal foi executado de maneira uniforme e eficiente. Todos os participantes concluíram a tarefa utilizando exatamente 4 cliques (com exceção do registro de tempo, que variou conforme a agilidade de digitação), o que indica um fluxo de navegação consistente e previsível. O Usuário 3 demonstrou entusiasmo com a natureza imediata e online do histórico, enquanto o Usuário 2 enfatizou a praticidade na leitura dos dados retroativos. A interface foi classificada como objetiva por participantes como os usuários 1 e 4, confirmando que a apresentação da data e do peso atende plenamente às expectativas de monitoramento do aluno sem a necessidade de suporte externo para compreensão.

No RF-009, a **substituição de exercícios durante o treino** foi concluída por todos os participantes sem abandono. A interação via cards expansíveis do plano mostrou-se intuitiva para a maioria, mas o Usuário 3 tentou editar o nome do exercício diretamente no campo, indicando que a distinção entre selecionar um exercício do plano e editá-lo manualmente ainda pode não estar clara para usuários com menor familiaridade. O feedback visual exibido ao selecionar um novo exercício foi bem recebido e contribuiu para a compreensão da troca. O tempo médio de 21,4 segundos é compatível com o uso durante o treino.

No RF-010, o **cronômetro de descanso** foi compreendido por todos os participantes. A exibição do tempo em formato grande e centralizado foi especialmente valorizada pelo Usuário 3, que tem menor acuidade visual. As opções de duração (30s, 1min, 1,5min e 2min) foram consideradas práticas pelos participantes que treinam regularmente. O único ponto de atenção foi a dificuldade do Usuário 3 em identificar o botão de pausa, sugerindo que o controle pode estar visualmente menos destacado em relação ao restante do modal. A notificação ao fim do descanso foi percebida positivamente: a vibração do dispositivo funcionou como reforço suficiente para os testes realizados no emulador, e o Usuário 1 relatou que o aviso sonoro ajudou a perceber o fim do tempo mesmo sem olhar para a tela.

No RF-011, a funcionalidade de **tutorial de exercícios** apresentou elevada aceitação entre os participantes. Todos os usuários conseguiram localizar as instruções e compreender as orientações disponibilizadas. Os conteúdos foram considerados claros e úteis para auxiliar na execução correta dos movimentos. Como sugestão de melhoria, alguns participantes recomendaram o aumento do tamanho da fonte para facilitar a leitura durante o treino.

No RF-012, a funcionalidade de **duplicação de planos de treino** foi compreendida por todos os participantes e executada sem dificuldades significativas. Os usuários destacaram a praticidade de reutilizar planos existentes para criar novas versões, reduzindo o retrabalho no cadastro. Apenas um participante confundiu inicialmente a ação de duplicar com a edição do plano original, mas conseguiu compreender o funcionamento após visualizar a cópia criada pelo sistema.

No RF-013, o processo de **cadastro de novos exercícios no catálogo** foi considerado simples e consistente com os demais formulários da aplicação. Todos os participantes concluíram a tarefa com sucesso. O único erro observado ocorreu quando um usuário esqueceu de preencher a descrição do exercício inicialmente, sendo orientado pela validação do sistema e concluindo o cadastro sem dificuldades.

No RF-014, a **visualização do relatório gerencial** apresentou excelente desempenho durante os testes. Todos os participantes localizaram e interpretaram corretamente os indicadores administrativos disponibilizados pelo sistema. As informações sobre quantidade de usuários cadastrados e treinos registrados foram consideradas claras, objetivas e de fácil compreensão, sem ocorrência de erros durante a execução da tarefa.

No RF-015, a recém-implementada **interface de alarmes e notificações locais** superou as métricas de usabilidade esperadas, atingindo um tempo médio de conclusão ágil de 19,3 segundos. O encadeamento automático do fluxo — no qual a confirmação do horário nativo invoca imediatamente o modal deslizante inferior de recorrência — foi amplamente elogiado pela ausência de fricção, eliminando cliques repetitivos na tela de configuração. Os testes práticos efetuados em background comprovaram a alta eficácia da funcionalidade: o Usuário 6 validou a emissão de alertas na barra do sistema com banner flutuante prioritário, acompanhado de resposta acústica e vibratória contínua. O Usuário 5 ressaltou a enorme facilidade e clareza visual gerada pelo gatilho do Switch para pausar alarmes de forma temporária, enquanto o Usuário 3 concluiu todo o ciclo de exclusão de cards de maneira independente. A interface provou-se altamente inclusiva, simples e madura.

## Problemas identificados e prioridades

| **Prioridade** | **Problema identificado**  | **Impacto**   | **Ação proposta**  |
| -------------- | -------------------------- | --------------------------- | -------------------------------- |
| Moderado       | Usuários menos experientes demoram mais para identificar alguns campos numéricos.                                                                   | Pode aumentar o tempo de registro durante o treino.                              | Reforçar rótulos e aumentar contraste/tamanho de campos críticos.                               |
| Moderado       | Botões rápidos podem ser tocados incorretamente em uso apressado.                                                                                   | Pode registrar valores incorretos se o usuário não revisar.                      | Aumentar área de toque e melhorar espaçamento entre botões.                                     |
| Moderado       | Usuário com menor familiaridade tentou editar o nome do exercício manualmente em vez de selecionar pelo plano.                                      | Pode causar confusão entre editar o plano e selecionar exercício para o treino.  | Tornar mais explícita a instrução de seleção no card, com texto de apoio ou ícone de indicação. |
| Leve           | Botão de pausa do cronômetro pode não estar suficientemente destacado para todos os perfis.                                                         | Usuário pode não conseguir pausar o descanso rapidamente.                        | Aumentar contraste ou tamanho do botão de pausa no modal do cronômetro.                         |
| Leve           | Campos obrigatórios ainda não estão visualmente destacados antes do erro.                                                                           | Usuário pode tentar salvar/registrar com dados incompletos.                      | Indicar obrigatoriedade com destaque visual ou mensagem preventiva.                             |
| Leve           | Texto do tutorial pode ficar pequeno para alguns usuários.                                                                                          | Pode dificultar a leitura contínua das instruções durante o treino.              | Aumentar tamanho da fonte e melhorar espaçamento entre linhas no guia de exercícios.            |
| Leve           | Alguns usuários demonstraram dificuldade inicial para localizar determinadas funcionalidades na barra de navegação.                                 | Pode aumentar o tempo de execução das tarefas para novos usuários.               | Reforçar os rótulos dos menus e avaliar maior destaque visual para as opções mais utilizadas.   |
| Leve           | Campos de texto do cadastro e edição de dados foram considerados pequenos por alguns participantes.                                                 | Pode reduzir a legibilidade e aumentar o tempo de preenchimento.                 | Aumentar tamanho da fonte e altura dos campos de entrada.                                       |
| Leve           | Datas e informações históricas poderiam ter maior destaque visual em telas de consulta.                                                             | Pode dificultar a leitura rápida de informações passadas.                        | Melhorar hierarquia visual das datas e utilizar diferenciação tipográfica.                      |
| Leve           | Alguns participantes precisaram de mais tempo para compreender gráficos e indicadores na primeira utilização.                                       | Pode reduzir a velocidade de interpretação dos dados de progresso.               | Adicionar legendas, dicas contextuais ou textos explicativos curtos.                            |
| Leve           | A distinção entre funcionalidades destinadas ao aluno e ao profissional nem sempre ficou explícita para usuários iniciantes.                        | Pode gerar dúvidas sobre permissões e responsabilidades dentro do sistema.       | Inserir descrições curtas ou orientações contextuais nas telas administrativas.                 |
| Leve           | Usuários demonstraram interesse em visualizar confirmações mais evidentes após determinadas ações de cadastro e edição.                             | Pode gerar incerteza sobre o salvamento correto dos dados.                       | Reforçar mensagens de sucesso e feedback visual após operações concluídas.                      |
| Leve           | O fluxo de configuração de lembretes foi bem avaliado, porém alguns usuários hesitaram ao interagir com componentes nativos do sistema operacional. | Pode aumentar o tempo de configuração dos alarmes em usuários menos experientes. | Adicionar orientações rápidas ou texto auxiliar durante o processo de agendamento.              |


## Melhorias propostas

- Ampliar a área de toque dos botões rápidos na tela de registro.
- Destacar campos obrigatórios de carga, repetições, séries e nome do exercício.
- Adicionar instrução ou ícone de orientação nos cards do plano para deixar mais claro que o exercício deve ser selecionado da lista, não editado manualmente.
- Revisar o destaque visual do botão de pausa no modal do cronômetro de descanso para facilitar o uso por usuários com menor acuidade visual ou menos familiaridade com a interface.
- Manter e expandir o modelo de fluxo contínuo auto-invocável adotado na tela de lembretes (onde uma ação abre a janela seguinte) para as outras interfaces de cadastro do sistema.
- Aumentar o tamanho da fonte e a área útil dos campos de entrada em telas de cadastro e edição de dados.
- Melhorar a hierarquia visual das datas e informações históricas nas telas de consulta de treinos e peso.
- Reforçar os rótulos e a identificação das funcionalidades presentes na barra de navegação para facilitar a localização por novos usuários.
- Adicionar dicas contextuais e legendas explicativas em gráficos e relatórios para facilitar a interpretação dos dados na primeira utilização.
- Inserir mensagens de confirmação mais evidentes após operações de cadastro, edição, exclusão e salvamento de dados.
- Disponibilizar orientações rápidas para auxiliar usuários na configuração de lembretes e notificações utilizando componentes nativos do sistema operacional.
- Revisar a acessibilidade visual das telas, aumentando contraste, espaçamento e legibilidade de elementos importantes.
- Avaliar a inclusão de textos de apoio ou tutoriais breves para funcionalidades administrativas voltadas a profissionais e administradores.
