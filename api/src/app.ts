import express from 'express';
import type { BaseDatos } from './db/pool.ts';
import { manejarErrores, rutaNoEncontrada } from './middlewares/errores.ts';
import { rutasAuth } from './routes/auth.routes.ts';
import { rutasEstado } from './routes/estado.routes.ts';

export function crearApp(db: BaseDatos, claveSesiones: string) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.use('/api/v1/estado', rutasEstado(db));
  app.use('/api/v1/auth', rutasAuth(db, claveSesiones));

  // Siempre al final: recogen lo que ninguna ruta ha atendido y los errores.
  app.use(rutaNoEncontrada);
  app.use(manejarErrores);

  return app;
}
