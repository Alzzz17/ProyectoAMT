import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Avatar,
  GradientButton,
  ScreenContainer,
  StatCard,
} from '../components';
import { useAuth, useTasks } from '../context';
import { borderRadius, colors, spacing, typography } from '../theme';
import { getTaskStats } from '../utils';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const { tasks } = useTasks();

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);
  const completionRate = stats.total > 0
    ? Math.round((stats.completadas / stats.total) * 100)
    : 0;

  if (!user) return null;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Avatar name={user.nombre} size={72} />
          <Text style={styles.name}>{user.nombre}</Text>
          <Text style={styles.email}>{user.correo}</Text>

          <View style={styles.progressCard}>
            <View style={styles.progressInfo}>
              <Text style={styles.progressValue}>{completionRate}%</Text>
              <Text style={styles.progressLabel}>Completadas</Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[styles.progressFill, { width: `${completionRate}%` }]}
              />
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Resumen</Text>
        <View style={styles.statsRow}>
          <StatCard
            label="Total"
            value={stats.total}
            icon="layers-outline"
            color={colors.textPrimary}
          />
          <StatCard
            label="Pendientes"
            value={stats.pendientes}
            icon="time-outline"
            color={colors.textSecondary}
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            label="En progreso"
            value={stats.enProgreso}
            icon="sync-outline"
            color={colors.textSecondary}
          />
          <StatCard
            label="Completadas"
            value={stats.completadas}
            icon="checkmark-circle-outline"
            color={colors.textPrimary}
          />
        </View>

        <View style={styles.accountCard}>
          <Ionicons name="person-circle-outline" size={22} color={colors.textSecondary} />
          <View style={styles.accountInfo}>
            <Text style={styles.accountLabel}>Cuenta activa</Text>
            <Text style={styles.accountEmail}>{user.correo}</Text>
          </View>
        </View>

        <GradientButton
          title="Cerrar sesión"
          onPress={logout}
          variant="outline"
          style={styles.logoutBtn}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: spacing.xxl,
  },
  hero: {
    backgroundColor: colors.surfaceDark,
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    marginBottom: spacing.lg,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    marginTop: spacing.md,
    letterSpacing: -0.4,
  },
  email: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.55)',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  progressCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  progressInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  progressValue: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.5,
  },
  progressLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    fontWeight: '600',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 2,
  },
  sectionTitle: {
    ...typography.overline,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accountInfo: {
    flex: 1,
  },
  accountLabel: {
    ...typography.caption,
    fontWeight: '700',
    marginBottom: 2,
  },
  accountEmail: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  logoutBtn: {
    marginHorizontal: spacing.lg,
  },
});
