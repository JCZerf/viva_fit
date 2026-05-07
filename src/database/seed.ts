import { getDb } from './db';

type ExerciseSeed = {
    name: string;
    description: string;
    muscleGroups: string[];
};

type TrainingPlanSeed = {
    name: string;
    trainerName: string;
    items: Array<{
        exerciseName: string;
        sets: number;
        reps: number;
        orderIndex: number;
    }>;
};

// Exercícios iniciais do catálogo.
// Popula o banco no primeiro boot para a tela de catálogo não ficar vazia.
const INITIAL_EXERCISES: ExerciseSeed[] = [
    {
        name: 'Supino Reto',
        description: 'Deitado em um banco horizontal, segure a barra na largura dos ombros. Desça a barra até o peito e empurre para cima até estender os braços.',
        muscleGroups: ['Peitoral médio', 'Peitoral inferior'],
    },
    {
        name: 'Supino Inclinado',
        description: 'Deitado em banco inclinado a 45°, empurre a barra para cima até estender os braços e retorne de forma controlada.',
        muscleGroups: ['Peitoral superior'],
    },
    {
        name: 'Agachamento Livre',
        description: 'Com a barra apoiada na parte posterior dos ombros, desça flexionando joelhos e quadril até a coxa ficar paralela ao chão.',
        muscleGroups: ['Quadríceps', 'Glúteos', 'Isquiotibiais'],
    },
    {
        name: 'Levantamento Terra',
        description: 'Com a barra no chão, segure na largura dos ombros. Mantenha a coluna neutra e estenda joelhos e quadril até ficar em pé.',
        muscleGroups: ['Isquiotibiais', 'Glúteos', 'Lombar'],
    },
    {
        name: 'Remada Curvada',
        description: 'Inclinado com o tronco a 45°, puxe a barra até o abdômen contraindo as escápulas. Retorne de forma controlada.',
        muscleGroups: ['Dorsais', 'Bíceps', 'Romboides'],
    },
    {
        name: 'Desenvolvimento com Barra',
        description: 'Em pé ou sentado, pressione a barra do nível dos ombros até a extensão total dos braços acima da cabeça.',
        muscleGroups: ['Deltoide anterior', 'Deltoide lateral'],
    },
    {
        name: 'Rosca Direta',
        description: 'Em pé, segure a barra com pegada supinada na largura dos ombros. Flexione os cotovelos trazendo a barra até os ombros.',
        muscleGroups: ['Bíceps'],
    },
    {
        name: 'Tríceps Pulley',
        description: 'Na polia alta, segure a barra com pegada pronada. Estenda os cotovelos empurrando a barra para baixo até a extensão total.',
        muscleGroups: ['Tríceps'],
    },
];

// Plano inicial criado pelo administrador para o usuário visualizar ao entrar no app.
const INITIAL_ADMIN_PLANS: TrainingPlanSeed[] = [
    {
        name: 'Plano Iniciante A - Superiores',
        trainerName: 'Prof. Ricardo Souza',
        items: [
            { exerciseName: 'Supino Reto', sets: 4, reps: 10, orderIndex: 0 },
            { exerciseName: 'Remada Curvada', sets: 3, reps: 12, orderIndex: 1 },
            { exerciseName: 'Desenvolvimento com Barra', sets: 3, reps: 10, orderIndex: 2 },
            { exerciseName: 'Rosca Direta', sets: 3, reps: 12, orderIndex: 3 },
            { exerciseName: 'Tríceps Pulley', sets: 3, reps: 12, orderIndex: 4 },
        ],
    },
];

// runSeed verifica se o catálogo está vazio.
// Se estiver, insere todos os exercícios da lista acima.
// Idempotente: pode rodar N vezes sem duplicar dados.
export async function runSeed(): Promise<void> {
    const db = await getDb();

    // Conta quantos exercícios já existem.
    const exerciseCount = await db.getFirstAsync<{ total: number }>(
        'SELECT COUNT(*) as total FROM exercises'
    );

    // Se o catálogo estiver vazio, popula exercícios.
    if (!exerciseCount || exerciseCount.total === 0) {
        await db.withTransactionAsync(async () => {
            for (const exercise of INITIAL_EXERCISES) {

                // 1) Insere o exercício e captura o id gerado pelo banco.
                const insertResult = await db.runAsync(
                    'INSERT INTO exercises (name, description) VALUES (?, ?)',
                    [exercise.name, exercise.description]
                );

                const exerciseId = insertResult.lastInsertRowId;

                // 2) Insere cada grupo muscular apontando para esse exercício.
                for (const muscle of exercise.muscleGroups) {
                    await db.runAsync(
                        'INSERT INTO exercise_muscle_groups (exercise_id, muscle_group) VALUES (?, ?)',
                        [exerciseId, muscle]
                    );
                }
            }
        });
    }

    // Conta quantos planos de admin já existem.
    const adminPlanCount = await db.getFirstAsync<{ total: number }>(
        'SELECT COUNT(*) as total FROM training_plans WHERE created_by_admin = 1'
    );

    // Se não houver plano de admin, cria pelo menos um para a tela do usuário.
    if (!adminPlanCount || adminPlanCount.total === 0) {
        await db.withTransactionAsync(async () => {
            for (const plan of INITIAL_ADMIN_PLANS) {
                const planResult = await db.runAsync(
                    `INSERT INTO training_plans (name, trainer_name, created_by_admin, created_at)
                     VALUES (?, ?, 1, ?)`,
                    [plan.name, plan.trainerName, new Date().toISOString()]
                );

                const planId = planResult.lastInsertRowId;

                for (const item of plan.items) {
                    await db.runAsync(
                        `INSERT INTO training_plan_items
                            (training_plan_id, exercise_name, sets, reps, order_index)
                         VALUES (?, ?, ?, ?, ?)`,
                        [planId, item.exerciseName, item.sets, item.reps, item.orderIndex]
                    );
                }
            }
        });
    }
}
