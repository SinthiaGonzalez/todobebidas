# Tasks

## 1. Preparar el proyecto

- [x] 1.1 Crear `api/package.json` e instalar las librerías. Verificar que `npm install` termina sin errores
- [x] 1.2 Configurar TypeScript en modo estricto y los comandos `dev`, `build`, `start`, `migrate`, `typecheck` y `test`. Verificar que `npm run typecheck` se ejecuta sin errores

## 2. Configuración

- [x] 2.1 Crear `.env.example` sin contraseña. Verificar con `git check-ignore api/.env` que el archivo real no se sube
- [x] 2.2 Leer y comprobar las variables con Zod. Verificar con pruebas que se detectan variables ausentes y no válidas, sin mostrar sus valores

## 3. Migraciones

- [x] 3.1 Crear la conexión con PostgreSQL. Verificar que una consulta sencilla responde
- [x] 3.2 Crear la lógica de las migraciones y el comando `npm run migrate`. Verificar con pruebas en un esquema temporal los casos: base vacía, archivo nuevo, nada pendiente y archivo con error
- [x] 3.3 Ejecutar `npm run migrate` en la base de datos local. Verificar en pgAdmin que existen las cinco tablas y que, al repetirlo, no hay nada pendiente

## 4. API

- [x] 4.1 Configurar Express y el formato común de los errores. Verificar con pruebas las respuestas 400, 404 y 500, y que la 500 no muestra detalles
- [x] 4.2 Crear `GET /api/v1/estado`. Verificar con pruebas la respuesta 200 y la 503
- [x] 4.3 Arrancar la API con `npm run dev`. Verificar en el navegador que `/api/v1/estado` responde

## 5. Integración

- [x] 5.1 Explicar en el README cómo configurar y arrancar la API. Verificar que los pasos funcionan tal como están escritos
- [x] 5.2 Ejecutar `npm run typecheck`, `npm run build` y `npm test`. Verificar que los tres terminan sin errores
