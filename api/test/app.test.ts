import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import express, { type Express } from 'express';
import { crearApp } from '../src/app.ts';
import type { BaseDatos } from '../src/db/pool.ts';
import { manejarErrores } from '../src/middlewares/errores.ts';

// Bases de datos falsas: estas pruebas no necesitan PostgreSQL.
const bdFunciona = { query: async () => ({ rows: [] }) } as unknown as BaseDatos;
const bdParada = {
  query: async () => {
    throw new Error('conexión rechazada');
  },
} as unknown as BaseDatos;

/** Arranca la app en un puerto libre y la cierra al acabar la prueba. */
async function arrancar(t: TestContext, app: Express): Promise<string> {
  const servidor = app.listen(0);
  await new Promise((listo) => servidor.once('listening', listo));
  t.after(() => servidor.close());
  return `http://localhost:${(servidor.address() as AddressInfo).port}`;
}

test('estado: 200 si la base de datos responde', async (t) => {
  const url = await arrancar(t, crearApp(bdFunciona));
  const res = await fetch(`${url}/api/v1/estado`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { api: 'ok', baseDatos: 'ok' });
});

test('estado: 503 si no responde, y la API sigue en marcha', async (t) => {
  t.mock.method(console, 'error', () => {});
  const url = await arrancar(t, crearApp(bdParada));
  for (let intento = 0; intento < 2; intento++) {
    const res = await fetch(`${url}/api/v1/estado`);
    assert.equal(res.status, 503);
    assert.deepEqual(await res.json(), {
      error: { codigo: 'BASE_DATOS_NO_DISPONIBLE', mensaje: 'La base de datos no está disponible' },
    });
  }
});

test('404 con el formato común si la ruta no existe', async (t) => {
  const url = await arrancar(t, crearApp(bdFunciona));
  const res = await fetch(`${url}/no-existe`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), {
    error: { codigo: 'RUTA_NO_ENCONTRADA', mensaje: 'La ruta no existe' },
  });
});

test('400 con el formato común si el JSON está mal escrito', async (t) => {
  const url = await arrancar(t, crearApp(bdFunciona));
  const res = await fetch(`${url}/api/v1/estado`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ mal',
  });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), {
    error: { codigo: 'JSON_NO_VALIDO', mensaje: 'El JSON enviado no es válido' },
  });
});

test('500 sin detalles, que solo quedan en el registro', async (t) => {
  const registro = t.mock.method(console, 'error', () => {});
  const app = express();
  app.get('/', () => {
    throw new Error('SELECT contrasena FROM usuarios');
  });
  app.use(manejarErrores);

  const res = await fetch(await arrancar(t, app));
  assert.equal(res.status, 500);
  assert.deepEqual(await res.json(), {
    error: { codigo: 'ERROR_INTERNO', mensaje: 'Ha ocurrido un error inesperado' },
  });
  assert.match(String(registro.mock.calls[0]?.arguments[0]), /SELECT contrasena/);
});
