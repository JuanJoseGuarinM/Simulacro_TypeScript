# Guia rapida para adaptar ClockHub a otro dominio

Este documento te ayuda a cambiar el proyecto sin perderte.
Ejemplo: pasar de gestion de horarios a gestion de tareas.

## 1. Idea general

No cambies todo de una sola vez.
Hazlo por capas:

1. Modelo de datos (Prisma)
2. API (endpoints)
3. Estado global (context/hooks)
4. UI (componentes y paginas)
5. Tipos y nombres
6. Documentacion

## 2. Mapa de que cambiar (horarios -> tareas)

### Base de datos (Prisma)

- Archivo: prisma/schema.prisma
- Que cambiar:
  - Modelo `Schedule` por `Task`.
  - Campos sugeridos de tareas: `title`, `description`, `status`, `dueDate`, `priority`, `isDeleted`.
  - Relacion con `User`: `userId` y `user`.
- Importante:
  - Mantener `AuditLog`.
  - Mantener soft delete (`isDeleted`) si quieres historial.

### Migraciones

- Carpeta: prisma/migrations/
- Que hacer:
  - Crear nueva migracion despues de editar schema.
  - No borres migraciones anteriores si el profesor no te lo pide.

### API de dominio

- Carpeta actual: src/app/api/schedules/
- Cambio esperado:
  - Renombrar a src/app/api/tasks/
  - Reemplazar la logica de conflicto de horario por validaciones de tareas.
- Archivos clave:
  - src/app/api/schedules/route.ts
  - src/app/api/schedules/[id]/route.ts

### Tipos de dominio

- Archivo: src/components/admin/types.ts
- Que cambiar:
  - Interfaces de `Schedule` a `Task`.
  - Tipos de formularios (`ScheduleFormType` -> `TaskFormType`).

### Context API y hooks

- Archivos actuales:
  - src/context/ScheduleContext.tsx
  - src/hooks/useSchedules.ts
- Cambio esperado:
  - `ScheduleContext` -> `TaskContext`
  - `useSchedules` -> `useTasks`
  - Endpoints consumidos: de `/api/schedules` a `/api/tasks`

### UI de admin y empleado

- Carpeta: src/components/admin/
- Archivos mas importantes:
  - src/components/admin/AdminSchedules.tsx
  - src/components/admin/EmployeeSchedules.tsx
  - src/components/admin/ScheduleForm.tsx
  - src/components/admin/ScheduleList.tsx
- Que cambiar:
  - Textos y labels: horario -> tarea.
  - Campos de formulario segun nuevo modelo.
  - Filtros/listados por estado de tarea.

### Paginas que muestran dominio

- Revisar:
  - src/app/dashboard/page.tsx
  - src/app/admin/page.tsx
  - src/app/manager/page.tsx
  - src/app/employee/page.tsx
- Que cambiar:
  - Titulo, cards y tablas para tareas.

### Permisos (RBAC)

- Archivo: src/lib/permissions.ts
- Que cambiar:
  - Puedes mantener `canManageSchedules` y solo cambiar textos.
  - O renombrar a `canManageTasks` y actualizar imports.
- Recomendacion:
  - Si hay poco tiempo, no renombres permisos internos; cambia solo comportamiento y textos.

### Auditoria

- Archivos:
  - src/lib/audit.ts
  - src/app/api/audit/route.ts
- Que cambiar:
  - En `entity`, usar `Task` en vez de `Schedule`.
  - En `details`, guardar campos relevantes de tareas.

### Auth y seguridad

- Archivos:
  - src/context/AuthContext.tsx
  - src/app/api/auth/*
  - src/lib/jwt.ts
  - src/lib/auth-guard.ts
  - src/proxy.ts
- Que hacer:
  - Normalmente NO se cambia al pasar de horarios a tareas.

### Documentacion

- Archivos:
  - README.md
  - CHECKLIST.md
  - docs/API.md
- Que cambiar:
  - Endpoints `/schedules` por `/tasks`.
  - Descripcion funcional del proyecto.

## 3. Orden recomendado (paso a paso)

1. Edita prisma/schema.prisma
2. Genera migracion y valida que compile
3. Duplica o renombra api/schedules a api/tasks
4. Ajusta tipos (types.ts)
5. Ajusta context/hook
6. Ajusta componentes UI
7. Ajusta paginas
8. Actualiza documentacion
9. Corre lint y validacion de tipos

## 4. Estrategia segura para no romper todo

- Cambia nombres por etapas.
- Primero haz que funcione con nombres viejos y logica nueva.
- Luego renombra simbolos (Schedule -> Task) cuando ya pase pruebas.
- Haz commits pequenos por bloque:
  - commit 1: prisma + migracion
  - commit 2: api
  - commit 3: context + hooks
  - commit 4: ui
  - commit 5: docs

## 5. Checklist rapido cuando cambies de dominio

- [ ] Prisma actualizado
- [ ] Endpoints nuevos funcionando
- [ ] Context/hook consumiendo nuevos endpoints
- [ ] Formularios y tablas con nuevos campos
- [ ] RBAC intacto
- [ ] Auditoria intacta
- [ ] README y docs actualizados
- [ ] Sin errores de TypeScript
- [ ] Sin errores de lint

## 6. Cambio minimo si te piden algo urgente

Si te dicen: "solo cambia horarios por tareas rapido" y hay poco tiempo:

1. Mantener nombres internos de archivos.
2. Cambiar textos visibles en UI.
3. Cambiar solo estructura de datos necesaria.
4. Mantener auth/RBAC/auditoria como esta.

Asi reduces riesgo de romper el proyecto.
