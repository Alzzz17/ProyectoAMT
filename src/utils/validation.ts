import { TaskFormData } from '../models';

export interface FieldErrors {
  [key: string]: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{2}\/\d{2}\/\d{4}$/;
const TIME_REGEX = /^\d{2}:\d{2}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateLogin(
  correo: string,
  contrasena: string
): FieldErrors {
  const errors: FieldErrors = {};

  if (!correo.trim()) {
    errors.correo = 'El correo es obligatorio';
  } else if (!isValidEmail(correo)) {
    errors.correo = 'Ingresa un correo válido';
  }

  if (!contrasena.trim()) {
    errors.contrasena = 'La contraseña es obligatoria';
  }

  return errors;
}

export function validateTaskForm(data: TaskFormData): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.titulo.trim()) {
    errors.titulo = 'El título es obligatorio';
  }

  if (!data.descripcion.trim()) {
    errors.descripcion = 'La descripción es obligatoria';
  }

  if (!data.fecha.trim()) {
    errors.fecha = 'La fecha es obligatoria';
  } else if (!DATE_REGEX.test(data.fecha.trim())) {
    errors.fecha = 'Formato: DD/MM/AAAA';
  }

  if (!data.hora.trim()) {
    errors.hora = 'La hora es obligatoria';
  } else if (!TIME_REGEX.test(data.hora.trim())) {
    errors.hora = 'Formato: HH:MM';
  }

  return errors;
}
