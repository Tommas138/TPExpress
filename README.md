# API de ejercicios de gimnasio

API REST para consultar ejercicios de gimnasio, registrar usuarios y guardar favoritos. Trabajo práctico de Programación Web Avanzada, Tecnicatura Universitaria en Desarrollo Web (Universidad Nacional del Comahue, 2026).

**En vivo:** [API](https://tp-express.vercel.app/api/exercises) · [Web que la usa](https://pwa-tp-2-k63n.vercel.app/) ([código](https://github.com/Dana-18/PWA-TP2))

## Tecnologías

Node.js, Express, Prisma, PostgreSQL (Neon), JWT, bcrypt y Vercel.

## Endpoints

| Método | Ruta | Qué hace |
| --- | --- | --- |
| `GET` | `/api/exercises` | Lista los ejercicios |
| `GET` | `/api/exercises/:id` | Muestra un ejercicio |
| `GET` | `/api/exercises/lang/:lang` | Lista los ejercicios en un idioma |
| `POST` | `/api/exercises` | Crea un ejercicio |
| `PUT` | `/api/exercises/:id` | Modifica un ejercicio |
| `DELETE` | `/api/exercises/:id` | Elimina un ejercicio |
| `POST` | `/auth/register` | Registra un usuario |
| `POST` | `/auth/login` | Inicia sesión y devuelve un token |
| `POST` | `/auth/logout` | Cierra la sesión |
| `GET` | `/auth/me` | Datos del usuario actual |
| `GET` | `/api/favorites` | Lista los favoritos |
| `GET` | `/api/favorites/:id` | Muestra un favorito |
| `POST` | `/api/favorites` | Agrega un favorito |
| `DELETE` | `/api/favorites/:id` | Quita un favorito |
| `GET` | `/api/health` | Estado del servidor |

Leer los ejercicios es público. Crear, modificar o eliminar ejercicios, los favoritos y `/auth/me` necesitan el token en `Authorization: Bearer <token>`.

## Instalación

Hace falta Node.js y una base PostgreSQL.

```bash
git clone https://github.com/Tommas138/TPExpress.git
cd TPExpress
npm install
cp .env.example .env      # completar DATABASE_URL y agregar JWT_SECRET
npx prisma migrate dev
npx prisma db seed
npm run dev               # http://localhost:3000
```

## Equipo

- Tomás Mengon Muñoz, project manager y desarrollo
- [Dana García](https://github.com/Dana-18), desarrollo
- [Jeremías Herrera](https://github.com/jeremiasHerr), desarrollo
