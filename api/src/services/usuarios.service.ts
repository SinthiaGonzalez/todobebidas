import bcrypt from 'bcryptjs';
import type { BaseDatos } from '../db/pool.ts';
import { esquemaCuentaNueva, type CuentaNueva, type Rol } from '../esquemas/usuario.ts';
import { validar } from '../esquemas/validar.ts';
import { ErrorApi } from '../middlewares/errores.ts';

/** Lo que se puede enseñar de una persona. La contraseña cifrada no está a propósito. */
export type Usuario = { id: string; nombre: string; email: string; rol: Rol };

/** Cuanto más alto, más lento es cifrar y más cuesta probar contraseñas al azar. */
export const COSTE_BCRYPT = 12;

export async function buscarActivoPorId(db: BaseDatos, id: string): Promise<Usuario | undefined> {
  const { rows } = await db.query<Usuario>(
    'SELECT id, nombre, email, rol FROM usuarios WHERE id = $1 AND activo',
    [id],
  );
  return rows[0];
}

export async function buscarActivoPorEmail(
  db: BaseDatos,
  email: string,
): Promise<{ usuario: Usuario; hash: string } | undefined> {
  const { rows } = await db.query<Usuario & { contrasena_hash: string }>(
    'SELECT id, nombre, email, rol, contrasena_hash FROM usuarios WHERE email = $1 AND activo',
    [email],
  );
  if (!rows[0]) return undefined;
  const { contrasena_hash: hash, ...usuario } = rows[0];
  return { usuario, hash };
}

export async function crearUsuario(db: BaseDatos, datos: CuentaNueva): Promise<Usuario> {
  const { nombre, email, contrasena, rol } = validar(esquemaCuentaNueva, datos);
  const hash = await bcrypt.hash(contrasena, COSTE_BCRYPT);

  const { rows } = await db.query<Usuario>(
    `INSERT INTO usuarios (nombre, email, contrasena_hash, rol)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, nombre, email, rol`,
    [nombre, email, hash, rol],
  );
  if (!rows[0]) throw new ErrorApi(409, 'EMAIL_REPETIDO', 'Ya existe una cuenta con ese email');
  return rows[0];
}
