# Plano de Testes de Usabilidade — VivaFit

Este documento descreve a estratégia de testes de usabilidade do aplicativo móvel **VivaFit**, com foco na experiência do usuário, acessibilidade e validação das principais funcionalidades do sistema.

## 1. Objetivos dos Testes

* **Objetivo Geral:** Verificar se os usuários conseguem utilizar as principais funcionalidades do aplicativo, como planos de treino e registros de exercícios, de forma intuitiva e sem dificuldades.

* **Objetivos Específicos:**
    * Avaliar a navegação entre as telas principais do aplicativo.
    * Identificar dificuldades no preenchimento de dados durante o treino.
    * Verificar a facilidade de uso dos atalhos rápidos de registro e do cronômetro de descanso.
    * Avaliar a compreensão da organização dos exercícios dentro do plano de treino.
    * Avaliar a clareza e a simplicidade no fluxo de agendamento, edição e alternância de status dos lembretes de registro de peso corporal.

---

## 2. Seleção dos Participantes

O teste será realizado com **5 participantes**, representando diferentes níveis de familiaridade com tecnologia e prática de atividades físicas.

| Perfil | Características |
| :--- | :--- |
| **Perfil 1** | Usuário iniciante em musculação, com conhecimento básico em tecnologia e pouca experiência com aplicativos fitness. |
| **Perfil 2** | Jovem adulto com alta familiaridade tecnológica e costume de utilizar aplicativos móveis no dia a dia. |
| **Perfil 3** | Usuário com pouca familiaridade com smartphones e dificuldade moderada em navegação digital. |
| **Perfil 4** | Frequentador regular de academia que acompanha cargas, repetições e desempenho nos treinos. |
| **Perfil 5** | Usuário com experiência intermediária em tecnologia e prática frequente de atividades físicas, buscando praticidade para registrar treinos. |

---

## 3. Cenários de Teste

### Cenário 1 - Realizar Cadastro na Aplicação (RF-001)
- **Objetivo:** Avaliar a facilidade de criação de uma nova conta.
- **Contexto:** O usuário está acessando o aplicativo pela primeira vez.
- **Tarefa:** Informar e-mail, senha e concluir o cadastro.
- **Critério de Sucesso:** O usuário consegue criar a conta sem auxílio externo e compreende as mensagens exibidas pelo sistema.

---

### Cenário 2 — Realizar Login e Logout (RF-002)
- **Objetivo:** Verificar a clareza do processo de autenticação.
- **Contexto:** O usuário já possui uma conta cadastrada.
- **Tarefa:** Realizar login e posteriormente efetuar logout da aplicação.
- **Critério de Sucesso:** O usuário consegue acessar e encerrar a sessão sem dificuldades.

---

### Cenário 3 — Visualizar Plano de Treino (RF-003)
- **Objetivo:** Avaliar se a navegação até a tela de plano de treino é clara e intuitiva.
- **Contexto:** O usuário deseja consultar o plano de treino indicado pelo profissional.
- **Tarefa:** Abrir o aplicativo e acessar a tela `Plano`.
- **Critério de Sucesso:** O usuário consegue localizar e visualizar o plano de treino sem auxílio.

---

### Cenário 4 — Editar Dados do Plano de Treino (RF-003)
- **Objetivo:** Avaliar a clareza dos campos de edição do plano de treino.
- **Contexto:** O usuário deseja atualizar informações gerais do plano.
- **Tarefa:** Alterar o nome do plano e o profissional responsável.
- **Critério de Sucesso:** O usuário consegue editar os campos corretamente sem dificuldades no preenchimento.

---

### Cenário 5 — Adicionar Exercício ao Plano (RF-003)
- **Objetivo:** Verificar a facilidade de adicionar exercícios com séries e repetições.
- **Contexto:** O usuário deseja incluir um novo exercício no plano de treino.
- **Tarefa:** Adicionar um exercício, preencher séries e repetições e salvar o card do exercício.
- **Critério de Sucesso:** O usuário consegue concluir o preenchimento sem confusão na interface.

---

