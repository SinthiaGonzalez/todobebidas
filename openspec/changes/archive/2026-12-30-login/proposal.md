# Proposal

## Why

La API funciona, pero no sabe quién la usa. Antes de añadir productos, clientes y pedidos hay que poder identificar a cada persona y limitar lo que puede hacer según su rol.

## What Changes

- Un endpoint permite iniciar sesión con email y contraseña, y entrega un token que dura 8 horas.
- Otro endpoint devuelve los datos de la persona que ha iniciado sesión.
- La API puede exigir sesión, o un rol concreto, en cualquier ruta.
- Un comando de terminal crea cuentas de admin. Sirve para crear la primera, cuando todavía no hay nadie que pueda hacerlo.
- La configuración necesita un dato nuevo: la clave secreta con la que se firman los tokens.

Queda fuera de este cambio: registro público, gestión de usuarios desde la app, recuperación de contraseña, límite de intentos de inicio de sesión, Swagger y las pantallas de la app.

## Capabilities

### New Capabilities

- `auth-sesion`: inicio de sesión, duración de la sesión y consulta de la persona que la ha iniciado.
- `auth-permisos`: acceso a las rutas de la API según la sesión y el rol.
- `usuarios-alta`: creación de cuentas y condiciones que deben cumplir sus datos.

### Modified Capabilities

- `api-configuracion`: se añade la clave secreta de las sesiones a los datos obligatorios y protegidos.

## Impact

- **Código:** archivos nuevos en `api/src/` y cambios en `config/env.ts`, `app.ts` y `server.ts`.
- **API:** `POST /api/v1/auth/login` y `GET /api/v1/auth/yo`.
- **Dependencias nuevas:** `jsonwebtoken` y `bcryptjs`, además de los tipos de `jsonwebtoken` para desarrollo.
- **Base de datos:** sin cambios. La tabla `usuarios` ya tiene todo lo necesario.
- **Configuración:** hay que añadir `JWT_SECRET` al archivo `.env` de cada ordenador. Sin ella, la API no arranca.
