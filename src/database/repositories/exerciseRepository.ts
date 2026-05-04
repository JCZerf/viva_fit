import { getDb } from '../db';

// Tipo que a UI espera receber — igual ao formato dos cards da tela de catálogo.
export type Exercise = {
    id: number;
    name: string;
    description: string;
    muscleGroups: string[]; // Array porque um exercício pode ter vários grupos
};

// ─────────────────────────────────────────────
// LEITURA
// ─────────────────────────────────────────────

// Retorna todos os exercícios do catálogo com seus grupos musculares.
export async function listExercisesWithMuscles(): Promise<Exercise[]> {
    const db = await getDb();

    // Busca todos os exercícios ordenados por nome.
    const exercises = await db.getAllAsync<{ id: number; name: string; description: string }>(
        'SELECT id, name, description FROM exercises ORDER BY name ASC'
    );

    // Para cada exercício, busca os grupos musculares separadamente.
    // Promise.all dispara todas as buscas ao mesmo tempo e espera todas terminarem.
    const result = await Promise.all(
        exercises.map(async (exercise) => {
            const muscles = await db.getAllAsync<{ muscle_group: string }>(
                'SELECT muscle_group FROM exercise_muscle_groups WHERE exercise_id = ?',
                [exercise.id]
            );

            // Transforma [{ muscle_group: 'Peito' }] em ['Peito']
            const muscleGroups = muscles.map((m) => m.muscle_group);

            return {
                id: exercise.id,
                name: exercise.name,
                description: exercise.description,
                muscleGroups,
            };
        })
    );

    return result;
}

// ─────────────────────────────────────────────
// ESCRITA
// ─────────────────────────────────────────────

// Insere um novo exercício com seus grupos musculares em uma transação.
export async function createExercise(
    name: string,
    description: string,
    muscleGroups: string[]
): Promise<void> {
    const db = await getDb();

    await db.withTransactionAsync(async () => {
        const result = await db.runAsync(
            'INSERT INTO exercises (name, description) VALUES (?, ?)',
            [name, description]
        );

        const exerciseId = result.lastInsertRowId;

        for (const muscle of muscleGroups) {
            await db.runAsync(
                'INSERT INTO exercise_muscle_groups (exercise_id, muscle_group) VALUES (?, ?)',
                [exerciseId, muscle]
            );
        }
    });
}
