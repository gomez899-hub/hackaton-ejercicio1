# Lista de Tareas — Hackaton Ejercicio 1

Aplicación web de gestión de tareas construida con React, Vite y Supabase como backend.

## Descripción

Permite a los usuarios crear, completar y eliminar tareas de forma persistente. Los cambios se reflejan en tiempo real gracias a la suscripción a eventos de Supabase Realtime: cualquier modificación en la base de datos se propaga automáticamente a la interfaz sin necesidad de recargar la página.

## Funcionalidades

- **Agregar tarea** — escribe el texto y presiona *Agregar* o `Enter`.
- **Completar/descompletar tarea** — checkbox que actualiza el estado en la base de datos.
- **Eliminar tarea** — botón *Eliminar* que borra el registro permanentemente.
- **Sincronización en tiempo real** — suscripción a cambios en la tabla `tasks` vía Supabase Realtime.

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| UI | React 19 |
| Build tool | Vite 8 |
| Backend / DB | Supabase (PostgreSQL) |
| Linting | ESLint |

## Estructura del proyecto

```
src/
  App.jsx       # Componente principal con lógica CRUD y tiempo real
  supabase.js   # Inicialización del cliente de Supabase
  main.jsx      # Punto de entrada de React
  index.css     # Estilos globales
```

## Instalación y ejecución local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con HMR
npm run dev

# Compilar para producción
npm run build

# Previsualizar el build
npm run preview
```

## Base de datos

La aplicación usa la tabla `tasks` en Supabase con la siguiente estructura:

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | uuid / serial | Identificador único |
| `texto` | text | Descripción de la tarea |
| `completada` | boolean | Estado de completado |
| `created_at` | timestamp | Fecha de creación |