### Cenário 6 — Registrar Série Durante o Treino (RF-004)
- **Objetivo:** Avaliar a rapidez e clareza do registro de séries durante a execução do treino.
- **Contexto:** Durante o treino, o usuário deseja registrar carga e repetições realizadas.
- **Tarefa:** Informar carga, repetições e registrar a série.
- **Critério de Sucesso:** O usuário consegue registrar a série corretamente sem necessidade de orientação adicional.

---

### Cenário 7 — Utilizar Botões Rápidos de Ajuste (RF-004)
- **Objetivo:** Verificar se os atalhos rápidos facilitam o ajuste de carga e repetições.
- **Contexto:** O usuário deseja alterar rapidamente os valores do exercício durante o treino.
- **Tarefa:** Utilizar os botões de ajuste rápido (`+5`, `-5`, `+1` e `-1`) antes de registrar a série.
- **Critério de Sucesso:** O usuário consegue utilizar os atalhos corretamente sem erros frequentes.

---

### Cenário 8 — Consultar Histórico de Treinos (RF-005)
- **Objetivo:** Avaliar a facilidade de acesso ao histórico de treinos realizados.
- **Contexto:** O usuário deseja consultar treinos executados anteriormente.
- **Tarefa:** Acessar o histórico e visualizar data, exercícios e cargas registradas.
- **Critério de Sucesso:** O usuário encontra as informações sem auxílio.

___

### Cenário 9 — Consultar Catálogo de Exercícios (RF-006)
- **Objetivo:** Avaliar a organização e clareza do catálogo de exercícios.
- **Contexto:** O usuário deseja pesquisar um exercício.
- **Tarefa:** Acessar o catálogo e visualizar nome, grupo muscular e descrição.
- **Critério de Sucesso:** O usuário localiza facilmente as informações desejadas.

---

### Cenário 10 — Visualizar Gráfico de Evolução de Carga (RF-007)
- **Objetivo:** Avaliar a compreensão das informações apresentadas no gráfico.
- **Contexto:** O usuário deseja acompanhar sua evolução ao longo do tempo.
- **Tarefa:** Selecionar um exercício e visualizar o gráfico de evolução de carga.
- **Critério de Sucesso:** O usuário consegue interpretar as informações apresentadas.

---

### Cenário 11 — Registrar e Consultar Histórico de Peso (RF-008)
- **Objetivo:** Avaliar a facilidade de registrar e acompanhar o peso corporal.
- **Contexto**: O usuário deseja monitorar sua evolução física.
- **Tarefa:** Registrar um novo peso e visualizar o histórico de registros.
- **Critério de Sucesso:** O usuário consegue registrar e consultar os dados sem dificuldades.

---

### Cenário 12 — Substituir Exercício Durante o Treino (RF-009)
- **Objetivo:** Avaliar a facilidade de troca de exercícios durante a execução do treino.
- **Contexto:** O usuário deseja substituir um exercício atual por outro disponível.
- **Tarefa:** Selecionar outro exercício do plano e registrar uma nova série.
- **Critério de Sucesso:** O usuário consegue trocar o exercício sem interromper o fluxo do treino.

---

### Cenário 13 — Utilizar Cronômetro de Descanso (RF-010)
- **Objetivo:** Verificar a compreensão e usabilidade do cronômetro de descanso.
- **Contexto:** Após registrar uma série, o usuário deseja iniciar o período de descanso.
- **Tarefa:** Iniciar o cronômetro e aguardar o término da contagem.
- **Critério de Sucesso:** O usuário compreende e utiliza o cronômetro sem dificuldades.

---

### Cenário 14 — Visualizar Tutorial de Exercício (RF-011)
- **Objetivo:** Avaliar a clareza das instruções de execução dos exercícios.
- **Contexto:** O usuário deseja consultar a forma correta de realizar um exercício.
- **Tarefa:** Acessar o guia de exercícios e visualizar as instruções.
- **Critério de Sucesso:** O usuário localiza e compreende as orientações disponíveis.

---

