import type { z } from 'zod';
import { ErrorApi } from '../middlewares/errores.ts';

/** Devuelve los datos ya comprobados o lanza un 400 que dice qué dato falla. */
export function validar<T extends z.ZodType>(esquema: T, datos: unknown): z.infer<T> {
  const resultado = esquema.safeParse(datos ?? {});
  if (resultado.success) return resultado.data;

  const problemas = resultado.error.issues.map((i) => `${i.path.join('.') || 'datos'}: ${i.message}`);
  throw new ErrorApi(400, 'DATOS_NO_VALIDOS', problemas.join('; '));
}
