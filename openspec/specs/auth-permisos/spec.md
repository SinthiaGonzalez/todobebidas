# auth-permisos Specification

## Purpose

Asegura que cada persona solo pueda usar las partes de la API que le corresponden, aunque la app muestre por error algo que no debería.

## Requirements

### Requirement: Rutas que necesitan sesión
La API MUST rechazar con el código 401 cualquier petición a una ruta protegida que no lleve un token válido.

#### Scenario: Token válido
- **WHEN** se llama a una ruta protegida con un token válido
- **THEN** la API atiende la petición

#### Scenario: Sin token
- **WHEN** se llama a una ruta protegida sin token
- **THEN** la API responde con el código 401 y el formato común de error

#### Scenario: Token manipulado
- **WHEN** se llama a una ruta protegida con un token modificado o firmado con otra clave
- **THEN** la API responde con el código 401 y el formato común de error

### Requirement: Rutas limitadas a ciertos roles
La API SHALL permitir que una ruta admita solo a ciertos roles, y MUST rechazar con el código 403 a quien haya iniciado sesión con otro rol.

#### Scenario: Rol permitido
- **WHEN** una persona admin llama a una ruta reservada a admin
- **THEN** la API atiende la petición

#### Scenario: Rol no permitido
- **WHEN** una persona con el rol comercial llama a una ruta reservada a admin
- **THEN** la API responde con el código 403 y el formato común de error

### Requirement: Cambios de cuenta inmediatos
La API MUST tener en cuenta el estado y el rol actuales de la cuenta en cada petición, aunque el token se haya emitido antes del cambio.

#### Scenario: Cuenta desactivada con la sesión abierta
- **WHEN** se desactiva una cuenta y la persona usa un token que aún no ha caducado
- **THEN** la API responde con el código 401

#### Scenario: Cambio de rol con la sesión abierta
- **WHEN** una persona admin pasa a tener el rol comercial y llama a una ruta reservada a admin
- **THEN** la API responde con el código 403