### Cenário 15 — Duplicar Plano de Treino (RF-012)
- **Objetivo:** Avaliar a facilidade de criar uma cópia de um plano existente.
- **Contexto:** O usuário deseja reutilizar um plano já cadastrado.
- **Tarefa:** Selecionar um plano e utilizar a opção Duplicar.
- **Critério de Sucesso:** O usuário cria uma cópia do plano sem dificuldades.

---

### Cenário 16 — Adicionar Exercício ao Catálogo (RF-013)
- **Objetivo:** Avaliar a usabilidade da funcionalidade administrativa de cadastro de exercícios.
- **Contexto:** O educador físico deseja cadastrar um novo exercício.
- **Tarefa:** Informar nome, grupo muscular e descrição e salvar o cadastro.
- **Critério de Sucesso:** O exercício é cadastrado corretamente e fica disponível no catálogo.

---

### Cenário 17 — Visualizar Relatório Gerencial (RF-014)
- **Objetivo:** Avaliar a compreensão dos indicadores administrativos do sistema.
- **Contexto:** O administrador deseja acompanhar informações gerais da aplicação.
- **Tarefa:** Acessar o relatório e visualizar a quantidade de usuários cadastrados e treinos registrados.
- **Critério de Sucesso:** O administrador consegue localizar e interpretar os indicadores apresentados.

---

### Cenário 18 — Configurar e Gerenciar Lembrete de Peso (RF-015)
- **Objetivo:** Avaliar a usabilidade do fluxo de criação, configuração e gerenciamento dos lembretes de peso.
- **Contexto:** O usuário deseja criar um lembrete recorrente para registrar seu peso corporal.
- **Tarefa:**
1. Acessar a funcionalidade de lembretes.
2. Adicionar um novo alarme.
3. Definir horário e frequência.
4. Desativar o lembrete utilizando o Switch.
5. Excluir o lembrete criado.
- **Critério de Sucesso:** O usuário consegue criar, editar o estado e excluir o lembrete sem auxílio.

---

## 4. Métricas de Avaliação

### Métricas Quantitativas

* **Tempo de Registro:** Será medido o tempo entre a seleção do exercício e a confirmation do salvamento do treino. A meta é que o processo seja concluído em até 40 segundos. Tempos superiores podem indicar dificuldade de navegação ou excesso de etapas no fluxo.

* **Taxa de Conclusão:** Será verificado se os participantes conseguem concluir os cenários de teste sem dificuldades ou necessidade de auxílio externo.

* **Erros de Navegação:** Será registrada a quantidade de vezes em que o usuário acessa telas incorretas, seleciona botões errados ou retorna etapas do fluxo por confusão na interface. Um número elevado de erros pode indicar problemas de organização visual ou navegação.

* **Uso das Funcionalidades:** Será avaliado se o usuário consegue utilizar corretamente funcionalidades como edição do plano de treino, registro de séries, troca de exercícios, atalhos rápidos, cronômetro de descanso e **configuração/gerenciamento de lembretes antropométricos personalizados** sem necessidade de orientação adicional.

### Métricas Qualitativas

* **Comentários e Dificuldades:** Registro das opiniões e dificuldades relatadas pelos participantes (ex: se o modal inferior de repetição de alarme é claro o suficiente).

* **Observação de Comportamento:** Análise de dúvidas, hesitação ou facilidade durante o uso.

* **Nível de Satisfação:** Nota de 1 a 5 atribuída pelos participantes para a experiência de uso do sistema.

---

## 5. Acessibilidade e Interface

Será avaliado se botões, campos numéricos, **componentes Switch e seletores de horário nativos** possuem tamanho e contraste adequados para uso durante os treinos, especialmente para usuários com menor familiaridade tecnológica. Também será observado se mensagens, alertas de sucesso e feedbacks visuais de modais são claros durante a interação.

---

## 6. Registro de Resultados

As falhas e oportunidades de melhoria identificadas durante os testes serão registradas no repositório do projeto no **GitHub** para acompanhar correções e ajustes realizados na aplicação. Capturas de tela e observações feitas pelos avaliadores também serão registradas.

---
