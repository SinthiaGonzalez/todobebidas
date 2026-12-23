# TodoBebidas

ERP pequeño para una distribuidora de bebidas que vende a bares y restaurantes. Reúne productos, stock, clientes y pedidos en una sola app que funciona en el navegador, en Android y en iOS.

> **Estado:** en preparación. Todavía no hay código que ejecutar.

## Tecnologías

- **App:** Expo (React Native), TypeScript, Expo Router y NativeWind.
- **API:** Node.js, Express, TypeScript, Zod, JWT y Swagger.
- **Base de datos:** PostgreSQL.

## Estructura

```text
todobebidas/
├── api/      Express + PostgreSQL (solo el borrador de las tablas)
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

Los pasos para arrancar el proyecto se añadirán cuando existan la API y la app.

## Documentación

- [Idea del proyecto](docs/idea.md)
- [Decisiones técnicas](docs/decisiones.md)
- [Organización del trabajo](docs/project-management.md)
