import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Task } from '../models';
import { borderRadius, colors, spacing, typography } from '../theme';
import { PriorityChip } from './PriorityChip';
import { StatusChip } from './StatusChip';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {task.titulo}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {task.descripcion}
          </Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            onPress={() => onEdit(task)}
            style={({ pressed }) => [styles.actionBtn, pressed && styles.pressed]}
            hitSlop={6}
            accessibilityLabel="Editar tarea"
          >
            <Ionicons name="pencil" size={15} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => onDelete(task)}
            style={({ pressed }) => [styles.actionBtn, pressed && styles.pressed]}
            hitSlop={6}
            accessibilityLabel="Eliminar tarea"
          >
            <Ionicons name="trash-outline" size={15} color={colors.textMuted} />
          </Pressable>
        </View>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaPill}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={styles.metaText}>{task.fecha}</Text>
        </View>
        <View style={styles.metaPill}>
          <Ionicons name="time-outline" size={13} color={colors.textMuted} />
          <Text style={styles.metaText}>{task.hora}</Text>
        </View>
      </View>

      <View style={styles.chips}>
        <StatusChip status={task.estado} />
        <PriorityChip priority={task.prioridad} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    ...typography.h3,
    fontSize: 16,
    marginBottom: 4,
  },
  description: {
    ...typography.bodySmall,
    lineHeight: 19,
  },
  actions: {
    gap: spacing.xs,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.clayInset,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.clayInset,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: borderRadius.sm,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chips: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
