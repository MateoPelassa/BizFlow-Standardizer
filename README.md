# BizFlow Standardizer

Aplicación full-stack para estandarizar, modelar y automatizar procesos de negocio en PyMEs y emprendimientos.

## Arquitectura

- **Frontend:** React + TypeScript (Vite)
- **Backend:** Node.js + Express + TypeScript
- **DB:** PostgreSQL
- **Auth:** JWT + RBAC (admin, manager, user)
- **Integraciones:** correo (SMTP), placeholders para calendar/payments

## Estructura de carpetas

```text
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── docs
│   │   ├── integrations
│   │   ├── middleware
│   │   ├── routes
│   │   ├── services
│   │   └── server.ts
│   └── tests
├── frontend
│   └── src
│       ├── api
│       ├── components
│       ├── context
│       ├── pages
│       └── types
├── database
├── docker
└── .github/workflows
```

## API REST (resumen)

| Método | Endpoint | Descripción | Rol |
|---|---|---|---|
| POST | `/api/auth/register` | Registro | público |
| POST | `/api/auth/login` | Inicio de sesión | público |
| GET | `/api/templates` | Listar plantillas | autenticado |
| POST | `/api/templates` | Crear plantilla | admin/manager |
| PUT | `/api/templates/:id` | Editar plantilla | admin/manager |
| DELETE | `/api/templates/:id` | Eliminar plantilla | admin |
| POST | `/api/executions/start` | Iniciar ejecución | autenticado |
| PATCH | `/api/executions/:id/advance` | Avanzar paso | autenticado |
| GET | `/api/dashboard/metrics` | KPIs | autenticado |
| GET | `/api/reports/executions/export` | Export CSV | admin/manager |
| GET | `/api/docs` | OpenAPI simplificado | público |

## Funcionalidades clave implementadas

1. Registro e inicio de sesión con JWT.
2. Gestión de roles y permisos (RBAC).
3. CRUD de plantillas de procesos con pasos, condiciones y triggers.
4. Motor de ejecución de procesos con estado y logs.
5. Envío de notificaciones por correo (SMTP) al disparar triggers de email.
6. Dashboard de KPIs por proceso/usuario.
7. Exportación de reportes en CSV.
8. Tests unitarios e integración para backend.

## Desarrollo local

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Docker Compose

```bash
cd docker
docker compose up --build
```

## Seguridad y buenas prácticas

- Helmet + CORS + validación con Zod.
- Contraseñas hasheadas con bcrypt.
- JWT de vida limitada.
- Validación de payloads en endpoints críticos.

## CI/CD

Workflow en `.github/workflows/ci.yml` que ejecuta:

- tests del backend,
- build del frontend.

## Notas

- La persistencia actual del backend usa almacenamiento en memoria para simplificar la demo funcional. Se proveen scripts SQL para el esquema objetivo en PostgreSQL.
- `GET /api/docs` expone un documento OpenAPI resumido para bootstrap de documentación.

## Guía súper simple (sin experiencia en programación)

Si querés ejecutar todo con un solo comando:

```bash
chmod +x run-local.sh
./run-local.sh
```

Qué hace este script por vos:

1. Verifica que tengas Node.js, npm y Docker.
2. Instala dependencias del backend.
3. Instala dependencias del frontend.
4. Levanta PostgreSQL con Docker.
5. Te arranca backend y frontend.
6. Te muestra las URLs finales.

Si no abre terminales automáticamente, el script te dice exactamente qué comando copiar y pegar.
