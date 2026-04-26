# API - Referencia Rapida

Base: `/api`

## Auth
- `POST /auth/register`
  - body: `{ email, password }`
- `POST /auth/login`
  - body: `{ email, password }`
  - setea cookies HttpOnly: `accessToken`, `refreshToken`
- `POST /auth/refresh`
  - renueva sesion y rota cookies
- `POST /auth/logout`
  - limpia cookies de sesion

## Users
- `GET /users`
  - ADMIN, MANAGER
- `POST /users`
  - ADMIN
  - body: `{ email, password, role, state }`
- `PUT /users/:id`
  - ADMIN
  - body: `{ email, password?, role, state }`
- `DELETE /users/:id`
  - ADMIN
  - desactiva usuario (`state=INACTIVE`)

## Schedules
- `GET /schedules`
  - ADMIN/MANAGER: todos
  - EMPLOYEE: solo suyos
- `GET /schedules/:id`
- `POST /schedules`
  - ADMIN, MANAGER
  - body: `{ userId, start, end }`
- `PUT /schedules/:id`
  - ADMIN, MANAGER
- `DELETE /schedules/:id`
  - ADMIN, MANAGER
  - soft delete (`isDeleted=true`)

## Audit
- `GET /audit`
  - ADMIN, MANAGER

## Formato de respuesta
- Exito: `{ success: true, message: string, data: object }`
- Error: `{ success: false, message: string }`
