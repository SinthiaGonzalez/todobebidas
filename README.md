# TodoBebidas

ERP pequeño para una distribuidora de bebidas que vende a bares y restaurantes. Reúne productos, stock, clientes y pedidos en una sola app que funciona en el navegador, en Android y en iOS.

> **Estado:** en desarrollo. Ya existen la base de la API y el inicio de sesión. La app todavía no está creada.

## Tecnologías

- **App:** Expo (React Native), TypeScript, Expo Router y NativeWind.
- **API:** Node.js, Express, TypeScript, Zod, JWT y Swagger.
- **Base de datos:** PostgreSQL.

## Estructura

```text
todobebidas/
├── api/      Express + PostgreSQL (base e inicio de sesión)
├── client/   App Expo (pendiente de crear)
├── docs/     Idea, decisiones y organización
└── openspec/ Especificaciones y cambios
```

## Qué hay que tener instalado

- Node.js 22.20 o superior.
- PostgreSQL 17.
- Git.
- Expo Go en el móvil, para probar la app.
- OpenSpec, solo para trabajar con las especificaciones: `npm install -g @fission-ai/openspec@latest`.

## Arrancar la API

1. Crea en PostgreSQL un usuario `todobebidas` con contraseña y una base de datos `todobebidas` que le pertenezca.
2. Entra en la carpeta `api/` e instala las librerías:

   ```powershell
   cd api
   npm install
   ```

3. Copia `.env.example` como `.env` y escribe la contraseña en `DB_PASSWORD`:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Genera la clave de las sesiones y pégala en `JWT_SECRET`, dentro del `.env`:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

5. Crea las tablas:

   ```powershell
   npm run migrate
   ```

6. Crea la primera cuenta de admin. La contraseña no se ve al escribirla y debe tener al menos 10 caracteres:

   ```powershell
   npm run crear-admin
   ```

7. Arranca la API y abre <http://localhost:3000/api/v1/estado>:

   ```powershell
   npm run dev
   ```

### Otros comandos

| Comando | Para qué sirve |
|---|---|
| `npm test` | Ejecuta todas las pruebas. Necesita PostgreSQL |
| `npm run test:sin-bd` | Ejecuta solo las pruebas que no usan la base de datos |
| `npm run typecheck` | Comprueba los tipos |
| `npm run build` | Compila la API en `dist/` |
| `npm start` | Arranca la API ya compilada |

### Inicio de sesión

| Ruta | Qué hace |
|---|---|
| `POST /api/v1/auth/login` | Recibe `email` y `contrasena`. Devuelve un token de 8 horas y los datos de la persona |
| `GET /api/v1/auth/yo` | Devuelve los datos de quien envía el token |

El token se envía en la cabecera `Authorization: Bearer <token>`.

## Documentación

- [Idea del proyecto](docs/idea.md)
- [Decisiones técnicas](docs/decisiones.md)
- [Organización del trabajo](docs/project-management.md)
