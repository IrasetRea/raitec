# RaiTEC

Aplicación web para que los estudiantes del Tec Purísima compartan viajes en auto y los gastos de traslado. Un estudiante con auto publica su viaje, otro aparta su lugar, se contactan por WhatsApp y, al terminar, se califican entre sí.

Proyecto del tercer parcial de **Desarrollo de Aplicaciones Web**, Ingeniería Informática, Instituto Tecnológico Superior de Purísima del Rincón.

## Integrantes

| Integrante | Módulos |
| --- | --- |
| Guadalupe Iraset Rea Aviña | Usuarios, autenticación (registro, login y sesión) y calificaciones |
| Fernando Damián (FernandoDamianMR) | Vehículos y viajes |
| Cinthia Paola García Banda | Reservas, datos semilla y diseño |

## Tecnologías

- **Backend:** Node.js, Express 5, MongoDB Atlas, Mongoose, Joi, bcryptjs y JSON Web Tokens.
- **Frontend:** React, Vite, React Router y Tailwind CSS.

## Estructura

```text
raitec/
├── backend/    API REST en /api/v1 (routes, controllers, services, models, middlewares, schemas)
└── frontend/   Aplicación en React
```

## Requisitos

- Node.js 20 o superior
- Una base de datos en MongoDB Atlas (o MongoDB instalado en la computadora)

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/IrasetRea/raitec.git
cd raitec
```

### 2. Backend

```bash
cd backend
npm install
```

Copia el archivo `.env.example` a uno nuevo llamado `.env` y llena sus valores:

| Variable | Para qué sirve | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto de la API | `3000` |
| `MONGODB_URI` | Cadena de conexión a MongoDB, terminada en `/raitec` | La que da Atlas en Connect → Drivers |
| `JWT_SECRET` | Llave secreta para firmar los tokens de sesión | Un texto largo |
| `JWT_EXPIRES_IN` | Duración de la sesión | `7d` |
| `FRONTEND_URL` | Dirección del frontend, para CORS | `http://localhost:5173` |
| `CORREO_DOMINIO` | Opcional: solo acepta correos de ese dominio | (vacío) |

Carga los datos de prueba. **Ojo: borra todo lo que haya en la base.**

```bash
npm run seed
```

Crea 4 usuarios, 4 vehículos, 23 viajes (2 de hoy y 1 de ayer ya finalizado), 4 reservas y 2 calificaciones. Cuentas de prueba, todas con la contraseña `Password123!`:

- `cinthia@raitec.edu.mx`
- `guadalupe@raitec.edu.mx`
- `damian@raitec.edu.mx`
- `luis@raitec.edu.mx`

Enciende la API (queda en `http://localhost:3000/api/v1`):

```bash
npm run dev
```

### 3. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. El archivo `.env` del frontend es opcional: `VITE_API_URL` cambia la dirección de la API (por defecto `http://localhost:3000/api/v1`).

## Scripts

| Carpeta | Comando | Qué hace |
| --- | --- | --- |
| backend | `npm run dev` | Inicia la API con nodemon |
| backend | `npm start` | Inicia la API sin nodemon |
| backend | `npm run seed` | Carga los datos de prueba |
| frontend | `npm run dev` | Inicia el frontend |
| frontend | `npm run build` | Genera la versión de producción |

## Endpoints principales

Todas las rutas empiezan con `/api/v1`. Crear, editar y eliminar requieren el encabezado `Authorization: Bearer <token>`.

| Módulo | Rutas |
| --- | --- |
| Autenticación | `POST /auth/registro`, `POST /auth/login`, `GET /auth/me` |
| Usuarios | `GET`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` en `/usuarios` |
| Vehículos | `GET`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` en `/vehiculos` |
| Viajes | `GET` (con filtros y paginación), `GET /:id`, `POST`, `PATCH /:id`, `PATCH /:id/estado`, `DELETE /:id` en `/viajes` |
| Reservas | `GET`, `GET /:id`, `POST`, `PATCH /:id` (cancelar), `DELETE /:id` en `/reservas` |
| Calificaciones | `GET`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` en `/calificaciones` |

## Problemas comunes

- **`querySrv ECONNREFUSED`:** la red no resuelve la dirección de Atlas. El proyecto ya usa los DNS de Google en `backend/src/config/db.js`; si persiste, prueba con otra red.
- **Error de IP en Atlas:** agrega tu IP en Atlas → Network Access.
- **La página sale en blanco:** revisa que el backend esté encendido y que hayas corrido `npm install` en `frontend`.
