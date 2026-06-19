import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DevNavBar } from "../../components";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import {
  listAcceptedStudents,
  ProfessorRequest,
} from "../../integrations/firebase/firebaseProfessorRequests";

interface Props {
  navigation: any;
}

export function ProfessorHistorySelectScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [students, setStudents] = useState<ProfessorRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await listAcceptedStudents(user.uid);
      setStudents(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 16,
      gap: 12,
    },
    backBtn: {
      fontSize: 22,
      color: theme.primary,
    },
    title: { fontSize: 20, fontWeight: "700", color: theme.text },
    card: {
      marginHorizontal: 20,
      marginBottom: 12,
      backgroundColor: theme.surface,
      borderRadius: 12,
      padding: 16,
      borderLeftWidth: 4,
      borderLeftColor: theme.primary,
    },
    name: { fontSize: 16, fontWeight: "700", color: theme.text },
    meta: { fontSize: 13, color: theme.textSecondary ?? "#888", marginTop: 4 },
    empty: {
      textAlign: "center",
      color: theme.textSecondary ?? "#888",
      marginTop: 40,
      fontSize: 15,
    },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
  });

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator color={theme.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Histórico de Treinos</Text>
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        onRefresh={load}
        refreshing={loading}
        ListEmptyComponent={
          <Text style={styles.empty}>Você ainda não tem alunos.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("StudentWorkoutHistory", {
                alunoUid: item.alunoUid,
                alunoNome: item.alunoNome,
              })
            }
          >
            <Text style={styles.name}>{item.alunoNome}</Text>
            <Text style={styles.meta}>{item.alunoEmail}</Text>
          </TouchableOpacity>
        )}
      />

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate("Home")}
        onGoAccount={() => navigation.navigate("Account")}
        visibleItems={["Home", "Account"]}
      />
    </SafeAreaView>
  );
}
