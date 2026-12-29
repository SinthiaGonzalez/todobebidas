# Spec Delta

## ADDED Requirements

### Requirement: Clave de las sesiones
La API MUST exigir en su configuración una clave secreta de al menos 32 caracteres para firmar las sesiones.

#### Scenario: Falta la clave
- **WHEN** se arranca la API sin la clave de las sesiones
- **THEN** la API no arranca y el mensaje indica qué variable falta

#### Scenario: Clave corta
- **WHEN** se arranca la API con una clave de menos de 32 caracteres
- **THEN** la API no arranca y el mensaje indica la longitud mínima

## MODIFIED Requirements

### Requirement: Protección de las contraseñas
El sistema MUST NOT mostrar los valores de las contraseñas ni de la clave de las sesiones en los mensajes, y el repositorio MUST NOT contener contraseñas ni claves reales.

#### Scenario: Error de configuración
- **WHEN** la API muestra un error de configuración
- **THEN** el mensaje contiene los nombres de las variables, pero no sus valores
