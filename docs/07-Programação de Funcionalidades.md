# Programação de Funcionalidades

| ID     | Descrição do Requisito | Artefatos Produzidos | Aluno(a) Responsável |
|--------|-------------------------|-----------------------|------------------------|
| **RF-01** | O sistema deve permitir que o usuário realize cadastro com e-mail e senha. | SignUpScreen.tsx, firebaseAuth.ts, AuthContext.tsx, firebaseApp.ts | Maria Luísa Greco |
| **RF-02** | O sistema deve permitir que o usuário faça login e logout da aplicação. | SignInScreen.tsx, AccountScreen.tsx, AuthContext.tsx, RootNavigator.tsx, firebaseAuth.ts| Maria Luísa Greco |
| **RF-03** | O sistema deve permitir que o usuário registre e organize o plano de treino indicado pelo seu profissional de Educação Física, definindo exercícios, séries e repetições. | TrainingPlanScreenAdmin.tsx, TrainingPlanScreenUser.tsx, trainingPlanRepository.ts, firebaseTrainingPlans.ts, WorkoutPlanCard.tsx | José Carlos Leite |
| **RF-04** | O sistema deve permitir registrar a execução de exercícios com carga e repetições realizadas em até 5 segundos. | WorkoutLogScreen.tsx, workoutRepository.ts, firebaseWorkoutCloudRepository.ts, syncCompletedWorkoutToCloud.ts | José Carlos Leite |
| **RF-05** | O sistema deve exibir o histórico completo de treinos realizados com data, exercícios e cargas utilizadas. | TrainingHistoryScreen.tsx, WorkoutHistoryCardUser.tsx, StudentWorkoutHistoryScreen.tsx, workoutRepository.ts | Jefferson Torres |
| **RF-06** |O sistema deve apresentar catálogo de exercícios com nome, grupo muscular e descrição básica. | ExerciseCatalogScreen.tsx, ExerciseCatalogCard.tsx, exerciseRepository.ts | Jefferson Torres |
| **RF-07** |O sistema deve permitir visualizar gráfico de evolução de carga por exercício ao longo do tempo. | ProgressScreen.tsx, workoutRepository.ts, firebaseWorkoutCloudRepository.ts | Darly Paim |
| **RF-08** | O sistema deve permitir registrar peso corporal e visualizar histórico em formato de lista. | bodyWeightRepository.ts, ProgressScreen.tsx | Darly Paim |
| **RF-09** | O sistema deve permitir editar ou substituir exercícios durante a execução do treino. | WorkoutLogScreen.tsx, WorkoutPlanCard.tsx, exerciseRepository.ts, trainingPlanRepository.ts | Aline Oliveira |
| **RF-10** | O sistema deve incluir cronômetro de descanso entre séries com notificação sonora. | RestTimer.tsx, WorkoutLogScreen.tsx | Aline Oliveira |
| **RF-11** | O sistema deve permitir visualizar tutorial de cada exercício com instruções em texto. | ExerciseTutorialScreen.tsx, ExerciseTutorial.tsx | Erick Costa |
| **RF-12** | O sistema deve permitir duplicar um plano de treino existente para criar variações. | TrainingPlanScreenUser.tsx, PlanHistoryCardUser.tsx, trainingPlanRepository.ts, firebaseTrainingPlans.ts | Erick Costa |
| **RF-13** | O sistema deve permitir ao administrador adicionar novos exercícios ao catálogo com nome, grupo muscular e descrição. | TrainingPlanScreenAdmin.tsx, exerciseRepository.ts, firebaseTrainingPlans.ts | Jefferson Torres |
| **RF-14** | O sistema deve permitir ao administrador/educador físico visualizar relatório básico com número total de usuários cadastrados e treinos registrados | | Maria Luísa Greco |
| **RF-15** | O sistema deve permitir o gerenciamento de lembretes de peso com notificações configuráveis. | | Darly Paim |
