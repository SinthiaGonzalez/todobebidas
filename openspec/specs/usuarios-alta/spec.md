# usuarios-alta Specification

## Purpose

Define cómo se crean las cuentas de TodoBebidas, que es una herramienta interna sin registro público, y qué condiciones cumplen sus datos.

## Requirements

### Requirement: Creación de un admin desde la terminal
El sistema SHALL ofrecer un comando de terminal que pida nombre, email y contraseña, y cree una cuenta activa con el rol admin.

#### Scenario: Primera cuenta
- **WHEN** se lanza el comando sin ninguna cuenta creada y se escriben datos correctos
- **THEN** se crea la cuenta y esa persona puede iniciar sesión

#### Scenario: Email repetido
- **WHEN** se escribe un email que ya tiene cuenta, aunque cambien las mayúsculas
- **THEN** no se crea ni se modifica ninguna cuenta y el comando explica el motivo

### Requirement: Condiciones de los datos
El sistema MUST rechazar una cuenta sin nombre, con un email no válido o con una contraseña de menos de 10 caracteres o de más de 72 bytes.

#### Scenario: Contraseña corta
- **WHEN** se escribe una contraseña de 9 caracteres
- **THEN** no se crea la cuenta y se indica la longitud mínima

#### Scenario: Email no válido
- **WHEN** se escribe un email sin arroba
- **THEN** no se crea la cuenta y se indica que el email no es válido

### Requirement: Contraseña protegida
El sistema MUST guardar la contraseña cifrada de forma que no se pueda recuperar la original, y MUST NOT mostrarla en la terminal.

#### Scenario: Contraseña guardada
- **WHEN** se crea una cuenta
- **THEN** la base de datos no contiene la contraseña original

#### Scenario: Escritura en la terminal
- **WHEN** se escribe la contraseña en el comando
- **THEN** los caracteres no aparecen en la pantalla
