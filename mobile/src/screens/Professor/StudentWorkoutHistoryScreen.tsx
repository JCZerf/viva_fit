import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DevNavBar } from "../../components";
import { useTheme } from "../../context/ThemeContext";
import {
  listWorkoutHistory,
  WorkoutSession,
} from "../../database/repositories/workoutRepository";
import { WorkoutHistoryCard } from "../TrainingHistory/components/WorkoutHistoryCardUser";
import { createTrainingHistoryStyles } from "../TrainingHistory/styles";

interface Props {
  navigation: any;
  route: { params: { alunoUid: string; alunoNome: string } };
}

export function StudentWorkoutHistoryScreen({ navigation, route }: Props) {
  const { alunoUid, alunoNome } = route.params;
  const { theme } = useTheme();
  const styles = createTrainingHistoryStyles(theme);

  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      listWorkoutHistory(alunoUid)
        .then(setSessions)
        .finally(() => setLoading(false));
    }, [alunoUid]),
  );

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backBtn}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Histórico de {alunoNome}</Text>
        </View>

        <Text style={styles.subtitle}>
          Toque no card para expandir e ver os detalhes do treino.
        </Text>

        {loading && (
          <View style={{ paddingTop: 32, alignItems: "center" }}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        )}

        {!loading && sessions.length === 0 && (
          <Text style={styles.subtitle}>Nenhum treino registrado ainda.</Text>
        )}

        {sessions.map((session) => (
          <WorkoutHistoryCard
            key={session.id}
            title={`Treino - ${formatDate(session.performed_at)}`}
            createdAt={formatDate(session.performed_at)}
            exercises={session.entries.map((entry) => ({
              id: String(entry.id),
              name: entry.exercise_name,
              load: `${entry.load} kg — ${entry.reps} reps`,
            }))}
          />
        ))}
      </ScrollView>

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate("Home")}
        onGoAccount={() => navigation.navigate("Account")}
        visibleItems={["Home", "Account"]}
      />
    </SafeAreaView>
  );
}
