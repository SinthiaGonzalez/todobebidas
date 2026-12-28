# Organización del trabajo

## Orden de trabajo

| N.º | Parte | Qué incluye |
|---|---|---|
| 1 | Base de datos | Tablas y relaciones |
| 2 | API: base e inicio de sesión | Usuarios, roles y JWT |
| 3 | App: base e inicio de sesión | Navegación y pantallas según el rol |
| 4 | Productos y stock | API y pantallas |
| 5 | Clientes | API y pantallas |
| 6 | Pedidos | API y pantallas, con el descuento de stock |
| 7 | Códigos de barras | Cámara en el móvil y escritura en el ordenador |
| 8 | Dashboard | Ventas, productos más vendidos y stock bajo |
| 9 | Despliegue | Publicación y revisión final |

La base de datos va primero porque la API y la app dependen de ella. De la parte 4 a la 8, cada funcionalidad se completa de la API a la pantalla antes de empezar la siguiente, para tener siempre algo que funciona.

## Tablero

El trabajo se organiza en un tablero de GitHub Projects (enlace pendiente) con estas columnas:

| Columna | Qué contiene |
|---|---|
| Backlog | Lo que se hará más adelante |
| Todo | Lo siguiente que toca |
| In Progress | Lo que se está haciendo |
| Review | Lo que tiene un pull request abierto |
| Done | Lo que ya está en `main` |

Cada tarjeta es una issue de GitHub, enlazada con su pull request.

## De la idea al código

1. Se crea la propuesta con OpenSpec (`/openspec-propose`).
2. Se revisa y se corrige antes de programar.
3. Se crea una rama y se programa (`/openspec-apply-change`).
4. Se prueba. Las pantallas se prueban en el móvil y en el ordenador.
5. Se abre un pull request y se une a `main`.
6. Se archiva la propuesta (`/openspec-archive-change`).

Los cambios pequeños, como corregir un texto, no necesitan propuesta.

## Git

- `main` contiene siempre una versión que funciona. No se trabaja directamente en ella.
- Cada cambio va en su rama: `feature/...` para funcionalidades, `fix/...` para errores y `docs/...` para documentación.
- Los commits siguen Conventional Commits, en español: `feat: añadir inicio de sesión`.
