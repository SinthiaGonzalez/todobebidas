import type { BaseDatos } from '../db/pool.ts';

export async function baseDatosResponde(db: BaseDatos): Promise<boolean> {
  try {
    await db.query('SELECT 1');
    return true;
  } catch (error) {
    console.error('La base de datos no responde:', error);
    return false;
  }
}
