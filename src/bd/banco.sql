PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  nome       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  senha      TEXT NOT NULL,
  data_nasc  TEXT,
  peso_atual REAL,
  cargo      TEXT,
  perfil     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS exercises (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS exercise_muscle_groups (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  exercise_id  INTEGER NOT NULL,
  muscle_group TEXT NOT NULL,
  FOREIGN KEY (exercise_id) REFERENCES exercises(id)
);

CREATE TABLE IF NOT EXISTS workout_sessions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  performed_at TEXT NOT NULL,
  notes        TEXT
);

CREATE TABLE IF NOT EXISTS workout_entries (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id    INTEGER NOT NULL,
  exercise_name TEXT NOT NULL,
  load          REAL,
  reps          INTEGER,
  set_number    INTEGER,
  FOREIGN KEY (session_id) REFERENCES workout_sessions(id)
);

CREATE TABLE IF NOT EXISTS training_plans (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  name             TEXT NOT NULL,
  trainer_name     TEXT,
  created_by_admin INTEGER NOT NULL DEFAULT 0,
  created_at       TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS training_plan_items (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  training_plan_id INTEGER NOT NULL,
  exercise_name    TEXT NOT NULL,
  sets             INTEGER,
  reps             INTEGER,
  order_index      INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (training_plan_id) REFERENCES training_plans(id)
);

CREATE TABLE IF NOT EXISTS body_weight (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  date  TEXT NOT NULL,
  value REAL NOT NULL
);
