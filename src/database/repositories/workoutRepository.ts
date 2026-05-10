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
    performed_at: string; // ISO string: "2026-05-04T14:30:00.000Z"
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

// Salva uma sessão de treino completa com todas as séries em uma transação.
// Se qualquer insert falhar, nada é salvo (tudo ou nada).
export async function saveWorkoutSession(
    performedAt: string,
    entries: WorkoutEntry[]
): Promise<void> {
    const db = await getDb();

    await db.withTransactionAsync(async () => {
        // 1) Cria a sessão e pega o id gerado.
        const sessionResult = await db.runAsync(
            'INSERT INTO workout_sessions (performed_at) VALUES (?)',
            [performedAt]
        );

        const sessionId = sessionResult.lastInsertRowId;

        // 2) Insere cada série apontando para essa sessão.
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

// Retorna todas as sessões de treino com suas séries, ordenadas da mais recente.
export async function listWorkoutHistory(): Promise<WorkoutSession[]> {
    const db = await getDb();

    // Busca todas as sessões ordenadas da mais recente para a mais antiga.
    const sessions = await db.getAllAsync<{ id: number; performed_at: string }>(
        'SELECT id, performed_at FROM workout_sessions ORDER BY performed_at DESC'
    );

    // Para cada sessão, busca suas séries.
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

// Retorna a evolução de carga de um exercício específico para o gráfico de progresso.
export async function getExerciseProgress(exerciseName: string) {
    const db = await getDb();

    // Busca a maior carga (MAX) registrada por dia para aquele exercício.
    // Isso evita que o gráfico fique "poluído" se você fizer várias séries no mesmo dia.
    const query = `
        SELECT 
            strftime('%d/%m', s.performed_at) as date,
            MAX(e.load) as max_load
        FROM workout_sessions s
        JOIN workout_entries e ON s.id = e.session_id
        WHERE e.exercise_name = ?
        GROUP BY date
        ORDER BY s.performed_at ASC
        LIMIT 10
    `;

    return await db.getAllAsync<{ date: string; max_load: number }>(query, [exerciseName]);
}
// FUNÇÃO TEMPORÁRIA PARA TESTE (Pode apagar depois)
export async function seedTestData() {
    const db = await getDb();
    const today = new Date();
    
    // Criamos 3 datas diferentes (hoje, ontem e antes de ontem)
    const dates = [
        new Date(today.getTime() - (2 * 24 * 60 * 60 * 1000)).toISOString(), // 2 dias atrás
        new Date(today.getTime() - (1 * 24 * 60 * 60 * 1000)).toISOString(), // ontem
        today.toISOString() // hoje
    ];
    const loads = [30, 35, 42]; // Cargas evoluindo

    await db.withTransactionAsync(async () => {
        for (let i = 0; i < dates.length; i++) {
            const res = await db.runAsync('INSERT INTO workout_sessions (performed_at) VALUES (?)', [dates[i]]);
            const sessionId = res.lastInsertRowId;
            
            await db.runAsync(
                `INSERT INTO workout_entries (session_id, exercise_name, load, reps, set_number)
                 VALUES (?, ?, ?, ?, ?)`,
                [sessionId, 'Supino Inclinado (Halteres)', loads[i], 10, 1]
            );
        }
    });
    console.log("Dados de teste inseridos com sucesso!");
}