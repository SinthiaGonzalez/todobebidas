# Design

## Context

Ver el motivo en `proposal.md`. La API ya tiene rutas, controladores y servicios separados, un formato común de error (`ErrorApi`) y la configuración validada con Zod. La tabla `usuarios` ya guarda `email`, `contrasena_hash`, `rol` y `activo`, así que no hace falta ninguna migración.

## Goals / Non-Goals

**Goals:**

- Que proteger una ruta nueva sea añadir una sola línea.
- Que las reglas de las cuentas estén en un solo sitio, para reutilizarlas cuando el admin cree usuarios desde la app.

**Non-Goals:**

- Decidir dónde guarda la app el token. Se verá en la etapa de la app.
- Cerrar sesión desde la API: la app borrará su token.

## Estructura

```text
api/src/
├── esquemas/usuario.ts              condiciones de los datos (Zod)
├── esquemas/validar.ts              convierte los fallos en un error 400
├── services/usuarios.service.ts     buscar y crear cuentas
├── services/auth.service.ts         comprobar la contraseña, crear y leer tokens
├── controllers/auth.controller.ts   recibe la petición y responde
├── routes/auth.routes.ts            /login y /yo
├── middlewares/auth.ts              exigirSesion y exigirRol
├── comandos/preguntar.ts            pide los datos en la terminal
└── comandos/crear-admin.ts          npm run crear-admin
```

Camino de una petición protegida:

```text
petición → exigirSesion → exigirRol('admin') → controlador → servicio
             ↓ 401            ↓ 403
```

## Decisions

### 1. Sesión con un token JWT

- **Alternativa:** guardar las sesiones en la base de datos y usar cookies.
- **Por qué:** ya se decidió en `docs/decisiones.md`. Funciona igual en la web y en el móvil: la app envía `Authorization: Bearer <token>`.
- **Inconveniente:** un token entregado no se puede retirar antes de que caduque. La decisión 2 lo compensa en parte.

### 2. El token solo lleva el identificador de la persona

- **Alternativa:** guardar también el rol en el token y no consultar la base de datos.
- **Por qué:** en cada petición se leen el rol y el estado actuales. Si se desactiva una cuenta, pierde el acceso al momento y no hasta 8 horas después.
- **Inconveniente:** hay una consulta más en cada petición. Es muy rápida, porque busca por la clave primaria.

### 3. Contraseñas con `bcryptjs`

- **Alternativas:** `bcrypt`, que es más rápida pero necesita compilarse, o Argon2, más moderna pero también nativa.
- **Por qué:** es JavaScript puro, así que se instala igual en Windows y en el contenedor de Oracle. Se usa un coste de 12: cifrar es lento a propósito, para dificultar que alguien pruebe millones de contraseñas.
- **Inconveniente:** bcrypt solo tiene en cuenta los primeros 72 bytes. Por eso se rechazan las contraseñas más largas.

### 4. Misma respuesta y tiempo parecido en los rechazos

- **Alternativa:** mensajes distintos, como «ese email no existe».
- **Por qué:** así nadie puede averiguar qué emails tienen cuenta. Si el email no existe, se compara la contraseña con un hash falso para que la respuesta tarde más o menos lo mismo.
- **Inconveniente:** el mensaje ayuda menos a quien se ha equivocado o tiene la cuenta desactivada.

### 5. Comando propio para crear un admin

- **Alternativas:** una migración con un admin ya creado, o un registro abierto la primera vez.
- **Por qué:** con una migración, la contraseña quedaría en GitHub. Con un registro abierto, cualquiera podría adelantarse. El comando solo lo puede usar quien tiene acceso al servidor.
- **Inconveniente:** hay que entrar en el servidor para usarlo.
- **Contraseña repetida:** se pide dos veces, porque al no verse es fácil equivocarse.
- **Varios admin:** el comando no se bloquea cuando ya existe uno. Así sirve para recuperar el acceso si se pierde la contraseña del único admin.

### 6. Clave de las sesiones en el `.env`

- **Alternativa:** generar una clave cada vez que arranca la API.
- **Por qué:** con una clave fija, reiniciar la API no cierra las sesiones. Se genera con un comando de Node que se explicará en el README.
- **Inconveniente:** quien tenga la clave puede fabricar tokens. Cada entorno tendrá la suya y nunca se sube a GitHub.
- **Una sola configuración:** `npm run migrate` también comprobará esta clave, aunque no la use. Se acepta para no mantener dos configuraciones.

### 7. Códigos de error nuevos

| Código | Estado | Cuándo |
|---|---|---|
| `DATOS_NO_VALIDOS` | 400 | Falta un dato o no es correcto |
| `CREDENCIALES_NO_VALIDAS` | 401 | Email o contraseña incorrectos, o cuenta desactivada |
| `SESION_NO_VALIDA` | 401 | Falta el token, no es válido o ha caducado |
| `SIN_PERMISO` | 403 | La sesión es válida, pero el rol no |
| `EMAIL_REPETIDO` | 409 | Ya hay una cuenta con ese email. De momento solo lo usa el comando |

- **Alternativa:** un solo código para todos los 401.
- **Por qué:** la app necesita distinguir «te has equivocado de contraseña» de «vuelve a iniciar sesión».
- **Inconveniente:** hay más códigos que mantener.

## Risks / Trade-offs

- [Alguien prueba muchas contraseñas seguidas] → El coste de bcrypt lo frena, pero no basta. Hay que añadir un límite de intentos **antes de publicar la API**, en la etapa de despliegue. En desarrollo, la API solo se usa en el ordenador.
- [Roban un token] → Caduca a las 8 horas y se puede desactivar la cuenta. En la versión publicada, la API usará HTTPS.
- [Todavía no hay ninguna ruta reservada a un rol] → `exigirRol` se comprueba con rutas creadas solo para las pruebas. Se usará de verdad con los productos.
- [Las pruebas podrían dejar cuentas falsas] → Usan un esquema temporal, igual que las migraciones. La tabla real no se toca.
