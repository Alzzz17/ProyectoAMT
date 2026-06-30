import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Avatar,
  GradientButton,
  ScreenContainer,
  StatCard,
} from '../components';
import { useAuth, useTasks } from '../context';
import { colors, spacing, typography } from '../theme';
import { getTaskStats } from '../utils';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const { tasks } = useTasks();

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  if (!user) return null;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Avatar name={user.nombre} size={96} />
          <Text style={styles.name}>{user.nombre}</Text>
          <Text style={styles.email}>{user.correo}</Text>
        </View>

        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.statsRow}>
          <StatCard
            label="Total"
            value={stats.total}
            icon="list"
            color={colors.primary}
          />
          <StatCard
            label="Pendientes"
            value={stats.pendientes}
            icon="time-outline"
            color={colors.status.pendiente}
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            label="En progreso"
            value={stats.enProgreso}
            icon="sync-outline"
            color={colors.status.en_progreso}
          />
          <StatCard
            label="Completadas"
            value={stats.completadas}
            icon="checkmark-circle-outline"
            color={colors.status.completada}
          />
        </View>

        <GradientButton
          title="Cerrar sesión"
          onPress={logout}
          style={styles.logoutBtn}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  name: {
    ...typography.h2,
    marginTop: spacing.md,
  },
  email: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  logoutBtn: {
    marginTop: spacing.lg,
  },
});
