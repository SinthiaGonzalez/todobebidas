import pg from 'pg';
import type { Config } from '../config/env.ts';

/** Lo único que los servicios necesitan de la base de datos. En las pruebas se puede sustituir. */
export type BaseDatos = Pick<pg.Pool, 'query'>;

/** Un pool es un grupo de conexiones abiertas que se reutilizan en cada petición. */
export function crearPool(config: Config): pg.Pool {
  const pool = new pg.Pool({
    host: config.DB_HOST,
    port: config.DB_PORT,
    database: config.DB_NAME,
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    connectionTimeoutMillis: 5000,
  });

  // Si PostgreSQL se para, la API sigue en marcha y solo se anota el error.
  pool.on('error', (error) => console.error('Conexión con la base de datos perdida:', error.message));

  return pool;
}
