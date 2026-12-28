import type { RequestHandler } from 'express';
import type { BaseDatos } from '../db/pool.ts';
import { ErrorApi } from '../middlewares/errores.ts';
import { baseDatosResponde } from '../services/estado.service.ts';

export function consultarEstado(db: BaseDatos): RequestHandler {
  return async (_req, res) => {
    if (!(await baseDatosResponde(db))) {
      throw new ErrorApi(503, 'BASE_DATOS_NO_DISPONIBLE', 'La base de datos no está disponible');
    }
    res.json({ api: 'ok', baseDatos: 'ok' });
  };
}
