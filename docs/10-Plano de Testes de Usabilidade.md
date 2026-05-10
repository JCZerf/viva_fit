# Plano de Testes de Usabilidade

Este documento detalha a estratégia para avaliar a experiência do usuário, a acessibilidade e a eficiência das funcionalidades da aplicação móvel, garantindo que o sistema seja intuitivo e atenda às necessidades do público-alvo.

## 1. Objetivos dos Testes

* **Objetivo Geral:** Verificar se os usuários conseguem utilizar as principais funcionalidades do aplicativo de forma intuitiva e sem dificuldades.

* **Objetivos Específicos:**
    * Avaliar a eficiência do fluxo de navegação entre as telas.
    * Identificar obstáculos de interação que possam gerar frustração ou erros.
    * Validar a clareza visual dos indicadores de desempenho e dos tutoriais de exercícios.

## 2. Seleção dos Participantes

O teste será realizado com **5 participantes**, selecionados com base nos perfis identificados no levantamento do projeto:

| Perfil | Características |
| :--- | :--- |
| **Perfil 1** | Usuário iniciante com pouca experiência em musculação. |
| **Perfil 2** | Jovem adulto com alta familiaridade com tecnologia. |
| **Perfil 3** | Adulto que busca praticidade e melhoria na qualidade de vida. |
| **Perfil 4** | Usuário com pouca familiaridade com aplicativos móveis. |
| **Perfil 5** | Frequentador de academia que valoriza métricas de desempenho. |

## 3. Cenários de Teste

### Cenário 1 — Cadastro e Primeiro Acesso

* **Objetivo:** Avaliar a facilidade de criação de conta e do primeiro login.

* **Contexto:** Você acabou de baixar o aplicativo e deseja configurar seu acesso inicial.

* **Tarefa:** Realizar o cadastro com e-mail e senha e acessar a tela principal da aplicação.

* **Critério de Sucesso:** O usuário conclui o acesso sem ajuda externa em menos de 1 minuto.


### Cenário 2 — Registro Rápido de Exercício

* **Objetivo:** Validar a agilidade e a facilidade no registro de uma atividade física.

* **Contexto:** Durante o treino, você precisa registrar que realizou 3 séries de 10 repetições de “Supino” com 20kg.

* **Tarefa:** Localizar o treino do dia, inserir os dados de carga e repetições e salvar a execução.

* **Critério de Sucesso:** O registro é concluído de forma fluida, sem demonstração de hesitação nos campos de entrada.


### Cenário 3 — Consulta de Desempenho e Indicadores

* **Objetivo:** Verificar a compreensão visual dos gráficos de evolução.

* **Contexto:** Você deseja saber se sua força aumentou ao longo das últimas semanas.

* **Tarefa:** Acessar a tela de evolução e identificar o ponto de maior carga no gráfico de desempenho.

* **Critério de Sucesso:** O usuário descreve corretamente a tendência mostrada no gráfico em até 20 segundos após visualizar a tela.


### Cenário 4 — Uso de Instruções e Tutoriais

* **Objetivo:** Avaliar a clareza das instruções técnicas sobre a execução dos exercícios.

* **Contexto:** Você encontrou um exercício novo no seu plano e precisa entender como executá-lo corretamente.

* **Tarefa:** Localizar o tutorial do exercício escolhido e ler as instruções de execução.

* **Critério de Sucesso:** O usuário encontra a instrução rapidamente e confirma que o texto é legível e fácil de compreender.


### Cenário 5 — Histórico e Peso Corporal

* **Objetivo:** Avaliar a navegação por dados anteriores e o registro de medidas corporais.

* **Contexto:** Você deseja conferir seu peso registrado anteriormente e comparar com a lista de treinos já realizados.

* **Tarefa:** Acessar a área de histórico e alternar entre a visualização de treinos passados e a lista de evolução de peso.

* **Critério de Sucesso:** O usuário consegue navegar entre as listas sem se perder e localizar as informações solicitadas.

## 4. Métricas de Avaliação

### Métricas Quantitativas

* **Tempo na Tarefa:** Tempo médio para concluir cada cenário.
* **Taxa de Sucesso:** Percentual de tarefas concluídas sem intervenção do avaliador.
* **Frequência de Erros:** Quantidade de cliques em locais incorretos ou falhas de navegação.

### Métricas Qualitativas

* **Comentários e Dificuldades:** Registro das opiniões e dificuldades relatadas pelos participantes durante o uso.
* **Observação de Comportamento:** Análise de expressões de dúvida, hesitação ou satisfação ao interagir com a interface.
* **Nível de Satisfação:** Nota de 1 a 5 atribuída pelo participante para a facilidade geral de cada tarefa realizada.

## 5. Acessibilidade e Interface

Durante os testes, será observado se o contraste das cores permite boa leitura em diferentes condições de luz e se o tamanho dos botões é adequado para toques rápidos durante o treino. Também será avaliado se as mensagens de confirmação e erro são claras para todos os perfis de usuários.

## 6. Privacidade e LGPD

Todos os dados coletados durante este processo serão tratados de forma anônima e utilizados exclusivamente para fins acadêmicos e de melhoria do sistema. O processo respeita integralmente as diretrizes da **Lei Geral de Proteção de Dados (LGPD)**.

## 7. Registro de Resultados

As falhas e oportunidades de melhoria identificadas serão documentadas no repositório do projeto no **GitHub**, permitindo o acompanhamento das correções implementadas por meio de *Issues*.
