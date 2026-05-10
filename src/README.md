# Instruções de utilização

Este diretório contém o código-fonte do aplicativo VivaFit, desenvolvido com React Native, Expo e SQLite.

## Execução do aplicativo

Para instalar as dependências do projeto, execute na raiz do repositório:

```bash
npm install
```

Para iniciar o aplicativo com Expo:

```bash
npm start
```

Também é possível executar diretamente em uma plataforma específica:

```bash
npm run android
npm run ios
npm run web
```

## Banco de dados

O aplicativo utiliza SQLite local por meio da biblioteca `expo-sqlite`.

As migrations responsáveis pela criação das tabelas ficam em:

- `src/database/migrations.ts`

O script físico do banco de dados solicitado na documentação fica em:

- `src/bd/banco.sql`

Durante a inicialização do aplicativo, o arquivo `App.tsx` executa as migrations e a carga inicial de dados por meio das funções `runMigrations()` e `runSeed()`.

## Estrutura principal

| Pasta | Finalidade |
|---|---|
| `bd` | Script SQL físico do banco de dados |
| `components` | Componentes reutilizáveis da interface |
| `config` | Configurações visuais, como cores e estilos |
| `context` | Contextos globais da aplicação |
| `database` | Conexão SQLite, migrations, seeds e repositories |
| `navigation` | Navegação principal do aplicativo |
| `screens` | Telas e fluxos da aplicação |

## Histórico de versões

### [1.0.0]

#### Adicionado

- Estrutura inicial do aplicativo VivaFit.
- Configuração de navegação, autenticação e telas principais.
- Banco SQLite local com migrations e seed inicial.
- Script físico do banco em `src/bd/banco.sql`.
