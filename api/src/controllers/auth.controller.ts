import type { RequestHandler } from 'express';
import type { BaseDatos } from '../db/pool.ts';
import { esquemaLogin } from '../esquemas/usuario.ts';
import { validar } from '../esquemas/validar.ts';
import { usuarioActual } from '../middlewares/auth.ts';
import { ErrorApi } from '../middlewares/errores.ts';
import { comprobarCredenciales, crearToken } from '../services/auth.service.ts';

export function iniciarSesion(db: BaseDatos, clave: string): RequestHandler {
  return async (req, res) => {
    const { email, contrasena } = validar(esquemaLogin, req.body);
    const usuario = await comprobarCredenciales(db, email, contrasena);
    if (!usuario) {
      throw new ErrorApi(401, 'CREDENCIALES_NO_VALIDAS', 'El email o la contraseña no son correctos');
    }
    res.json({ token: crearToken(usuario.id, clave), usuario });
  };
}

export const consultarYo: RequestHandler = (_req, res) => {
  res.json({ usuario: usuarioActual(res) });
};
