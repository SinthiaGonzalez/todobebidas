import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ErrorConfiguracion, leerConfig } from '../src/config/env.ts';

const completa = {
  PORT: '4000',
  DB_HOST: 'localhost',
  DB_PORT: '5432',
  DB_NAME: 'bebidas',
  DB_USER: 'ana',
  DB_PASSWORD: 'secreto-123',
  JWT_SECRET: 'clave-de-prueba-con-32-caracteres-o-mas',
};

test('acepta una configuración completa', () => {
  const config = leerConfig(completa);
  assert.equal(config.PORT, 4000);
  assert.equal(config.DB_NAME, 'bebidas');
});

test('avisa de cada variable que falta', () => {
  assert.throws(
    () => leerConfig({ ...completa, DB_USER: undefined, DB_PASSWORD: '' }),
    (error: Error) =>
      error instanceof ErrorConfiguracion &&
      error.message.includes('DB_USER: es obligatoria') &&
      error.message.includes('DB_PASSWORD: es obligatoria'),
  );
});

test('rechaza un puerto que no es un número y no muestra ningún valor', () => {
  assert.throws(
    () => leerConfig({ ...completa, PORT: 'hola' }),
    (error: Error) =>
      error.message.includes('PORT: debe ser un número') &&
      !error.message.includes('hola') &&
      !error.message.includes('secreto-123'),
  );
});

test('exige una clave de sesiones de al menos 32 caracteres y no la muestra', () => {
  assert.throws(() => leerConfig({ ...completa, JWT_SECRET: undefined }), /JWT_SECRET: es obligatoria/);
  assert.throws(
    () => leerConfig({ ...completa, JWT_SECRET: 'corta' }),
    (error: Error) =>
      error.message.includes('JWT_SECRET: debe tener al menos 32 caracteres') && !error.message.includes('corta'),
  );
});
