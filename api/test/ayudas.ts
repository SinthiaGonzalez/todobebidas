import type { AddressInfo } from 'node:net';
import type { TestContext } from 'node:test';
import type { Express } from 'express';

export const CLAVE = 'clave-de-prueba-con-32-caracteres-o-mas';

/** Arranca la app en un puerto libre y la cierra al acabar la prueba. */
export async function arrancar(t: TestContext, app: Express): Promise<string> {
  const servidor = app.listen(0);
  await new Promise((listo) => servidor.once('listening', listo));
  t.after(() => servidor.close());
  return `http://localhost:${(servidor.address() as AddressInfo).port}`;
}
