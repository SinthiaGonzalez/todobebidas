import { z } from 'zod';

const puerto = (porDefecto: number) =>
  z.coerce
    .number('debe ser un número')
    .int('debe ser un número entero')
    .min(1, 'debe estar entre 1 y 65535')
    .max(65535, 'debe estar entre 1 y 65535')
    .default(porDefecto);

const texto = z.string('es obligatoria').min(1, 'es obligatoria');

const esquema = z.object({
  PORT: puerto(3000),
  DB_HOST: texto,
  DB_PORT: puerto(5432),
  DB_NAME: texto,
  DB_USER: texto,
  DB_PASSWORD: texto,
  JWT_SECRET: z.string('es obligatoria').min(32, 'debe tener al menos 32 caracteres'),
});

export type Config = z.infer<typeof esquema>;

export class ErrorConfiguracion extends Error {}

/** Comprueba las variables de entorno. Si algo falla, dice qué variable es, pero nunca su valor. */
export function leerConfig(entorno: NodeJS.ProcessEnv): Config {
  const resultado = esquema.safeParse(entorno);
  if (resultado.success) return resultado.data;

  const problemas = resultado.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`);
  throw new ErrorConfiguracion(`Revisa el archivo .env:\n${problemas.join('\n')}`);
}
