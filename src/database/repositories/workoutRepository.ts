import { getDb } from '../db';

// Tipo de uma série registrada no WorkoutLog.
export type WorkoutEntry = {
    exercise_name: string;
    load: number;
    reps: number;
    set_number: number;
};

// Tipo de uma sessão completa com suas séries.
export type WorkoutSession = {
    id: number;
    performed_at: string; 
    entries: {
        id: number;
        exercise_name: string;
        load: number;
        reps: number;
        set_number: number;
    }[];
};

// ─────────────────────────────────────────────
// ESCRITA
// ─────────────────────────────────────────────

export async function saveWorkoutSession(
    performedAt: string,
    entries: WorkoutEntry[]
): Promise<void> {
    const db = await getDb();

    await db.withTransactionAsync(async () => {
        const sessionResult = await db.runAsync(
            'INSERT INTO workout_sessions (performed_at) VALUES (?)',
            [performedAt]
        );

        const sessionId = sessionResult.lastInsertRowId;

        for (const entry of entries) {
            await db.runAsync(
                `INSERT INTO workout_entries 
                    (session_id, exercise_name, load, reps, set_number)
                 VALUES (?, ?, ?, ?, ?)`,
                [sessionId, entry.exercise_name, entry.load, entry.reps, entry.set_number]
            );
        }
    });
}

// ─────────────────────────────────────────────
// LEITURA
// ─────────────────────────────────────────────

export async function listWorkoutHistory(): Promise<WorkoutSession[]> {
    const db = await getDb();

    const sessions = await db.getAllAsync<{ id: number; performed_at: string }>(
        'SELECT id, performed_at FROM workout_sessions ORDER BY performed_at DESC'
    );

    const result = await Promise.all(
        sessions.map(async (session) => {
            const entries = await db.getAllAsync<{
                id: number;
                exercise_name: string;
                load: number;
                reps: number;
                set_number: number;
            }>(
                `SELECT id, exercise_name, load, reps, set_number 
                 FROM workout_entries 
                 WHERE session_id = ? 
                 ORDER BY set_number ASC`,
                [session.id]
            );

            return {
                id: session.id,
                performed_at: session.performed_at,
                entries,
            };
        })
    );

    return result;
}

// CORREÇÃO PARA O GRÁFICO: Pega a maior carga de cada sessão de treino
export async function getExerciseProgress(exerciseName: string) {
    const db = await getDb();

    // Mudamos para pegar o MAX(load) de cada sessão (s.id)
    // Isso evita que séries de aquecimento ou dados repetidos do seed estraguem o gráfico
    const query = `
        SELECT 
            strftime('%d/%m', s.performed_at) as date,
            MAX(e.load) as max_load
        FROM workout_sessions s
        JOIN workout_entries e ON s.id = e.session_id
        WHERE e.exercise_name = ?
        GROUP BY s.id
        ORDER BY s.performed_at ASC
        LIMIT 15
    `;

    return await db.getAllAsync<{ date: string; max_load: number }>(query, [exerciseName]);
}

export async function getAllExerciseNames(): Promise<string[]> {
    const db = await getDb();
    const query = `SELECT DISTINCT exercise_name FROM workout_entries ORDER BY exercise_name ASC`;
    const result = await db.getAllAsync<{ exercise_name: string }>(query);
    return result.map(row => row.exercise_name);
}

// FUNÇÃO DE TESTE AJUSTADA (Evita duplicidade infinita)
export async function seedTestData() {
    const db = await getDb();
    
    // Se já tiver qualquer dado, não insere mais nada para não sujar o gráfico
    const count = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) as total FROM workout_entries');
    if (count && count.total > 0) return;

    const today = new Date();
    const dates = [
        new Date(today.getTime() - (4 * 24 * 60 * 60 * 1000)).toISOString(),
        new Date(today.getTime() - (2 * 24 * 60 * 60 * 1000)).toISOString(),
        today.toISOString()
    ];

    await db.withTransactionAsync(async () => {
        for (let i = 0; i < dates.length; i++) {
            const res = await db.runAsync('INSERT INTO workout_sessions (performed_at) VALUES (?)', [dates[i]]);
            const sessionId = res.lastInsertRowId;
            
            await db.runAsync(
                `INSERT INTO workout_entries (session_id, exercise_name, load, reps, set_number)
                 VALUES (?, ?, ?, ?, ?)`,
                [sessionId, 'Supino Inclinado (Halteres)', 30 + (i * 5), 10, 1]
            );

            await db.runAsync(
                `INSERT INTO workout_entries (session_id, exercise_name, load, reps, set_number)
                 VALUES (?, ?, ?, ?, ?)`,
                [sessionId, 'Agachamento Livre', 50 + (i * 10), 8, 1]
            );
        }
    });
}