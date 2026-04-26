# ClockHub

ClockHub es una plataforma interna para gestionar horarios, usuarios y auditoria.
El proyecto esta construido con `Next.js`, `React`, `TypeScript`, `Prisma` y `PostgreSQL`.

Documentacion adicional:

- `CHECKLIST.md`: criterios de aceptacion y estado.
- `docs/PLAN-IMPLEMENTACION.md`: plan por fases.
- `docs/API.md`: referencia rapida de endpoints.
- `docs/COMANDOS-RAPIDOS.md`: comandos utiles de npm y Prisma.

## Funcionalidades

- Login y registro con JWT.
- Sesion con `accessToken` y `refreshToken` en cookies `HttpOnly`.
- Roles: `ADMIN`, `MANAGER`, `EMPLOYEE`.
- CRUD de horarios con validacion de conflictos.
- CRUD de usuarios para administradores (DELETE logico por desactivacion).
- Auditoria de acciones importantes.
- Dashboard simple por rol.
- Context API para autenticacion y horarios.

## Estructura principal

```text
src/
  app/
    api/
    admin/
    manager/
    employee/
    dashboard/
  components/
    admin/
    ui/
  context/
  hooks/
  lib/
  services/
  types/
prisma/
```

## Variables de entorno

Crea un archivo `.env` con estas variables:

```env
DATABASE_URL="tu_conexion_pooling"
DIRECT_URL="tu_conexion_directa"
JWT_ACCESS_SECRET="tu_clave_access"
JWT_REFRESH_SECRET="tu_clave_refresh"
```

## Instalacion

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Si aparece un mensaje indicando que ya hay otro servidor de Next levantado, cierra el proceso anterior o usa el puerto alterno que te muestre la terminal.

## Roles

### Admin

- Ver todos los horarios
- Crear, editar y eliminar horarios
- Crear, editar y eliminar usuarios
- Ver auditoria

### Manager

- Ver todos los horarios
- Crear, editar y eliminar horarios
- Ver auditoria

### Employee

- Ver solo sus horarios

## Endpoints principales

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

### Users

- `GET /api/users`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

Nota: `DELETE /api/users/:id` desactiva al usuario (`state=INACTIVE`), no lo borra fisicamente.

### Schedules

- `GET /api/schedules`
- `POST /api/schedules`
- `GET /api/schedules/:id`
- `PUT /api/schedules/:id`
- `DELETE /api/schedules/:id`

### Audit

- `GET /api/audit`

## Notas importantes

- Los usuarios necesitan una base de datos PostgreSQL valida para cargar correctamente.
- Si la conexion a la base de datos falla, algunas vistas muestran mensajes de error amigables.
- El proyecto esta escrito sin `any` en el codigo de aplicacion.

## Validacion

Para revisar el lint:

```bash
npx eslint src/app src/components src/context src/hooks src/lib src/services src/types --ignore-pattern src/generated/**
```

Para revisar tipos sin generar archivos adicionales:

```bash
npx tsc --noEmit --incremental false
```
