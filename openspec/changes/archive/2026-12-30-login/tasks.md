# Tasks

## 1. Preparación y configuración

- [x] 1.1 Instalar `jsonwebtoken`, `bcryptjs` y los tipos necesarios. Verificar que `npm install` y `npm run typecheck` terminan sin errores
- [x] 1.2 Exigir `JWT_SECRET` en la configuración y añadirla vacía a `.env.example`. Verificar con pruebas que se rechaza si falta o es corta, sin mostrar su valor
- [x] 1.3 Explicar en el README cómo generar la clave y añadirla al `.env` local. Verificar que el comando funciona tal como está escrito y que la API arranca

## 2. Cuentas

- [x] 2.1 Crear las condiciones de los datos de una cuenta. Verificar con pruebas el nombre vacío, el email no válido y las contraseñas de 9 caracteres y de más de 72 bytes
- [x] 2.2 Crear el servicio que busca y crea cuentas. Verificar con pruebas en un esquema temporal que la contraseña se guarda cifrada y que se rechaza un email repetido con otras mayúsculas
- [x] 2.3 Crear el comando `npm run crear-admin` y explicarlo en el README. Verificar en la terminal que crea la cuenta y que la contraseña no se ve al escribirla

## 3. Sesión

- [x] 3.1 Crear el servicio que comprueba la contraseña y crea y lee los tokens. Verificar con pruebas los tokens válidos, caducados, manipulados y firmados con otra clave
- [x] 3.2 Crear `POST /api/v1/auth/login`. Verificar con pruebas el inicio correcto, los datos que faltan y que los tres rechazos dan la misma respuesta
- [x] 3.3 Crear `exigirSesion` y `GET /api/v1/auth/yo`. Verificar con pruebas el acceso con token, sin token y con la cuenta desactivada, y que la respuesta no incluye la contraseña cifrada

## 4. Permisos

- [x] 4.1 Crear `exigirRol`. Verificar con rutas de prueba el rol permitido, el no permitido y el cambio de rol con la sesión abierta
- [x] 4.2 Añadir a `docs/decisiones.md` las decisiones de esta propuesta y el límite de intentos como pendiente antes de publicar. Verificar que coinciden con `design.md`

## 5. Integración

- [x] 5.1 Iniciar sesión en la API en marcha con el admin creado y consultar `/api/v1/auth/yo` con el token recibido. Verificar que las dos respuestas son correctas
- [x] 5.2 Ejecutar `npm run typecheck`, `npm run build` y `npm test`. Verificar que los tres terminan sin errores
