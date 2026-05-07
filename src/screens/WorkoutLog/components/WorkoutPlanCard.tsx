import React, { useState } from 'react';
import {
    LayoutAnimation,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    UIManager,
    View,
} from 'react-native';
import { borderRadius, spacing, typography } from '../../../config/styles';
import { darkTheme } from '../../../config/colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface PlanExercise {
    id: number;
    exercise_name: string;
    sets: number;
    reps: number;
}

interface WorkoutPlanCardProps {
    title: string;
    trainerName: string;
    exercises: PlanExercise[];
    selectedExercise: string | null;
    onSelectExercise: (name: string) => void;
}

export function WorkoutPlanCard({
    title,
    trainerName,
    exercises,
    selectedExercise,
    onSelectExercise,
}: WorkoutPlanCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleToggle = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsExpanded((prev) => !prev);
    };

    return (
        <View style={styles.card}>
            <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleToggle}
                style={styles.headerRow}
            >
                <View style={styles.headerContent}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>
                        {trainerName ? `Treinador: ${trainerName}` : `${exercises.length} exercícios`}
                    </Text>
                </View>
                <View style={styles.chevronBadge}>
                    <Text style={styles.chevronText}>{isExpanded ? '−' : '+'}</Text>
                </View>
            </TouchableOpacity>

            {isExpanded && (
                <View style={styles.exerciseList}>
                    <Text style={styles.listLabel}>Selecione um exercício:</Text>
                    {exercises.map((ex) => {
                        const isSelected = selectedExercise === ex.exercise_name;
                        return (
                            <TouchableOpacity
                                key={ex.id}
                                activeOpacity={0.8}
                                onPress={() => onSelectExercise(ex.exercise_name)}
                                style={[styles.exerciseRow, isSelected && styles.exerciseRowSelected]}
                            >
                                <View style={styles.exerciseInfo}>
                                    <Text style={[styles.exerciseName, isSelected && styles.exerciseNameSelected]}>
                                        {ex.exercise_name}
                                    </Text>
                                    <Text style={styles.exerciseMeta}>
                                        {ex.sets} séries × {ex.reps} reps
                                    </Text>
                                </View>
                                <View style={[styles.selectBadge, isSelected && styles.selectBadgeActive]}>
                                    <Text style={[styles.selectBadgeText, isSelected && styles.selectBadgeTextActive]}>
                                        {isSelected ? '✓' : 'Selecionar'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: darkTheme.surface,
        borderWidth: 1,
        borderColor: darkTheme.border,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        gap: spacing.md,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerContent: {
        flex: 1,
        gap: spacing.xs,
    },
    title: {
        color: darkTheme.text,
        fontSize: typography.fontSize.base,
        fontWeight: '700',
    },
    subtitle: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.sm,
    },
    chevronBadge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: darkTheme.surfaceVariant,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: spacing.md,
    },
    chevronText: {
        color: darkTheme.primary,
        fontSize: typography.fontSize.lg,
        fontWeight: '700',
        lineHeight: 20,
    },
    exerciseList: {
        gap: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: darkTheme.border,
        paddingTop: spacing.md,
    },
    listLabel: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.sm,
        fontWeight: '600',
        marginBottom: spacing.xs,
    },
    exerciseRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: darkTheme.surfaceVariant,
        borderWidth: 1,
        borderColor: darkTheme.border,
        borderRadius: borderRadius.md,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
    },
    exerciseRowSelected: {
        borderColor: darkTheme.primary,
        backgroundColor: `${darkTheme.primary}18`,
    },
    exerciseInfo: {
        flex: 1,
        gap: 2,
    },
    exerciseName: {
        color: darkTheme.text,
        fontSize: typography.fontSize.sm,
        fontWeight: '600',
    },
    exerciseNameSelected: {
        color: darkTheme.primary,
    },
    exerciseMeta: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.xs,
    },
    selectBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: darkTheme.border,
        backgroundColor: darkTheme.surface,
        marginLeft: spacing.sm,
    },
    selectBadgeActive: {
        borderColor: darkTheme.primary,
        backgroundColor: darkTheme.primary,
    },
    selectBadgeText: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.xs,
        fontWeight: '700',
    },
    selectBadgeTextActive: {
        color: darkTheme.textInverse,
    },
});
