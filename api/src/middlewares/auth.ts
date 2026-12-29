import type { RequestHandler, Response } from 'express';
import type { BaseDatos } from '../db/pool.ts';
import type { Rol } from '../esquemas/usuario.ts';
import { leerToken } from '../services/auth.service.ts';
import { buscarActivoPorId, type Usuario } from '../services/usuarios.service.ts';
import { ErrorApi } from './errores.ts';

/** Deja pasar solo a quien envía un token válido y tiene la cuenta activa. */
export function exigirSesion(db: BaseDatos, clave: string): RequestHandler {
  return async (req, res, next) => {
    // La cabecera llega así: "Bearer eyJhbGciOi..."
    const token = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
    const id = token && leerToken(token, clave);
    const usuario = id ? await buscarActivoPorId(db, id) : undefined;
    if (!usuario) throw new ErrorApi(401, 'SESION_NO_VALIDA', 'Inicia sesión para continuar');

    res.locals.usuario = usuario;
    next();
  };
}

/** Deja pasar solo a ciertos roles. Va siempre después de exigirSesion. */
export function exigirRol(...roles: Rol[]): RequestHandler {
  return (_req, res, next) => {
    if (!roles.includes(usuarioActual(res).rol)) {
      throw new ErrorApi(403, 'SIN_PERMISO', 'No tienes permiso para hacer esto');
    }
    next();
  };
}

/** La persona que hace la petición. Solo existe en rutas con exigirSesion. */
export function usuarioActual(res: Response): Usuario {
  const usuario = res.locals.usuario as Usuario | undefined;
  if (!usuario) throw new Error('Falta exigirSesion en esta ruta');
  return usuario;
}
