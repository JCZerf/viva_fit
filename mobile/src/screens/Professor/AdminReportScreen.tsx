import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { collection, getDocs } from "firebase/firestore";

import { DevNavBar } from "../../components";
import { useTheme } from "../../context/ThemeContext";
import { getFirebaseFirestore } from "../../integrations/firebase/firebaseApp";
import { getUserCollectionName } from "../../integrations/firebase/firebaseConfig";

interface Props {
  navigation: any;
}

export function AdminReportScreen({ navigation }: Props) {
  const { theme } = useTheme();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalWorkouts, setTotalWorkouts] = useState(0);
  const [lastUpdate, setLastUpdate] = useState("");

  const loadReport = async () => {
    try {
      const db = getFirebaseFirestore();

      const usersSnapshot = await getDocs(
        collection(db, getUserCollectionName()),
      );

      const workoutsSnapshot = await getDocs(collection(db, "workoutSessions"));

      setTotalUsers(usersSnapshot.size);
      setTotalWorkouts(workoutsSnapshot.size);

      setLastUpdate(new Date().toLocaleString("pt-BR"));
    } catch (error) {
      console.error("Erro ao carregar relatório:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      loadReport();
    }, []),
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadReport();
  };

  const styles = {
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    content: {
      padding: 20,
      paddingBottom: 120,
    },
    header: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 16,
      marginBottom: 8,
    },

    backBtn: {
      fontSize: 22,
      color: theme.primary,
    },
    title: {
      fontSize: 24,
      fontWeight: "700" as const,
      color: theme.text,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: theme.textSecondary ?? "#888",
      marginBottom: 24,
    },
    card: {
      backgroundColor: theme.surface,
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      borderLeftWidth: 5,
      borderLeftColor: theme.primary,
    },
    cardTitle: {
      fontSize: 16,
      color: theme.text,
      marginBottom: 10,
    },
    cardValue: {
      fontSize: 34,
      fontWeight: "700" as const,
      color: theme.primary,
    },
    updateText: {
      textAlign: "center" as const,
      color: theme.textSecondary ?? "#888",
      marginTop: 8,
      marginBottom: 24,
    },
    refreshButton: {
      backgroundColor: theme.primary,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center" as const,
    },
    refreshButtonText: {
      color: "#FFF",
      fontSize: 16,
      fontWeight: "600" as const,
    },
    center: {
      flex: 1,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backBtn}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Relatório Geral</Text>
          </View>

          <Text style={styles.subtitle}>
            Indicadores gerais do sistema VivaFit.
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Usuários Cadastrados</Text>

            <Text style={styles.cardValue}>{totalUsers}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Treinos Registrados</Text>

            <Text style={styles.cardValue}>{totalWorkouts}</Text>
          </View>

          <Text style={styles.updateText}>
            Última atualização: {lastUpdate}
          </Text>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={handleRefresh}
          >
            <Text style={styles.refreshButtonText}>Atualizar Relatório</Text>
          </TouchableOpacity>
        </View>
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
