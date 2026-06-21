import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  FlatList,
  Platform,
  Modal,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Notifications from "expo-notifications";
import { SchedulableTriggerInputTypes } from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DevNavBar } from "../../components";

type RepeatType = "Apenas uma vez" | "Dias da semana" | "Diariamente";

interface Reminder {
  id: string;
  time: string;
  isActive: boolean;
  repeat: RepeatType;
  notificationIds: string[];
}

export default function ReminderManagementScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme, isDarkMode } = useTheme();
  const styles = createStyles(theme, isDarkMode);

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [date, setDate] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showRepeatModal, setShowRepeatModal] = useState(false);

  const [tempTime, setTempTime] = useState<string | null>(null);
  const [tempHours, setTempHours] = useState<number>(0);
  const [tempMinutes, setTempMinutes] = useState<number>(0);

  const [editingReminderId, setEditingReminderId] = useState<string | null>(
    null,
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const init = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        console.warn("Permissão de notificação negada.");
      }

      try {
        const jsonValue = await AsyncStorage.getItem("@vivafit_reminders");
        if (jsonValue != null) {
          setReminders(JSON.parse(jsonValue));
        }
      } catch (error) {
        console.error("Erro ao ler dados do AsyncStorage:", error);
      }
    };
    init();
  }, []);

  const scheduleNotificationGroup = async (
    hours: number,
    minutes: number,
    type: string,
  ): Promise<string[]> => {
    const ids: string[] = [];
    const content = {
      title: "🏋️‍♂️ VivaFit: Hora do Registro!",
      body: "Não se esqueça de registrar seu peso corporal de hoje para manter o seu progresso!",
      sound: true,
      vibrate: [0, 500, 250, 500],
      priority: Notifications.AndroidNotificationPriority.HIGH,
    };

    const codeType = type.startsWith("Dias da semana")
      ? "Dias da semana"
      : type;

    try {
      if (codeType === "Apenas uma vez") {
        const triggerDate = new Date();
        triggerDate.setHours(hours, minutes, 0, 0);
        if (triggerDate <= new Date()) {
          triggerDate.setDate(triggerDate.getDate() + 1);
        }
        const id = await Notifications.scheduleNotificationAsync({
          content,
          trigger: {
            type: SchedulableTriggerInputTypes.DATE,
            date: triggerDate,
          },
        });
        ids.push(id);
      } else if (codeType === "Diariamente") {
        const id = await Notifications.scheduleNotificationAsync({
          content,
          trigger: {
            type: SchedulableTriggerInputTypes.DAILY,
            hour: hours,
            minute: minutes,
          },
        });
        ids.push(id);
      } else if (codeType === "Dias da semana") {
        for (let weekday = 2; weekday <= 6; weekday++) {
          const id = await Notifications.scheduleNotificationAsync({
            content,
            trigger: {
              type: SchedulableTriggerInputTypes.WEEKLY,
              hour: hours,
              minute: minutes,
              weekday,
            },
          });
          ids.push(id);
        }
      }
      return ids;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const cancelNotificationGroup = async (ids: string[]) => {
    for (const id of ids) {
      if (id) await Notifications.cancelScheduledNotificationAsync(id);
    }
  };

  const toggleSwitch = async (id: string) => {
    const updatedReminders = await Promise.all(
      reminders.map(async (item) => {
        if (item.id === id) {
          const newStatus = !item.isActive;
          let newNotificationIds = item.notificationIds;
          if (!newStatus && item.notificationIds.length > 0) {
            await cancelNotificationGroup(item.notificationIds);
            newNotificationIds = [];
          } else if (newStatus) {
            const [h, m] = item.time.split(":").map(Number);
            newNotificationIds = await scheduleNotificationGroup(
              h,
              m,
              item.repeat,
            );
          }
          return {
            ...item,
            isActive: newStatus,
            notificationIds: newNotificationIds,
          };
        }
        return item;
      }),
    );
    setReminders(updatedReminders);

    try {
      await AsyncStorage.setItem(
        "@vivafit_reminders",
        JSON.stringify(updatedReminders),
      );
    } catch (error) {
      console.error("Erro ao persistir alteração do Switch:", error);
    }
  };

  const startEditReminder = (reminder: Reminder) => {
    setEditingReminderId(reminder.id);
    const [hours, minutes] = reminder.time.split(":").map(Number);
    const tempDate = new Date();
    tempDate.setHours(hours);
    tempDate.setMinutes(minutes);
    setDate(tempDate);
    setShowTimePicker(true);
  };

  const deleteReminder = async (id: string, notificationIds: string[]) => {
    await cancelNotificationGroup(notificationIds);
    const filteredReminders = reminders.filter((item) => item.id !== id);
    setReminders(filteredReminders);

    try {
      await AsyncStorage.setItem(
        "@vivafit_reminders",
        JSON.stringify(filteredReminders),
      );
    } catch (error) {
      console.error("Erro ao persistir exclusão do lembrete:", error);
    }
  };

  const onSelectRepeatOption = async (selectedOption: string) => {
    setShowRepeatModal(false);
    if (!tempTime) return;

    const baseRepeat: RepeatType = selectedOption.includes("Dias da semana")
      ? "Dias da semana"
      : (selectedOption as RepeatType);

    const newNotificationIds = await scheduleNotificationGroup(
      tempHours,
      tempMinutes,
      baseRepeat,
    );
    const displayLabel = "Dias da Semana (Seg. à Sexta)";
    let finalReminders: Reminder[] = [];

    if (editingReminderId) {
      finalReminders = await Promise.all(
        reminders.map(async (item) => {
          if (item.id === editingReminderId) {
            await cancelNotificationGroup(item.notificationIds);
            return {
              ...item,
              time: tempTime,
              isActive: true,
              repeat: baseRepeat,
              notificationIds: newNotificationIds,
            };
          }
          return item;
        }),
      );
      setReminders(finalReminders);
      setEditingReminderId(null);

      setTimeout(() => {
        const txt = baseRepeat === "Dias da semana" ? displayLabel : baseRepeat;
        setSuccessMessage(`Lembrete alterado para às ${tempTime} (${txt})!`);
        setShowSuccessModal(true);
      }, 350);
    } else {
      const newReminder: Reminder = {
        id: Date.now().toString(),
        time: tempTime,
        isActive: true,
        repeat: baseRepeat,
        notificationIds: newNotificationIds,
      };
      finalReminders = [...reminders, newReminder];
      setReminders(finalReminders);

      setTimeout(() => {
        const txt = baseRepeat === "Dias da semana" ? displayLabel : baseRepeat;
        setSuccessMessage(`Lembrete configurado para às ${tempTime} (${txt})!`);
        setShowSuccessModal(true);
      }, 350);
    }

    try {
      await AsyncStorage.setItem(
        "@vivafit_reminders",
        JSON.stringify(finalReminders),
      );
    } catch (error) {
      console.error("Erro ao persistir criação/edição do lembrete:", error);
    }

    setTempTime(null);
  };

  return (
    <View style={styles.container}>
      {/* CABEÇALHO COM BOTÃO VOLTAR */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lembretes de Peso</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.subtitle}>
        Configure seus alarmes para não esquecer de registrar seu peso:
      </Text>

      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.reminderCard}>
            <View style={styles.infoArea}>
              <Text style={styles.reminderTime}>{item.time}</Text>
              <Text style={styles.reminderRepeat}>
                {item.repeat === "Dias da semana"
                  ? "Dias da Semana (Seg. à Sexta)"
                  : item.repeat}
              </Text>
            </View>

            <View style={styles.actionArea}>
              <Switch
                trackColor={{ false: "#333", true: "rgba(0, 255, 127, 0.3)" }}
                thumbColor={item.isActive ? theme.primary : "#f4f3f4"}
                onValueChange={() => toggleSwitch(item.id)}
                value={item.isActive}
              />

              <TouchableOpacity
                style={styles.editButton}
                onPress={() => startEditReminder(item)}
              >
                <Ionicons
                  name="pencil-outline"
                  size={20}
                  color={theme.primary}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteReminder(item.id, item.notificationIds)}
              >
                <Ionicons name="trash-outline" size={20} color="#FF4D4D" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          setEditingReminderId(null);
          setShowTimePicker(true);
        }}
      >
        <Ionicons name="add" size={20} color={theme.textInverse} />
        <Text style={styles.addButtonText}> ADICIONAR LEMBRETE</Text>
      </TouchableOpacity>

      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          is24Hour={true}
          display="spinner"
          themeVariant="dark"
          onChange={(e, d) => {
            setShowTimePicker(false);
            if (d) {
              const timeStr = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
              setTempTime(timeStr);
              setTempHours(d.getHours());
              setTempMinutes(d.getMinutes());
              setShowRepeatModal(true);
            }
          }}
        />
      )}

      {/* MODAL DE REPETIÇÃO */}
      <Modal visible={showRepeatModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Repetir</Text>
            {[
              "Apenas uma vez",
              "Dias da semana (Seg. à Sex.)",
              "Diariamente",
            ].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.modalOption}
                onPress={() => onSelectRepeatOption(opt)}
              >
                <Text style={styles.modalOptionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* MODAL DE SUCESSO CUSTOMIZADO DO VIVAFIT */}
      <Modal visible={showSuccessModal} transparent animationType="fade">
        <View style={styles.successModalOverlay}>
          <View style={styles.successModalContent}>
            <Ionicons
              name="checkmark-circle-outline"
              size={60}
              color={theme.primary}
              style={{ marginBottom: 10 }}
            />
            <Text style={styles.successModalTitle}>Sucesso</Text>
            <Text style={styles.successModalMessage}>{successMessage}</Text>

            <TouchableOpacity
              style={styles.modalSuccessButton}
              onPress={() => setShowSuccessModal(false)}
            >
              <Text style={styles.modalSuccessButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* BARRA DE NAVEGAÇÃO FLUTUANTE INFERIOR */}
      <View style={styles.navBarFloatingContainer}>
        <DevNavBar
          activeRoute="Home"
          onGoHome={() => navigation.navigate("Home")}
          onGoTrainingPlan={() =>
            navigation.navigate(
              user?.role === "ADMIN" ? "TrainingPlanAdmin" : "TrainingPlanUser",
            )
          }
          onGoWorkoutLog={() => navigation.navigate("WorkoutLog")}
          onGoAccount={() => navigation.navigate("Account")}
        />
      </View>
    </View>
  );
}

