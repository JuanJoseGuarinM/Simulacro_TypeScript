# Plan de Implementacion por Fases

## Fase 1 - Setup
- Inicializar Next.js + TypeScript + Prisma + PostgreSQL.
- Definir modelos base (User, Schedule, AuditLog, Agent).
- Configurar variables de entorno y cliente Prisma.

## Fase 2 - Autenticacion
- Registro/login con hash de contrasena.
- JWT de acceso y refresh.
- Cookies HttpOnly para sesion.
- Logout y refresh de sesion.

## Fase 3 - CRUD Core
- CRUD de horarios con validacion de conflictos.
- CRUD de usuarios restringido a ADMIN.
- Soft delete de horarios y desactivacion de usuarios.

## Fase 4 - RBAC + Auditoria
- Reglas por rol para rutas y APIs.
- Proxy de proteccion para paginas privadas.
- AuditLog para acciones de seguridad y cambios de datos.

## Fase 5 - UI y Estado Global
- Context API para auth y horarios.
- Hooks reutilizables para acceso de estado.
- Componentes UI reutilizables tipados.

## Fase 6 - Cierre y Calidad
- Revisar errores de lint y tipos.
- Validar flujos principales por rol.
- Mantener README y checklist actualizados.
