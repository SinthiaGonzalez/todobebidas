# Proposal

## Why

La base de datos `todobebidas` existe, pero está vacía, y todavía no hay ninguna API. Todo lo demás (inicio de sesión, productos, clientes y pedidos) necesita una API que arranque, se conecte a PostgreSQL y pueda crear las tablas de forma repetible.

## What Changes

- Se crea el proyecto de la API en `api/`, con Express y TypeScript.
- La configuración se lee de un archivo `.env` y se comprueba al arrancar.
- Un comando, `npm run migrate`, crea las tablas a partir de los archivos SQL y recuerda cuáles ya ejecutó.
- Un endpoint indica si la API y la base de datos funcionan.
- Todos los errores de la API tienen el mismo formato y no muestran detalles internos.

Queda fuera de este cambio: inicio de sesión, roles, Swagger, endpoints de productos, clientes y pedidos, y el despliegue en Oracle.

## Capabilities

### New Capabilities

- `api-configuracion`: qué configuración necesita la API y qué ocurre si falta o es incorrecta.
- `api-estado`: consulta para saber si la API y la base de datos funcionan.
- `api-errores`: formato común de las respuestas de error.
- `db-migraciones`: creación y actualización de las tablas a partir de archivos SQL.

### Modified Capabilities

Ninguna.

## Impact

- **Código:** carpeta `api/`. El archivo `001_crear_tablas.sql` ya existe y no cambia.
- **Dependencias nuevas:** `express`, `pg` y `zod`. Para desarrollo: `typescript`, `tsx` y los tipos de Node, Express y `pg`.
- **Base de datos:** se crean las cinco tablas en la base de datos local, más una tabla interna que apunta las migraciones ejecutadas.
- **Documentación:** el README explicará cómo arrancar la API.