function createStyles(theme: any, isDarkMode: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      paddingHorizontal: 20,
      paddingTop: 50,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    headerTitle: { color: theme.text, fontSize: 22, fontWeight: "bold" },
    subtitle: { color: theme.textSecondary, fontSize: 14, marginBottom: 25 },
    scrollContent: { paddingBottom: 100 },
    reminderCard: {
      backgroundColor: theme.surface,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 20,
      borderRadius: 18,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: theme.border,
    },
    backBtn: {
      fontSize: 22,
      color: theme.primary,
    },
    infoArea: { flex: 1 },
    actionArea: { flexDirection: "row", alignItems: "center" },
    editButton: { marginLeft: 15, padding: 5 },
    deleteButton: { marginLeft: 10, padding: 5 },

    reminderTime: { color: theme.text, fontSize: 32, fontWeight: "bold" },
    reminderRepeat: {
      color: theme.primary,
      fontSize: 12,
      marginTop: 4,
      fontWeight: "600",
    },
    addButton: {
      backgroundColor: theme.primary,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      padding: 16,
      borderRadius: 15,
      marginBottom: 120,
    },
    addButtonText: { color: theme.textInverse, fontWeight: "bold" },
    navBarFloatingContainer: {
      position: "absolute",
      bottom: 20,
      left: 20,
      right: 20,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "flex-end",
    },
    modalContent: {
      backgroundColor: theme.surface,
      padding: 25,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
    modalTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 15,
      textAlign: "center",
    },
    modalOption: {
      paddingVertical: 15,
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    modalOptionText: { color: theme.text, fontSize: 16 },

    // ESTILOS DO ALERTA DE SUCESSO DO VIVAFIT
    successModalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.75)",
      justifyContent: "center",
      alignItems: "center",
    },
    successModalContent: {
      backgroundColor: theme.surface,
      width: "80%",
      padding: 25,
      borderRadius: 22,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.border,
    },
    successModalTitle: {
      color: theme.primary,
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 10,
    },
    successModalMessage: {
      color: theme.text,
      fontSize: 15,
      textAlign: "center",
      marginBottom: 20,
      lineHeight: 22,
    },
    modalSuccessButton: {
      backgroundColor: theme.primary,
      width: "100%",
      paddingVertical: 14,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    modalSuccessButtonText: {
      color: theme.textInverse,
      fontWeight: "bold",
      fontSize: 16,
    },
  });
}
