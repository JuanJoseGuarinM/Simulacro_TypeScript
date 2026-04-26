# Checklist de Aceptacion - ClockHub

## 1. Autenticacion y Seguridad
- [x] Registro y login con validaciones.
- [x] Contrasenas hasheadas con bcryptjs.
- [x] Access token JWT (15m) y refresh token JWT (7d).
- [x] Tokens en cookies HttpOnly (accessToken y refreshToken).
- [x] Logout limpia cookies.
- [x] Refresh rota sesion y valida usuario en DB.
- [x] Redireccion en rutas protegidas con proxy.

## 2. RBAC
- [x] Roles: ADMIN, MANAGER, EMPLOYEE.
- [x] Admin gestiona usuarios.
- [x] Admin y Manager gestionan horarios.
- [x] Employee solo ve sus horarios.
- [x] Admin y Manager pueden ver auditoria.

## 3. CRUD Horarios
- [x] GET/POST/PUT/DELETE implementados.
- [x] Validacion de conflicto de horario.
- [x] Soft delete con isDeleted.
- [x] Auditoria en create/update/delete.

## 4. CRUD Usuarios
- [x] GET/POST/PUT/DELETE implementados.
- [x] Solo ADMIN puede crear/editar/desactivar.
- [x] Soporte de role y state.
- [x] DELETE logico: desactiva usuario (state=INACTIVE).

## 5. Auditoria
- [x] Registro de login/logout/register.
- [x] Registro de CRUD users/schedules.
- [x] Cambios de role/state en users incluyen before/after.

## 6. API y Errores
- [x] Respuesta uniforme: success, message, data.
- [x] Codigos HTTP consistentes (200, 201, 400, 401, 403, 404, 409, 500).
- [x] Validaciones tipadas en handlers.

## 7. Estado Global y UI
- [x] AuthContext + useAuth.
- [x] ScheduleContext + useSchedules.
- [x] Componentes UI tipados: Button, Badge, Card, Modal.

## 8. Documentacion
- [x] README principal actualizado.
- [x] Plan por fases en docs/PLAN-IMPLEMENTACION.md.
- [x] API CRUD simplificada en docs/API.md.
