// Comando: npm run crear-admin
import { leerConfig } from '../config/env.ts';
import { crearPool } from '../db/pool.ts';
import { crearUsuario } from '../services/usuarios.service.ts';
import { preguntarCuenta } from './preguntar.ts';

async function main() {
  const config = leerConfig(process.env);
  if (!process.stdin.isTTY) throw new Error('Este comando hay que lanzarlo en una terminal');

  const datos = await preguntarCuenta(process.stdin, process.stdout);
  const pool = crearPool(config);
  try {
    const usuario = await crearUsuario(pool, { ...datos, rol: 'admin' });
    console.log(`Cuenta de admin creada: ${usuario.email}`);
  } finally {
    await pool.end();
  }
}

main().catch((error: NodeJS.ErrnoException) => {
  console.error(error.message || `No se puede conectar con la base de datos (${error.code})`);
  process.exitCode = 1;
});
