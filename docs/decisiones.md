# Decisiones técnicas

Qué se ha decidido en TodoBebidas y por qué. Si una decisión cambia, no se borra: se marca como sustituida y se añade la nueva.

## Resumen

| N.º | Decisión | Estado |
|---|---|---|
| 1 | Una sola app para web, Android e iOS | Decidida |
| 2 | Expo como framework de React Native | Decidida |
| 3 | API separada con Express | Decidida |
| 4 | PostgreSQL como base de datos | Decidida |
| 5 | Un solo repositorio | Decidida |
| 6 | Acceso según el rol, comprobado en la API | Decidida |
| 7 | Validación con Zod y documentación con Swagger | Decidida |
| 8 | Estilos con NativeWind | Decidida |
| 9 | Tareas en GitHub Projects | Decidida |
| 10 | Especificaciones con OpenSpec | Decidida |

## Estructura

```text
todobebidas/
├── api/      Express + PostgreSQL
├── client/   App Expo (web, Android e iOS)
├── docs/     Idea, decisiones y documentación del bootcamp
└── openspec/ Especificaciones y cambios
```

```mermaid
flowchart LR
    W[Navegador] --> C[client: app Expo]
    M[Móvil] --> C
    C -->|HTTP + JWT| A[api: Express]
    A -->|SQL| B[(PostgreSQL)]
```

## 1. Una sola app para web, Android e iOS

- **Alternativa:** una web en React y una app móvil aparte.
- **Por qué:** es la indicación del profesor y evita programar dos veces la misma pantalla.
- **Inconveniente:** las pantallas con muchos datos necesitan adaptarse: tabla en monitor y tarjetas en móvil.

## 2. Expo como framework de React Native

- **Alternativa:** React Native sin framework.
- **Por qué:** incluye rutas (Expo Router), cámara y versión web, y permite probar en el móvil con un código QR.
- **Inconveniente:** Expo Go solo trae ciertas librerías nativas. Para usar otras hay que compilar una versión propia de la app.

## 3. API separada con Express

- **Alternativa:** Next.js, como propone el enunciado de la fase 7.
- **Por qué:** ya se usó Express en TaskFlow. La app nunca se conecta directamente a la base de datos, porque la contraseña quedaría expuesta.
- **Inconveniente:** hay dos proyectos que arrancar y desplegar.
- **Organización:** por capas, con rutas, controladores y servicios.

## 4. PostgreSQL como base de datos

- **Alternativa:** una base de datos no relacional, como MongoDB.
- **Por qué:** los datos están muy relacionados. Además, una transacción garantiza que el pedido se guarda y el stock se descuenta, o que no ocurre ninguna de las dos cosas.
- **Inconveniente:** hay que diseñar las tablas antes de programar.
- **Dónde:** PostgreSQL 17 instalado en el ordenador para desarrollar y Neon para la versión en la nube.

## 5. Un solo repositorio

- **Alternativa:** un repositorio para la API y otro para la app.
- **Por qué:** hay un único enlace para el portfolio y un cambio que afecte a las dos partes va en el mismo pull request.
- **Inconveniente:** al desplegar hay que indicar qué carpeta usa cada parte.

## 6. Acceso según el rol, comprobado en la API

- **Alternativa:** decidir las pantallas según el dispositivo.
- **Por qué:** una persona puede entrar desde el móvil o desde el navegador y su trabajo es el mismo. Los roles son admin, comercial y almacén.
- **Cómo:** al iniciar sesión, la API entrega un token JWT que la app envía en cada petición.
- **Importante:** ocultar una pantalla en la app no protege los datos. El permiso lo comprueba siempre la API.
- **Mismas funciones en todas partes:** cada rol puede hacer lo mismo desde el móvil y desde el ordenador. Solo cambia cómo se muestra según el tamaño de la pantalla.
- **Única diferencia:** el código de barras se lee con la cámara en el móvil y se escribe en el ordenador.

## 7. Validación con Zod y documentación con Swagger

- **Alternativa:** validar a mano y escribir la documentación aparte, como en TaskFlow.
- **Por qué:** la documentación de Swagger se puede generar a partir de los esquemas de Zod, así que no se contradicen.
- **Inconveniente:** hace falta una librería más y algo de configuración inicial.

## 8. Estilos con NativeWind

- **Alternativa:** `StyleSheet`, el sistema propio de React Native.
- **Por qué:** permite usar las clases de Tailwind, ya conocidas de TaskFlow.
- **Inconveniente:** no todas las clases de Tailwind web funcionan en el móvil.

## 9. Tareas en GitHub Projects

- **Alternativa:** Trello, como propone el enunciado. El profesor aceptó el cambio.
- **Por qué:** cada tarea es una issue que se enlaza con su pull request.
- **Columnas:** Backlog, Todo, In Progress, Review y Done.

## 10. Especificaciones con OpenSpec

- **Alternativa:** escribir solo documentos sueltos en `docs/`.
- **Por qué:** obliga a acordar qué se va a construir antes de programarlo y guarda el historial de cambios.
- **Inconveniente:** añade pasos, así que no compensa en cambios muy pequeños.

## Pendiente de decidir

- Librería de componentes visuales, si se usa alguna.
- Estado global: Context, Zustand o ambos.
- Cómo hablar con PostgreSQL desde Express: SQL directo o un ORM.
- Dónde desplegar la API.
