import { getDb } from '../db';

// Tipo de um item do plano (exercício com séries e repetições).
export type TrainingPlanItem = {
    id?: number; // Opcional: só existe depois de salvar no banco
    exercise_name: string;
    sets: number;
    reps: number;
    order_index: number;
};

// Tipo do plano completo.
export type TrainingPlan = {
    id: number;
    name: string;
    trainer_name: string;
    created_by_admin: number;
    created_at: string;
    items: TrainingPlanItem[];
};

// ─────────────────────────────────────────────
// ESCRITA
// ─────────────────────────────────────────────

// Salva um plano de treino completo.
// Cada vez que o usuário clica "Salvar plano", um novo registro é criado.
export async function saveTrainingPlan(
    name: string,
    trainerName: string,
    items: Omit<TrainingPlanItem, 'id'>[],
    createdByAdmin: boolean = true
): Promise<void> {
    const db = await getDb();

    await db.withTransactionAsync(async () => {
        // 1) Insere o plano e pega o id gerado.
        const planResult = await db.runAsync(
            'INSERT INTO training_plans (name, trainer_name, created_by_admin, created_at) VALUES (?, ?, ?, ?)',
            [name, trainerName, createdByAdmin ? 1 : 0, new Date().toISOString()]
        );

        const planId = planResult.lastInsertRowId;

        // 2) Insere cada exercício do plano apontando para esse id.
        for (const item of items) {
            await db.runAsync(
                `INSERT INTO training_plan_items 
                    (training_plan_id, exercise_name, sets, reps, order_index)
                 VALUES (?, ?, ?, ?, ?)`,
                [planId, item.exercise_name, item.sets, item.reps, item.order_index]
            );
        }
    });
}

// ─────────────────────────────────────────────
// LEITURA
// ─────────────────────────────────────────────

// Retorna o plano de treino mais recente com seus exercícios.
// Retorna null se nenhum plano foi salvo ainda.
export async function loadLatestTrainingPlan(): Promise<TrainingPlan | null> {
    const db = await getDb();

    // Busca o plano mais recente pelo created_at.
    const plan = await db.getFirstAsync<{
        id: number;
        name: string;
        trainer_name: string;
        created_by_admin: number;
        created_at: string;
    }>(
        `SELECT id, name, trainer_name, created_by_admin, created_at
         FROM training_plans
         WHERE created_by_admin = 1
         ORDER BY created_at DESC
         LIMIT 1`
    );

    // Nenhum plano salvo ainda.
    if (!plan) return null;

    // Busca os exercícios desse plano na ordem correta.
    const items = await db.getAllAsync<{
        id: number;
        exercise_name: string;
        sets: number;
        reps: number;
        order_index: number;
    }>(
        `SELECT id, exercise_name, sets, reps, order_index 
         FROM training_plan_items 
         WHERE training_plan_id = ? 
         ORDER BY order_index ASC`,
        [plan.id]
    );

    return {
        id: plan.id,
        name: plan.name,
        trainer_name: plan.trainer_name ?? '',
        created_by_admin: plan.created_by_admin,
        created_at: plan.created_at,
        items,
    };
}

// Retorna todos os planos criados por admin para exibição na tela do usuário.
export async function listAdminTrainingPlans(): Promise<TrainingPlan[]> {
    const db = await getDb();

    const plans = await db.getAllAsync<{
        id: number;
        name: string;
        trainer_name: string;
        created_by_admin: number;
        created_at: string;
    }>(
        `SELECT id, name, trainer_name, created_by_admin, created_at
         FROM training_plans
         WHERE created_by_admin = 1
         ORDER BY created_at DESC`
    );

    const result = await Promise.all(
        plans.map(async (plan) => {
            const items = await db.getAllAsync<{
                id: number;
                exercise_name: string;
                sets: number;
                reps: number;
                order_index: number;
            }>(
                `SELECT id, exercise_name, sets, reps, order_index
                 FROM training_plan_items
                 WHERE training_plan_id = ?
                 ORDER BY order_index ASC`,
                [plan.id]
            );

            return {
                id: plan.id,
                name: plan.name,
                trainer_name: plan.trainer_name ?? '',
                created_by_admin: plan.created_by_admin,
                created_at: plan.created_at,
                items,
            };
        })
    );

    return result;
}
