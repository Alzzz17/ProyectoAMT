import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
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
  ConfirmModal,
  EmptyState,
  FAB,
  FilterChips,
  ScreenContainer,
  SearchBar,
  TaskCard,
} from '../components';
import { useTasks } from '../context';
import { Task } from '../models';
import { HomeStackParamList } from '../navigation/types';
import { spacing, typography } from '../theme';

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
    filteredTasks,
    searchQuery,
    statusFilter,
    setSearchQuery,
    setStatusFilter,
    deleteTask,
  } = useTasks();

  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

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
      <View style={styles.header}>
        <Text style={styles.greeting}>Mis Tareitas</Text>
        <Text style={styles.subtitle}>
          {filteredTasks.length} tarea{filteredTasks.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <View style={styles.controls}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <FilterChips selected={statusFilter} onSelect={setStatusFilter} />
      </View>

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
                : 'Crea tu primera tarea con el botón +'
            }
            icon="list-outline"
          />
        }
      />

      <FAB onPress={() => navigation.navigate('CreateTask')} />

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
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  greeting: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  controls: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
    flexGrow: 1,
  },
});
