# Plano de Testes de Usabilidade — VivaFit

Este documento descreve a estratégia de testes de usabilidade do aplicativo móvel **VivaFit**, com foco na experiência do usuário, acessibilidade e validação das principais funcionalidades do sistema para alunos e instrutores.

## 1. Objetivos dos Testes

* **Objetivo Geral:** Verificar se os usuários conseguem utilizar as principais funcionalidades do aplicativo, como planos de treino, registros e acompanhamento de evolução, de forma intuitiva e sem dificuldades.

* **Objetivos Específicos:**
    * Avaliar a navegação entre a tela inicial e as telas de registro.
    * Identificar dificuldades no fluxo de registro de exercícios e tempo de descanso.
    * Validar a compreensão dos gráficos de evolução de carga e do registro de peso corporal.

## 2. Seleção dos Participantes

O teste será realizado com **5 participantes**, representando os perfis do público-alvo da aplicação.

| Perfil | Características |
| :--- | :--- |
| **Perfil 1** | Iniciante com pouca experiência em musculação. |
| **Perfil 2** | Frequentador de academia que acompanha métricas de carga e peso. |
| **Perfil 3** | Adulto que busca praticidade para treinar sozinho. |
| **Perfil 4** | Usuário com pouca familiaridade com aplicativos móveis. |
| **Perfil 5** | Usuário responsável por montar e acompanhar planos de treino para outras pessoas. |

## 3. Cenários de Teste

### Cenário 1 — Cadastro e Primeiro Acesso

* **Objetivo:** Avaliar a facilidade de criação de conta e do primeiro login.

* **Contexto:** Você acabou de baixar o aplicativo e deseja acessar o sistema pela primeira vez.

* **Tarefa:** Realizar o cadastro com e-mail e senha e acessar a tela principal do aplicativo.

* **Critério de Sucesso:** O usuário consegue concluir o cadastro e acessar o sistema sem ajuda externa.

---

### Cenário 2 — Registro de Treino

* **Objetivo:** Validar o fluxo de registro de exercícios baseado no plano criado pelo instrutor.

* **Contexto:** Seu instrutor já montou seu treino. Durante a academia, você precisa registrar os exercícios realizados.

* **Tarefa:** Acessar a área de “Registro de Treino”, informar carga, repetições e tempo de descanso do exercício realizado.

* **Critério de Sucesso:** O treino é registrado corretamente e o usuário consegue utilizar o cronômetro de descanso sem dificuldades.

---

### Cenário 3 — Consulta ao Guia de Exercícios

* **Objetivo:** Avaliar a clareza das instruções de execução dos exercícios.

* **Contexto:** Você encontrou um exercício novo no seu treino e quer aprender a execução correta.

* **Tarefa:** Acessar o “Guia de Exercícios” e consultar as instruções do exercício selecionado.

* **Critério de Sucesso:** O usuário encontra as instruções facilmente e consegue compreender as orientações apresentadas.

---

### Cenário 4 — Exploração do Catálogo de Exercícios

* **Objetivo:** Verificar a facilidade de navegação pelo catálogo de exercícios.

* **Contexto:** Você deseja procurar novos exercícios para determinado grupo muscular.

* **Tarefa:** Acessar o “Catálogo de Exercícios” e localizar exercícios relacionados a um grupo muscular específico.

* **Critério de Sucesso:** O usuário consegue navegar pelas categorias sem se perder na interface.

---

### Cenário 5 — Consulta de Progresso e Registro de Peso

* **Objetivo:** Avaliar a compreensão dos indicadores de evolução física.

* **Contexto:** Você deseja acompanhar sua evolução de carga e registrar seu peso atual.

* **Tarefa:** Acessar a tela “Ver Progresso”, visualizar o gráfico de evolução e registrar um novo peso corporal.

* **Critério de Sucesso:** O usuário consegue interpretar o gráfico e salvar o peso corretamente no histórico.

---

## 4. Métricas de Avaliação

### Métricas Quantitativas

* **Tempo de Registro:** Será medido o tempo entre a seleção do exercício e a confirmação do salvamento do treino. A meta é que o processo seja concluído em até 40 segundos. Tempos superiores podem indicar dificuldade de navegação ou excesso de etapas no fluxo.
* **Taxa de Conclusão:** Será verificado se os participantes conseguem concluir os cenários de teste sem dificuldades ou necessidade de auxílio externo.
* **Erros de Navegação:** Será registrada a quantidade de vezes em que o usuário acessa telas incorretas, seleciona botões errados ou retorna etapas do fluxo por confusão na interface. Um número elevado de erros pode indicar problemas de organização visual ou navegação.
* **Uso das Funcionalidades:** Será avaliado se o usuário consegue utilizar corretamente as principais funcionalidades do aplicativo, como registro de treino, cronômetro de descanso, histórico, guia de exercícios e gráficos de progresso, sem necessidade de orientação adicional.

### Métricas Qualitativas

* **Comentários e Dificuldades:** Registro das opiniões e dificuldades relatadas pelos participantes.
* **Observação de Comportamento:** Análise de dúvidas, hesitação ou facilidade durante o uso.
* **Nível de Satisfação:** Nota de 1 a 5 atribuída pelos participantes para a experiência de uso do sistema.

## 5. Acessibilidade e Interface

Será avaliado se os botões possuem tamanho adequado para interação rápida durante os treinos. Também será observado se mensagens de erro e confirmação são claras para os diferentes perfis de usuários.


## 6. Registro de Resultados

As falhas e oportunidades de melhoria identificadas durante os testes serão registradas no repositório do projeto no **GitHub** para acompanhar correções e ajustes realizados na aplicação. Capturas de tela e observações feitas pelos avaliadores também serão registradas.
