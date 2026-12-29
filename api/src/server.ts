import { crearApp } from './app.ts';
import { ErrorConfiguracion, leerConfig } from './config/env.ts';
import { crearPool } from './db/pool.ts';

try {
  const config = leerConfig(process.env);
  const app = crearApp(crearPool(config), config.JWT_SECRET);

  app.listen(config.PORT, (error) => {
    if (error) {
      console.error(`No se puede usar el puerto ${config.PORT}: ${error.message}`);
      process.exit(1);
    }
    console.log(`API en marcha: http://localhost:${config.PORT}/api/v1/estado`);
  });
} catch (error) {
  if (!(error instanceof ErrorConfiguracion)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
