# MisTareitas

Aplicación móvil de gestión de tareas desarrollada con React Native y Expo.

---

## Integrantes del equipo

| Nombre | Correo |
|--------|--------|
| Alexander Auris | alexander.auris@idat.com |
| Leonardo Pablo | leonardo.pablo@idat.com |
| Bryan Valdiviezo | bryan.valdiviezo@idat.com |

---

## Descripción de la app

**MisTareitas** es una aplicación móvil que permite a los usuarios organizar y administrar sus tareas diarias de forma sencilla. La app incluye autenticación de usuario, un panel principal con estadísticas en tiempo real, y operaciones completas de **CRUD** (Crear, Leer, Actualizar y Eliminar) sobre las tareas.

### Funcionalidades principales

- **Inicio de sesión** con credenciales predefinidas.
- **Panel de inicio** con contadores de tareas pendientes, en curso y completadas.
- **Búsqueda** de tareas por título o descripción.
- **Filtros** por estado: Todas, Pendiente, En progreso y Completada.
- **Crear tareas** con título, descripción, prioridad (alta, media, baja), fecha y hora.
- **Editar tareas** incluyendo cambio de estado y prioridad.
- **Eliminar tareas** con confirmación previa.
- **Perfil de usuario** con resumen de progreso y opción de cerrar sesión.

Los datos se gestionan en memoria mediante React Context y `useReducer` (no requiere backend ni base de datos).

---

## Tecnologías utilizadas

