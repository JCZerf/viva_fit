import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, FlatList, Platform, Alert, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { darkTheme } from '../config/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes, NotificationBehavior } from 'expo-notifications';

const notificationHandlerObject: Notifications.NotificationHandler = {
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  } as NotificationBehavior),
};

Notifications.setNotificationHandler(notificationHandlerObject);

type RepeatType = 'Apenas uma vez' | 'Dias da semana' | 'Diariamente';

interface Reminder {
  id: string;
  time: string;
  isActive: boolean;
  repeat: RepeatType;
  notificationIds: string[]; 
}

export default function ReminderScreen() {
  const navigation = useNavigation();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [date, setDate] = useState(new Date());
  
  // CONTROLE DOS MODAIS
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showRepeatModal, setShowRepeatModal] = useState(false);
  
  // DADOS TEMPORÁRIOS DE FLUXO
  const [tempTime, setTempTime] = useState<string | null>(null);
  const [tempHours, setTempHours] = useState<number>(0);
  const [tempMinutes, setTempMinutes] = useState<number>(0);
  const [editingReminderId, setEditingReminderId] = useState<string | null>(null);

  useEffect(() => {
    async function requestPermissions() {
      const { status } = await Notifications.getPermissionsAsync();
      if (status !== 'granted') {
        await Notifications.requestPermissionsAsync();
      }
    }
    requestPermissions();
  }, []);

  const scheduleNotificationGroup = async (hours: number, minutes: number, type: RepeatType): Promise<string[]> => {
    const ids: string[] = [];
    
    const content = {
      title: "🏋️‍♂️ VivaFit: Hora do Registro!",
      body: "Não se esqueça de registrar seu peso corporal de hoje para manter o seu progresso!",
      sound: true, 
      vibrate: [0, 500, 250, 500], 
      priority: Notifications.AndroidNotificationPriority.HIGH, 
    };

    try {
      if (type === 'Apenas uma vez') {
        const id = await Notifications.scheduleNotificationAsync({
          content,
          trigger: { 
            hour: hours, 
            minute: minutes, 
            repeats: false 
          } as Notifications.CalendarTriggerInput,
        });
        ids.push(id);
      } else if (type === 'Diariamente') {
        const id = await Notifications.scheduleNotificationAsync({
          content,
          trigger: { type: SchedulableTriggerInputTypes.DAILY, hour: hours, minute: minutes },
        });
        ids.push(id);
      } else if (type === 'Dias da semana') {
        for (let weekday = 2; weekday <= 6; weekday++) {
          const id = await Notifications.scheduleNotificationAsync({
            content,
            trigger: { type: SchedulableTriggerInputTypes.WEEKLY, hour: hours, minute: minutes, weekday },
          });
          ids.push(id);
        }
      }
      return ids;
    } catch (error) {
      console.error("Erro ao agendar grupo de notificações:", error);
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
            const [h, m] = item.time.split(':').map(Number);
            newNotificationIds = await scheduleNotificationGroup(h, m, item.repeat);
          }

          return { ...item, isActive: newStatus, notificationIds: newNotificationIds };
        }
        return item;
      })
    );
    setReminders(updatedReminders);
  };

  const startAddReminder = () => {
    setEditingReminderId(null);
    setDate(new Date());
    setShowTimePicker(true);
  };

  const startEditReminder = (reminder: Reminder) => {
    setEditingReminderId(reminder.id);
    const [hours, minutes] = reminder.time.split(':').map(Number);
    const tempDate = new Date();
    tempDate.setHours(hours);
    tempDate.setMinutes(minutes);
    setDate(tempDate);
    setShowTimePicker(true);
  };

  const onChangeTime = (event: any, selectedDate?: Date) => {
    setShowTimePicker(false);
    if (selectedDate) {
      const hours = selectedDate.getHours();
      const minutes = selectedDate.getMinutes();
      const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      
      setTempTime(timeString);
      setTempHours(hours);
      setTempMinutes(minutes);
      
      setShowRepeatModal(true);
    } else {
      setEditingReminderId(null);
    }
  };

  const onSelectRepeatOption = async (selectedRepeat: RepeatType) => {
    setShowRepeatModal(false);
    if (!tempTime) return;

    const newNotificationIds = await scheduleNotificationGroup(tempHours, tempMinutes, selectedRepeat);

    if (editingReminderId) {
      const updatedReminders = await Promise.all(
        reminders.map(async (item) => {
          if (item.id === editingReminderId) {
            await cancelNotificationGroup(item.notificationIds);
            return {
              ...item,
              time: tempTime,
              isActive: true,
              repeat: selectedRepeat,
              notificationIds: newNotificationIds,
            };
          }
          return item;
        })
      );
      setReminders(updatedReminders);
      setEditingReminderId(null);
      Alert.alert("Sucesso", `Lembrete alterado para às ${tempTime} (${selectedRepeat})!`);
    } else {
      const newReminder: Reminder = {
        id: Date.now().toString(),
        time: tempTime,
        isActive: true,
        repeat: selectedRepeat,
        notificationIds: newNotificationIds,
      };
      setReminders((prev) => [...prev, newReminder]);
      Alert.alert("Sucesso", `Lembrete configurado para às ${tempTime} (${selectedRepeat})!`);
    }

    setTempTime(null);
  };

  const deleteReminder = async (id: string, notificationIds: string[]) => {
    await cancelNotificationGroup(notificationIds);
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#00FF7F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lembretes de Peso</Text>
        <View style={styles.headerSpacer} />
      </View>

      <Text style={styles.subtitle}>Configure seus alarmes para não esquecer de registrar seu peso:</Text>

      {/* LISTA DE CARDS */}
      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.reminderCard}>
            <View style={styles.infoArea}>
              <Text style={styles.reminderTime}>{item.time}</Text>
              <Text style={styles.reminderRepeat}>{item.repeat}</Text>
            </View>
            
            <View style={styles.actionArea}>
              <Switch
                trackColor={{ false: '#333', true: 'rgba(0, 255, 127, 0.3)' }}
                thumbColor={item.isActive ? '#00FF7F' : '#f4f3f4'}
                ios_backgroundColor="#333"
                onValueChange={() => toggleSwitch(item.id)}
                value={item.isActive}
              />
              
              <TouchableOpacity style={styles.editButton} onPress={() => startEditReminder(item)}>
                <Ionicons name="pencil-outline" size={20} color="#00FF7F" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteButton} onPress={() => deleteReminder(item.id, item.notificationIds)}>
                <Ionicons name="trash-outline" size={20} color="#FF4D4D" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum lembrete configurado ainda.</Text>
        }
      />

      {/* BOTÃO ADICIONAR */}
      <TouchableOpacity style={styles.addButton} onPress={startAddReminder}>
        <Ionicons name="add" size={24} color="#000" style={styles.buttonIcon} />
        <Text style={styles.addButtonText}>ADICIONAR LEMBRETE</Text>
      </TouchableOpacity>

      {/* TIMEPICKER NATIVO */}
      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          is24Hour={true}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChangeTime}
        />
      )}

      {/* MODAL DE REPETIÇÃO */}
      <Modal
        visible={showRepeatModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowRepeatModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderIndicator} />
            <Text style={styles.modalTitle}>Repita</Text>
            
            <TouchableOpacity style={styles.modalOption} onPress={() => onSelectRepeatOption('Apenas uma vez')}>
              <Text style={styles.modalOptionText}>Apenas uma vez</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalOption} onPress={() => onSelectRepeatOption('Dias da semana')}>
              <Text style={styles.modalOptionText}>Dias da semana (Seg à Sex)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalOption} onPress={() => onSelectRepeatOption('Diariamente')}>
              <Text style={styles.modalOptionText}>Diariamente</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.modalOption, styles.cancelOption]} onPress={() => setShowRepeatModal(false)}>
              <Text style={styles.cancelOptionText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkTheme.background, paddingHorizontal: 20, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  backButton: { padding: 5 },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  headerSpacer: { width: 24 },
  subtitle: { color: '#AAA', fontSize: 14, marginBottom: 25, lineHeight: 20 },
  reminderCard: {
    backgroundColor: '#1A1A1A',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 15,
  },
  infoArea: { flex: 1 },
  actionArea: { flexDirection: 'row', alignItems: 'center' },
  editButton: { marginLeft: 15, padding: 5 },
  deleteButton: { marginLeft: 10, padding: 5 },
  reminderTime: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  reminderRepeat: { color: '#00FF7F', fontSize: 12, marginTop: 4, fontWeight: '600' },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 40, fontSize: 16 },
  addButton: {
    backgroundColor: '#00FF7F',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
    borderRadius: 15,
    marginBottom: 40,
  },
  buttonIcon: { marginRight: 8 },
  addButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
  },
  modalHeaderIndicator: {
    width: 40,
    height: 5,
    backgroundColor: '#444',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2C2C2E',
    alignItems: 'center',
  },
  modalOptionText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '500',
  },
  cancelOption: {
    borderBottomWidth: 0,
    marginTop: 10,
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
  },
  cancelOptionText: {
    color: '#FF4D4D',
    fontSize: 16,
    fontWeight: 'bold',
  },
});