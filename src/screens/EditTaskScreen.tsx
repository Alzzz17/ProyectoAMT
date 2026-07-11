import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  DateInputField,
  FormSection,
  GradientButton,
  Input,
  KeyboardAvoidingContainer,
  OptionChipGroup,
  ScreenContainer,
  SuccessToast,
} from '../components';
import { useTasks } from '../context';
import { TaskPriority, TaskStatus } from '../models';
import { HomeStackParamList } from '../navigation/types';
import { colors, spacing, typography } from '../theme';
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
        <View style={styles.notFoundWrap}>
          <Text style={styles.notFound}>Tarea no encontrada</Text>
        </View>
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
      <KeyboardAvoidingContainer withHeader>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.intro}>
            <Text style={styles.introTitle}>Editar tarea</Text>
            <Text style={styles.introText} numberOfLines={1}>
              {task.titulo}
            </Text>
          </View>

          <FormSection title="Información">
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
              error={errors.descripcion}
            />
          </FormSection>

          <FormSection title="Estado y prioridad">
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
          </FormSection>

          <FormSection title="Programación">
            <DateInputField
              label="Fecha"
              value={fecha}
              onChange={setFecha}
              error={errors.fecha}
            />
            <Input
              label="Hora"
              value={hora}
              onChangeText={setHora}
              placeholder="HH:MM"
              error={errors.hora}
            />
          </FormSection>

          <GradientButton title="Guardar cambios" onPress={handleSave} />
        </ScrollView>
      </KeyboardAvoidingContainer>
      <SuccessToast message="¡Cambios guardados!" visible={showSuccess} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  intro: {
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  introTitle: {
    ...typography.h2,
    fontSize: 22,
  },
  introText: {
    ...typography.bodySmall,
  },
  notFoundWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
