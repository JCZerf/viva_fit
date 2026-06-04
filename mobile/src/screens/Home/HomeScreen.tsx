import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DevNavBar } from "../../components";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { listPendingRequests } from "../../integrations/firebase/firebaseProfessorRequests";
import { createHomeStyles } from "./styles";

interface HomeScreenProps {
  navigation: any;
}

interface HomeAction {
  id: string;
  title: string;
  subtitle: string;
  onPress: () => void;
  hasAlert?: boolean;
  alertCount?: number;
  alertLabel?: string;
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const styles = createHomeStyles(theme);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);

  const isProfessor = user?.role === "PROFESSOR";
  const isAluno = user?.role === "ALUNO";

  useFocusEffect(
    useCallback(() => {
      if (!user || !isProfessor) {
        setPendingRequestsCount(0);
        return;
      }

      let isActive = true;
      listPendingRequests(user.uid)
        .then((requests) => {
          if (isActive) {
            setPendingRequestsCount(requests.length);
          }
        })
        .catch(() => {
          if (isActive) {
            setPendingRequestsCount(0);
          }
        });

      return () => {
        isActive = false;
      };
    }, [user, isProfessor]),
  );

  // Cards exclusivos do PROFESSOR
  const professorActions: HomeAction[] = [
    {
      id: "students",
      title: "Alunos",
      subtitle: "Veja e gerencie seus alunos.",
      onPress: () => navigation.navigate("Students"),
    },
    {
      id: "requests",
      title: "Novas Solicitações",
      subtitle: "Alunos aguardando sua resposta.",
      hasAlert: pendingRequestsCount > 0,
      alertCount: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
      onPress: () => navigation.navigate("StudentRequests"),
    },
    {
      id: "catalog",
      title: "Catálogo de Exercícios",
      subtitle: "Consulte opções para montar variações.",
      onPress: () => navigation.navigate("ExerciseCatalog"),
    },
    {
      id: "studentHistory",
      title: "Histórico de Treinos",
      subtitle: "Veja o histórico de treinos dos seus alunos.",
      onPress: () => navigation.navigate("ProfessorHistorySelect"),
    },
    {
      id: "report",
      title: "Relatórios",
      subtitle: "Visualize métricas do sistema.",
      onPress: () => navigation.navigate("AdminReport"),
    },
  ];

  // Cards exclusivos do ALUNO
  const alunoActions: HomeAction[] = [
    {
      id: "professor",
      title: "Professores",
      subtitle: "Encontre e solicite um personal trainer.",
      onPress: () => navigation.navigate("ProfessorList"),
    },
    {
      id: "plan",
      title: "Meus Planos",
      subtitle: "Veja os planos criados pelo seu professor.",
      onPress: () => navigation.navigate("TrainingPlanUser"),
    },
    {
      id: "log",
      title: "Registros de Treino",
      subtitle: "Registre cargas e repetições rapidamente.",
      onPress: () => navigation.navigate("WorkoutLog"),
    },
    {
      id: "catalog",
      title: "Catálogo de Exercícios",
      subtitle: "Consulte opções para montar variações.",
      onPress: () => navigation.navigate("ExerciseCatalog"),
    },
    {
      id: "logTraining",
      title: "Históricos de Treino",
      subtitle: "Revise seus treinos anteriores.",
      onPress: () => navigation.navigate("TrainingHistory"),
    },
    {
      id: "progress",
      title: "Ver Progresso",
      subtitle: "Acompanhe sua evolução de carga e peso.",
      onPress: () => navigation.navigate("Progress"),
    },
    {
      id: "tutorial",
      title: "Guia de Exercícios",
      subtitle: "Aprenda a executar seus exercícios.",
      onPress: () => navigation.navigate("ExerciseTutorial"),
    },
    {
      id: "account",
      title: "Minha Conta",
      subtitle: "Gerencie seus dados.",
      onPress: () => navigation.navigate("Account"),
    },
  ];

  const quickActions: HomeAction[] = isProfessor
    ? professorActions
    : alunoActions;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>Bem-vindo, {user?.nome || "Usuário"}</Text>
          <Text style={styles.subtitle}>
            {isProfessor
              ? "Gerencie seus alunos e treinamentos:"
              : "Explore de forma rápida seus cards:"}
          </Text>

          <View style={styles.summaryRow}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.summaryItem}
                onPress={action.onPress}
                activeOpacity={0.85}
              >
                {action.hasAlert && (
                  <View style={styles.alertBadge}>
                    <Text style={styles.alertBadgeText}>
                      {action.alertCount}
                    </Text>
                  </View>
                )}
                <Text style={styles.summaryValue}>{action.title}</Text>
                <Text style={styles.summaryLabel}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate("Home")}
        onGoTrainingPlan={() =>
          navigation.navigate(
            isProfessor ? "TrainingPlanAdmin" : "TrainingPlanUser",
          )
        }
        onGoWorkoutLog={() => navigation.navigate("WorkoutLog")}
        onGoAccount={() => navigation.navigate("Account")}
        visibleItems={
          isProfessor
            ? ["Home", "Account"]
            : ["Home", "TrainingPlan", "WorkoutLog", "Account"]
        }
      />
    </SafeAreaView>
  );
}