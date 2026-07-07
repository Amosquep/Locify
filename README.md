# Proyecto LOCIFY

Ecosistema web para la gestión eficiente de parqueaderos.

## Tecnologías
- Frontend: Next.js (React)
- Backend: Node.js con Express
- Autenticación: Google OAuth2

## Configuración
1. Clonar el repositorio.
2. Crear un archivo `.env` en `backend/` con `GOOGLE_CLIENT_ID`.
3. Crear un archivo `.env.local` en `locify-operator-web/` con `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
4. Ejecutar `npm install` en ambas carpetas.
5. Iniciar backend: `npm run dev` (desde la carpeta `backend/`).
6. Iniciar frontend: `npm run dev` (desde la carpeta `locify-operator-web/`).