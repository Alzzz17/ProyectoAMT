import { User } from '../models';

interface PresetUser extends User {
  contrasena: string;
}

export const PRESET_USERS: PresetUser[] = [
  {
    nombre: 'Alexander Auris',
    correo: 'alexander.auris@idat.com',
    contrasena: '123',
  },
  {
    nombre: 'Leonardo Pablo',
    correo: 'leonardo.pablo@idat.com',
    contrasena: '123',
  },
  {
    nombre: 'Bryan Valdiviezo',
    correo: 'bryan.valdiviezo@idat.com',
    contrasena: '123',
  },
];

export function authenticatePresetUser(
  correo: string,
  contrasena: string
): User | null {
  const match = PRESET_USERS.find(
    (user) =>
      user.correo.toLowerCase() === correo.trim().toLowerCase() &&
      user.contrasena === contrasena
  );

  if (!match) {
    return null;
  }

  return { nombre: match.nombre, correo: match.correo };
}
