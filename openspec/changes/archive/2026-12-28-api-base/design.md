# Design

## Context

Ver el motivo en `proposal.md`. En `api/` solo existe `db/migrations/001_crear_tablas.sql`. En el ordenador hay Node 26 y PostgreSQL 17, con la base de datos y el usuario `todobebidas` ya creados. La organización por capas sigue la de TaskFlow.

## Goals / Non-Goals

**Goals:**

- Que cada archivo sea corto y se pueda explicar.
- Que la misma base sirva para las siguientes funcionalidades.

**Non-Goals:**

- Deshacer migraciones. Si una sale mal, se corrige con otra nueva.
- Datos de ejemplo. Se añadirán con cada funcionalidad.

## Estructura

```text
api/
├── db/migrations/     archivos SQL numerados
├── src/
│   ├── config/env.ts        lee y comprueba el .env
│   ├── db/pool.ts           conexión con PostgreSQL
│   ├── db/migrar.ts         lógica de las migraciones
│   ├── db/migrate.ts        comando npm run migrate
│   ├── routes/              qué dirección atiende cada controlador
│   ├── controllers/         recibe la petición y responde
│   ├── services/            reglas y consultas
│   ├── middlewares/errores.ts
│   ├── app.ts               configura Express
│   └── server.ts            arranca el servidor
└── test/
```

## Decisions

### 1. Comando de migraciones propio

- **Alternativa:** una librería como `node-pg-migrate`.
- **Por qué:** son pocas líneas y se entiende todo lo que hace. Apunta los archivos ejecutados en una tabla llamada `migraciones`.
- **Inconveniente:** no tiene las opciones avanzadas de una librería.

### 2. Datos de conexión por separado

- **Alternativa:** una sola variable `DATABASE_URL`.
- **Por qué:** con `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` se ve qué es cada dato. En una URL, los símbolos de la contraseña hay que escribirlos de forma especial y es fácil equivocarse.
- **Inconveniente:** son cinco variables en lugar de una.

### 3. Lectura del `.env` con Node

- **Alternativa:** la librería `dotenv`, usada en TaskFlow.
- **Por qué:** Node ya sabe leer el archivo, así que hay una dependencia menos.
- **Inconveniente:** hay que indicarlo en cada comando de `package.json`.

### 4. `app.ts` separado de `server.ts`

- **Alternativa:** un solo archivo, como en TaskFlow.
- **Por qué:** las pruebas pueden usar la aplicación sin ocupar un puerto fijo.
- **Inconveniente:** hay un archivo más.

### 5. Pruebas con el sistema incluido en Node

- **Alternativa:** Vitest o Jest.
- **Por qué:** no hay que instalar nada y es suficiente para esta API.
- **Inconveniente:** tiene menos funciones que las otras opciones.
- **Migraciones:** se prueban en un esquema temporal, una zona aparte dentro de la misma base de datos, que se borra al terminar. Las tablas reales no se tocan.

### 6. Formato de los errores

```json
{ "error": { "codigo": "RUTA_NO_ENCONTRADA", "mensaje": "La ruta no existe" } }
```

- **Alternativa:** devolver solo un texto.
- **Por qué:** la app decide qué hacer según el código y muestra el mensaje a la persona.
- **Inconveniente:** hay que mantener la lista de códigos.

## Risks / Trade-offs

- [Alguien modifica un archivo ya ejecutado y el cambio no se aplica] → La regla está en `docs/decisiones.md`: cada cambio va en un archivo nuevo.
- [La contraseña se sube a GitHub] → `.env` ya está en `.gitignore`. Solo se sube `.env.example`, sin contraseña.
- [Las pruebas necesitan PostgreSQL en marcha] → Las que no usan la base de datos se pueden ejecutar por separado.
