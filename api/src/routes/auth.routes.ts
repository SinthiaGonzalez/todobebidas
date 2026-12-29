import { Router } from 'express';
import { consultarYo, iniciarSesion } from '../controllers/auth.controller.ts';
import type { BaseDatos } from '../db/pool.ts';
import { exigirSesion } from '../middlewares/auth.ts';

export function rutasAuth(db: BaseDatos, clave: string): Router {
  const router = Router();
  router.post('/login', iniciarSesion(db, clave));
  router.get('/yo', exigirSesion(db, clave), consultarYo);
  return router;
}
