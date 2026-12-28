# api-estado Specification

## Purpose

Permite saber de un vistazo si la API está en marcha y puede hablar con la base de datos, tanto al programar como en la versión publicada.

## Requirements

### Requirement: Consulta del estado
La API SHALL ofrecer `GET /api/v1/estado`, sin necesidad de iniciar sesión, para indicar si la API y la base de datos funcionan.

#### Scenario: Todo funciona
- **WHEN** se consulta el estado y la base de datos responde
- **THEN** la API responde con el código 200 e indica que la API y la base de datos funcionan

#### Scenario: La base de datos no responde
- **WHEN** se consulta el estado y la base de datos está parada
- **THEN** la API responde con el código 503 e indica que la base de datos no está disponible
- **AND** la API sigue en marcha
