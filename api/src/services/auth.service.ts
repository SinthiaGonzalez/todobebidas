import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { BaseDatos } from '../db/pool.ts';
import { buscarActivoPorEmail, COSTE_BCRYPT, type Usuario } from './usuarios.service.ts';

const DURACION = '8h';

/** Hash con formato correcto que no corresponde a ninguna contraseña conocida. */
const HASH_FALSO = `$2b$${COSTE_BCRYPT}$${'a'.repeat(53)}`;

/** Devuelve la persona si el email y la contraseña son correctos y la cuenta está activa. */
export async function comprobarCredenciales(
  db: BaseDatos,
  email: string,
  contrasena: string,
): Promise<Usuario | undefined> {
  const cuenta = await buscarActivoPorEmail(db, email);
  // Sin cuenta también se compara: así la respuesta tarda lo mismo y no da pistas.
  const correcta = await bcrypt.compare(contrasena, cuenta?.hash ?? HASH_FALSO);
  return correcta ? cuenta?.usuario : undefined;
}

/** El token solo lleva el id. El rol se consulta en cada petición, porque puede cambiar. */
export function crearToken(idUsuario: string, clave: string): string {
  return jwt.sign({}, clave, { subject: idUsuario, expiresIn: DURACION, algorithm: 'HS256' });
}

/** Devuelve el id guardado en el token, o undefined si está caducado o manipulado. */
export function leerToken(token: string, clave: string): string | undefined {
  try {
    const contenido = jwt.verify(token, clave, { algorithms: ['HS256'] });
    return typeof contenido === 'string' ? undefined : contenido.sub;
  } catch {
    return undefined;
  }
}
