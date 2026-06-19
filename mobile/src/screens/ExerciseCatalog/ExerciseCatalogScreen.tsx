import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DevNavBar, PrimaryButton } from "../../components";
import { createExerciseCatalogStyles } from "./styles";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { ExerciseDetailCard } from "./components/ExerciseCatalogCard";
import {
  createExercise,
  deleteExercise,
  Exercise,
  listExercisesWithMuscles,
  updateExercise,
} from "../../database/repositories/exerciseRepository";

interface ExerciseCatalogScreenProps {
  navigation: any;
}

export function ExerciseCatalogScreen({
  navigation,
}: ExerciseCatalogScreenProps) {
  const { user } = useAuth();
  const { theme, isDarkMode } = useTheme();
  const styles = createExerciseCatalogStyles(theme, isDarkMode);
  const isProfessor = user?.role === "PROFESSOR";

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [exerciseName, setExerciseName] = useState("");
  const [exerciseDescription, setExerciseDescription] = useState("");
  const [exerciseMuscles, setExerciseMuscles] = useState("");
  const [saving, setSaving] = useState(false);

  const loadExercises = () => {
    setLoading(true);
    listExercisesWithMuscles()
      .then(setExercises)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadExercises();
  }, []);

  const handleAddExercise = () => {
    setEditingExercise(null);
    setExerciseName("");
    setExerciseDescription("");
    setExerciseMuscles("");
    setIsFormModalVisible(true);
  };

  const handleEdit = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setExerciseName(exercise.name);
    setExerciseDescription(exercise.description);
    setExerciseMuscles(exercise.muscleGroups.join(", "));
    setIsFormModalVisible(true);
  };

  const handleCloseModal = () => {
    setEditingExercise(null);
    setIsFormModalVisible(false);
    setSaving(false);
  };

  const handleSave = async () => {
    if (!exerciseName.trim() || !exerciseDescription.trim()) return;

    const muscles = exerciseMuscles
      .split(",")
      .map((muscle) => muscle.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      if (editingExercise) {
        await updateExercise(
          editingExercise.id,
          exerciseName.trim(),
          exerciseDescription.trim(),
          muscles,
        );
      } else {
        await createExercise(
          exerciseName.trim(),
          exerciseDescription.trim(),
          muscles,
        );
      }

      handleCloseModal();
      loadExercises();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteExercise(id);
    loadExercises();
  };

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

          <Text style={styles.title}>Catálogo de Exercícios</Text>
        </View>

        <Text style={styles.subtitle}>
          Toque no card para expandir e ver os detalhes do exercício.
        </Text>

        {loading && (
          <View style={{ paddingTop: 32, alignItems: "center" }}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        )}

        {!loading && exercises.length === 0 && (
          <Text style={styles.subtitle}>Nenhum exercício encontrado.</Text>
        )}

        {exercises.map((exercise) => (
          <ExerciseDetailCard
            key={exercise.id}
            title={exercise.name}
            exercises={[
              {
                id: String(exercise.id),
                muscleGroup: exercise.muscleGroups.map((muscleGroup) => ({
                  muscleGroup,
                })),
                description: exercise.description,
              },
            ]}
            onEdit={isProfessor ? () => handleEdit(exercise) : undefined}
            onDelete={isProfessor ? () => handleDelete(exercise.id) : undefined}
          />
        ))}
      </ScrollView>

      <Modal
        visible={isFormModalVisible}
        transparent
        animationType="slide"
        onRequestClose={handleCloseModal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.overlay}>
              <View style={styles.sheet}>
                <Text style={styles.modalTitle}>
                  {editingExercise ? "Editar Exercício" : "Adicionar Exercício"}
                </Text>

                <Text style={styles.label}>Nome</Text>
                <TextInput
                  style={styles.input}
                  value={exerciseName}
                  onChangeText={setExerciseName}
                  placeholder="Nome do exercício"
                  placeholderTextColor={theme.placeholder}
                />

                <Text style={styles.label}>Grupos Musculares</Text>
                <TextInput
                  style={styles.input}
                  value={exerciseMuscles}
                  onChangeText={setExerciseMuscles}
                  placeholder="Ex: Peito, Tríceps"
                  placeholderTextColor={theme.placeholder}
                />
                <Text style={styles.hint}>
                  Separe múltiplos grupos por vírgula.
                </Text>

                <Text style={styles.label}>Descrição</Text>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  value={exerciseDescription}
                  onChangeText={setExerciseDescription}
                  placeholder="Descrição do exercício"
                  placeholderTextColor={theme.placeholder}
                  multiline
                  numberOfLines={4}
                />

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={handleCloseModal}
                  >
                    <Text style={styles.cancelText}>Cancelar</Text>
                  </TouchableOpacity>
                  <PrimaryButton
                    label="Salvar"
                    onPress={handleSave}
                    loading={saving}
                    disabled={
                      !exerciseName.trim() || !exerciseDescription.trim()
                    }
                    style={{ flex: 1 }}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </Modal>

      {isProfessor && (
        <View style={styles.footerAction}>
          <PrimaryButton
            label="Adicionar exercício"
            onPress={handleAddExercise}
          />
        </View>
      )}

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
      />
    </SafeAreaView>
  );
}
