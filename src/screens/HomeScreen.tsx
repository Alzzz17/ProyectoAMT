import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  LayoutAnimation,
  Platform,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';

import {
  AddTaskButton,
  ConfirmModal,
  EmptyState,
  FilterChips,
  ScreenContainer,
  SearchBar,
  TaskCard,
} from '../components';
import { useTasks } from '../context';
import { Task } from '../models';
import { HomeStackParamList } from '../navigation/types';
import { borderRadius, colors, spacing, typography } from '../theme';
import { getTaskStats } from '../utils';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const {
    tasks,
    filteredTasks,
    searchQuery,
    statusFilter,
    setSearchQuery,
    setStatusFilter,
    deleteTask,
  } = useTasks();

  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  const handleEdit = useCallback(
    (task: Task) => {
      navigation.navigate('EditTask', { taskId: task.id });
    },
    [navigation]
  );

  const handleDelete = useCallback((task: Task) => {
    setTaskToDelete(task);
  }, []);

  const confirmDelete = useCallback(() => {
    if (!taskToDelete) return;

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    deleteTask(taskToDelete.id);
    setTaskToDelete(null);
  }, [taskToDelete, deleteTask]);

  const renderItem = useCallback(
    ({ item }: { item: Task }) => (
      <TaskCard task={item} onEdit={handleEdit} onDelete={handleDelete} />
    ),
    [handleEdit, handleDelete]
  );

  const keyExtractor = useCallback((item: Task) => item.id, []);

  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.overline}>Panel</Text>
            <Text style={styles.greeting}>Mis Tareitas</Text>
          </View>
          <AddTaskButton onPress={() => navigation.navigate('CreateTask')} />
        </View>
        <Text style={styles.heroSubtitle}>
          {filteredTasks.length} de {stats.total} tareas visibles
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>{stats.pendientes}</Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>{stats.enProgreso}</Text>
            <Text style={styles.statLabel}>En curso</Text>
          </View>
          <View style={[styles.statPill, styles.statPillActive]}>
            <Text style={[styles.statValue, styles.statValueActive]}>
              {stats.completadas}
            </Text>
            <Text style={[styles.statLabel, styles.statLabelActive]}>Listas</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.searchCard}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          <FilterChips selected={statusFilter} onSelect={setStatusFilter} />
        </View>

        <Text style={styles.listTitle}>Tus tareas</Text>

        <FlatList
          data={filteredTasks}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              title="Sin tareas"
              message={
                searchQuery || statusFilter !== 'todas'
                  ? 'No se encontraron tareas con los filtros actuales'
                  : 'Pulsa + para crear tu primera tarea'
              }
              icon="layers-outline"
            />
          }
        />
      </View>

      <ConfirmModal
        visible={taskToDelete !== null}
        title="Eliminar tarea"
        message={
          taskToDelete
            ? `¿Estás seguro de eliminar "${taskToDelete.titulo}"?`
            : ''
        }
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.surfaceDark,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  overline: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 4,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.55)',
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statPill: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statPillActive: {
    backgroundColor: colors.white,
    borderColor: colors.white,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.5,
  },
  statValueActive: {
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.55)',
    marginTop: 2,
  },
  statLabelActive: {
    color: colors.textSecondary,
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  searchCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
        }
      : { elevation: 2 }),
  },
  listTitle: {
    ...typography.overline,
    marginBottom: spacing.sm,
  },
  list: {
    paddingBottom: 110,
    flexGrow: 1,
  },
});
