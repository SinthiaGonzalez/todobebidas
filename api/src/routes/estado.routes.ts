import { Router } from 'express';
import { consultarEstado } from '../controllers/estado.controller.ts';
import type { BaseDatos } from '../db/pool.ts';

export function rutasEstado(db: BaseDatos): Router {
  const router = Router();
  router.get('/', consultarEstado(db));
  return router;
}
