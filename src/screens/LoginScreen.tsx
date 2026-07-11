import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  GradientButton,
  Input,
  KeyboardAvoidingContainer,
  ScreenContainer,
} from '../components';
import { useAuth } from '../context';
import { borderRadius, colors, spacing, typography } from '../theme';

export function LoginScreen() {
  const { login } = useAuth();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    const validationErrors = login({ correo, contrasena });
    setErrors(validationErrors);
    setLoading(false);
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingContainer>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={Platform.OS === 'ios'}
        >
          <View style={styles.hero}>
            <View style={styles.heroPattern}>
              <View style={[styles.dot, styles.dotA]} />
              <View style={[styles.dot, styles.dotB]} />
              <View style={[styles.dot, styles.dotC]} />
            </View>
            <View style={styles.logoWrap}>
              <Ionicons name="checkbox-outline" size={28} color={colors.white} />
            </View>
            <Text style={styles.brand}>MisTareitas</Text>
            <Text style={styles.tagline}>Gestiona tus tareas con claridad</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Bienvenido</Text>
            <Text style={styles.formSubtitle}>
              Ingresa tus credenciales para continuar
            </Text>

            <Input
              label="Correo electrónico"
              value={correo}
              onChangeText={setCorreo}
              placeholder="usuario@idat.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.correo}
            />
            <Input
              label="Contraseña"
              value={contrasena}
              onChangeText={setContrasena}
              placeholder="••••••••"
              secureTextEntry
              error={errors.contrasena}
            />
            <GradientButton
              title="Iniciar sesión"
              onPress={handleLogin}
              loading={loading}
              style={styles.button}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingContainer>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  hero: {
    backgroundColor: colors.surfaceDark,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl + 20,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  heroPattern: {
    ...StyleSheet.absoluteFillObject,
  },
  dot: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  dotA: { width: 180, height: 180, top: -40, right: -50 },
  dotB: { width: 120, height: 120, bottom: 20, left: -30 },
  dotC: { width: 60, height: 60, top: 60, left: 40 },
  logoWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brand: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.8,
    marginBottom: spacing.xs,
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '500',
  },
  formCard: {
    marginTop: -28,
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.08,
          shadowRadius: 20,
        }
      : { elevation: 6 }),
  },
  formTitle: {
    ...typography.h2,
    fontSize: 22,
    marginBottom: spacing.xs,
  },
  formSubtitle: {
    ...typography.bodySmall,
    marginBottom: spacing.lg,
  },
  button: {
    marginTop: spacing.sm,
  },
});
