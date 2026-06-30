import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import {
  GradientButton,
  Input,
  OptionChipGroup,
  ScreenContainer,
  SuccessToast,
} from '../components';
import { useTasks } from '../context';
import { TaskPriority, TaskStatus } from '../models';
import { HomeStackParamList } from '../navigation/types';
import { colors, spacing } from '../theme';
import { formatPriority, formatStatus, validateTaskForm } from '../utils';

type EditRoute = RouteProp<HomeStackParamList, 'EditTask'>;

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: 'alta', label: formatPriority('alta') },
  { value: 'media', label: formatPriority('media') },
  { value: 'baja', label: formatPriority('baja') },
];

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'pendiente', label: formatStatus('pendiente') },
  { value: 'en_progreso', label: formatStatus('en_progreso') },
  { value: 'completada', label: formatStatus('completada') },
];

export function EditTaskScreen() {
  const navigation = useNavigation();
  const route = useRoute<EditRoute>();
  const { getTaskById, updateTask } = useTasks();

  const task = getTaskById(route.params.taskId);

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [prioridad, setPrioridad] = useState<TaskPriority>('media');
  const [estado, setEstado] = useState<TaskStatus>('pendiente');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (task) {
      setTitulo(task.titulo);
      setDescripcion(task.descripcion);
      setPrioridad(task.prioridad);
      setEstado(task.estado);
      setFecha(task.fecha);
      setHora(task.hora);
    }
  }, [task]);

  if (!task) {
    return (
      <ScreenContainer>
        <Text style={styles.notFound}>Tarea no encontrada</Text>
      </ScreenContainer>
    );
  }

  const handleSave = () => {
    const validationErrors = validateTaskForm({
      titulo,
      descripcion,
      prioridad,
      fecha,
      hora,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    updateTask(task.id, {
      titulo,
      descripcion,
      prioridad,
      estado,
      fecha,
      hora,
    });

    setShowSuccess(true);
    setTimeout(() => {
      navigation.goBack();
    }, 800);
  };

  return (
    <ScreenContainer edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Input
            label="Título"
            value={titulo}
            onChangeText={setTitulo}
            error={errors.titulo}
          />
          <Input
            label="Descripción"
            value={descripcion}
            onChangeText={setDescripcion}
            multiline
            numberOfLines={3}
            style={styles.textArea}
            error={errors.descripcion}
          />
          <OptionChipGroup
            label="Prioridad"
            options={PRIORITY_OPTIONS}
            selected={prioridad}
            onSelect={setPrioridad}
          />
          <OptionChipGroup
            label="Estado"
            options={STATUS_OPTIONS}
            selected={estado}
            onSelect={setEstado}
          />
          <Input
            label="Fecha"
            value={fecha}
            onChangeText={setFecha}
            placeholder="DD/MM/AAAA"
            error={errors.fecha}
          />
          <Input
            label="Hora"
            value={hora}
            onChangeText={setHora}
            placeholder="HH:MM"
            error={errors.hora}
          />
          <GradientButton title="Guardar cambios" onPress={handleSave} />
        </ScrollView>
      </KeyboardAvoidingView>
      <SuccessToast message="¡Cambios guardados!" visible={showSuccess} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  notFound: {
    textAlign: 'center',
    marginTop: spacing.xl,
    color: colors.textSecondary,
    fontSize: 16,
  },
});
