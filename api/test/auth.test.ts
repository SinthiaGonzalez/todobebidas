// Necesita PostgreSQL y el archivo .env.
import assert from 'node:assert/strict';
import path from 'node:path';
import { after, before, beforeEach, test, type TestContext } from 'node:test';
import express from 'express';
import type { PoolClient } from 'pg';
import { crearApp } from '../src/app.ts';
import { leerConfig } from '../src/config/env.ts';
import { migrar } from '../src/db/migrar.ts';
import { crearPool } from '../src/db/pool.ts';
import type { Rol } from '../src/esquemas/usuario.ts';
import { exigirRol, exigirSesion } from '../src/middlewares/auth.ts';
import { manejarErrores } from '../src/middlewares/errores.ts';
import { crearToken } from '../src/services/auth.service.ts';
import { crearUsuario } from '../src/services/usuarios.service.ts';
import { arrancar, CLAVE } from './ayudas.ts';

// Todo ocurre en un esquema temporal: la tabla real de usuarios no se toca.
const ESQUEMA = `prueba_auth_${process.pid}`;
const pool = crearPool(leerConfig(process.env));
let cliente: PoolClient | undefined;
let bd: PoolClient;

before(async () => {
  cliente = await pool.connect();
  bd = cliente;
  await bd.query(`CREATE SCHEMA ${ESQUEMA}`);
  await bd.query(`SET search_path TO ${ESQUEMA}`);
  await migrar(bd, path.join(import.meta.dirname, '../db/migrations'));
});

beforeEach(() => bd.query('DELETE FROM usuarios'));

after(async () => {
  if (cliente) {
    await cliente.query(`DROP SCHEMA IF EXISTS ${ESQUEMA} CASCADE`);
    cliente.release();
  }
  await pool.end();
});

const CONTRASENA = 'cerveza-fria-24';
const crearAna = (rol: Rol = 'admin') =>
  crearUsuario(bd, { nombre: 'Ana', email: 'ana@example.com', contrasena: CONTRASENA, rol });

async function entrar(t: TestContext, datos: object) {
  const res = await fetch(`${await arrancar(t, crearApp(bd, CLAVE))}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  return { estado: res.status, cuerpo: await res.json() };
}

const conToken = (token: string) => ({ headers: { Authorization: `Bearer ${token}` } });

test('cuentas: guarda la contraseña cifrada', async () => {
  await crearAna();
  const { rows } = await bd.query('SELECT * FROM usuarios');
  assert.match(rows[0].contrasena_hash, /^\$2b\$12\$/);
  assert.ok(!JSON.stringify(rows).includes(CONTRASENA));
});

test('cuentas: rechaza un email repetido aunque cambien las mayúsculas', async () => {
  await crearAna();
  await assert.rejects(
    crearUsuario(bd, { nombre: 'Otra', email: 'ANA@example.com', contrasena: CONTRASENA, rol: 'admin' }),
    /Ya existe una cuenta/,
  );
  const { rows } = await bd.query('SELECT nombre FROM usuarios');
  assert.deepEqual(rows, [{ nombre: 'Ana' }]);
});

test('login: devuelve el token y los datos, sin la contraseña cifrada', async (t) => {
  const ana = await crearAna('comercial');
  const { estado, cuerpo } = await entrar(t, { email: ' Ana@Example.com ', contrasena: CONTRASENA });
  assert.equal(estado, 200);
  assert.equal(typeof cuerpo.token, 'string');
  assert.deepEqual(cuerpo.usuario, { id: ana.id, nombre: 'Ana', email: 'ana@example.com', rol: 'comercial' });
});

test('login: 400 si faltan datos o el cuerpo', async (t) => {
  const { estado, cuerpo } = await entrar(t, { email: 'ana@example.com' });
  assert.equal(estado, 400);
  assert.deepEqual(cuerpo, { error: { codigo: 'DATOS_NO_VALIDOS', mensaje: 'contrasena: es obligatoria' } });

  const url = await arrancar(t, crearApp(bd, CLAVE));
  assert.equal((await fetch(`${url}/api/v1/auth/login`, { method: 'POST' })).status, 400);
});

test('login: los tres rechazos dan la misma respuesta', async (t) => {
  await crearAna();
  const contrasenaMal = await entrar(t, { email: 'ana@example.com', contrasena: 'no-es-esta-clave' });
  const emailMal = await entrar(t, { email: 'nadie@example.com', contrasena: CONTRASENA });
  await bd.query('UPDATE usuarios SET activo = FALSE');
  const desactivada = await entrar(t, { email: 'ana@example.com', contrasena: CONTRASENA });

  assert.equal(contrasenaMal.estado, 401);
  assert.equal(contrasenaMal.cuerpo.error.codigo, 'CREDENCIALES_NO_VALIDAS');
  assert.deepEqual(emailMal, contrasenaMal);
  assert.deepEqual(desactivada, contrasenaMal);
});

test('yo: devuelve los datos actuales con sesión y 401 sin ella', async (t) => {
  const ana = await crearAna();
  const yo = `${await arrancar(t, crearApp(bd, CLAVE))}/api/v1/auth/yo`;
  const token = crearToken(ana.id, CLAVE);

  const res = await fetch(yo, conToken(token));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { usuario: ana });

  for (const opciones of [{}, conToken('hola'), conToken(crearToken(ana.id, 'otra-clave'))]) {
    const rechazo = await fetch(yo, opciones);
    assert.equal(rechazo.status, 401);
    assert.deepEqual(await rechazo.json(), {
      error: { codigo: 'SESION_NO_VALIDA', mensaje: 'Inicia sesión para continuar' },
    });
  }

  await bd.query('UPDATE usuarios SET activo = FALSE');
  assert.equal((await fetch(yo, conToken(token))).status, 401);
});

test('roles: solo pasa el permitido y el cambio de rol es inmediato', async (t) => {
  const ana = await crearAna();
  const app = express();
  app.get('/solo-admin', exigirSesion(bd, CLAVE), exigirRol('admin'), (_req, res) => {
    res.json({ ok: true });
  });
  app.use(manejarErrores);
  const url = `${await arrancar(t, app)}/solo-admin`;
  const opciones = conToken(crearToken(ana.id, CLAVE));

  assert.equal((await fetch(url)).status, 401);
  assert.equal((await fetch(url, opciones)).status, 200);

  await bd.query("UPDATE usuarios SET rol = 'comercial'");
  const res = await fetch(url, opciones);
  assert.equal(res.status, 403);
  assert.deepEqual(await res.json(), {
    error: { codigo: 'SIN_PERMISO', mensaje: 'No tienes permiso para hacer esto' },
  });
});
