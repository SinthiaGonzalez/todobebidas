// No necesita PostgreSQL.
import assert from 'node:assert/strict';
import { PassThrough } from 'node:stream';
import { test } from 'node:test';
import jwt from 'jsonwebtoken';
import { preguntarCuenta } from '../src/comandos/preguntar.ts';
import { esquemaCuentaNueva } from '../src/esquemas/usuario.ts';
import { validar } from '../src/esquemas/validar.ts';
import { crearToken, leerToken } from '../src/services/auth.service.ts';
import { CLAVE } from './ayudas.ts';

const cuenta = { nombre: 'Ana', email: 'ana@example.com', contrasena: 'diez-letras', rol: 'admin' };
const comprobar = (cambios: object) => validar(esquemaCuentaNueva, { ...cuenta, ...cambios });

test('cuenta: limpia el nombre y el email', () => {
  const datos = comprobar({ nombre: ' Ana ', email: '  ANA@Example.com ' });
  assert.equal(datos.nombre, 'Ana');
  assert.equal(datos.email, 'ana@example.com');
});

test('cuenta: rechaza los datos que no cumplen las condiciones', () => {
  assert.throws(() => comprobar({ nombre: '  ' }), /nombre: es obligatorio/);
  assert.throws(() => comprobar({ email: 'ana.example.com' }), /email: no es un email válido/);
  assert.throws(() => comprobar({ contrasena: '123456789' }), /contrasena: debe tener al menos 10/);
  assert.throws(() => comprobar({ rol: 'jefe' }), /rol: no es un rol válido/);
});

test('cuenta: el máximo de la contraseña se mide en bytes', () => {
  assert.ok(comprobar({ contrasena: 'a'.repeat(72) }));
  assert.throws(() => comprobar({ contrasena: 'a'.repeat(73) }), /demasiado larga/);
  assert.throws(() => comprobar({ contrasena: 'ñ'.repeat(37) }), /demasiado larga/);
});

test('token: se lee con la misma clave y dura 8 horas', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const token = crearToken('id-1', CLAVE);
  assert.equal(leerToken(token, CLAVE), 'id-1');

  t.mock.timers.tick((8 * 60 * 60 - 1) * 1000);
  assert.equal(leerToken(token, CLAVE), 'id-1');
  t.mock.timers.tick(2000);
  assert.equal(leerToken(token, CLAVE), undefined);
});

test('token: rechaza los manipulados, los de otra clave y los que no van firmados', () => {
  const [cabecera, , firma] = crearToken('id-1', CLAVE).split('.');
  const otroContenido = Buffer.from(JSON.stringify({ sub: 'id-2', exp: 9999999999 })).toString('base64url');
  assert.equal(leerToken(`${cabecera}.${otroContenido}.${firma}`, CLAVE), undefined);
  assert.equal(leerToken(crearToken('id-1', 'otra-clave'), CLAVE), undefined);
  assert.equal(leerToken(jwt.sign({ sub: 'id-1' }, '', { algorithm: 'none' }), CLAVE), undefined);
  assert.equal(leerToken('hola', CLAVE), undefined);
});

/** Simula una terminal: contesta a cada pregunta y devuelve también lo que se ve en pantalla. */
async function contestar(respuestas: string[]) {
  const teclado = new PassThrough();
  const pantalla = new PassThrough();
  let visto = '';
  pantalla.on('data', (trozo) => {
    visto += trozo;
    if (String(trozo).endsWith(': ')) {
      const respuesta = respuestas.shift();
      setImmediate(() => teclado.write(`${respuesta}\r`));
    }
  });
  const datos = await preguntarCuenta(teclado, pantalla);
  return { datos, visto };
}

test('terminal: recoge los datos sin mostrar la contraseña', async () => {
  const { datos, visto } = await contestar(['Ana', 'ana@example.com', 'secreto-largo', 'secreto-largo']);
  assert.deepEqual(datos, { nombre: 'Ana', email: 'ana@example.com', contrasena: 'secreto-largo' });
  assert.ok(visto.includes('ana@example.com'));
  assert.equal(visto.split('Contraseña (no se verá al escribir): ')[1]?.replace(/\x1b\[[0-9]*[A-Z]/g, ''), '\nRepite la contraseña: \n');
});

test('terminal: avisa si las contraseñas no coinciden', async () => {
  await assert.rejects(contestar(['Ana', 'a@b.es', 'secreto-largo', 'secreto-corto']), /no coinciden/);
});
