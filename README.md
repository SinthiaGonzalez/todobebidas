# TodoBebidas

ERP pequeño para una distribuidora de bebidas que vende a bares y restaurantes. Reúne productos, stock, clientes y pedidos en una sola app que funciona en el navegador, en Android y en iOS.

> **Estado:** en desarrollo. Ya existe la base de la API. La app todavía no está creada.

## Tecnologías

- **App:** Expo (React Native), TypeScript, Expo Router y NativeWind.
- **API:** Node.js, Express, TypeScript, Zod, JWT y Swagger.
- **Base de datos:** PostgreSQL.

## Estructura

```text
todobebidas/
├── api/      Express + PostgreSQL (base de la API)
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

4. Crea las tablas:

   ```powershell
   npm run migrate
   ```

5. Arranca la API y abre <http://localhost:3000/api/v1/estado>:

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

## Documentación

- [Idea del proyecto](docs/idea.md)
- [Decisiones técnicas](docs/decisiones.md)
- [Organización del trabajo](docs/project-management.md)