| Tecnología | Versión / Uso |
|------------|---------------|
| [React Native](https://reactnative.dev/) | 0.81.5 |
| [Expo](https://expo.dev/) | ~54.0 |
| [React](https://react.dev/) | 19.1.0 |
| [TypeScript](https://www.typescriptlang.org/) | ~5.9 |
| [React Navigation](https://reactnavigation.org/) | Native Stack + Bottom Tabs |
| [Expo Vector Icons](https://icons.expo.fyi/) | Iconografía (Ionicons) |
| [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) | Botones y estilos visuales |

---

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado lo siguiente:

### Obligatorios

- **[Node.js](https://nodejs.org/)** (versión LTS recomendada, v18 o superior)
- **npm** (incluido con Node.js)
- **[Expo CLI](https://docs.expo.dev/get-started/installation/)** (se invoca con `npx expo`, no es necesario instalarlo globalmente)

### Para ejecutar en Android

- **[JDK 17](https://www.oracle.com/java/technologies/downloads/)** (Java Development Kit)
- **[Android Studio](https://developer.android.com/studio)** con Android SDK configurado
- Emulador Android configurado **o** dispositivo físico con **[Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)** instalado

### Para ejecutar en iOS

- **macOS** con **[Xcode](https://developer.apple.com/xcode/)** instalado (simulador iOS)
- **o** dispositivo físico con **[Expo Go](https://apps.apple.com/app/expo-go/id982107779)** instalado

### Opcional

- **[Git](https://git-scm.com/)** para clonar el repositorio

---

## Repositorio

Clona el proyecto con el siguiente comando:

```bash
git clone https://github.com/Alzzz17/ProyectoAMT.git
cd ProyectoAMT
```

> Si el directorio del proyecto se llama `Tareitas`, entra con `cd Tareitas` según corresponda.

---

## Instalación de dependencias

Dentro de la carpeta del proyecto, ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias definidas en `package.json`.

---

## Ejecución del proyecto

### Iniciar el servidor de desarrollo

```bash
npm start
```

o equivalente:

```bash
npx expo start
```

Se abrirá **Expo Dev Tools** en la terminal. Desde ahí puedes elegir la plataforma de destino.

### Android

```bash
npm run android
```

Abre la app en un emulador Android o en un dispositivo conectado. También puedes escanear el código QR con **Expo Go** desde la terminal.

### iOS

```bash
npm run ios
```

Abre la app en el simulador de iOS (requiere macOS y Xcode). En dispositivo físico, escanea el QR con **Expo Go**.

### Web (opcional)

```bash
npm run web
```

---

## Credenciales de acceso

Usa cualquiera de las siguientes cuentas para iniciar sesión:

| Correo | Contraseña |
|--------|------------|
| `alexander.auris@idat.com` | `123` |
| `leonardo.pablo@idat.com` | `123` |
| `bryan.valdiviezo@idat.com` | `123` |

---

## Cómo probar el flujo CRUD

Sigue estos pasos para verificar el funcionamiento completo de la aplicación:

### 1. Iniciar sesión (autenticación)

1. Ejecuta la app (`npm start` y luego Android, iOS o Expo Go).
2. En la pantalla **Bienvenido**, ingresa un correo y contraseña de la tabla anterior.
3. Pulsa **Iniciar sesión**.
4. Si las credenciales son correctas, accederás al panel principal. Si son incorrectas, se mostrará un mensaje de error.

### 2. Leer tareas (Read)

1. En la pestaña **Inicio**, observa el panel superior con el total de tareas y los contadores por estado.
2. La lista **Tus tareas** muestra todas las tareas creadas en la sesión actual.
3. Usa la **barra de búsqueda** para filtrar por título o descripción.
4. Usa los **chips de filtro** (Todas, Pendiente, En progreso, Completada) para ver solo las tareas de un estado determinado.
5. Cada tarjeta de tarea muestra: título, descripción, fecha, hora, estado y prioridad.

### 3. Crear una tarea (Create)

1. En la pantalla de inicio, pulsa el botón **+** (esquina superior derecha).
2. Completa el formulario **Nueva tarea**:
   - **Título** (obligatorio)
   - **Descripción** (obligatorio)
   - **Prioridad**: Alta, Media o Baja
   - **Fecha** (obligatorio, formato válido)
   - **Hora** (obligatorio, formato HH:MM)
3. Pulsa **Crear tarea**.
4. Aparecerá el mensaje *"¡Tarea creada!"* y volverás al inicio.
5. La nueva tarea aparecerá en la lista con estado **Pendiente** por defecto.

### 4. Actualizar una tarea (Update)

1. En la lista de tareas, pulsa el icono de **lápiz** (editar) en la tarjeta deseada.
2. En la pantalla **Editar tarea**, modifica los campos necesarios:
   - Título y descripción
   - **Prioridad** (Alta, Media, Baja)
   - **Estado** (Pendiente, En progreso, Completada)
   - Fecha y hora
3. Pulsa **Guardar cambios**.
4. Aparecerá el mensaje *"¡Cambios guardados!"* y los cambios se reflejarán en la lista y en las estadísticas del panel.

### 5. Eliminar una tarea (Delete)

1. En la lista de tareas, pulsa el icono de **papelera** en la tarjeta deseada.
2. Se abrirá un modal de confirmación: *"¿Estás seguro de eliminar [nombre de la tarea]?"*
3. Pulsa **Confirmar** para eliminar o **Cancelar** para mantener la tarea.
4. La tarea desaparecerá de la lista y los contadores se actualizarán automáticamente.

### 6. Perfil y cierre de sesión

1. Ve a la pestaña **Perfil** en la barra inferior.
2. Revisa el porcentaje de tareas completadas y el resumen (Total, Pendientes, En progreso, Completadas).
3. Pulsa **Cerrar sesión** para volver a la pantalla de login.

---

## Estructura del proyecto

```
Tareitas/
├── App.tsx                 # Punto de entrada de la aplicación
├── src/
│   ├── components/         # Componentes reutilizables (TaskCard, Input, etc.)
│   ├── context/            # Context API (Auth y Tasks)
│   ├── models/             # Tipos e interfaces (Task, User)
│   ├── navigation/         # Navegadores (Auth, Main, stacks)
│   ├── screens/            # Pantallas (Login, Home, Create, Edit, Profile)
│   ├── theme/              # Colores, tipografía y espaciado
│   └── utils/              # Validación, filtros, formateo
├── app.json                # Configuración de Expo
└── package.json            # Dependencias y scripts
```

---

## Licencia

Proyecto académico — IDAT.
