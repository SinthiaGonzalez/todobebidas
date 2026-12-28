// Comando: npm run migrate
import { fileURLToPath } from 'node:url';
import { leerConfig } from '../config/env.ts';
import { migrar } from './migrar.ts';
import { crearPool } from './pool.ts';

const carpeta = fileURLToPath(new URL('../../db/migrations', import.meta.url));

async function main() {
  const pool = crearPool(leerConfig(process.env));
  try {
    const cliente = await pool.connect();
    try {
      const ejecutadas = await migrar(cliente, carpeta);
      for (const nombre of ejecutadas) console.log(`Ejecutada: ${nombre}`);
      console.log(ejecutadas.length > 0 ? 'Migraciones terminadas.' : 'La base de datos ya está al día.');
    } finally {
      cliente.release();
    }
  } finally {
    await pool.end();
  }
}

main().catch((error: NodeJS.ErrnoException) => {
  console.error(error.message || `No se puede conectar con la base de datos (${error.code})`);
  process.exitCode = 1;
});
