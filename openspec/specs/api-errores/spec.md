# api-errores Specification

## Purpose

Asegura que todas las respuestas de error de la API tengan la misma forma, para que la app pueda mostrarlas siempre igual sin revelar datos internos.

## Requirements

### Requirement: Formato común de error
La API SHALL responder a todos los errores en JSON, con un código corto que identifica el problema y un mensaje en español.

#### Scenario: Ruta que no existe
- **WHEN** se llama a una ruta que no existe
- **THEN** la API responde con el código 404 y el formato común de error

#### Scenario: JSON mal escrito
- **WHEN** se envía una petición con un JSON mal escrito
- **THEN** la API responde con el código 400 y el formato común de error

### Requirement: Errores internos sin detalles
La API MUST responder a los errores inesperados con el código 500 y un mensaje general. El detalle MUST quedar solo en el registro del servidor.

#### Scenario: Fallo inesperado
- **WHEN** ocurre un error inesperado al atender una petición
- **THEN** la respuesta tiene el código 500 y no incluye consultas SQL, rutas de archivos ni el error original
- **AND** el detalle aparece en el registro del servidor
