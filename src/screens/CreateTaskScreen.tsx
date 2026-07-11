import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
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
import { TaskFormData, TaskPriority } from '../models';
import { colors, spacing, typography } from '../theme';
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
      <KeyboardAvoidingContainer withHeader>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.intro}>
            <Text style={styles.introTitle}>Nueva tarea</Text>
            <Text style={styles.introText}>
              Completa los campos para agregar una tarea a tu lista.
            </Text>
          </View>

          <FormSection title="Información" subtitle="Título y descripción">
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
              error={errors.descripcion}
            />
          </FormSection>

          <FormSection title="Clasificación" subtitle="Nivel de prioridad">
            <OptionChipGroup
              label="Prioridad"
              options={PRIORITY_OPTIONS}
              selected={form.prioridad}
              onSelect={(value) => updateField('prioridad', value)}
            />
          </FormSection>

          <FormSection title="Programación" subtitle="Fecha y hora">
            <DateInputField
              label="Fecha"
              value={form.fecha}
              onChange={(value) => updateField('fecha', value)}
              error={errors.fecha}
            />
            <Input
              label="Hora"
              value={form.hora}
              onChangeText={(text) => updateField('hora', text)}
              placeholder="HH:MM"
              error={errors.hora}
            />
          </FormSection>

          <GradientButton title="Crear tarea" onPress={handleCreate} />
        </ScrollView>
      </KeyboardAvoidingContainer>
      <SuccessToast message="¡Tarea creada!" visible={showSuccess} />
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
    lineHeight: 20,
  },
});
