import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  // =========================
  // Base da tela
  // =========================

  container: {
    flex: 1,
    backgroundColor: '#0B0B0F',
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 16,
    paddingBottom: 120,
    gap: 20,
  },

  // =========================
  // Header
  // =========================

  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 12,
    letterSpacing: -1,
  },

  subtitle: {
    color: '#A1A1AA',
    fontSize: 16,
    lineHeight: 24,
  },

  // =========================
  // Seletor de planos
  // =========================

  planSelector: {
    gap: 12,
    paddingVertical: 8,
  },

  planButton: {
    backgroundColor: '#151521',
    borderWidth: 1,
    borderColor: '#2B2B40',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
  },

  planButtonActive: {
    backgroundColor: '#12F77A',
    borderColor: '#12F77A',
  },

  planButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },

  planButtonTextActive: {
    color: '#000000',
  },

  // =========================
  // Card tutorial
  // =========================

  exerciseCard: {
    backgroundColor: '#151521',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 24,
    padding: 18,
    gap: 16,
    overflow: 'hidden',
  },

  // =========================
  // Imagem exercício
  // =========================

  exerciseImage: {
    width: '100%',
    height: 220,
    tintColor: '#FFFFFF',
    marginTop: -8,
  },

  // =========================
  // Nome exercício
  // =========================

  exerciseTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 30,
  },

  // =========================
  // Labels
  // =========================

  sectionLabel: {
    color: '#A1A1AA',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // =========================
  // Badges músculos
  // =========================

  muscleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  muscleBadge: {
    backgroundColor: 'rgba(18, 247, 122, 0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },

  muscleBadgeText: {
    color: '#12F77A',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // =========================
  // Tutorial / texto
  // =========================

  description: {
    color: '#E4E4E7',
    fontSize: 16,
    lineHeight: 28,
  },

  // =========================
  // Caixa dica
  // =========================

  tipBox: {
    backgroundColor: 'rgba(18, 247, 122, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(18, 247, 122, 0.18)',
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },

  tipText: {
    color: '#D4D4D8',
    fontSize: 15,
    lineHeight: 24,
  },

  // =========================
  // Estado vazio
  // =========================

  emptyText: {
    color: '#A1A1AA',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
  },

  loadingContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
footerNote: {
  color: '#71717A',
  fontSize: 12,
  textAlign: 'center',
  marginTop: 8,
  lineHeight: 18,
},
});