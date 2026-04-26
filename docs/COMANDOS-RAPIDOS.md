# Comandos Rapidos - ClockHub

Guia corta de comandos utiles para trabajar en este proyecto.

## 1. Instalacion y arranque

### Instalar dependencias
```bash
npm install
```

### Levantar entorno de desarrollo
```bash
npm run dev
```

### Build de produccion
```bash
npm run build
```

### Ejecutar en modo produccion
```bash
npm run start
```

### Lint
```bash
npm run lint
```

## 2. Prisma - lo que mas vas a usar

## Generar cliente Prisma
Usalo cuando cambias `prisma/schema.prisma`.
```bash
npx prisma generate
```

## Crear migracion y aplicarla (desarrollo)
Crea archivo de migracion y actualiza DB.
```bash
npx prisma migrate dev --name nombre_del_cambio
```

Ejemplos:
```bash
npx prisma migrate dev --name add_task_model
npx prisma migrate dev --name update_user_state
```

## Aplicar migraciones pendientes (produccion/CI)
No crea nuevas migraciones, solo aplica las existentes.
```bash
npx prisma migrate deploy
```

## Reset completo de DB (solo desarrollo)
Borra data, reaplica migraciones y regenera cliente.
```bash
npx prisma migrate reset
```

## Ver DB con Prisma Studio
```bash
npx prisma studio
```

## Sincronizar schema sin migraciones (uso puntual)
Util para prototipos, no recomendado como flujo principal en equipo.
```bash
npx prisma db push
```

## Traer schema desde DB existente
```bash
npx prisma db pull
```

## Ver estado de migraciones
```bash
npx prisma migrate status
```

## 3. Flujo recomendado cuando cambias modelos

1. Editar `prisma/schema.prisma`.
2. Crear migracion:
```bash
npx prisma migrate dev --name nombre_del_cambio
```
3. Verificar cliente generado (normalmente automatico).
4. Levantar app y probar endpoints.
5. Revisar lint/tipos.

## 4. Comandos npm utiles (extras)

### Instalar dependencia runtime
```bash
npm i nombre-paquete
```

Ejemplo:
```bash
npm i bcryptjs
```

### Instalar dependencia de desarrollo
```bash
npm i -D nombre-paquete
```

Ejemplo:
```bash
npm i -D @types/node
```

### Desinstalar paquete
```bash
npm uninstall nombre-paquete
```

## 5. Cheatsheet rapido

- Error por cambios de schema: ejecutar `npx prisma migrate dev --name fix_x`.
- Cliente desactualizado: ejecutar `npx prisma generate`.
- Quiero inspeccionar data rapido: `npx prisma studio`.
- Quiero reiniciar DB local: `npx prisma migrate reset`.

## 6. Notas importantes

- Nunca subas secretos reales en repositorio (`.env`).
- Si cambias `JWT_ACCESS_SECRET` o `JWT_REFRESH_SECRET`, invalida sesiones actuales.
- Si usas Supabase, revisa que `DATABASE_URL` y `DIRECT_URL` esten correctas antes de correr migraciones.
