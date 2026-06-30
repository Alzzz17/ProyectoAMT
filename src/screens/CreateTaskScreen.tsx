import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  GradientButton,
  Input,
  OptionChipGroup,
  ScreenContainer,
  SuccessToast,
} from '../components';
import { useTasks } from '../context';
import { TaskFormData, TaskPriority } from '../models';
import { spacing } from '../theme';
import { formatPriority, validateTaskForm } from '../utils';

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: 'alta', label: formatPriority('alta') },
  { value: 'media', label: formatPriority('media') },
  { value: 'baja', label: formatPriority('baja') },
];

const initialForm: TaskFormData = {
  titulo: '',
  descripcion: '',
  prioridad: 'media',
  fecha: '',
  hora: '',
};

export function CreateTaskScreen() {
  const navigation = useNavigation();
  const { addTask } = useTasks();
  const [form, setForm] = useState<TaskFormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const updateField = <K extends keyof TaskFormData>(
    key: K,
    value: TaskFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCreate = () => {
    const validationErrors = validateTaskForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addTask(form);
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
            value={form.titulo}
            onChangeText={(text) => updateField('titulo', text)}
            placeholder="Ej: Entregar proyecto"
            error={errors.titulo}
          />
          <Input
            label="Descripción"
            value={form.descripcion}
            onChangeText={(text) => updateField('descripcion', text)}
            placeholder="Describe la tarea..."
            multiline
            numberOfLines={3}
            style={styles.textArea}
            error={errors.descripcion}
          />
          <OptionChipGroup
            label="Prioridad"
            options={PRIORITY_OPTIONS}
            selected={form.prioridad}
            onSelect={(value) => updateField('prioridad', value)}
          />
          <Input
            label="Fecha"
            value={form.fecha}
            onChangeText={(text) => updateField('fecha', text)}
            placeholder="DD/MM/AAAA"
            error={errors.fecha}
          />
          <Input
            label="Hora"
            value={form.hora}
            onChangeText={(text) => updateField('hora', text)}
            placeholder="HH:MM"
            error={errors.hora}
          />
          <GradientButton title="Crear tarea" onPress={handleCreate} />
        </ScrollView>
      </KeyboardAvoidingView>
      <SuccessToast message="¡Tarea creada!" visible={showSuccess} />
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
});
