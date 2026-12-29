# auth-sesion Specification

## Purpose

Permite que cada persona entre con su cuenta y que la API sepa quién hace cada petición, tanto desde el móvil como desde el ordenador.

## Requirements

### Requirement: Inicio de sesión
La API SHALL ofrecer `POST /api/v1/auth/login`, que recibe el email y la contraseña y devuelve un token de sesión junto con el identificador, el nombre, el email y el rol de la persona.

#### Scenario: Datos correctos
- **WHEN** una persona con la cuenta activa envía su email y su contraseña correctos
- **THEN** la API responde con el código 200, un token y los datos de la persona

#### Scenario: Email con mayúsculas
- **WHEN** la persona escribe su email con mayúsculas o con espacios al principio o al final
- **THEN** la API la reconoce igualmente

#### Scenario: Faltan datos
- **WHEN** se envía la petición sin email o sin contraseña
- **THEN** la API responde con el código 400 e indica qué dato falta

### Requirement: Rechazo sin dar pistas
La API MUST responder exactamente igual cuando el email no existe, la contraseña es incorrecta o la cuenta está desactivada, para no revelar qué emails tienen cuenta.

#### Scenario: Contraseña incorrecta
- **WHEN** se envía un email que existe con una contraseña incorrecta
- **THEN** la API responde con el código 401 y un mensaje general

#### Scenario: Email que no existe
- **WHEN** se envía un email que no tiene cuenta
- **THEN** la API da la misma respuesta que con una contraseña incorrecta

#### Scenario: Cuenta desactivada
- **WHEN** una persona con la cuenta desactivada envía sus datos correctos
- **THEN** la API da la misma respuesta que con una contraseña incorrecta

### Requirement: Duración de la sesión
El token MUST dejar de ser válido 8 horas después de iniciar sesión.

#### Scenario: Token caducado
- **WHEN** se usa un token emitido hace más de 8 horas
- **THEN** la API responde con el código 401 y hay que volver a iniciar sesión

### Requirement: Consulta de la propia cuenta
La API SHALL ofrecer `GET /api/v1/auth/yo` para obtener el identificador, el nombre, el email y el rol de la persona que ha iniciado sesión.

#### Scenario: Sesión válida
- **WHEN** se consulta con un token válido
- **THEN** la API responde con el código 200 y los datos actuales de la persona

#### Scenario: Sin sesión
- **WHEN** se consulta sin token
- **THEN** la API responde con el código 401

### Requirement: Contraseña fuera de las respuestas
La API MUST NOT incluir la contraseña ni su versión cifrada en ninguna respuesta.

#### Scenario: Respuestas con datos de la persona
- **WHEN** se inicia sesión o se consulta la propia cuenta
- **THEN** la respuesta no contiene la contraseña ni su versión cifrada
