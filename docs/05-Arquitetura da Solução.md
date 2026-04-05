# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

Em resumo, o sistema é composto por classes que gerenciam a autenticação e o perfil dos usuários (comum e administrador), a criação e duplicação de planos de treinos personalizados, o catálogo de exercícios com suporte a tutoriais, o registro detalhado das execuções de séries (cargas e repetições) e o acompanhamento da evolução física através de registros periódicos de peso e medidas.

![Classe UML - VivaFit](https://github.com/user-attachments/assets/2d49601b-22b2-4f03-a5fb-8b6fef5eaed5)


## Modelo ER

O Modelo ER do VivaFit foi elaborado em notação conceitual (Chen), representando as entidades, os relacionamentos e os atributos essenciais do domínio da aplicação. O diagrama foi organizado em blocos de usuário, planejamento, execução e progresso para facilitar a leitura e a compreensão da estrutura de dados proposta.

As principais entidades do modelo são Usuario, PlanoTreino, Exercicio, PlanoTreinoExercicio, SessaoTreino, SessaoExercicio, RegistroSerie e RegistroCorporal. Os relacionamentos demonstram como o usuário cria planos, executa sessões de treino, registra o progresso corporal e utiliza exercícios vinculados ao planejamento e à execução dos treinos.

![Modelo ER Conceitual - VivaFit](<img width="4464" height="6084" alt="mermaid-diagram (1)" src="https://github.com/user-attachments/assets/6cfe52d5-0fe9-4203-a041-f4085f112e42" />
)

## Esquema Relacional

O Esquema Relacional corresponde à representação dos dados em tabelas juntamente com as restrições de integridade e chave primária.
 
As referências abaixo irão auxiliá-lo na geração do artefato “Esquema Relacional”.

> - [Criando um modelo relacional - Documentação da IBM](<img width="4555" height="1321" alt="01-modelo-er-chan" src="https://github.com/user-attachments/assets/b6931fbb-851f-4c84-b3f0-417507079eb6" />
)

## Modelo Físico

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

Descreva aqui qual(is) tecnologias você vai usar para resolver o seu problema, ou seja, implementar a sua solução. Liste todas as tecnologias envolvidas, linguagens a serem utilizadas, serviços web, frameworks, bibliotecas, IDEs de desenvolvimento, e ferramentas.

Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.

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
