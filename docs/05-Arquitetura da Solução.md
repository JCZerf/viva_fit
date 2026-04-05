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

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
