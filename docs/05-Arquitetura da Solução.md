# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

Em resumo, o sistema é composto por classes que gerenciam a autenticação e o perfil dos usuários (comum e administrador), a criação e duplicação de planos de treinos personalizados, o catálogo de exercícios com suporte a tutoriais, o registro detalhado das execuções de séries (cargas e repetições) e o acompanhamento da evolução física através de registros periódicos de peso e medidas.

![Classe UML - VivaFit](https://github.com/user-attachments/assets/2d49601b-22b2-4f03-a5fb-8b6fef5eaed5)


## Modelo ER

O Modelo ER do VivaFit foi elaborado em notação conceitual (Chen), representando as entidades, os relacionamentos e os atributos centrais do domínio da aplicação. O diagrama apresenta a estrutura de dados necessária para o gerenciamento de usuários, planos de treino, catálogo de exercícios, execuções de séries e acompanhamento da evolução física.

As principais entidades do modelo são Usuario, Administrador, PlanoTreino, Exercicio, ExecucaoSerie e RegistroProgresso. Os relacionamentos mostram como o usuário possui planos e realiza registros e execuções, como o administrador cadastra exercícios e como os exercícios compõem os planos de treino e geram histórico de execução.

![Modelo ER Conceitual - VivaFit](img/01-modelo-er-chan.png)

## Esquema Relacional

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

> - [Criando um modelo relacional - Documentação da IBM](https://www.ibm.com/docs/pt-br/cognos-analytics/10.2.2?topic=designer-creating-relational-model)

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

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
