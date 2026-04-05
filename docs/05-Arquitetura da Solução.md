# Arquitetura da Solução

O aplicativo será desenvolvido para dispositivos móveis com foco principal na criação de um front-end moderno, proporcionando uma interface interativa e altamente responsiva. A camada de front-end será construída utilizando React Native, garantindo uma experiência de usuário fluida e dinâmica. A aplicação utilizará o SQLite para persistência de dados, permitindo o armazenamento eficiente de dados diretamente no dispositivo. Serão realizadas integrações com APIs por meio de requisições HTTP utilizando a biblioteca Axios, assegurando flexibilidade e escalabilidade.

![Arquitetura da Solução](img/arquitetura_mobile.png)

## Diagrama de Classes

Em resumo, o sistema é composto por classes que gerenciam a autenticação e o perfil dos usuários (comum e administrador), a criação e duplicação de planos de treinos personalizados, o catálogo de exercícios com suporte a tutoriais, o registro detalhado das execuções de séries (cargas e repetições) e o acompanhamento da evolução física através de registros periódicos de peso e medidas.

![Classe UML - VivaFit](https://github.com/user-attachments/assets/2d49601b-22b2-4f03-a5fb-8b6fef5eaed5)


## Modelo ER

O Modelo ER do VivaFit foi elaborado em notação conceitual (Chen), representando as entidades, os relacionamentos e os atributos centrais do domínio da aplicação. O diagrama apresenta a estrutura de dados necessária para o gerenciamento de usuários, planos de treino, catálogo de exercícios, execuções de séries e acompanhamento da evolução física.

As principais entidades do modelo são Usuario, Administrador, PlanoTreino, Exercicio, ExecucaoSerie e RegistroProgresso. Os relacionamentos mostram como o usuário possui planos e realiza registros e execuções, como o administrador cadastra exercícios e como os exercícios compõem os planos de treino e geram histórico de execução.

![Modelo ER Conceitual - VivaFit](img/01-modelo-er-chan.png)

## Esquema Relacional

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificados no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

![Esquema Relacional](img/modelo_relacional_vivafit_v8.drawio.png)

## Modelo Físico

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

## Tecnologias Utilizadas

- **Git**: Ferramenta utilizada para o versionamento do código.
- **GitHub**: Repositório para armazenar os arquivos do projeto.

- **IDEs**: Softwares utilizados para o desenvolvimento do código
  - Visual Studio Code
  - Expo

- **SQLite**: Banco de dados não relacional para armazenamento das informações da aplicação.
- **React Native**: Framework para desenvolvimento da interface do aplicativo.

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software


Conforme a norma ISO/IEC 25010, a qualidade do software está relacionada à sua capacidade de atender às necessidades dos stakeholders ao longo do processo de desenvolvimento. Para o aplicativo de organização de treinos, foram selecionadas características e subcaracterísticas que orientam diretamente a experiência do usuário durante o uso.

---

### Características e Subcaracterísticas Selecionadas

**1. Adequação Funcional**  
Subcaracterística (Completude Funcional): O app deve permitir o registro completo das informações essenciais (exercício, carga e repetições).

Justificativa: Sem um histórico completo, o acompanhamento da evolução do usuário fica comprometido, impactando diretamente a motivação.

---

**2. Usabilidade**  
Subcaracterística (Inteligibilidade e Aprendibilidade): O fluxo de uso deve ser intuitivo, permitindo iniciar e registrar treinos sem dificuldade.

Justificativa: O público-alvo inclui iniciantes, que precisam de uma interface simples. Interfaces complexas aumentam a chance de abandono do app.

---

**3. Confiabilidade**  
Subcaracterística (Tolerância a Falhas): O sistema deve manter os dados do treino mesmo em situações de instabilidade.

Justificativa: A perda de dados durante o treino compromete a confiança do usuário no sistema.

---

**4. Eficiência de Desempenho**  
Subcaracterística (Comportamento em relação ao Tempo): O carregamento das fichas de treino deve ser rápido.

Justificativa: O uso ocorre em ambiente dinâmico (academia), onde o tempo de resposta impacta diretamente a experiência.

---

### 5.2 Métricas de Avaliação

| Característica | Métrica | Método de Avaliação | Meta |
|--------------|--------|---------------------|------|
| Funcionalidade | Taxa de sucesso no registro | Percentual de treinos com dados salvos corretamente | 100% |
| Usabilidade | Tempo de conclusão | Tempo para registrar uma série | < 5 segundos |
| Usabilidade | Legibilidade da interface | Avaliação visual (contraste e fonte) | Conforme WCAG |
| Eficiência | Tempo de carregamento | Tempo para abrir ficha de treino | ≤ 2 segundos (4G) |
| Confiabilidade | Persistência de dados | Teste de fechamento do app | Dados mantidos localmente |
