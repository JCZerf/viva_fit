import { getDb } from './db';

// runMigrations cria todas as tabelas do banco.
// Deve ser chamada UMA VEZ no boot do app (App.tsx).
// O "IF NOT EXISTS" garante que rodar de novo não apaga dados existentes.
// O IF NOT EXISTS garante que rodar de novo não apaga dados existentes.
export async function runMigrations(): Promise<void> {
    const db = await getDb();

    await db.execAsync(`

        -- Ativa checagem de chaves estrangeiras.
        -- Garante que session_id em workout_entries deve existir em workout_sessions.
        -- ==============================
        -- CONFIGURAÇÃO DO SQLITE
        -- ==============================
        PRAGMA foreign_keys = ON;

        -- Tabela do catálogo de exercícios (RF-006).
        -- ==============================
        -- TABELA DE USUÁRIOS (AUTH)
        -- ==============================
        CREATE TABLE IF NOT EXISTS users (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            nome         TEXT NOT NULL,
            email        TEXT NOT NULL UNIQUE,
            senha        TEXT NOT NULL,
            data_nasc    TEXT,
            peso_atual   REAL,
            cargo        TEXT,
            perfil       TEXT NOT NULL
        );

        -- ==============================
        -- EXERCÍCIOS
        -- ==============================
        CREATE TABLE IF NOT EXISTS exercises (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            name        TEXT NOT NULL,
            description TEXT NOT NULL
        );

        -- Grupos musculares de cada exercício.
        -- Separada porque um exercício pode ter VÁRIOS grupos musculares.
        -- ==============================
        -- GRUPOS MUSCULARES
        -- ==============================
        CREATE TABLE IF NOT EXISTS exercise_muscle_groups (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            exercise_id  INTEGER NOT NULL,
            muscle_group TEXT NOT NULL,
            FOREIGN KEY (exercise_id) REFERENCES exercises(id)
        );

        -- Sessões de treino realizadas (RF-005).
        -- Cada "Finalizar Treino" no WorkoutLog cria uma linha aqui.
        -- performed_at é string ISO: "2026-05-04T14:30:00.000Z"
        -- ==============================
        -- SESSÕES DE TREINO
        -- ==============================
        CREATE TABLE IF NOT EXISTS workout_sessions (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            performed_at TEXT NOT NULL,
            notes        TEXT
        );

        -- Séries registradas dentro de uma sessão (RF-004 e RF-005).
        -- exercise_name salva o nome direto para simplificar (sem FK para catalog).
        -- ==============================
        -- REGISTROS DE TREINO
        -- ==============================
        CREATE TABLE IF NOT EXISTS workout_entries (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id    INTEGER NOT NULL,
            exercise_name TEXT NOT NULL,
            load          REAL,
            reps          INTEGER,
            set_number    INTEGER,
            FOREIGN KEY (session_id) REFERENCES workout_sessions(id)
        );

       -- Planos de treino criados pelo usuário (RF-003).
        -- ==============================
        -- PLANOS DE TREINO
        -- ==============================
        CREATE TABLE IF NOT EXISTS training_plans (
            id               INTEGER PRIMARY KEY AUTOINCREMENT,
            name             TEXT NOT NULL,
            trainer_name     TEXT,
            created_by_admin INTEGER NOT NULL DEFAULT 0,
            created_at       TEXT NOT NULL
        );

        -- Exercícios dentro de um plano (RF-003).
        -- exercise_name salva o nome direto para simplificar.
        -- order_index controla a ordem de exibição na tela.
        -- ==============================
        -- ITENS DO PLANO
        -- ==============================
        CREATE TABLE IF NOT EXISTS training_plan_items (
            id                INTEGER PRIMARY KEY AUTOINCREMENT,
            training_plan_id INTEGER NOT NULL,
            exercise_name    TEXT NOT NULL,
            sets             INTEGER,
            reps             INTEGER,
            order_index      INTEGER NOT NULL DEFAULT 0,
            FOREIGN KEY (training_plan_id) REFERENCES training_plans(id)
        );


        -- Tabela de registro de peso corporal (RF-08).
        -- Armazena o histórico de evolução de peso do usuário.
        CREATE TABLE IF NOT EXISTS body_weight (
            id      INTEGER PRIMARY KEY AUTOINCREMENT,
            date    TEXT    NOT NULL,
            value   REAL    NOT NULL
        );

    `);
    
    // Migração retrocompatível:
    // Se a tabela training_plans já existia sem created_by_admin,
    // adiciona a coluna sem perder dados antigos.
    try {
        await db.runAsync(
            'ALTER TABLE training_plans ADD COLUMN created_by_admin INTEGER NOT NULL DEFAULT 0'
        );
    } catch {
        // Ignora erro quando a coluna já existe.
    }
}