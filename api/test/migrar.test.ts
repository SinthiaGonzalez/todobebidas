// Necesita PostgreSQL y el archivo .env.
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after, before, beforeEach, test } from 'node:test';
import type { PoolClient } from 'pg';
import { leerConfig } from '../src/config/env.ts';
import { migrar } from '../src/db/migrar.ts';
import { crearPool } from '../src/db/pool.ts';

// Todo ocurre en un esquema temporal: las tablas reales no se tocan.
const ESQUEMA = `prueba_migraciones_${process.pid}`;
const pool = crearPool(leerConfig(process.env));
let cliente: PoolClient | undefined;
let bd: PoolClient;
let carpeta: string;

before(async () => {
  cliente = await pool.connect();
  bd = cliente;
});

beforeEach(async () => {
  await bd.query(`DROP SCHEMA IF EXISTS ${ESQUEMA} CASCADE`);
  await bd.query(`CREATE SCHEMA ${ESQUEMA}`);
  await bd.query(`SET search_path TO ${ESQUEMA}`);
  carpeta = await mkdtemp(path.join(os.tmpdir(), 'migraciones-'));
});

after(async () => {
  if (cliente) {
    await cliente.query(`DROP SCHEMA IF EXISTS ${ESQUEMA} CASCADE`);
    cliente.release();
  }
  await pool.end();
});

const escribir = (nombre: string, sql: string) => writeFile(path.join(carpeta, nombre), sql);

async function tablas(): Promise<string[]> {
  const { rows } = await bd.query<{ nombre: string }>(
    'SELECT table_name AS nombre FROM information_schema.tables WHERE table_schema = $1 ORDER BY 1',
    [ESQUEMA],
  );
  return rows.map((fila) => fila.nombre);
}

test('crea las cinco tablas reales en una base de datos vacía', async () => {
  const reales = path.join(import.meta.dirname, '../db/migrations');
  assert.ok((await migrar(bd, reales)).includes('001_crear_tablas.sql'));
  const creadas = await tablas();
  for (const tabla of ['clientes', 'lineas_pedido', 'pedidos', 'productos', 'usuarios']) {
    assert.ok(creadas.includes(tabla), `falta la tabla ${tabla}`);
  }
});

test('ejecuta solo los archivos nuevos, en orden, y conserva los datos', async () => {
  await escribir('001_crear.sql', "CREATE TABLE bares (nombre TEXT); INSERT INTO bares VALUES ('Pepe');");
  assert.deepEqual(await migrar(bd, carpeta), ['001_crear.sql']);
  assert.deepEqual(await migrar(bd, carpeta), []);

  await escribir('003_borrar_ciudad.sql', 'ALTER TABLE bares DROP COLUMN ciudad;');
  await escribir('002_telefono.sql', 'ALTER TABLE bares ADD telefono TEXT, ADD ciudad TEXT;');
  assert.deepEqual(await migrar(bd, carpeta), ['002_telefono.sql', '003_borrar_ciudad.sql']);

  const { rows } = await bd.query('SELECT * FROM bares');
  assert.deepEqual(rows, [{ nombre: 'Pepe', telefono: null }]);
  await rm(carpeta, { recursive: true });
});

test('si un archivo falla, no aplica nada de ese archivo', async () => {
  await escribir('001_mal.sql', 'CREATE TABLE a (id INTEGER); INSTRUCCION INVENTADA;');
  await assert.rejects(migrar(bd, carpeta), /Ha fallado 001_mal\.sql/);
  assert.deepEqual(await tablas(), ['migraciones']);

  await escribir('001_mal.sql', 'CREATE TABLE a (id INTEGER); INSERT INTO no_existe VALUES (1);');
  await assert.rejects(migrar(bd, carpeta), /Ha fallado 001_mal\.sql/);
  assert.deepEqual(await tablas(), ['migraciones']);

  const { rows } = await bd.query('SELECT * FROM migraciones');
  assert.deepEqual(rows, []);
  await rm(carpeta, { recursive: true });
});
