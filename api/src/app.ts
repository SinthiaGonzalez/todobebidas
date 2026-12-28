import express from 'express';
import type { BaseDatos } from './db/pool.ts';
import { manejarErrores, rutaNoEncontrada } from './middlewares/errores.ts';
import { rutasEstado } from './routes/estado.routes.ts';

export function crearApp(db: BaseDatos) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.use('/api/v1/estado', rutasEstado(db));

  // Siempre al final: recogen lo que ninguna ruta ha atendido y los errores.
  app.use(rutaNoEncontrada);
  app.use(manejarErrores);

  return app;
}
