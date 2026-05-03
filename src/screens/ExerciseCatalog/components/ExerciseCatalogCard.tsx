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

interface MuscleGroup {
    muscleGroup: string; // Grupo muscular alvo, ex: "Peito".
}

interface ExerciseDetail {
    id: string; // ID unico para cada exercicio, usado como key na lista.
    muscleGroup: MuscleGroup[]; // Grupo muscular alvo, ex: "Peito".
    description: string; // Descricao do exercicio, ex: "Deitado em um banco, empurre a barra para cima...".
}

// Etapa 1 (dados): contrato de entrada do componente.
interface ExerciseDetailCardProps {
    title: string; // Titulo do exercicio. Supino reto
    exercises: ExerciseDetail[]; // Lista de exercicios registrados no treino.
}

export function ExerciseDetailCard({
    title,
    exercises,
}: ExerciseDetailCardProps) {
    // Etapa 2 (estado): controla se o card esta fechado (false) ou expandido (true).
    const [isExpanded, setIsExpanded] = useState(false);

    // Etapa 3 (interacao): ao clicar, anima e alterna o estado do card.
    const handleToggleExpand = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsExpanded((prev) => !prev);
    };

    return (
        // Etapa 4 (UI base): area clicavel que dispara a interacao de expandir/recolher.
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleToggleExpand}
            style={styles.card}
        >
            {/* Etapa 4.1 (UI fechada): sempre visivel com titulo e resumo rapido. */}
            <View style={styles.headerRow}>
                <View style={styles.headerContent}>
                    <Text style={styles.title}>{title}</Text>
                </View>

                <View style={styles.chevronBadge}>
                    <Text style={styles.chevronText}>{isExpanded ? '-' : '+'}</Text>
                </View>
            </View>

            {/* Etapa 4.2 (UI condicional): detalhe so aparece quando isExpanded for true. */}
            {isExpanded ? (
                <View style={styles.detailsSection}>
                    {/* Grupo muscular em lista de chips para suportar multiplos grupamentos */}
                    {exercises.map((exercise) => (
                        <View key={exercise.id} style={styles.metaSection}>
                            <Text style={styles.metaLabel}>Grupo Muscular</Text>
                            <View style={styles.muscleChipList}>
                                {exercise.muscleGroup.map((muscle) => (
                                    <View key={muscle.muscleGroup} style={styles.muscleChip}>
                                        <Text style={styles.muscleBadgeText}>{muscle.muscleGroup}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    ))}

                    {/* Descricao com rótulo proprio */}
                    {exercises.map((exercise) => (
                        <View key={exercise.id} style={styles.descriptionBlock}>
                            <Text style={styles.metaLabel}>Descrição</Text>
                            <Text style={styles.exerciseDescription}>{exercise.description}</Text>
                        </View>
                    ))}
                </View>
            ) : null}
        </TouchableOpacity>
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
        gap: spacing.md,
    },
    headerContent: {
        flex: 1,
        gap: spacing.xs,
    },
    title: {
        color: darkTheme.text,
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
    },
    subtitle: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.sm,
    },
    chevronBadge: {
        width: 32,
        height: 32,
        borderRadius: borderRadius.full,
        backgroundColor: darkTheme.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    chevronText: {
        color: darkTheme.textInverse,
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        lineHeight: typography.fontSize.xl,
    },
    detailsSection: {
        borderTopWidth: 1,
        borderTopColor: darkTheme.divider,
        paddingTop: spacing.md,
        gap: spacing.sm,
    },
    metaSection: {
        gap: spacing.sm,
    },
    metaLabel: {
        color: darkTheme.textSecondary,
        fontSize: typography.fontSize.sm,
    },
    muscleChipList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    muscleChip: {
        backgroundColor: 'rgba(18, 247, 122, 0.12)',
        borderRadius: borderRadius.full,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
    },
    muscleBadgeText: {
        color: darkTheme.primary,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.bold,
    },
    descriptionBlock: {
        gap: spacing.xs,
    },
    metaValue: {
        color: darkTheme.secondary,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.semibold,
    },
    sectionTitle: {
        color: darkTheme.text,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        marginTop: spacing.xs,
    },
    exerciseRow: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        backgroundColor: darkTheme.surfaceVariant,
        borderRadius: borderRadius.lg,
        gap: spacing.sm,
    },
    exerciseName: {
        flex: 1,
        color: darkTheme.text,
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
    },
    exerciseLoad: {
		color: darkTheme.primary,
		fontSize: typography.fontSize.sm,
		fontWeight: typography.fontWeight.bold,
	},
    exerciseDescription: {
        color: darkTheme.text,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.regular,
        lineHeight: 20,
    },
});
