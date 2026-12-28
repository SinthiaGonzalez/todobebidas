# db-migraciones Specification

## Purpose

Permite crear y actualizar las tablas de la misma forma en cualquier base de datos, a partir de archivos SQL guardados en el repositorio.

## Requirements

### Requirement: Ejecución de migraciones pendientes
El comando de migraciones SHALL ejecutar, en orden de número, los archivos SQL que todavía no se hayan ejecutado en esa base de datos.

#### Scenario: Base de datos vacía
- **WHEN** se lanza el comando en una base de datos vacía
- **THEN** se crean las tablas y se muestra el nombre de cada archivo ejecutado

#### Scenario: Archivo nuevo
- **WHEN** se añade un archivo 002 después de haber ejecutado el 001
- **THEN** se ejecuta solo el 002 y los datos existentes se conservan

#### Scenario: Nada pendiente
- **WHEN** se lanza el comando y todos los archivos ya se ejecutaron
- **THEN** no cambia nada y se indica que la base de datos está al día

### Requirement: Migraciones completas o ninguna
Cada archivo MUST ejecutarse en una transacción: si falla una parte, no se aplica nada de ese archivo.

#### Scenario: Archivo con un error
- **WHEN** un archivo contiene una instrucción incorrecta
- **THEN** no se guarda ningún cambio de ese archivo y no queda apuntado como ejecutado
- **AND** el comando se detiene, indica qué archivo ha fallado y termina con error
