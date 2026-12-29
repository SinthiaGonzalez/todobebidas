# api-configuracion Specification

## Purpose

Define qué configuración necesita la API para arrancar y evita que funcione a medias cuando falta algún dato o es incorrecto.

## Requirements

### Requirement: Configuración desde el entorno
La API SHALL leer de variables de entorno el puerto en el que escucha y los datos de conexión a la base de datos: servidor, puerto, nombre, usuario y contraseña.

#### Scenario: Configuración completa
- **WHEN** se arranca la API con todas las variables correctas
- **THEN** la API escucha en el puerto indicado

### Requirement: Aviso de configuración incorrecta
La API MUST negarse a arrancar si falta una variable obligatoria o su valor no es válido, y MUST indicar el nombre de cada variable con problemas.

#### Scenario: Falta la contraseña
- **WHEN** se arranca la API sin la contraseña de la base de datos
- **THEN** la API no arranca y el mensaje indica qué variable falta

#### Scenario: Puerto no válido
- **WHEN** se arranca la API con un puerto que no es un número
- **THEN** la API no arranca y el mensaje indica que el puerto no es válido

### Requirement: Protección de las contraseñas
El sistema MUST NOT mostrar los valores de las contraseñas ni de la clave de las sesiones en los mensajes, y el repositorio MUST NOT contener contraseñas ni claves reales.

#### Scenario: Error de configuración
- **WHEN** la API muestra un error de configuración
- **THEN** el mensaje contiene los nombres de las variables, pero no sus valores

### Requirement: Clave de las sesiones
La API MUST exigir en su configuración una clave secreta de al menos 32 caracteres para firmar las sesiones.

#### Scenario: Falta la clave
- **WHEN** se arranca la API sin la clave de las sesiones
- **THEN** la API no arranca y el mensaje indica qué variable falta

#### Scenario: Clave corta
- **WHEN** se arranca la API con una clave de menos de 32 caracteres
- **THEN** la API no arranca y el mensaje indica la longitud mínima
