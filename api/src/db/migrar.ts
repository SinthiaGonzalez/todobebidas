import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import type { ClientBase } from 'pg';

const NOMBRE_VALIDO = /^\d{3}_.+\.sql$/;

/** Ejecuta los archivos SQL pendientes, en orden, y devuelve sus nombres. */
export async function migrar(cliente: ClientBase, carpeta: string): Promise<string[]> {
  // Aquí se apunta qué archivos ya se han ejecutado en esta base de datos.
  await cliente.query(`
    CREATE TABLE IF NOT EXISTS migraciones (
      nombre       TEXT PRIMARY KEY,
      ejecutada_en TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  const { rows } = await cliente.query<{ nombre: string }>('SELECT nombre FROM migraciones');
  const ejecutadas = new Set(rows.map((fila) => fila.nombre));

  const archivos = (await readdir(carpeta)).filter((nombre) => NOMBRE_VALIDO.test(nombre)).sort();
  const pendientes = archivos.filter((nombre) => !ejecutadas.has(nombre));

  for (const nombre of pendientes) {
    const sql = await readFile(path.join(carpeta, nombre), 'utf8');

    // Transacción: o se aplica el archivo entero, o no se aplica nada.
    await cliente.query('BEGIN');
    try {
      await cliente.query(sql);
      await cliente.query('INSERT INTO migraciones (nombre) VALUES ($1)', [nombre]);
      await cliente.query('COMMIT');
    } catch (error) {
      await cliente.query('ROLLBACK');
      const motivo = error instanceof Error ? error.message : String(error);
      throw new Error(`Ha fallado ${nombre}: ${motivo}`, { cause: error });
    }
  }

  return pendientes;
}
